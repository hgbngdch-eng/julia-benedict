export async function setupGracefulShutdown(server: any) {
  const shutdown = async (signal: string) => {
    console.log(`\nâ Œ Received ${signal}. Shutting down gracefully...`);
    
    server.close(() => {
      console.log('âœ“ HTTP server closed.');
      // Add other cleanup here (e.g., DB disconnect)
      process.exit(0);
    });

    // Force close after 10 seconds
    setTimeout(() => {
      console.error('âš  Could not close connections in time, forcefully shutting down');
      process.exit(1);
    }, 10000);
  };

  process.on('SIGTERM', () => shutdown('SIGTERM'));
  process.on('SIGINT', () => shutdown('SIGINT'));
}
