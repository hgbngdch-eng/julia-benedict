import express from 'express';
import path from 'path';
import basicAuth from 'express-basic-auth';
import { createServer as createViteServer } from 'vite';
import { fileURLToPath } from 'url';
import { env } from './src/lib/env.js';
import { setupGracefulShutdown } from './src/lib/shutdown.js';
import { Server as SocketServer } from 'socket.io';
import { createServer as createHttpServer } from 'http';
import { Client as SSHClient } from 'ssh2';
import updatesRouter from './server/api/updates.js';
import infraRouter from './server/api/infra.js';
import vaultRouter from './server/api/vault.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = parseInt(env.PORT || '3000');

  // Basic Auth Middleware
  app.use(basicAuth({
    users: { [env.AUTH_USER]: env.AUTH_PASS },
    challenge: true,
    realm: 'Chimera Host Hub',
  }));

  // Health Check Endpoint
  app.get('/health', (req, res) => {
    res.json({
      status: 'ok',
      uptime: process.uptime(),
      timestamp: new Date().toISOString(),
      env: env.NODE_ENV,
      checks: {
        db: 'not_applicable',
        api: 'ok'
      }
    });
  });

  app.use(express.json({ limit: '1mb' }));
  app.use('/api', updatesRouter);
  app.use('/api', infraRouter);
  app.use('/api', vaultRouter);

  // Vite middleware for development
  if (env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    // Serve static files in production
    const distPath = path.join(__dirname, 'dist');
    app.use(express.static(distPath));
    
    // Fallback to index.html for SPA routing
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  const server = createHttpServer(app);
  const io = new SocketServer(server, {
    cors: {
      origin: "*",
      methods: ["GET", "POST"]
    }
  });

  io.on('connection', (socket) => {
    console.log('â–¶ Terminal connected:', socket.id);
    const ssh = new SSHClient();

    socket.on('ssh:connect', (config) => {
      console.log('â–¶ Attempting SSH connection to:', config.host);
      ssh.on('ready', () => {
        socket.emit('ssh:ready');

        // Handle SFTP requests
        socket.on('sftp:list', (dirPath) => {
          ssh.sftp((err, sftp) => {
            if (err) return socket.emit('sftp:error', err.message);
            sftp.readdir(dirPath, (err, list) => {
              if (err) return socket.emit('sftp:error', err.message);
              socket.emit('sftp:list', { path: dirPath, files: list });
            });
          });
        });

        socket.on('sftp:mkdir', (dirPath) => {
          ssh.sftp((err, sftp) => {
            if (err) return socket.emit('sftp:error', err.message);
            sftp.mkdir(dirPath, (err) => {
              if (err) return socket.emit('sftp:error', err.message);
              socket.emit('sftp:success', `Directory created: ${dirPath}`);
            });
          });
        });

        socket.on('sftp:delete', (filePath) => {
          ssh.sftp((err, sftp) => {
            if (err) return socket.emit('sftp:error', err.message);
            sftp.unlink(filePath, (err) => {
              if (err) {
                // If unlink fails, try rmdir
                sftp.rmdir(filePath, (err2) => {
                  if (err2) return socket.emit('sftp:error', err2.message);
                  socket.emit('sftp:success', `Deleted: ${filePath}`);
                });
              } else {
                socket.emit('sftp:success', `Deleted: ${filePath}`);
              }
            });
          });
        });

        socket.on('sftp:upload', ({ path: filePath, content }) => {
          ssh.sftp((err, sftp) => {
            if (err) return socket.emit('sftp:error', err.message);
            const stream = sftp.createWriteStream(filePath);
            stream.on('close', () => {
              socket.emit('sftp:success', `Uploaded: ${filePath}`);
            });
            stream.on('error', (err) => {
              socket.emit('sftp:error', err.message);
            });
            stream.end(content);
          });
        });

        ssh.shell((err, stream) => {
          if (err) return socket.emit('ssh:error', err.message);

          socket.on('ssh:data', (data) => {
            stream.write(data);
          });

          stream.on('data', (data: Buffer) => {
            socket.emit('ssh:output', data.toString('utf-8'));
          });

          stream.on('close', () => {
            socket.emit('ssh:closed');
            ssh.end();
          });
        });
      }).on('error', (err) => {
        socket.emit('ssh:error', err.message);
      }).connect({
        host: config.host,
        port: config.port || 22,
        username: config.username,
        password: config.password,
        // For security in this demo, we're using password. 
        // In production, use private keys.
      });
    });

    socket.on('disconnect', () => {
      console.log('â–¶ Terminal disconnected:', socket.id);
      ssh.end();
    });
  });

  server.listen(PORT, '0.0.0.0', () => {
    console.log(`âœ“ Server running on http://localhost:${PORT} [${env.NODE_ENV}]`);
  });

  setupGracefulShutdown(server);
}

startServer().catch((err) => {
  console.error('â Œ Failed to start server:', err);
  process.exit(1);
});
