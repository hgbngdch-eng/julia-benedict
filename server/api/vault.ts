import express from 'express';
import fs from 'fs';
import fsp from 'fs/promises';
import path from 'path';
import crypto from 'crypto';
import dns from 'dns/promises';
import net from 'net';
import { execFile } from 'child_process';
import { promisify } from 'util';
import axios from 'axios';
import { Client as SSHClient } from 'ssh2';
import { z } from 'zod';
import { env } from '../../src/lib/env.js';

const execFileAsync = promisify(execFile);
const router = express.Router();

export const VAULT_SECTORS = ['stacks', 'platforms', 'agents', 'llm', 'osint', 'distros', 'bundles'] as const;
export type VaultSector = typeof VAULT_SECTORS[number];

export interface VaultItemRecord {
  itemId: string;
  itemName: string;
  sector: VaultSector;
  sourceType: 'github-archive' | 'direct-download' | 'offline-recipe';
  sourceUrl: string;
  relativePath: string;
  fileName: string;
  sizeBytes: number;
  sha256: string;
  downloadedAt: string;
  deployHint?: string;
  technologies?: string;
  hardwareMin?: string;
  existsOnDisk?: boolean;
}

interface VaultIndexFile {
  version: number;
  updatedAt: string;
  items: VaultItemRecord[];
}

const VAULT_CONFIG_MARKER = path.resolve(process.cwd(), '.chimera-vault-path');
const DISK_RESERVE_BYTES = 2 * 1024 * 1024 * 1024; // Keep at least 2GB free on host OS disk

async function getVaultRoot(): Promise<string> {
  try {
    const custom = (await fsp.readFile(VAULT_CONFIG_MARKER, 'utf8')).trim();
    if (custom && path.isAbsolute(custom)) {
      return path.resolve(custom);
    }
  } catch {
    // Ignore if marker doesn't exist
  }
  if (env.CHIMERA_VAULT_DIR && path.isAbsolute(env.CHIMERA_VAULT_DIR)) {
    return path.resolve(env.CHIMERA_VAULT_DIR);
  }
  return path.resolve(process.cwd(), 'chimera-vault');
}

async function ensureVaultStructure(vaultRoot: string): Promise<void> {
  await fsp.mkdir(vaultRoot, { recursive: true });
  await Promise.all(
    VAULT_SECTORS.map(sec => fsp.mkdir(path.join(vaultRoot, sec), { recursive: true }))
  );
}

async function readVaultIndex(vaultRoot: string): Promise<VaultIndexFile> {
  const indexPath = path.join(vaultRoot, 'vault-index.json');
  try {
    const raw = await fsp.readFile(indexPath, 'utf8');
    const parsed = JSON.parse(raw);
    if (parsed && Array.isArray(parsed.items)) {
      return parsed;
    }
  } catch {
    // Fresh index
  }
  return { version: 1, updatedAt: new Date().toISOString(), items: [] };
}

async function writeVaultIndex(vaultRoot: string, index: VaultIndexFile): Promise<void> {
  const indexPath = path.join(vaultRoot, 'vault-index.json');
  const tmpPath = `${indexPath}.tmp.${Date.now()}`;
  index.updatedAt = new Date().toISOString();
  await fsp.writeFile(tmpPath, JSON.stringify(index, null, 2), 'utf8');
  await fsp.rename(tmpPath, indexPath);
}

function assertInsideVault(vaultRoot: string, candidatePath: string): string {
  const resolvedRoot = path.resolve(vaultRoot);
  const resolvedTarget = path.resolve(candidatePath);
  if (resolvedTarget !== resolvedRoot && !resolvedTarget.startsWith(resolvedRoot + path.sep)) {
    throw new Error('Caminho fora do diretório do Cofre Quimera bloqueado.');
  }
  return resolvedTarget;
}

function sanitizeSlug(raw: string): string {
  const cleaned = raw.toLowerCase().replace(/[^a-z0-9._-]+/g, '-').replace(/^-+|-+$/g, '');
  return cleaned.slice(0, 80) || `item-${Date.now()}`;
}

async function getDiskStatsForPath(targetDir: string): Promise<{
  mountPoint: string;
  totalBytes: number;
  freeBytes: number;
}> {
  try {
    const { stdout } = await execFileAsync('df', ['-B1', '-P', targetDir], { timeout: 4000 });
    const lines = stdout.trim().split('\n').filter(Boolean);
    const last = lines[lines.length - 1];
    const parts = last.trim().split(/\s+/);
    if (parts.length >= 6) {
      return {
        mountPoint: parts.slice(5).join(' '),
        totalBytes: Number(parts[1]) || 0,
        freeBytes: Number(parts[3]) || 0,
      };
    }
  } catch {
    // Fallback
  }
  return { mountPoint: '/', totalBytes: 0, freeBytes: 0 };
}

function isPrivateOrDisallowedIp(ip: string): boolean {
  if (net.isIPv4(ip)) {
    const parts = ip.split('.').map(Number);
    if (parts[0] === 127 || parts[0] === 10 || parts[0] === 0) return true;
    if (parts[0] === 172 && parts[1] >= 16 && parts[1] <= 31) return true;
    if (parts[0] === 192 && parts[1] === 168) return true;
    if (parts[0] === 169 && parts[1] === 254) return true;
    return false;
  }
  if (net.isIPv6(ip)) {
    const low = ip.toLowerCase();
    return low === '::1' || low === '::' || low.startsWith('fc') || low.startsWith('fd') || low.startsWith('fe80');
  }
  return true;
}

async function validatePublicHttpUrl(rawUrl: string): Promise<URL> {
  const url = new URL(rawUrl);
  if (url.protocol !== 'https:' && url.protocol !== 'http:') {
    throw new Error('Apenas URLs HTTP/HTTPS são permitidas para download no cofre.');
  }
  const hostname = url.hostname.toLowerCase();
  if (hostname === 'localhost' || hostname.endsWith('.local') || hostname.endsWith('.internal')) {
    throw new Error('Host interno não permitido para download remoto.');
  }
  if (net.isIP(hostname)) {
    if (isPrivateOrDisallowedIp(hostname)) {
      throw new Error('Endereços IP privados ou de metadados são bloqueados.');
    }
  } else {
    const records = await dns.lookup(hostname, { all: true });
    if (!records.length || records.some(r => isPrivateOrDisallowedIp(r.address))) {
      throw new Error('Domínio resolve para endereço de rede privada bloqueado.');
    }
  }
  return url;
}

function extractGitHubRepo(url?: string): string | null {
  if (!url || !url.includes('github.com/')) return null;
  const match = url.match(/github\.com\/([a-zA-Z0-9._-]+\/[a-zA-Z0-9._-]+)/);
  if (!match) return null;
  return match[1].replace(/\.git$/, '').replace(/\/$/, '');
}

function isLikelyBinaryOrArchiveUrl(url?: string): boolean {
  if (!url) return false;
  return /\.(tar\.gz|tgz|tar\.xz|tar\.bz2|zip|iso|img|AppImage|deb|rpm|sh|gguf|bin|exe|dmg)(\?.*)?$/i.test(url)
    || url.includes('/releases/download/')
    || url.includes('/archive/');
}

// 1. Vault Status & Host Storage Self-Awareness
router.get('/vault/status', async (_req, res) => {
  try {
    const vaultRoot = await getVaultRoot();
    await ensureVaultStructure(vaultRoot);
    const index = await readVaultIndex(vaultRoot);
    const disk = await getDiskStatsForPath(vaultRoot);

    const sectorStats: Record<string, { count: number; totalBytes: number }> = {};
    for (const sec of VAULT_SECTORS) {
      sectorStats[sec] = { count: 0, totalBytes: 0 };
    }

    let usedByVaultBytes = 0;
    const verifiedItems: VaultItemRecord[] = [];
    for (const item of index.items) {
      const fullPath = assertInsideVault(vaultRoot, path.join(vaultRoot, item.relativePath));
      let existsOnDisk = false;
      let actualSize = item.sizeBytes;
      try {
        const st = await fsp.stat(fullPath);
        if (st.isFile()) {
          existsOnDisk = true;
          actualSize = st.size;
        }
      } catch {
        existsOnDisk = false;
      }
      if (existsOnDisk) {
        usedByVaultBytes += actualSize;
        if (!sectorStats[item.sector]) sectorStats[item.sector] = { count: 0, totalBytes: 0 };
        sectorStats[item.sector].count += 1;
        sectorStats[item.sector].totalBytes += actualSize;
      }
      verifiedItems.push({ ...item, sizeBytes: actualSize, existsOnDisk });
    }

    const round2 = (b: number) => Math.round((b / (1024 ** 3)) * 100) / 100;

    return res.json({
      chimeraInstallPath: process.cwd(),
      vaultRoot,
      diskMountPoint: disk.mountPoint,
      diskTotalGb: round2(disk.totalBytes),
      diskFreeGb: round2(disk.freeBytes),
      diskUsedByVaultGb: round2(usedByVaultBytes),
      usedByVaultMb: Math.round((usedByVaultBytes / (1024 ** 2)) * 10) / 10,
      headroomReserveGb: 2,
      sectorStats,
      items: verifiedItems.sort((a, b) => b.downloadedAt.localeCompare(a.downloadedAt)),
    });
  } catch (err: any) {
    return res.status(500).json({ error: err?.message || 'Erro ao ler status do Cofre Quimera' });
  }
});

// 2. Configure Vault Root (e.g., 1TB External/Dedicated HD Mount)
const configVaultSchema = z.object({
  vaultRoot: z.string().min(2).max(500),
});

router.post('/vault/config', async (req, res) => {
  const parsed = configVaultSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: 'Caminho de armazenamento inválido.' });
  }
  const target = path.resolve(parsed.data.vaultRoot.trim());
  const blockedPrefixes = ['/', '/bin', '/boot', '/dev', '/etc', '/lib', '/lib64', '/proc', '/root', '/run', '/sbin', '/sys', '/usr', '/var'];
  if (!path.isAbsolute(target) || blockedPrefixes.includes(target)) {
    return res.status(400).json({ error: 'Escolha uma pasta dedicada (ex: /mnt/hd1tb/chimera-vault).' });
  }
  try {
    await ensureVaultStructure(target);
    const probeFile = path.join(target, `.write-test-${Date.now()}`);
    await fsp.writeFile(probeFile, 'ok', 'utf8');
    await fsp.unlink(probeFile);
    await fsp.writeFile(VAULT_CONFIG_MARKER, target, 'utf8');
    const disk = await getDiskStatsForPath(target);
    return res.json({
      ok: true,
      vaultRoot: target,
      diskTotalGb: Math.round((disk.totalBytes / (1024 ** 3)) * 100) / 100,
      diskFreeGb: Math.round((disk.freeBytes / (1024 ** 3)) * 100) / 100,
    });
  } catch (err: any) {
    return res.status(400).json({ error: `Não foi possível usar o diretório "${target}": ${err?.message || 'sem permissão'}` });
  }
});

// 3. Download Artifact / Repo Archive into Chimera's Local Vault HD
const downloadSchema = z.object({
  itemId: z.string().min(1).max(150),
  itemName: z.string().min(1).max(200),
  sector: z.enum(VAULT_SECTORS).default('stacks'),
  downloadUrl: z.string().max(1000).optional(),
  zipUrl: z.string().max(1000).optional(),
  repoUrl: z.string().max(1000).optional(),
  installCommand: z.string().max(4000).optional(),
  technologies: z.string().max(1000).optional(),
  hardwareMin: z.string().max(300).optional(),
});

async function streamUrlToVaultFile(
  candidateUrl: string,
  destPath: string,
  maxAllowedBytes: number
): Promise<{ sizeBytes: number; sha256: string; finalUrl: string }> {
  await validatePublicHttpUrl(candidateUrl);

  const response = await axios.get(candidateUrl, {
    responseType: 'stream',
    timeout: 30000,
    maxRedirects: 5,
    headers: { 'User-Agent': 'Chimera-Host-Hub-Vault/1.0' },
  });

  const finalUrl: string | undefined = response.request?.res?.responseUrl;
  if (finalUrl && finalUrl !== candidateUrl) {
    await validatePublicHttpUrl(finalUrl);
  }

  const contentLength = Number(response.headers['content-length'] || 0);
  if (contentLength > 0 && contentLength > maxAllowedBytes) {
    response.data.destroy();
    throw new Error(`Arquivo excede o espaço livre seguro no disco (${Math.round(contentLength / (1024 ** 2))} MB).`);
  }

  const tmpPath = `${destPath}.part.${Date.now()}`;
  const hash = crypto.createHash('sha256');
  let downloadedBytes = 0;

  await new Promise<void>((resolve, reject) => {
    const writer = fs.createWriteStream(tmpPath);
    response.data.on('data', (chunk: Buffer) => {
      downloadedBytes += chunk.length;
      if (downloadedBytes > maxAllowedBytes) {
        response.data.destroy(new Error('Limite de espaço disponível no disco atingido durante o download.'));
        writer.destroy();
        return;
      }
      hash.update(chunk);
    });
    response.data.on('error', (err: Error) => {
      writer.destroy();
      reject(err);
    });
    writer.on('error', (err: Error) => {
      reject(err);
    });
    writer.on('finish', () => resolve());
    response.data.pipe(writer);
  }).catch(async (err) => {
    await fsp.unlink(tmpPath).catch(() => {});
    throw err;
  });

  await fsp.rename(tmpPath, destPath);
  return {
    sizeBytes: downloadedBytes,
    sha256: hash.digest('hex'),
    finalUrl: finalUrl || candidateUrl,
  };
}

router.post('/vault/download', async (req, res) => {
  const parsed = downloadSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: parsed.error.issues[0]?.message || 'Parâmetros de download inválidos' });
  }

  const { itemId, itemName, sector, downloadUrl, zipUrl, repoUrl, installCommand, technologies, hardwareMin } = parsed.data;
  const vaultRoot = await getVaultRoot();
  await ensureVaultStructure(vaultRoot);

  const disk = await getDiskStatsForPath(vaultRoot);
  const safeAvailableBytes = Math.max(0, disk.freeBytes - DISK_RESERVE_BYTES);
  if (disk.freeBytes > 0 && safeAvailableBytes < 50 * 1024 * 1024) {
    return res.status(507).json({
      error: 'Espaço livre insuficiente no HD da Quimera (menos de 50 MB acima da reserva de segurança de 2 GB).',
    });
  }
  const maxStreamBytes = disk.freeBytes > 0 ? Math.min(safeAvailableBytes, 4 * 1024 * 1024 * 1024) : 2 * 1024 * 1024 * 1024;

  const slug = sanitizeSlug(itemId);
  const ghRepo = extractGitHubRepo(repoUrl) || extractGitHubRepo(downloadUrl) || extractGitHubRepo(zipUrl);

  type Candidate = { url: string; ext: string; sourceType: VaultItemRecord['sourceType'] };
  const candidates: Candidate[] = [];

  if (zipUrl) {
    const ext = zipUrl.toLowerCase().includes('.tar.gz') || zipUrl.toLowerCase().includes('.tgz') ? '.tar.gz' : '.zip';
    candidates.push({ url: zipUrl, ext, sourceType: 'direct-download' });
  }
  if (downloadUrl && isLikelyBinaryOrArchiveUrl(downloadUrl)) {
    const cleanPath = downloadUrl.split('?')[0];
    const extMatch = cleanPath.match(/(\.tar\.gz|\.tgz|\.tar\.xz|\.zip|\.AppImage|\.deb|\.rpm|\.sh|\.gguf|\.iso)$/i);
    candidates.push({
      url: downloadUrl,
      ext: extMatch ? extMatch[1] : '.bin',
      sourceType: 'direct-download',
    });
  }
  if (ghRepo) {
    candidates.push({
      url: `https://github.com/${ghRepo}/archive/refs/heads/main.tar.gz`,
      ext: '.tar.gz',
      sourceType: 'github-archive',
    });
    candidates.push({
      url: `https://github.com/${ghRepo}/archive/refs/heads/master.tar.gz`,
      ext: '.tar.gz',
      sourceType: 'github-archive',
    });
  }

  let savedRecord: VaultItemRecord | null = null;
  let lastError = '';

  for (const cand of candidates) {
    const fileName = `${slug}${cand.ext}`;
    const relativePath = path.posix.join(sector, fileName);
    const destPath = assertInsideVault(vaultRoot, path.join(vaultRoot, sector, fileName));
    try {
      const result = await streamUrlToVaultFile(cand.url, destPath, maxStreamBytes);
      savedRecord = {
        itemId,
        itemName,
        sector,
        sourceType: cand.sourceType,
        sourceUrl: result.finalUrl,
        relativePath,
        fileName,
        sizeBytes: result.sizeBytes,
        sha256: result.sha256,
        downloadedAt: new Date().toISOString(),
        deployHint: installCommand,
        technologies,
        hardwareMin,
        existsOnDisk: true,
      };
      break;
    } catch (err: any) {
      lastError = err?.message || 'Erro de rede';
    }
  }

  // Fallback: create offline deploy bundle recipe script inside vault if external binary/tarball was unreachable
  if (!savedRecord && (installCommand || downloadUrl || repoUrl)) {
    const fileName = `${slug}.chimera-bundle.sh`;
    const relativePath = path.posix.join(sector, fileName);
    const destPath = assertInsideVault(vaultRoot, path.join(vaultRoot, sector, fileName));
    const scriptBody = [
      `#!/usr/bin/env bash`,
      `# Chimera Offline Stack Bundle: ${itemName}`,
      `# Sector: ${sector}`,
      technologies ? `# Stack: ${technologies}` : '',
      repoUrl ? `# Source Repo: ${repoUrl}` : '',
      downloadUrl ? `# Official Link: ${downloadUrl}` : '',
      lastError ? `# Archive Fallback Note: ${lastError}` : '',
      ``,
      installCommand || `echo "Pacote ${itemName} pronto para provisionamento."`,
      ``,
    ].filter(Boolean).join('\n');

    await fsp.writeFile(destPath, scriptBody, { mode: 0o755 });
    const buf = Buffer.from(scriptBody, 'utf8');
    savedRecord = {
      itemId,
      itemName,
      sector,
      sourceType: 'offline-recipe',
      sourceUrl: downloadUrl || repoUrl || 'local-recipe',
      relativePath,
      fileName,
      sizeBytes: buf.length,
      sha256: crypto.createHash('sha256').update(buf).digest('hex'),
      downloadedAt: new Date().toISOString(),
      deployHint: installCommand,
      technologies,
      hardwareMin,
      existsOnDisk: true,
    };
  }

  if (!savedRecord) {
    return res.status(400).json({ error: lastError || 'Este item não possui URL de download ou comando instalável.' });
  }

  const index = await readVaultIndex(vaultRoot);
  index.items = [savedRecord, ...index.items.filter(i => i.itemId !== itemId)];
  await writeVaultIndex(vaultRoot, index);

  return res.json({ ok: true, item: savedRecord });
});

// 4. SFTP Push & Remote Deploy from Chimera Local Vault -> Remote Server
const pushRemoteSchema = z.object({
  itemId: z.string().min(1).max(150),
  confirmed: z.literal(true),
  remoteDir: z.string().regex(/^\/[a-zA-Z0-9._/-]+$/).max(240).default('/opt/chimera-vault'),
  autoExtract: z.boolean().default(true),
  postCommand: z.string().max(8000).optional(),
  remote: z.object({
    host: z.string().min(1).max(255).regex(/^[a-zA-Z0-9._:-]+$/),
    port: z.coerce.number().int().min(1).max(65535).default(22),
    username: z.string().min(1).max(120),
    password: z.string().max(1024).optional(),
    privateKey: z.string().max(32768).optional(),
  }),
});

router.post('/vault/push-remote', async (req, res) => {
  if (req.headers['x-chimera-confirm'] !== 'true') {
    return res.status(403).json({ error: 'Confirmação explícita (X-Chimera-Confirm) obrigatória para envio ao servidor remoto.' });
  }
  const parsed = pushRemoteSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: parsed.error.issues[0]?.message || 'Parâmetros de envio inválidos' });
  }

  const { itemId, remoteDir, autoExtract, postCommand, remote } = parsed.data;
  if (remoteDir.includes('..')) {
    return res.status(400).json({ error: 'Diretório remoto inválido.' });
  }
  if (!remote.password && !remote.privateKey) {
    return res.status(400).json({ error: 'Informe a senha ou chave privada SSH da sessão.' });
  }

  const vaultRoot = await getVaultRoot();
  const index = await readVaultIndex(vaultRoot);
  const record = index.items.find(i => i.itemId === itemId);
  if (!record) {
    return res.status(404).json({ error: 'Item não encontrado no Cofre Local da Quimera.' });
  }

  const localFilePath = assertInsideVault(vaultRoot, path.join(vaultRoot, record.relativePath));
  try {
    const st = await fsp.stat(localFilePath);
    if (!st.isFile()) throw new Error('Arquivo ausente');
  } catch {
    return res.status(404).json({ error: 'Arquivo não encontrado no disco local da Quimera.' });
  }

  const targetSubDir = path.posix.join(remoteDir, record.sector);
  const remoteFilePath = path.posix.join(targetSubDir, record.fileName);
  const startedAt = Date.now();

  try {
    const result = await new Promise<{
      remoteFilePath: string;
      bytesTransferred: number;
      exitCode: number;
      stdout: string;
      stderr: string;
    }>((resolve, reject) => {
      const ssh = new SSHClient();
      let settled = false;
      const timer = setTimeout(() => {
        if (!settled) {
          settled = true;
          ssh.end();
          reject(new Error('Tempo esgotado durante o envio SFTP/SSH.'));
        }
      }, 180000);

      const finish = (err?: Error, data?: any) => {
        if (settled) return;
        settled = true;
        clearTimeout(timer);
        ssh.end();
        if (err) reject(err);
        else resolve(data);
      };

      const execStep = (cmd: string) =>
        new Promise<{ stdout: string; stderr: string; exitCode: number }>((resExec, rejExec) => {
          ssh.exec(cmd, (err, stream) => {
            if (err) return rejExec(err);
            let stdout = '';
            let stderr = '';
            stream.on('data', (d: Buffer) => { stdout += d.toString('utf8'); });
            stream.stderr.on('data', (d: Buffer) => { stderr += d.toString('utf8'); });
            stream.on('close', (code: number | null) => {
              resExec({ stdout, stderr, exitCode: code ?? 0 });
            });
          });
        });

      ssh.on('ready', async () => {
        try {
          const mkRes = await execStep(`mkdir -p '${targetSubDir}'`);
          if (mkRes.exitCode !== 0) {
            return finish(new Error(mkRes.stderr || `Falha ao criar ${targetSubDir}`));
          }

          await new Promise<void>((resSftp, rejSftp) => {
            ssh.sftp((sftpErr, sftp) => {
              if (sftpErr) return rejSftp(sftpErr);
              const readStream = fs.createReadStream(localFilePath);
              const writeStream = sftp.createWriteStream(remoteFilePath);
              writeStream.on('close', () => resSftp());
              writeStream.on('error', (e: Error) => rejSftp(e));
              readStream.on('error', (e: Error) => rejSftp(e));
              readStream.pipe(writeStream);
            });
          });

          const slugDir = path.posix.join(targetSubDir, sanitizeSlug(record.itemId));
          const steps: string[] = [];
          if (autoExtract) {
            if (record.fileName.endsWith('.tar.gz') || record.fileName.endsWith('.tgz')) {
              steps.push(`mkdir -p '${slugDir}' && tar -xzf '${remoteFilePath}' -C '${slugDir}' --strip-components=1 2>/dev/null || tar -xzf '${remoteFilePath}' -C '${slugDir}'`);
            } else if (record.fileName.endsWith('.zip')) {
              steps.push(`mkdir -p '${slugDir}' && unzip -o '${remoteFilePath}' -d '${slugDir}'`);
            } else if (record.fileName.endsWith('.sh')) {
              steps.push(`chmod +x '${remoteFilePath}'`);
            }
          }
          if (postCommand && postCommand.trim()) {
            const cdDir = (record.fileName.endsWith('.tar.gz') || record.fileName.endsWith('.tgz') || record.fileName.endsWith('.zip')) && autoExtract
              ? slugDir
              : targetSubDir;
            steps.push(`cd '${cdDir}' && ${postCommand.trim()}`);
          }

          let stdout = `Upload SFTP concluído: ${remoteFilePath} (${record.sizeBytes} bytes)`;
          let stderr = '';
          let exitCode = 0;

          if (steps.length > 0) {
            const postRes = await execStep(steps.join(' && '));
            if (postRes.stdout) stdout += `\n${postRes.stdout}`;
            stderr = postRes.stderr;
            exitCode = postRes.exitCode;
          }

          finish(undefined, {
            remoteFilePath,
            bytesTransferred: record.sizeBytes,
            exitCode,
            stdout,
            stderr,
          });
        } catch (err: any) {
          finish(err);
        }
      });

      ssh.on('error', (err) => finish(err));

      ssh.connect({
        host: remote.host,
        port: remote.port,
        username: remote.username,
        password: remote.password || undefined,
        privateKey: remote.privateKey || undefined,
        readyTimeout: 10000,
      });
    });

    return res.json({
      success: result.exitCode === 0,
      ...result,
      durationMs: Date.now() - startedAt,
    });
  } catch (err: any) {
    return res.status(502).json({
      success: false,
      exitCode: 1,
      stdout: '',
      stderr: err?.message || 'Falha no envio SFTP para servidor remoto',
      durationMs: Date.now() - startedAt,
    });
  }
});

// 5. Delete Item from Chimera Local Vault
router.delete('/vault/items/:itemId', async (req, res) => {
  try {
    const { itemId } = req.params;
    const vaultRoot = await getVaultRoot();
    const index = await readVaultIndex(vaultRoot);
    const target = index.items.find(i => i.itemId === itemId);
    if (!target) {
      return res.status(404).json({ error: 'Item não encontrado no cofre.' });
    }
    const fullPath = assertInsideVault(vaultRoot, path.join(vaultRoot, target.relativePath));
    await fsp.unlink(fullPath).catch(() => {});
    index.items = index.items.filter(i => i.itemId !== itemId);
    await writeVaultIndex(vaultRoot, index);
    return res.json({ ok: true, removedId: itemId });
  } catch (err: any) {
    return res.status(500).json({ error: err?.message || 'Erro ao remover item do cofre' });
  }
});

export default router;
