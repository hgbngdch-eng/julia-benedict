import React, { createContext, useContext, useState, useRef, useCallback, useEffect } from 'react';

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

export interface ManagedServerProfile {
  id: string;
  name: string;
  mode: 'local' | 'remote';
  host: string;
  port: number;
  username: string;
  distroHint?: string;
  detectedHardware?: DetectedHardwareSnapshot;
}

export interface EphemeralSshCredentials {
  password?: string;
  privateKey?: string;
}

export interface ExecutionAuditResult {
  id: string;
  targetId: string;
  targetLabel: string;
  mode: 'local' | 'remote';
  command: string;
  success: boolean;
  exitCode: number;
  stdout: string;
  stderr: string;
  durationMs: number;
  executedAt: string;
}

export interface IntegrationChannelsConfig {
  discordWebhookUrl: string;
  slackWebhookUrl: string;
  customWebhookUrl: string;
  telegramChatId: string;
  mcpEndpointUrl: string;
}

export type VaultSector = 'stacks' | 'platforms' | 'agents' | 'llm' | 'osint' | 'distros' | 'bundles';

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

export interface VaultStatusSnapshot {
  chimeraInstallPath: string;
  vaultRoot: string;
  diskMountPoint: string;
  diskTotalGb: number;
  diskFreeGb: number;
  diskUsedByVaultGb: number;
  usedByVaultMb: number;
  headroomReserveGb: number;
  sectorStats: Record<string, { count: number; totalBytes: number }>;
  items: VaultItemRecord[];
}

export interface VaultDownloadPayload {
  itemId: string;
  itemName: string;
  sector: VaultSector;
  downloadUrl?: string;
  zipUrl?: string;
  repoUrl?: string;
  installCommand?: string;
  technologies?: string;
  hardwareMin?: string;
}

export interface VaultPushResult {
  success: boolean;
  remoteFilePath?: string;
  bytesTransferred?: number;
  exitCode: number;
  stdout: string;
  stderr: string;
  durationMs: number;
}

interface ServerFleetContextValue {
  servers: ManagedServerProfile[];
  activeServerId: string;
  setActiveServerId: (id: string) => void;
  probingServerId: string | null;
  addRemoteServer: (input: { name: string; host: string; port: number; username: string; distroHint?: string }, creds?: EphemeralSshCredentials) => string;
  removeRemoteServer: (id: string) => void;
  setSessionCredentials: (serverId: string, creds: EphemeralSshCredentials) => void;
  hasSessionCredentials: (serverId: string) => boolean;
  getSessionCredentials: (serverId: string) => EphemeralSshCredentials | undefined;
  probeLocalHardware: () => Promise<DetectedHardwareSnapshot>;
  probeRemoteHardware: (serverId: string, overrideCreds?: EphemeralSshCredentials) => Promise<DetectedHardwareSnapshot>;
  executeOnServer: (serverId: string, command: string, confirmed: boolean) => Promise<ExecutionAuditResult>;
  executionHistory: ExecutionAuditResult[];
  channels: IntegrationChannelsConfig;
  updateChannels: (patch: Partial<IntegrationChannelsConfig>) => void;
  telegramBotToken: string;
  setTelegramBotToken: (token: string) => void;
  dispatchIntegrationNotification: (channel: 'telegram' | 'discord' | 'slack' | 'webhook', text: string) => Promise<void>;
  vaultStatus: VaultStatusSnapshot | null;
  vaultLoading: boolean;
  downloadingItemId: string | null;
  pushingItemId: string | null;
  refreshVault: () => Promise<VaultStatusSnapshot | null>;
  configureVaultRoot: (vaultRoot: string) => Promise<void>;
  downloadToVault: (payload: VaultDownloadPayload) => Promise<VaultItemRecord>;
  pushVaultItemToRemote: (params: {
    itemId: string;
    serverId: string;
    remoteDir?: string;
    autoExtract?: boolean;
    postCommand?: string;
    confirmed: boolean;
  }) => Promise<VaultPushResult>;
  removeVaultItem: (itemId: string) => Promise<void>;
  getVaultItem: (itemId: string) => VaultItemRecord | undefined;
}

const LOCAL_HOST_PROFILE: ManagedServerProfile = {
  id: 'local-chimera',
  name: 'Host Local da Quimera',
  mode: 'local',
  host: 'localhost',
  port: 22,
  username: 'local',
  distroHint: 'Host Atual',
};

const STORAGE_SERVERS_KEY = 'chimera_server_fleet_v1';
const STORAGE_CHANNELS_KEY = 'chimera_integration_channels_v1';

const ServerFleetContext = createContext<ServerFleetContextValue | null>(null);

export const ServerFleetProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [servers, setServers] = useState<ManagedServerProfile[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_SERVERS_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          const remotes = parsed.filter((s: any) => s && s.id && s.mode === 'remote');
          const savedLocal = parsed.find((s: any) => s && s.id === 'local-chimera');
          return [
            savedLocal ? { ...LOCAL_HOST_PROFILE, detectedHardware: savedLocal.detectedHardware } : LOCAL_HOST_PROFILE,
            ...remotes,
          ];
        }
      }
    } catch {
      // Ignore parse errors
    }
    return [LOCAL_HOST_PROFILE];
  });

  const [activeServerId, setActiveServerId] = useState<string>('local-chimera');
  const [probingServerId, setProbingServerId] = useState<string | null>(null);
  const [executionHistory, setExecutionHistory] = useState<ExecutionAuditResult[]>([]);
  const [vaultStatus, setVaultStatus] = useState<VaultStatusSnapshot | null>(null);
  const [vaultLoading, setVaultLoading] = useState<boolean>(false);
  const [downloadingItemId, setDownloadingItemId] = useState<string | null>(null);
  const [pushingItemId, setPushingItemId] = useState<string | null>(null);

  // Strictly in-memory credential store (NEVER written to localStorage/sessionStorage)
  const credentialsRef = useRef<Map<string, EphemeralSshCredentials>>(new Map());
  const [, setCredVersion] = useState(0);

  // Telegram Bot Token strictly in-memory
  const [telegramBotToken, setTelegramBotToken] = useState<string>('');

  const [channels, setChannels] = useState<IntegrationChannelsConfig>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_CHANNELS_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        return {
          discordWebhookUrl: parsed.discordWebhookUrl || '',
          slackWebhookUrl: parsed.slackWebhookUrl || '',
          customWebhookUrl: parsed.customWebhookUrl || '',
          telegramChatId: parsed.telegramChatId || '',
          mcpEndpointUrl: parsed.mcpEndpointUrl || 'http://localhost:3100/mcp',
        };
      }
    } catch {
      // Ignore
    }
    return {
      discordWebhookUrl: '',
      slackWebhookUrl: '',
      customWebhookUrl: '',
      telegramChatId: '',
      mcpEndpointUrl: 'http://localhost:3100/mcp',
    };
  });

  useEffect(() => {
    try {
      // Persist only non-sensitive server profile metadata & detected hardware snapshots
      const sanitized = servers.map(s => ({
        id: s.id,
        name: s.name,
        mode: s.mode,
        host: s.host,
        port: s.port,
        username: s.username,
        distroHint: s.distroHint,
        detectedHardware: s.detectedHardware,
      }));
      localStorage.setItem(STORAGE_SERVERS_KEY, JSON.stringify(sanitized));
    } catch {
      // Ignore quota errors
    }
  }, [servers]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_CHANNELS_KEY, JSON.stringify(channels));
    } catch {
      // Ignore quota errors
    }
  }, [channels]);

  const updateChannels = useCallback((patch: Partial<IntegrationChannelsConfig>) => {
    setChannels(prev => ({ ...prev, ...patch }));
  }, []);

  const setSessionCredentials = useCallback((serverId: string, creds: EphemeralSshCredentials) => {
    credentialsRef.current.set(serverId, creds);
    setCredVersion(v => v + 1);
  }, []);

  const hasSessionCredentials = useCallback((serverId: string) => {
    const c = credentialsRef.current.get(serverId);
    return Boolean(c && (c.password || c.privateKey));
  }, []);

  const getSessionCredentials = useCallback((serverId: string) => {
    return credentialsRef.current.get(serverId);
  }, []);

  const addRemoteServer = useCallback((
    input: { name: string; host: string; port: number; username: string; distroHint?: string },
    creds?: EphemeralSshCredentials
  ) => {
    const id = `remote-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    const newServer: ManagedServerProfile = {
      id,
      name: input.name.trim() || input.host.trim(),
      mode: 'remote',
      host: input.host.trim(),
      port: Number(input.port) || 22,
      username: input.username.trim() || 'root',
      distroHint: input.distroHint?.trim() || undefined,
    };
    setServers(prev => [...prev, newServer]);
    if (creds && (creds.password || creds.privateKey)) {
      credentialsRef.current.set(id, creds);
      setCredVersion(v => v + 1);
    }
    setActiveServerId(id);
    return id;
  }, []);

  const removeRemoteServer = useCallback((id: string) => {
    if (id === 'local-chimera') return;
    credentialsRef.current.delete(id);
    setServers(prev => prev.filter(s => s.id !== id));
    setActiveServerId(prevId => (prevId === id ? 'local-chimera' : prevId));
  }, []);

  const probeLocalHardware = useCallback(async (): Promise<DetectedHardwareSnapshot> => {
    setProbingServerId('local-chimera');
    try {
      const res = await fetch('/api/infra/local-hardware');
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Erro ao detectar hardware local');
      const snapshot: DetectedHardwareSnapshot = data.snapshot;
      setServers(prev => prev.map(s => (s.id === 'local-chimera' ? { ...s, detectedHardware: snapshot } : s)));
      return snapshot;
    } finally {
      setProbingServerId(null);
    }
  }, []);

  const probeRemoteHardware = useCallback(async (
    serverId: string,
    overrideCreds?: EphemeralSshCredentials
  ): Promise<DetectedHardwareSnapshot> => {
    const target = servers.find(s => s.id === serverId);
    if (!target || target.mode !== 'remote') {
      throw new Error('Servidor remoto não encontrado.');
    }
    const creds = overrideCreds || credentialsRef.current.get(serverId);
    if (!creds || (!creds.password && !creds.privateKey)) {
      throw new Error(`Informe a senha ou chave SSH da sessão para sondar "${target.name}".`);
    }
    if (overrideCreds) {
      credentialsRef.current.set(serverId, overrideCreds);
      setCredVersion(v => v + 1);
    }

    setProbingServerId(serverId);
    try {
      const res = await fetch('/api/infra/remote-hardware', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          targetId: target.id,
          host: target.host,
          port: target.port,
          username: target.username,
          password: creds.password,
          privateKey: creds.privateKey,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Falha ao sondar servidor remoto');
      const snapshot: DetectedHardwareSnapshot = data.snapshot;
      setServers(prev => prev.map(s => (
        s.id === serverId
          ? { ...s, distroHint: snapshot.distroPretty, detectedHardware: snapshot }
          : s
      )));
      return snapshot;
    } finally {
      setProbingServerId(null);
    }
  }, [servers]);

  const executeOnServer = useCallback(async (
    serverId: string,
    command: string,
    confirmed: boolean
  ): Promise<ExecutionAuditResult> => {
    if (!confirmed) {
      throw new Error('Confirmação explícita do operador é obrigatória para executar no servidor.');
    }
    const target = servers.find(s => s.id === serverId) || LOCAL_HOST_PROFILE;
    const creds = target.mode === 'remote' ? credentialsRef.current.get(serverId) : undefined;
    if (target.mode === 'remote' && (!creds || (!creds.password && !creds.privateKey))) {
      throw new Error(`Informe as credenciais SSH de "${target.name}" antes de executar.`);
    }

    const res = await fetch('/api/infra/execute', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Chimera-Confirm': 'true',
      },
      body: JSON.stringify({
        mode: target.mode,
        command,
        confirmed: true,
        targetLabel: target.name,
        remote: target.mode === 'remote' ? {
          targetId: target.id,
          host: target.host,
          port: target.port,
          username: target.username,
          password: creds?.password,
          privateKey: creds?.privateKey,
        } : undefined,
      }),
    });

    const data = await res.json();
    if (!res.ok) {
      throw new Error(data.error || 'Falha na execução');
    }

    const audit: ExecutionAuditResult = {
      id: `exec-${Date.now()}`,
      targetId: target.id,
      targetLabel: data.targetLabel || target.name,
      mode: target.mode,
      command,
      success: Boolean(data.success),
      exitCode: Number(data.exitCode ?? 1),
      stdout: data.stdout || '',
      stderr: data.stderr || '',
      durationMs: Number(data.durationMs || 0),
      executedAt: new Date().toISOString(),
    };
    setExecutionHistory(prev => [audit, ...prev].slice(0, 25));
    return audit;
  }, [servers]);

  const dispatchIntegrationNotification = useCallback(async (
    channel: 'telegram' | 'discord' | 'slack' | 'webhook',
    text: string
  ) => {
    const payload: Record<string, string> = { channel, text };
    if (channel === 'telegram') {
      payload.botToken = telegramBotToken;
      payload.chatId = channels.telegramChatId;
    } else if (channel === 'discord') {
      payload.webhookUrl = channels.discordWebhookUrl;
    } else if (channel === 'slack') {
      payload.webhookUrl = channels.slackWebhookUrl;
    } else {
      payload.webhookUrl = channels.customWebhookUrl;
    }

    const res = await fetch('/api/integrations/notify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    const data = await res.json();
    if (!res.ok) {
      throw new Error(data.error || `Falha ao enviar para ${channel}`);
    }
  }, [channels, telegramBotToken]);

  const refreshVault = useCallback(async (): Promise<VaultStatusSnapshot | null> => {
    setVaultLoading(true);
    try {
      const res = await fetch('/api/vault/status');
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Erro ao carregar Cofre Quimera');
      setVaultStatus(data);
      return data;
    } catch {
      return null;
    } finally {
      setVaultLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshVault();
  }, [refreshVault]);

  const configureVaultRoot = useCallback(async (vaultRoot: string) => {
    const res = await fetch('/api/vault/config', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ vaultRoot }),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Erro ao configurar pasta do cofre');
    await refreshVault();
  }, [refreshVault]);

  const downloadToVault = useCallback(async (payload: VaultDownloadPayload): Promise<VaultItemRecord> => {
    setDownloadingItemId(payload.itemId);
    try {
      const res = await fetch('/api/vault/download', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Falha ao baixar para o Cofre Quimera');
      await refreshVault();
      return data.item;
    } finally {
      setDownloadingItemId(null);
    }
  }, [refreshVault]);

  const pushVaultItemToRemote = useCallback(async (params: {
    itemId: string;
    serverId: string;
    remoteDir?: string;
    autoExtract?: boolean;
    postCommand?: string;
    confirmed: boolean;
  }): Promise<VaultPushResult> => {
    if (!params.confirmed) {
      throw new Error('Confirmação explícita é obrigatória para enviar arquivos do cofre.');
    }
    const target = servers.find(s => s.id === params.serverId);
    if (!target || target.mode !== 'remote') {
      throw new Error('Selecione um servidor remoto SSH válido para envio SFTP.');
    }
    const creds = credentialsRef.current.get(params.serverId);
    if (!creds || (!creds.password && !creds.privateKey)) {
      throw new Error(`Informe as credenciais SSH de "${target.name}" na sessão antes do envio.`);
    }

    setPushingItemId(params.itemId);
    try {
      const res = await fetch('/api/vault/push-remote', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-Chimera-Confirm': 'true',
        },
        body: JSON.stringify({
          itemId: params.itemId,
          confirmed: true,
          remoteDir: params.remoteDir || '/opt/chimera-vault',
          autoExtract: params.autoExtract ?? true,
          postCommand: params.postCommand,
          remote: {
            host: target.host,
            port: target.port,
            username: target.username,
            password: creds.password,
            privateKey: creds.privateKey,
          },
        }),
      });
      const data = await res.json();
      if (!res.ok && !data.stderr) {
        throw new Error(data.error || 'Falha ao transferir pacote via SFTP');
      }
      return data;
    } finally {
      setPushingItemId(null);
    }
  }, [servers]);

  const removeVaultItem = useCallback(async (itemId: string) => {
    const res = await fetch(`/api/vault/items/${encodeURIComponent(itemId)}`, {
      method: 'DELETE',
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Erro ao remover item');
    await refreshVault();
  }, [refreshVault]);

  const getVaultItem = useCallback((itemId: string): VaultItemRecord | undefined => {
    return vaultStatus?.items.find(i => i.itemId === itemId && i.existsOnDisk !== false);
  }, [vaultStatus]);

  return (
    <ServerFleetContext.Provider
      value={{
        servers,
        activeServerId,
        setActiveServerId,
        probingServerId,
        addRemoteServer,
        removeRemoteServer,
        setSessionCredentials,
        hasSessionCredentials,
        getSessionCredentials,
        probeLocalHardware,
        probeRemoteHardware,
        executeOnServer,
        executionHistory,
        channels,
        updateChannels,
        telegramBotToken,
        setTelegramBotToken,
        dispatchIntegrationNotification,
        vaultStatus,
        vaultLoading,
        downloadingItemId,
        pushingItemId,
        refreshVault,
        configureVaultRoot,
        downloadToVault,
        pushVaultItemToRemote,
        removeVaultItem,
        getVaultItem,
      }}
    >
      {children}
    </ServerFleetContext.Provider>
  );
};

export function useServerFleet() {
  const ctx = useContext(ServerFleetContext);
  if (!ctx) {
    throw new Error('useServerFleet must be used inside ServerFleetProvider');
  }
  return ctx;
}
