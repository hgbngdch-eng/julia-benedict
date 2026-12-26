import express from 'express';
import os from 'os';
import fs from 'fs/promises';
import dns from 'dns/promises';
import net from 'net';
import { execFile } from 'child_process';
import { promisify } from 'util';
import { Client as SSHClient } from 'ssh2';
import axios from 'axios';
import { z } from 'zod';
import { GoogleGenAI } from '@google/genai';
import { env } from '../../src/lib/env.js';

const execFileAsync = promisify(execFile);
const router = express.Router();

export interface DetectedHardwareSnapshot {
  targetId: string;
  mode: 'local' | 'remote';
  hostname: string;
  osName: string;
  distroId: string;
  distroPretty: string;
  kernel: string;
  arch: string;
  cpuModel: string;
  cpuCores: number;
  ramTotalGb: number;
  ramFreeGb: number;
  diskTotalGb: number;
  diskFreeGb: number;
  gpuName: string | null;
  gpuVramGb: number;
  hasDocker: boolean;
  hasDockerCompose: boolean;
  pkgManager: 'apt' | 'dnf' | 'apk' | 'pacman' | 'zypper' | 'unknown';
  uptimeHours: number;
  probedAt: string;
}

function detectPkgManager(distroId: string, idLike = ''): DetectedHardwareSnapshot['pkgManager'] {
  const combined = `${distroId} ${idLike}`.toLowerCase();
  if (/(ubuntu|debian|raspbian|kali|pop|mint|proxmox)/.test(combined)) return 'apt';
  if (/(fedora|rhel|centos|rocky|alma|ol|amzn)/.test(combined)) return 'dnf';
  if (/(alpine)/.test(combined)) return 'apk';
  if (/(arch|manjaro|endeavour|cachy)/.test(combined)) return 'pacman';
  if (/(suse|opensuse|sles)/.test(combined)) return 'zypper';
  return 'unknown';
}

function parseOsRelease(raw: string): { id: string; idLike: string; pretty: string } {
  const lines = raw.split('\n');
  const map: Record<string, string> = {};
  for (const line of lines) {
    const idx = line.indexOf('=');
    if (idx > 0) {
      const k = line.slice(0, idx).trim();
      const v = line.slice(idx + 1).trim().replace(/^["']|["']$/g, '');
      map[k] = v;
    }
  }
  return {
    id: (map.ID || 'linux').toLowerCase(),
    idLike: (map.ID_LIKE || '').toLowerCase(),
    pretty: map.PRETTY_NAME || map.NAME || 'Linux',
  };
}

async function safeExecFile(cmd: string, args: string[], timeoutMs = 4000): Promise<string> {
  try {
    const { stdout } = await execFileAsync(cmd, args, { timeout: timeoutMs, maxBuffer: 512 * 1024 });
    return (stdout || '').trim();
  } catch {
    return '';
  }
}

function round1(n: number): number {
  return Math.round(n * 10) / 10;
}

// 1. Local Chimera Host Hardware Detection
router.get('/infra/local-hardware', async (_req, res) => {
  try {
    const cpus = os.cpus();
    const cpuModel = cpus[0]?.model?.trim() || `${os.arch()} CPU`;
    const cpuCores = cpus.length || 1;
    const ramTotalGb = round1(os.totalmem() / (1024 ** 3));
    const ramFreeGb = round1(os.freemem() / (1024 ** 3));

    let distroId: string = os.platform();
    let idLike = '';
    let distroPretty = `${os.type()} ${os.release()}`;

    if (os.platform() === 'linux') {
      try {
        const osRel = await fs.readFile('/etc/os-release', 'utf8');
        const parsed = parseOsRelease(osRel);
        distroId = parsed.id;
        idLike = parsed.idLike;
        distroPretty = parsed.pretty;
      } catch {
        // Keep fallback
      }
    }

    const [dfOut, dockerVer, composeVer, nvidiaOut] = await Promise.all([
      safeExecFile('df', ['-B1', '/']),
      safeExecFile('docker', ['--version']),
      safeExecFile('docker', ['compose', 'version']),
      safeExecFile('nvidia-smi', ['--query-gpu=name,memory.total', '--format=csv,noheader,nounits']),
    ]);

    let diskTotalGb = 0;
    let diskFreeGb = 0;
    if (dfOut) {
      const dfLines = dfOut.split('\n').filter(Boolean);
      const lastLine = dfLines[dfLines.length - 1];
      const parts = lastLine.trim().split(/\s+/);
      if (parts.length >= 4) {
        const totalBytes = Number(parts[1]);
        const availBytes = Number(parts[3]);
        if (Number.isFinite(totalBytes)) diskTotalGb = Math.round(totalBytes / (1024 ** 3));
        if (Number.isFinite(availBytes)) diskFreeGb = Math.round(availBytes / (1024 ** 3));
      }
    }

    let gpuName: string | null = null;
    let gpuVramGb = 0;
    if (nvidiaOut) {
      const lines = nvidiaOut.split('\n').filter(Boolean);
      if (lines.length > 0) {
        const names: string[] = [];
        let totalMb = 0;
        for (const line of lines) {
          const [namePart, memPart] = line.split(',').map(s => s.trim());
          if (namePart) names.push(namePart);
          const mb = Number(memPart);
          if (Number.isFinite(mb)) totalMb += mb;
        }
        gpuName = names.length > 1 ? `${names.length}x ${names[0]}` : (names[0] || null);
        gpuVramGb = Math.round(totalMb / 1024);
      }
    }

    const archRaw = os.arch();
    const arch = archRaw === 'x64' ? 'x86_64' : archRaw;

    const snapshot: DetectedHardwareSnapshot = {
      targetId: 'local-chimera',
      mode: 'local',
      hostname: os.hostname(),
      osName: os.platform(),
      distroId,
      distroPretty,
      kernel: os.release(),
      arch,
      cpuModel,
      cpuCores,
      ramTotalGb,
      ramFreeGb,
      diskTotalGb,
      diskFreeGb,
      gpuName,
      gpuVramGb,
      hasDocker: Boolean(dockerVer),
      hasDockerCompose: Boolean(composeVer),
      pkgManager: detectPkgManager(distroId, idLike),
      uptimeHours: round1(os.uptime() / 3600),
      probedAt: new Date().toISOString(),
    };

    return res.json({ snapshot });
  } catch (err: any) {
    return res.status(500).json({ error: err?.message || 'Falha ao detectar hardware local' });
  }
});

const remoteConnSchema = z.object({
  targetId: z.string().max(120).optional(),
  host: z.string().min(1).max(255).regex(/^[a-zA-Z0-9._:-]+$/, 'Host inválido'),
  port: z.coerce.number().int().min(1).max(65535).default(22),
  username: z.string().min(1).max(120),
  password: z.string().max(1024).optional(),
  privateKey: z.string().max(32768).optional(),
});

// Constant read-only shell probe (zero user input interpolation)
const REMOTE_PROBE_SCRIPT = `
set +e
echo "HOSTNAME=$(hostname 2>/dev/null || echo remote)"
echo "ARCH=$(uname -m 2>/dev/null || echo x86_64)"
echo "KERNEL=$(uname -r 2>/dev/null || echo unknown)"
if [ -f /etc/os-release ]; then
  . /etc/os-release
  echo "DISTRO_ID=\${ID:-linux}"
  echo "DISTRO_LIKE=\${ID_LIKE:-}"
  echo "DISTRO_PRETTY=\${PRETTY_NAME:-Linux}"
else
  echo "DISTRO_ID=$(uname -s 2>/dev/null | tr '[:upper:]' '[:lower:]')"
  echo "DISTRO_LIKE="
  echo "DISTRO_PRETTY=$(uname -sr 2>/dev/null)"
fi
echo "CPU_CORES=$(nproc 2>/dev/null || grep -c ^processor /proc/cpuinfo 2>/dev/null || echo 1)"
echo "CPU_MODEL=$(awk -F: '/model name|Model/{gsub(/^[ \t]+/, "", $2); print $2; exit}' /proc/cpuinfo 2>/dev/null)"
echo "RAM_TOTAL_KB=$(awk '/MemTotal/{print $2}' /proc/meminfo 2>/dev/null || echo 0)"
echo "RAM_AVAIL_KB=$(awk '/MemAvailable/{print $2}' /proc/meminfo 2>/dev/null || echo 0)"
echo "DISK_LINE=$(df -Pk / 2>/dev/null | tail -n 1)"
echo "DOCKER_VER=$(docker --version 2>/dev/null || true)"
echo "COMPOSE_VER=$(docker compose version 2>/dev/null || true)"
echo "GPU_INFO=$(nvidia-smi --query-gpu=name,memory.total --format=csv,noheader,nounits 2>/dev/null | tr '\\n' ';' || true)"
echo "UPTIME_SEC=$(cut -d. -f1 /proc/uptime 2>/dev/null || echo 0)"
`.trim();

function runSshCommand(
  conn: z.infer<typeof remoteConnSchema>,
  command: string,
  timeoutMs = 15000
): Promise<{ stdout: string; stderr: string; exitCode: number }> {
  return new Promise((resolve, reject) => {
    const ssh = new SSHClient();
    let settled = false;
    const timer = setTimeout(() => {
      if (!settled) {
        settled = true;
        ssh.end();
        reject(new Error('Tempo esgotado na conexão SSH'));
      }
    }, timeoutMs);

    const finish = (err?: Error, result?: { stdout: string; stderr: string; exitCode: number }) => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      ssh.end();
      if (err) reject(err);
      else if (result) resolve(result);
    };

    ssh.on('ready', () => {
      ssh.exec(command, (execErr, stream) => {
        if (execErr) return finish(execErr);
        let stdout = '';
        let stderr = '';
        stream.on('data', (chunk: Buffer) => {
          if (stdout.length < 1024 * 1024) stdout += chunk.toString('utf8');
        });
        stream.stderr.on('data', (chunk: Buffer) => {
          if (stderr.length < 512 * 1024) stderr += chunk.toString('utf8');
        });
        stream.on('close', (code: number | null) => {
          finish(undefined, { stdout, stderr, exitCode: code ?? 0 });
        });
      });
    });

    ssh.on('error', (err) => {
      finish(err);
    });

    ssh.connect({
      host: conn.host,
      port: conn.port,
      username: conn.username,
      password: conn.password || undefined,
      privateKey: conn.privateKey || undefined,
      readyTimeout: 10000,
    });
  });
}

// 2. Remote SSH Hardware & Distro Probe
router.post('/infra/remote-hardware', async (req, res) => {
  const parsed = remoteConnSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: parsed.error.issues[0]?.message || 'Parâmetros SSH inválidos' });
  }
  const conn = parsed.data;
  if (!conn.password && !conn.privateKey) {
    return res.status(400).json({ error: 'Informe a senha ou chave privada SSH na sessão atual para sondar o servidor remoto.' });
  }

  try {
    const { stdout } = await runSshCommand(conn, REMOTE_PROBE_SCRIPT, 20000);
    const kv: Record<string, string> = {};
    for (const line of stdout.split('\n')) {
      const idx = line.indexOf('=');
      if (idx > 0) {
        kv[line.slice(0, idx).trim()] = line.slice(idx + 1).trim();
      }
    }

    const ramTotalKb = Number(kv.RAM_TOTAL_KB || 0);
    const ramAvailKb = Number(kv.RAM_AVAIL_KB || 0);
    const diskParts = (kv.DISK_LINE || '').trim().split(/\s+/);
    const diskTotalKb = diskParts.length >= 4 ? Number(diskParts[1]) : 0;
    const diskFreeKb = diskParts.length >= 4 ? Number(diskParts[3]) : 0;

    let gpuName: string | null = null;
    let gpuVramGb = 0;
    if (kv.GPU_INFO) {
      const entries = kv.GPU_INFO.split(';').map(s => s.trim()).filter(Boolean);
      if (entries.length > 0) {
        const names: string[] = [];
        let totalMb = 0;
        for (const e of entries) {
          const [namePart, memPart] = e.split(',').map(s => s.trim());
          if (namePart) names.push(namePart);
          const mb = Number(memPart);
          if (Number.isFinite(mb)) totalMb += mb;
        }
        gpuName = names.length > 1 ? `${names.length}x ${names[0]}` : (names[0] || null);
        gpuVramGb = Math.round(totalMb / 1024);
      }
    }

    const distroId = (kv.DISTRO_ID || 'linux').toLowerCase();
    const snapshot: DetectedHardwareSnapshot = {
      targetId: conn.targetId || `remote-${conn.host}`,
      mode: 'remote',
      hostname: kv.HOSTNAME || conn.host,
      osName: 'linux',
      distroId,
      distroPretty: kv.DISTRO_PRETTY || distroId,
      kernel: kv.KERNEL || 'unknown',
      arch: kv.ARCH || 'x86_64',
      cpuModel: kv.CPU_MODEL || `${kv.ARCH || 'x86_64'} CPU`,
      cpuCores: Math.max(1, Number(kv.CPU_CORES || 1)),
      ramTotalGb: round1(ramTotalKb / (1024 * 1024)),
      ramFreeGb: round1(ramAvailKb / (1024 * 1024)),
      diskTotalGb: Math.round(diskTotalKb / (1024 * 1024)),
      diskFreeGb: Math.round(diskFreeKb / (1024 * 1024)),
      gpuName,
      gpuVramGb,
      hasDocker: Boolean(kv.DOCKER_VER),
      hasDockerCompose: Boolean(kv.COMPOSE_VER),
      pkgManager: detectPkgManager(distroId, kv.DISTRO_LIKE || ''),
      uptimeHours: round1(Number(kv.UPTIME_SEC || 0) / 3600),
      probedAt: new Date().toISOString(),
    };

    return res.json({ snapshot });
  } catch (err: any) {
    return res.status(502).json({ error: `Falha SSH em ${conn.host}: ${err?.message || 'erro desconhecido'}` });
  }
});

// 3. Controlled Execution Engine (Local Chimera Host or Remote SSH Target)
const executeSchema = z.object({
  mode: z.enum(['local', 'remote']),
  command: z.string().min(1).max(16000),
  confirmed: z.literal(true),
  targetLabel: z.string().max(120).optional(),
  remote: remoteConnSchema.optional(),
});

router.post('/infra/execute', async (req, res) => {
  if (req.headers['x-chimera-confirm'] !== 'true') {
    return res.status(403).json({ error: 'Execução bloqueada: confirmação explícita do operador (X-Chimera-Confirm) é obrigatória.' });
  }

  const parsed = executeSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: parsed.error.issues[0]?.message || 'Payload de execução inválido' });
  }

  const { mode, command, targetLabel, remote } = parsed.data;
  const startedAt = Date.now();

  if (mode === 'local') {
    try {
      const { stdout, stderr } = await execFileAsync('/bin/sh', ['-lc', command], {
        timeout: 120000,
        maxBuffer: 2 * 1024 * 1024,
      });
      return res.json({
        success: true,
        exitCode: 0,
        stdout: stdout || '',
        stderr: stderr || '',
        durationMs: Date.now() - startedAt,
        targetLabel: targetLabel || 'Host Local da Quimera',
      });
    } catch (err: any) {
      return res.json({
        success: false,
        exitCode: typeof err?.code === 'number' ? err.code : 1,
        stdout: err?.stdout || '',
        stderr: err?.stderr || err?.message || 'Erro ao executar comando local',
        durationMs: Date.now() - startedAt,
        targetLabel: targetLabel || 'Host Local da Quimera',
      });
    }
  }

  if (!remote || (!remote.password && !remote.privateKey)) {
    return res.status(400).json({ error: 'Credenciais SSH da sessão necessárias para execução remota.' });
  }

  try {
    const result = await runSshCommand(remote, command, 120000);
    return res.json({
      success: result.exitCode === 0,
      exitCode: result.exitCode,
      stdout: result.stdout,
      stderr: result.stderr,
      durationMs: Date.now() - startedAt,
      targetLabel: targetLabel || remote.host,
    });
  } catch (err: any) {
    return res.status(502).json({
      success: false,
      exitCode: 1,
      stdout: '',
      stderr: err?.message || 'Erro na sessão SSH remota',
      durationMs: Date.now() - startedAt,
      targetLabel: targetLabel || remote.host,
    });
  }
});

// 4. SSRF-Safe Outbound Integrations (Telegram, Discord, Slack, HTTPS Webhook)
function isPrivateOrDisallowedIp(ip: string): boolean {
  if (net.isIPv4(ip)) {
    const parts = ip.split('.').map(Number);
    if (parts[0] === 127) return true; // loopback
    if (parts[0] === 10) return true; // RFC1918
    if (parts[0] === 172 && parts[1] >= 16 && parts[1] <= 31) return true; // RFC1918
    if (parts[0] === 192 && parts[1] === 168) return true; // RFC1918
    if (parts[0] === 169 && parts[1] === 254) return true; // Link-local / Cloud Metadata
    if (parts[0] === 0) return true;
    return false;
  }
  if (net.isIPv6(ip)) {
    const lower = ip.toLowerCase();
    if (lower === '::1' || lower === '::' || lower.startsWith('fc') || lower.startsWith('fd') || lower.startsWith('fe80')) {
      return true;
    }
    return false;
  }
  return true;
}

async function validateExternalHttpsUrl(rawUrl: string, allowedHosts?: string[]): Promise<URL> {
  const url = new URL(rawUrl);
  if (url.protocol !== 'https:') {
    throw new Error('Apenas URLs HTTPS são permitidas para integrações externas.');
  }
  const hostname = url.hostname.toLowerCase();
  if (hostname === 'localhost' || hostname.endsWith('.local') || hostname.endsWith('.internal')) {
    throw new Error('Hostname interno não permitido.');
  }
  if (allowedHosts && !allowedHosts.some(h => hostname === h || hostname.endsWith(`.${h}`))) {
    throw new Error(`Domínio não permitido para este canal (${hostname}).`);
  }
  if (net.isIP(hostname)) {
    if (isPrivateOrDisallowedIp(hostname)) {
      throw new Error('Endereços IP privados ou de metadados são bloqueados.');
    }
  } else {
    const records = await dns.lookup(hostname, { all: true });
    if (!records.length || records.some(r => isPrivateOrDisallowedIp(r.address))) {
      throw new Error('Destino resolve para endereço de rede privada bloqueado.');
    }
  }
  return url;
}

const notifySchema = z.object({
  channel: z.enum(['telegram', 'discord', 'slack', 'webhook']),
  text: z.string().min(1).max(3800),
  botToken: z.string().max(300).optional(),
  chatId: z.string().max(100).optional(),
  webhookUrl: z.string().max(1000).optional(),
});

router.post('/integrations/notify', async (req, res) => {
  const parsed = notifySchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: parsed.error.issues[0]?.message || 'Dados de notificação inválidos' });
  }
  const { channel, text, botToken, chatId, webhookUrl } = parsed.data;

  try {
    if (channel === 'telegram') {
      if (!botToken || !chatId) {
        return res.status(400).json({ error: 'Token do Bot e Chat ID são obrigatórios para Telegram.' });
      }
      if (!/^[0-9]+:[a-zA-Z0-9_-]{20,}$/.test(botToken.trim())) {
        return res.status(400).json({ error: 'Formato de Token de Bot do Telegram inválido.' });
      }
      const tgUrl = `https://api.telegram.org/bot${botToken.trim()}/sendMessage`;
      await axios.post(tgUrl, {
        chat_id: chatId.trim(),
        text,
      }, { timeout: 10000 });
      return res.json({ ok: true, channel: 'telegram' });
    }

    if (channel === 'discord') {
      if (!webhookUrl) return res.status(400).json({ error: 'Webhook URL do Discord é obrigatória.' });
      const validated = await validateExternalHttpsUrl(webhookUrl, ['discord.com', 'discordapp.com']);
      await axios.post(validated.toString(), {
        content: text.slice(0, 1950),
      }, { timeout: 10000 });
      return res.json({ ok: true, channel: 'discord' });
    }

    if (channel === 'slack') {
      if (!webhookUrl) return res.status(400).json({ error: 'Webhook URL do Slack é obrigatória.' });
      const validated = await validateExternalHttpsUrl(webhookUrl, ['hooks.slack.com']);
      await axios.post(validated.toString(), { text }, { timeout: 10000 });
      return res.json({ ok: true, channel: 'slack' });
    }

    if (!webhookUrl) return res.status(400).json({ error: 'URL HTTPS do Webhook é obrigatória.' });
    const validated = await validateExternalHttpsUrl(webhookUrl);
    await axios.post(validated.toString(), {
      source: 'chimera-advisor',
      timestamp: new Date().toISOString(),
      message: text,
    }, { timeout: 10000 });
    return res.json({ ok: true, channel: 'webhook' });
  } catch (err: any) {
    return res.status(400).json({ error: err?.response?.data?.description || err?.message || 'Erro ao enviar integração' });
  }
});

// 5. Optional Server-Side Gemini Advisor Proxy (uses process.env.GEMINI_API_KEY)
const geminiSchema = z.object({
  systemPrompt: z.string().max(12000),
  messages: z.array(z.object({
    role: z.enum(['user', 'assistant']),
    content: z.string().max(8000),
  })).min(1).max(20),
});

router.post('/advisor/gemini', async (req, res) => {
  if (!env.GEMINI_API_KEY) {
    return res.status(503).json({
      error: 'GEMINI_API_KEY não configurada no servidor (.env). Use o Cérebro Quimera Nativo ou conecte Ollama / llama.cpp.',
    });
  }

  const parsed = geminiSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: 'Requisição inválida para o Gemini Advisor.' });
  }

  try {
    const ai = new GoogleGenAI({ apiKey: env.GEMINI_API_KEY });
    const transcript = parsed.data.messages
      .map(m => `${m.role === 'user' ? 'Operador' : 'Advisor Quimera'}: ${m.content}`)
      .join('\n\n');

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `${parsed.data.systemPrompt}\n\n--- Histórico ---\n${transcript}\n\nResponda em Português de forma técnica, objetiva e acionável:`,
    });

    const text = response.text || 'Sem resposta gerada pelo Gemini.';
    return res.json({ reply: text, model: 'gemini-2.5-flash' });
  } catch (err: any) {
    return res.status(502).json({ error: err?.message || 'Erro ao consultar Gemini no servidor.' });
  }
});

export default router;
