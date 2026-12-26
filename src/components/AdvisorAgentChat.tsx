import React, { useState, useMemo, useRef, useEffect } from 'react';
import {
  Bot,
  Send,
  Server,
  Terminal as TerminalIcon,
  Plug,
  Cpu,
  HardDrive,
  Plus,
  Trash2,
  RefreshCw,
  CheckCircle2,
  AlertTriangle,
  Play,
  ShieldCheck,
  Loader2,
  Gauge,
  Bell,
  KeyRound,
  Copy,
  Check,
  Sparkles,
  Brain,
  Wrench,
  Radio,
  Share2,
  X,
  Download,
  UploadCloud,
  PackageCheck,
  Database
} from 'lucide-react';
import { PLATFORMS, WHITE_LABEL_PLATFORMS, LLM_PLATFORMS, STACK_PLATFORMS } from '../data';
import { VIRTUALIZATION_PLATFORMS } from '../virtualizationData';
import { DISTRO_PLATFORMS } from '../distroData';
import { AI_OS_PLATFORMS } from '../aiOsData';
import { APP_HOSTS_PLATFORMS } from '../appHostsData';
import { AGENT_PLATFORMS } from '../agentsData';
import { OSINT_PLATFORMS } from '../osintData';
import { ALL_DEV_STACKS, DevStack } from '../devStackData';
import { Platform } from '../types';
import { parseHardwareString } from '../lib/utils';
import {
  useServerFleet,
  ManagedServerProfile,
  DetectedHardwareSnapshot,
  ExecutionAuditResult,
  VaultSector,
  VaultDownloadPayload,
} from './ServerFleetContext';
import { useToast } from './Toast';

type AgentBrainMode = 'chimera-native' | 'gemini-server' | 'local-llm';

interface PendingActionPlan {
  id: string;
  title: string;
  catalogItemId?: string;
  catalogItemName?: string;
  catalogSector?: VaultSector;
  vaultDownloadPayload?: VaultDownloadPayload;
  serverId: string;
  targetLabel: string;
  mode: 'local' | 'remote';
  distroLabel: string;
  command: string;
  status: 'pending' | 'running' | 'success' | 'error';
  result?: ExecutionAuditResult;
}

interface AgentChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  brainLabel: string;
  timestamp: string;
  actionPlan?: PendingActionPlan;
}

interface AdvisorAgentChatProps {
  blueprintSummaryText?: string;
  totalCatalogSize: number;
  llmEndpoint: string;
  llmModel: string;
  llmToken: string;
  onOpenLlmConfig: () => void;
}

function normText(v: string): string {
  return v.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
}

function buildDistroBootstrap(pkgManager: DetectedHardwareSnapshot['pkgManager'] | string): string {
  switch (pkgManager) {
    case 'apt':
      return `# Base Debian/Ubuntu: prepara curl, git e Docker se ausente\nsudo apt-get update -qq && sudo apt-get install -y curl git ca-certificates\nif ! command -v docker >/dev/null 2>&1; then curl -fsSL https://get.docker.com | sudo sh; fi`;
    case 'dnf':
      return `# Base Fedora/RHEL: prepara curl, git e Docker/Podman\nsudo dnf install -y curl git ca-certificates\nif ! command -v docker >/dev/null 2>&1; then sudo dnf install -y docker docker-compose-plugin || curl -fsSL https://get.docker.com | sudo sh; fi`;
    case 'apk':
      return `# Base Alpine Linux: prepara curl, git e Docker\nsudo apk add --no-cache curl git ca-certificates docker docker-cli-compose`;
    case 'pacman':
      return `# Base Arch Linux: prepara curl, git e Docker\nsudo pacman -Sy --noconfirm --needed curl git docker docker-compose`;
    case 'zypper':
      return `# Base openSUSE: prepara curl, git e Docker\nsudo zypper install -y curl git docker docker-compose`;
    default:
      return `# Verificação genérica Linux\ncommand -v curl >/dev/null && command -v docker >/dev/null || echo "Aviso: instale curl e docker conforme sua distro"`;
  }
}

function inferPkgManagerFromPrompt(prompt: string, server?: ManagedServerProfile): DetectedHardwareSnapshot['pkgManager'] {
  const n = normText(prompt + ' ' + (server?.distroHint || ''));
  if (server?.detectedHardware?.pkgManager && server.detectedHardware.pkgManager !== 'unknown') {
    return server.detectedHardware.pkgManager;
  }
  if (/(ubuntu|debian|proxmox|kali|pop|mint)/.test(n)) return 'apt';
  if (/(fedora|rhel|centos|rocky|alma)/.test(n)) return 'dnf';
  if (/(alpine)/.test(n)) return 'apk';
  if (/(arch|cachy|manjaro)/.test(n)) return 'pacman';
  if (/(suse|opensuse)/.test(n)) return 'zypper';
  return 'apt';
}

function buildDeployScriptForItem(
  item: { name: string; id: string; githubUrl?: string; technologies?: string; deployCommand?: string; kind: 'platform' | 'devstack' },
  pkgManager: DetectedHardwareSnapshot['pkgManager']
): string {
  const bootstrap = buildDistroBootstrap(pkgManager);
  const idLow = item.id.toLowerCase();
  const slug = idLow.replace(/[^a-z0-9_-]/g, '-');

  if (idLow.includes('ollama')) {
    return `${bootstrap}\n\n# Implantar Ollama\ncurl -fsSL https://ollama.com/install.sh | sh\nollama --version`;
  }
  if (idLow.includes('open-webui') || idLow.includes('openwebui')) {
    return `${bootstrap}\n\n# Implantar Open WebUI via Docker\nsudo docker volume create open-webui || true\nsudo docker rm -f open-webui 2>/dev/null || true\nsudo docker run -d -p 3001:8080 --add-host=host.docker.internal:host-gateway -v open-webui:/app/backend/data --name open-webui --restart always ghcr.io/open-webui/open-webui:main\nsudo docker ps --filter name=open-webui`;
  }
  if (idLow.includes('coolify')) {
    return `${bootstrap}\n\n# Implantar Coolify PaaS\ncurl -fsSL https://cdn.coollabs.io/coolify/install.sh | sudo bash`;
  }
  if (idLow.includes('dokploy')) {
    return `${bootstrap}\n\n# Implantar Dokploy\ncurl -sSL https://dokploy.com/install.sh | sudo sh`;
  }
  if (idLow.includes('portainer')) {
    return `${bootstrap}\n\n# Implantar Portainer CE\nsudo docker volume create portainer_data || true\nsudo docker rm -f portainer 2>/dev/null || true\nsudo docker run -d -p 9443:9443 --name portainer --restart=always -v /var/run/docker.sock:/var/run/docker.sock -v portainer_data:/data portainer/portainer-ce:latest`;
  }
  if (idLow.includes('anythingllm')) {
    return `${bootstrap}\n\n# Implantar AnythingLLM\nsudo mkdir -p /opt/anythingllm-storage\nsudo docker rm -f anythingllm 2>/dev/null || true\nsudo docker run -d -p 3002:3001 --name anythingllm --restart always -v /opt/anythingllm-storage:/app/server/storage -e STORAGE_DIR=/app/server/storage mintplexlabs/anythingllm:latest`;
  }
  if (idLow.includes('librechat')) {
    return `${bootstrap}\n\n# Preparar LibreChat\nsudo mkdir -p /opt/chimera-stacks/librechat && cd /opt/chimera-stacks/librechat\nif [ ! -d .git ]; then sudo git clone https://github.com/danny-avila/LibreChat.git .; fi\nsudo cp -n .env.example .env && sudo docker compose up -d`;
  }
  if (idLow.includes('n8n')) {
    return `${bootstrap}\n\n# Implantar n8n Automation\nsudo docker volume create n8n_data || true\nsudo docker rm -f n8n 2>/dev/null || true\nsudo docker run -d --name n8n -p 5678:5678 -v n8n_data:/home/node/.n8n --restart always docker.n8n.io/n8nio/n8n`;
  }
  if (idLow.includes('bbot')) {
    return `${bootstrap}\n\n# Instalar BBOT (OSINT autorizado em laboratório)\nif command -v pipx >/dev/null 2>&1; then pipx install bbot; else python3 -m pip install --user bbot; fi\nbbot --help | head -n 5`;
  }
  if (item.deployCommand) {
    return `${bootstrap}\n\n# Implantação ${item.name}\n${item.deployCommand}`;
  }
  if (item.githubUrl && item.githubUrl.includes('github.com')) {
    return `${bootstrap}\n\n# Clonar e preparar ${item.name}\nsudo mkdir -p /opt/chimera-stacks/${slug} && cd /opt/chimera-stacks/${slug}\nif [ ! -d .git ]; then sudo git clone --depth 1 "${item.githubUrl}" .; fi\nls -la && if [ -f docker-compose.yml ] || [ -f compose.yml ]; then sudo docker compose up -d; else echo "Repositório clonado em /opt/chimera-stacks/${slug}. Consulte README para o comando de start."; fi`;
  }
  return `${bootstrap}\n\n# Preparar ambiente base para ${item.name}\nsudo mkdir -p /opt/chimera-stacks/${slug} && cd /opt/chimera-stacks/${slug}\necho "Workspace criado em /opt/chimera-stacks/${slug} (${item.technologies || 'Stack'})"`;
}

export const AdvisorAgentChat: React.FC<AdvisorAgentChatProps> = ({
  blueprintSummaryText,
  totalCatalogSize,
  llmEndpoint,
  llmModel,
  llmToken,
  onOpenLlmConfig,
}) => {
  const {
    servers,
    activeServerId,
    setActiveServerId,
    probingServerId,
    addRemoteServer,
    removeRemoteServer,
    setSessionCredentials,
    hasSessionCredentials,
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
    downloadingItemId,
    pushingItemId,
    downloadToVault,
    pushVaultItemToRemote,
    getVaultItem,
  } = useServerFleet();

  const { showToast } = useToast();

  const [brainMode, setBrainMode] = useState<AgentBrainMode>('chimera-native');
  const [input, setInput] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [showAddServer, setShowAddServer] = useState(false);
  const [showIntegrations, setShowIntegrations] = useState(false);
  const [credModalServerId, setCredModalServerId] = useState<string | null>(null);
  const [credPassword, setCredPassword] = useState('');
  const [credPrivateKey, setCredPrivateKey] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [testingChannel, setTestingChannel] = useState<string | null>(null);

  // Add server form state
  const [newSrvName, setNewSrvName] = useState('');
  const [newSrvHost, setNewSrvHost] = useState('');
  const [newSrvPort, setNewSrvPort] = useState('22');
  const [newSrvUser, setNewSrvUser] = useState('root');
  const [newSrvDistro, setNewSrvDistro] = useState('Ubuntu 24.04 LTS');
  const [newSrvPass, setNewSrvPass] = useState('');

  const [messages, setMessages] = useState<AgentChatMessage[]>([
    {
      id: 'welcome',
      role: 'assistant',
      brainLabel: 'Agente Orquestrador Quimera',
      timestamp: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }),
      content: `Olá! Sou o **Agente Orquestrador conectado ao Advisor da Quimera** (${totalCatalogSize} ferramentas, distros, agentes e stacks indexadas).\n\nPosso:\n1. **Detectar hardware** deste servidor da Quimera ou de qualquer **servidor remoto via SSH** e fazer o balanço para o Hardware Hub.\n2. **Implantar stacks, agentes AI, motores LLM ou ferramentas** localmente ou em servidores Linux remotos (adaptando apt/dnf/apk/pacman/Docker), sempre aguardando sua **aprovação explícita**.\n3. **Integrar canais** (Telegram, Discord, Slack, Webhooks/n8n, MCP, Gemini Server API, Ollama e llama.cpp).`,
    },
  ]);

  const chatEndRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const unifiedCatalog = useMemo(() => {
    const allPlatforms: Platform[] = [
      ...PLATFORMS,
      ...WHITE_LABEL_PLATFORMS,
      ...LLM_PLATFORMS,
      ...STACK_PLATFORMS,
      ...VIRTUALIZATION_PLATFORMS,
      ...DISTRO_PLATFORMS,
      ...AI_OS_PLATFORMS,
      ...APP_HOSTS_PLATFORMS,
      ...AGENT_PLATFORMS,
      ...OSINT_PLATFORMS,
    ];
    const seen = new Set<string>();
    const dedupPlatforms = allPlatforms.filter(p => {
      if (seen.has(p.id)) return false;
      seen.add(p.id);
      return true;
    });
    return {
      platforms: dedupPlatforms,
      devStacks: ALL_DEV_STACKS,
    };
  }, []);

  const activeServer = useMemo(
    () => servers.find(s => s.id === activeServerId) || servers[0],
    [servers, activeServerId]
  );

  const findCatalogMatches = (query: string) => {
    const nq = normText(query);
    const words = nq.split(/[^a-z0-9+.#-]+/).filter(w => w.length >= 3);

    const scoredPlatforms = unifiedCatalog.platforms
      .map(p => {
        const nameNorm = normText(p.name);
        const idNorm = normText(p.id);
        let score = 0;
        if (nq.includes(nameNorm) || nq.includes(idNorm)) score += 100;
        for (const w of words) {
          if (nameNorm.includes(w)) score += 30;
          else if (normText(p.focus).includes(w)) score += 10;
          else if (normText(p.subcategories.join(' ')).includes(w)) score += 8;
        }
        return { kind: 'platform' as const, item: p, score };
      })
      .filter(x => x.score >= 25)
      .sort((a, b) => b.score - a.score);

    const scoredStacks = unifiedCatalog.devStacks
      .map(s => {
        const nameNorm = normText(s.name);
        let score = 0;
        if (nq.includes(nameNorm)) score += 95;
        for (const w of words) {
          if (nameNorm.includes(w)) score += 28;
          else if (normText(s.technologies).includes(w)) score += 14;
          else if (normText(s.applicabilities).includes(w)) score += 8;
        }
        return { kind: 'devstack' as const, item: s, score };
      })
      .filter(x => x.score >= 25)
      .sort((a, b) => b.score - a.score);

    return {
      topPlatform: scoredPlatforms[0]?.item || null,
      topStack: scoredStacks[0]?.item || null,
      bestOverall:
        (scoredPlatforms[0]?.score || 0) >= (scoredStacks[0]?.score || 0)
          ? scoredPlatforms[0]
          : scoredStacks[0],
    };
  };

  const evaluateHardwareBalance = (snap: DetectedHardwareSnapshot | undefined, targetPlatform?: Platform | null) => {
    if (!snap) {
      return 'Hardware deste servidor ainda não foi sondado. Clique em "Sondar Hardware" acima para medir CPU, RAM, Disco, GPU e Distro em tempo real.';
    }
    if (!targetPlatform) {
      return `Host **${snap.hostname}** (${snap.distroPretty}, ${snap.arch}): ${snap.cpuCores} vCPUs (${snap.cpuModel}), **${snap.ramTotalGb} GB RAM** (${snap.ramFreeGb} GB livres), **${snap.diskFreeGb}/${snap.diskTotalGb} GB disco**, Docker: ${snap.hasDocker ? 'Pronto' : 'Não detectado'}${snap.gpuName ? `, GPU: ${snap.gpuName} (${snap.gpuVramGb} GB VRAM)` : ''}.`;
    }
    const minReq = parseHardwareString(targetPlatform.hardwareMin);
    const recReq = parseHardwareString(targetPlatform.hardwareRec);
    const ramOk = snap.ramTotalGb >= minReq.ram;
    const ramRecOk = snap.ramTotalGb >= recReq.ram;
    const cpuOk = snap.cpuCores >= minReq.cpuCores;
    const diskOk = snap.diskFreeGb === 0 || snap.diskFreeGb >= minReq.storage;

    const status = ramRecOk && cpuOk && diskOk
      ? 'FOLGA RECOMENDADA'
      : ramOk && cpuOk && diskOk
        ? 'COMPATÍVEL (MÍNIMO)'
        : 'GARGALO DETECTADO';

    return `Balanço para **${targetPlatform.name}** em **${snap.hostname}**: **${status}** — RAM ${snap.ramTotalGb} GB (mín ${minReq.ram} GB / rec ${recReq.ram} GB) • CPU ${snap.cpuCores} cores (mín ${minReq.cpuCores}) • Disco livre ${snap.diskFreeGb} GB (mín ${minReq.storage} GB) • Docker ${snap.hasDocker ? 'Ativo' : 'Requer instalação'}.`;
  };

  const resolveTargetServerFromPrompt = (prompt: string): ManagedServerProfile => {
    const nq = normText(prompt);
    if (/(local|neste servidor|proprio servidor|aqui|host da quimera|onde esta instalada)/.test(nq)) {
      return servers.find(s => s.id === 'local-chimera') || activeServer;
    }
    for (const s of servers) {
      if (nq.includes(normText(s.name)) || nq.includes(normText(s.host))) {
        return s;
      }
    }
    if (/(remoto|outro servidor|ssh|vps)/.test(nq)) {
      const firstRemote = servers.find(s => s.mode === 'remote');
      if (firstRemote) return firstRemote;
    }
    return activeServer;
  };

  const handleProbeServer = async (srvId: string) => {
    const srv = servers.find(s => s.id === srvId);
    if (!srv) return;
    try {
      if (srv.mode === 'local') {
        const snap = await probeLocalHardware();
        showToast('Host Local Detectado', `${snap.distroPretty} • ${snap.cpuCores} cores • ${snap.ramTotalGb}GB RAM`, 'success');
      } else {
        if (!hasSessionCredentials(srv.id)) {
          setCredModalServerId(srv.id);
          return;
        }
        const snap = await probeRemoteHardware(srv.id);
        showToast('Servidor Remoto Sondado', `${snap.hostname} (${snap.distroPretty}) • ${snap.ramTotalGb}GB RAM`, 'success');
      }
    } catch (err: any) {
      showToast('Falha na Detecção', err?.message || 'Não foi possível sondar o servidor.', 'error');
    }
  };

  const handleAddServerSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSrvHost.trim() || !newSrvUser.trim()) return;
    const id = addRemoteServer(
      {
        name: newSrvName.trim() || newSrvHost.trim(),
        host: newSrvHost.trim(),
        port: parseInt(newSrvPort) || 22,
        username: newSrvUser.trim(),
        distroHint: newSrvDistro.trim(),
      },
      newSrvPass ? { password: newSrvPass } : undefined
    );
    setShowAddServer(false);
    setNewSrvName('');
    setNewSrvHost('');
    setNewSrvPass('');
    showToast('Servidor Adicionado', 'Perfil remoto salvo no inventário (senha mantida apenas na sessão).', 'success');
    if (newSrvPass) {
      try {
        await probeRemoteHardware(id, { password: newSrvPass });
        showToast('Hardware Remoto Detectado', 'Especificações sincronizadas com o Hardware Hub.', 'success');
      } catch (err: any) {
        showToast('Aviso na Sonda Inicial', err?.message || 'Conecte via SSH quando estiver acessível.', 'info');
      }
    }
  };

  const handleSaveSessionCreds = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!credModalServerId) return;
    const creds = {
      password: credPassword || undefined,
      privateKey: credPrivateKey || undefined,
    };
    setSessionCredentials(credModalServerId, creds);
    const idToProbe = credModalServerId;
    setCredModalServerId(null);
    setCredPassword('');
    setCredPrivateKey('');
    try {
      const snap = await probeRemoteHardware(idToProbe, creds);
      showToast('SSH Autenticado & Sondado', `${snap.hostname} • ${snap.distroPretty} • ${snap.ramTotalGb}GB RAM`, 'success');
    } catch (err: any) {
      showToast('Credenciais salvas na sessão', `Aviso da sonda: ${err?.message || 'verifique o host'}`, 'info');
    }
  };

  const buildFleetContextPrompt = () => {
    const fleetSummary = servers.map(s => {
      const hw = s.detectedHardware;
      return hw
        ? `- ${s.name} [${s.mode}] (${s.host}): ${hw.distroPretty} (${hw.pkgManager}), ${hw.cpuCores} vCPUs, ${hw.ramTotalGb}GB RAM (${hw.ramFreeGb}GB livre), ${hw.diskFreeGb}GB disco livre, Docker=${hw.hasDocker}, GPU=${hw.gpuName || 'Nenhuma'}`
        : `- ${s.name} [${s.mode}] (${s.host}:${s.port}, user=${s.username}, distro=${s.distroHint || 'não sondado'})`;
    }).join('\n');

    const vaultSummary = vaultStatus
      ? `Local de Instalação Quimera: ${vaultStatus.chimeraInstallPath}\nCofre Offline (HD): ${vaultStatus.vaultRoot} (${vaultStatus.diskFreeGb} GB livres / ${vaultStatus.diskTotalGb} GB total; ${vaultStatus.items.length} pacotes em banco local: ${vaultStatus.items.slice(0, 12).map(i => `${i.itemName} [${i.sector}]`).join(', ') || 'nenhum ainda'})`
      : 'Cofre Offline: verificando armazenamento...';

    return `Você é o Agente Orquestrador Oficial da Quimera Host Hub (${totalCatalogSize} itens indexados).
Autoconsciência de Armazenamento:
${vaultSummary}

Inventário de Servidores Conhecido:
${fleetSummary}

${blueprintSummaryText ? `Blueprint Arquitetural Atual:\n${blueprintSummaryText}` : ''}

Quando o operador pedir implantação, se o pacote já constar no Cofre Offline da Quimera, informe que está disponível no HD local para envio direto via SFTP + SSH sem depender de links externos. Nunca invente credenciais.`;
  };

  const inferSector = (item: Platform): VaultSector => {
    if (AGENT_PLATFORMS.some(a => a.id === item.id)) return 'agents';
    if (LLM_PLATFORMS.some(l => l.id === item.id)) return 'llm';
    if (OSINT_PLATFORMS.some(o => o.id === item.id)) return 'osint';
    if (DISTRO_PLATFORMS.some(d => d.id === item.id) || AI_OS_PLATFORMS.some(a => a.id === item.id)) return 'distros';
    return 'platforms';
  };

  const handleSendMessage = async (customText?: string) => {
    const text = (customText ?? input).trim();
    if (!text || isSending) return;
    if (!customText) setInput('');

    const userMsg: AgentChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      brainLabel: 'Operador',
      timestamp: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }),
      content: text,
    };
    setMessages(prev => [...prev, userMsg]);
    setIsSending(true);

    const targetServer = resolveTargetServerFromPrompt(text);
    setActiveServerId(targetServer.id);
    const nq = normText(text);
    const isDeployIntent = /(implante|instale|deploy|subir|suba|configure|execute|rodar|inicie|provisione|aplique|aplicar)/.test(nq);
    const isHardwareIntent = /(detect|sond|hardware|balanco|compar|recurso|memoria|ram|vram|cpu)/.test(nq);
    const isVaultIntent = /(cofre|baix|download|armazen|espelh|hd|1tb|1ter|offline|o que ja tenho)/.test(nq);

    try {
      let freshSnapshot = targetServer.detectedHardware;
      if (isHardwareIntent && (targetServer.mode === 'local' || hasSessionCredentials(targetServer.id))) {
        try {
          freshSnapshot = targetServer.mode === 'local'
            ? await probeLocalHardware()
            : await probeRemoteHardware(targetServer.id);
        } catch {
          // Non-fatal
        }
      }

      const matches = findCatalogMatches(text);
      const matchedCatalog = matches.bestOverall;
      const pkgManager = inferPkgManagerFromPrompt(text, targetServer);
      const distroLabel = freshSnapshot?.distroPretty || targetServer.distroHint || `Linux (${pkgManager})`;

      let vaultItemMatch = matchedCatalog ? getVaultItem(matchedCatalog.item.id) : undefined;
      let actionPlan: PendingActionPlan | undefined;

      const resolvedVaultPayload: VaultDownloadPayload | undefined = matchedCatalog
        ? matchedCatalog.kind === 'platform'
          ? {
              itemId: matchedCatalog.item.id,
              itemName: matchedCatalog.item.name,
              sector: inferSector(matchedCatalog.item),
              downloadUrl: matchedCatalog.item.downloadUrl,
              zipUrl: matchedCatalog.item.zipUrl,
              repoUrl: matchedCatalog.item.repoUrl,
              installCommand: matchedCatalog.item.installCommand,
              technologies: matchedCatalog.item.subcategories.join(', '),
              hardwareMin: matchedCatalog.item.hardwareMin,
            }
          : {
              itemId: matchedCatalog.item.id,
              itemName: matchedCatalog.item.name,
              sector: 'stacks',
              downloadUrl: matchedCatalog.item.downloadUrl,
              repoUrl: matchedCatalog.item.githubUrl,
              installCommand: matchedCatalog.item.commands?.[0]?.cmd,
              technologies: matchedCatalog.item.technologies,
            }
        : undefined;

      // If operator explicitly asks to download into Chimera's Vault HD
      let justDownloadedMsg = '';
      if (isVaultIntent && !isDeployIntent && resolvedVaultPayload && !vaultItemMatch && /(baix|download|espelh|salve|guardar)/.test(nq)) {
        try {
          const downloaded = await downloadToVault(resolvedVaultPayload);
          vaultItemMatch = downloaded;
          justDownloadedMsg = `✅ **Download concluído para o Cofre Local da Quimera!**\nArquivo: \`${downloaded.relativePath}\` (${(downloaded.sizeBytes / 1024).toFixed(1)} KB) • Agora disponível offline para upload SFTP para qualquer servidor remoto.`;
        } catch (err: any) {
          justDownloadedMsg = `⚠️ Não foi possível baixar **${resolvedVaultPayload.itemName}** automaticamente (${err?.message || 'erro'}).`;
        }
      }

      if (isDeployIntent) {
        const targetItem = matchedCatalog
          ? matchedCatalog.kind === 'platform'
            ? {
                name: matchedCatalog.item.name,
                id: matchedCatalog.item.id,
                githubUrl: matchedCatalog.item.repoUrl,
                deployCommand: matchedCatalog.item.installCommand,
                technologies: matchedCatalog.item.subcategories.join(', '),
                kind: 'platform' as const,
              }
            : {
                name: matchedCatalog.item.name,
                id: matchedCatalog.item.id,
                githubUrl: matchedCatalog.item.githubUrl,
                deployCommand: matchedCatalog.item.commands?.[0]?.cmd,
                technologies: matchedCatalog.item.technologies,
                kind: 'devstack' as const,
              }
          : {
              name: 'Ambiente Docker & Stack Base',
              id: 'docker-base-stack',
              technologies: 'Docker + Compose',
              kind: 'devstack' as const,
            };

        const script = buildDeployScriptForItem(targetItem, pkgManager);
        actionPlan = {
          id: `act-${Date.now()}`,
          title: `Implantar ${targetItem.name}`,
          catalogItemId: targetItem.id,
          catalogItemName: targetItem.name,
          catalogSector: resolvedVaultPayload?.sector || 'stacks',
          vaultDownloadPayload: resolvedVaultPayload,
          serverId: targetServer.id,
          targetLabel: `${targetServer.name} (${targetServer.host})`,
          mode: targetServer.mode,
          distroLabel,
          command: script,
          status: 'pending',
        };
      } else if (isHardwareIntent) {
        actionPlan = {
          id: `act-${Date.now()}`,
          title: 'Diagnóstico Completo do Sistema (OS, Docker, Memória, Portas)',
          serverId: targetServer.id,
          targetLabel: `${targetServer.name} (${targetServer.host})`,
          mode: targetServer.mode,
          distroLabel,
          command: `uname -a && cat /etc/os-release | head -n 5 && free -h && df -h / && (docker ps --format "table {{.Names}}\\t{{.Status}}" 2>/dev/null || echo "Docker não ativo")`,
          status: 'pending',
        };
      }

      let replyText = '';
      let usedBrainLabel = 'Cérebro Quimera Nativo';

      if (brainMode === 'gemini-server') {
        usedBrainLabel = 'Gemini 2.5 Flash (Servidor)';
        const historyPayload = [...messages.slice(-6), userMsg].map(m => ({
          role: m.role,
          content: m.content,
        }));
        const res = await fetch('/api/advisor/gemini', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            systemPrompt: buildFleetContextPrompt(),
            messages: historyPayload,
          }),
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || 'Gemini indisponível no servidor');
        replyText = data.reply;
      } else if (brainMode === 'local-llm') {
        usedBrainLabel = `LLM Local (${llmModel})`;
        const headers: Record<string, string> = { 'Content-Type': 'application/json' };
        if (llmToken.trim()) headers['Authorization'] = `Bearer ${llmToken.trim()}`;
        const res = await fetch(llmEndpoint, {
          method: 'POST',
          headers,
          body: JSON.stringify({
            model: llmModel || 'local-model',
            temperature: 0.3,
            messages: [
              { role: 'system', content: buildFleetContextPrompt() },
              ...messages.slice(-6).map(m => ({ role: m.role, content: m.content })),
              { role: 'user', content: text },
            ],
          }),
        });
        if (!res.ok) throw new Error(`LLM HTTP ${res.status}`);
        const data = await res.json();
        replyText = data?.choices?.[0]?.message?.content || data?.message?.content || 'Sem resposta do LLM local.';
      } else {
        // Pure deterministic Chimera Brain (Zero external LLM needed)
        const balanceSummary = evaluateHardwareBalance(freshSnapshot, matches.topPlatform);
        const sections: string[] = [];

        if (justDownloadedMsg) {
          sections.push(justDownloadedMsg);
        }

        if (isDeployIntent && actionPlan) {
          sections.push(
            `Plano de implantação preparado para **${actionPlan.catalogItemName}** no alvo **${targetServer.name}** (${distroLabel}, gerenciador \`${pkgManager}\`).`
          );
          if (vaultItemMatch) {
            sections.push(
              `📦 **Já armazenado no Cofre Local da Quimera!** (${vaultItemMatch.relativePath} • ${(vaultItemMatch.sizeBytes / 1024).toFixed(1)} KB).\nComo a Quimera já possui essa stack no HD local, você pode usar **"Upload SFTP do Cofre + Executar"** abaixo para enviar diretamente sem depender da internet externa, ou rodar o script SSH padrão.`
            );
          } else if (resolvedVaultPayload) {
            sections.push(
              `💡 Este item ainda não está salvo no seu HD local (${vaultStatus ? `${vaultStatus.diskFreeGb} GB livres` : ''}). Se quiser garantir cópia offline dentro da Quimera, clique em **"Salvar no Cofre Local (HD)"** no cartão abaixo.`
            );
          }
          sections.push(balanceSummary);
          if (matches.topPlatform) {
            sections.push(
              `**Referência do Catálogo**: ${matches.topPlatform.name} — ${matches.topPlatform.focus} | Categoria: ${matches.topPlatform.subcategories.join(', ')} | Repo: ${matches.topPlatform.repoUrl || 'N/A'}`
            );
          } else if (matches.topStack) {
            sections.push(
              `**Pilha Detectada**: ${matches.topStack.name} (${matches.topStack.technologies}) — Ideal para: ${matches.topStack.applicabilities}`
            );
          }
          sections.push(
            `Revise o script no cartão abaixo e clique em **"Aprovar & Executar no Servidor"** (ou envie via SFTP do Cofre / Terminal SSH). Nenhuma alteração é executada sem sua confirmação.`
          );
        } else if (isVaultIntent && !justDownloadedMsg) {
          const cachedCount = vaultStatus?.items.length ?? 0;
          const cachedList = vaultStatus?.items.slice(0, 10).map(i => `• **${i.itemName}** (${i.sector}) — ${(i.sizeBytes / 1024).toFixed(1)} KB`).join('\n') || 'Nenhum pacote baixado ainda.';
          sections.push(
            `🗄️ **Autoconsciência do Cofre & Armazenamento da Quimera**\n• Onde a Quimera roda: \`${vaultStatus?.chimeraInstallPath || '...'}\`\n• Diretório do Cofre no HD: \`${vaultStatus?.vaultRoot || '...'}\`\n• Espaço em disco: **${vaultStatus?.diskFreeGb ?? 0} GB livres** de ${vaultStatus?.diskTotalGb ?? 0} GB (${vaultStatus?.usedByVaultMb ?? 0} MB ocupados pelo cofre)\n\n**Pacotes armazenados no banco local (${cachedCount}):**\n${cachedList}`
          );
        } else if (isHardwareIntent) {
          sections.push(`**Telemetria & Balanço de Infraestrutura**:\n${balanceSummary}`);
          if (servers.length > 1) {
            const others = servers
              .filter(s => s.id !== targetServer.id)
              .map(s => `• ${s.name}: ${s.detectedHardware ? `${s.detectedHardware.cpuCores} cores, ${s.detectedHardware.ramTotalGb}GB RAM, ${s.detectedHardware.distroPretty}` : 'Aguardando sonda SSH'}`)
              .join('\n');
            sections.push(`**Comparativo Rápido da Frota**:\n${others}`);
          }
          sections.push(`Você pode abrir o **Hardware Hub** no botão acima para visualizar o comparativo completo e testar gargalos por aplicação.`);
        } else if (matches.topPlatform || matches.topStack) {
          if (matches.topPlatform) {
            sections.push(
              `**Item localizado no Cérebro Quimera**: **${matches.topPlatform.name}** (${matches.topPlatform.focus})\n• Requisitos mínimos: ${matches.topPlatform.hardwareMin} | Recomendado: ${matches.topPlatform.hardwareRec}\n• Stack/Tags: ${matches.topPlatform.subcategories.join(', ')}`
            );
          }
          if (matches.topStack) {
            sections.push(
              `**Pilha Recomendada**: **${matches.topStack.name}** — ${matches.topStack.technologies}\n• Melhor caso de uso: ${matches.topStack.applicabilities}`
            );
          }
          if (vaultItemMatch) {
            sections.push(`📦 **Disponível Offline no HD da Quimera:** \`${vaultItemMatch.relativePath}\` — pronto para envio SFTP para servidores remotos.`);
          }
          sections.push(balanceSummary);
          sections.push(`Dica: peça *"Implante ${matches.topPlatform?.name || matches.topStack?.name} no servidor"* para gerar o script de deploy adaptado à distro alvo.`);
        } else {
          sections.push(
            `Analisei seu pedido contra os **${totalCatalogSize} itens** do catálogo e sua frota (${servers.length} servidor(es)).\n\nExperimente comandos como:\n• *"Detecte o hardware deste servidor da Quimera"*\n• *"Implante Open WebUI ou Ollama no servidor remoto Ubuntu"*\n• *"Faça o balanço do servidor para rodar AnythingLLM ou Coolify"*\n\n${blueprintSummaryText ? `Contexto ativo do Blueprint:\n${blueprintSummaryText}` : ''}`
          );
        }

        replyText = sections.join('\n\n');
      }

      setMessages(prev => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          role: 'assistant',
          brainLabel: usedBrainLabel,
          timestamp: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }),
          content: replyText,
          actionPlan,
        },
      ]);
    } catch (err: any) {
      setMessages(prev => [
        ...prev,
        {
          id: `err-${Date.now()}`,
          role: 'assistant',
          brainLabel: 'Aviso do Sistema',
          timestamp: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }),
          content: `Não foi possível consultar o provedor selecionado (${err?.message || 'erro'}). Alterne para **Cérebro Quimera Nativo** acima para operar 100% offline ou revise a conexão do provedor.`,
        },
      ]);
    } finally {
      setIsSending(false);
    }
  };

  const handleApproveAndExecute = async (msgId: string) => {
    const targetMsg = messages.find(m => m.id === msgId);
    const plan = targetMsg?.actionPlan;
    if (!plan || plan.status === 'running') return;

    if (plan.mode === 'remote' && !hasSessionCredentials(plan.serverId)) {
      setCredModalServerId(plan.serverId);
      showToast('Autenticação SSH Necessária', 'Informe a senha ou chave privada da sessão antes de executar.', 'info');
      return;
    }

    setMessages(prev => prev.map(m => (
      m.id === msgId && m.actionPlan
        ? { ...m, actionPlan: { ...m.actionPlan, status: 'running' } }
        : m
    )));

    try {
      const result = await executeOnServer(plan.serverId, plan.command, true);
      setMessages(prev => prev.map(m => (
        m.id === msgId && m.actionPlan
          ? {
              ...m,
              actionPlan: {
                ...m.actionPlan,
                status: result.success ? 'success' : 'error',
                result,
              },
            }
          : m
      )));
      showToast(
        result.success ? 'Execução Concluída' : `Finalizado com código ${result.exitCode}`,
        `${plan.targetLabel} • ${(result.durationMs / 1000).toFixed(1)}s`,
        result.success ? 'success' : 'error'
      );
    } catch (err: any) {
      setMessages(prev => prev.map(m => (
        m.id === msgId && m.actionPlan
          ? {
              ...m,
              actionPlan: {
                ...m.actionPlan,
                status: 'error',
                result: {
                  id: `err-${Date.now()}`,
                  targetId: plan.serverId,
                  targetLabel: plan.targetLabel,
                  mode: plan.mode,
                  command: plan.command,
                  success: false,
                  exitCode: 1,
                  stdout: '',
                  stderr: err?.message || 'Erro de execução',
                  durationMs: 0,
                  executedAt: new Date().toISOString(),
                },
              },
            }
          : m
      )));
      showToast('Erro na Execução', err?.message || 'Falha ao executar comando.', 'error');
    }
  };

  const handlePushFromVaultInChat = async (msgId: string) => {
    const targetMsg = messages.find(m => m.id === msgId);
    const plan = targetMsg?.actionPlan;
    if (!plan || !plan.catalogItemId) return;

    if (plan.mode !== 'remote') {
      showToast('Alvo é Local', 'Este pacote já está no HD local da Quimera! Use "Aprovar & Executar no Servidor" ou selecione um servidor remoto.', 'info');
      return;
    }
    if (!hasSessionCredentials(plan.serverId)) {
      setCredModalServerId(plan.serverId);
      showToast('Autenticação SSH Necessária', 'Informe a senha ou chave privada da sessão antes do upload SFTP.', 'info');
      return;
    }

    setMessages(prev => prev.map(m => (
      m.id === msgId && m.actionPlan
        ? { ...m, actionPlan: { ...m.actionPlan, status: 'running' } }
        : m
    )));

    try {
      const pushRes = await pushVaultItemToRemote({
        itemId: plan.catalogItemId,
        serverId: plan.serverId,
        remoteDir: '/opt/chimera-vault',
        autoExtract: true,
        postCommand: 'ls -la',
        confirmed: true,
      });

      setMessages(prev => prev.map(m => (
        m.id === msgId && m.actionPlan
          ? {
              ...m,
              actionPlan: {
                ...m.actionPlan,
                status: pushRes.success ? 'success' : 'error',
                result: {
                  id: `sftp-${Date.now()}`,
                  targetId: plan.serverId,
                  targetLabel: plan.targetLabel,
                  mode: 'remote',
                  command: `SFTP Upload + Extract -> /opt/chimera-vault/${plan.catalogSector || 'stacks'}`,
                  success: pushRes.success,
                  exitCode: pushRes.exitCode,
                  stdout: pushRes.stdout,
                  stderr: pushRes.stderr,
                  durationMs: pushRes.durationMs,
                  executedAt: new Date().toISOString(),
                },
              },
            }
          : m
      )));
      showToast(
        pushRes.success ? 'Upload SFTP & Extração Concluídos' : 'Upload SFTP com Avisos',
        `${plan.catalogItemName} enviado para ${plan.targetLabel}`,
        pushRes.success ? 'success' : 'error'
      );
    } catch (err: any) {
      setMessages(prev => prev.map(m => (
        m.id === msgId && m.actionPlan
          ? { ...m, actionPlan: { ...m.actionPlan, status: 'pending' } }
          : m
      )));
      showToast('Erro SFTP', err?.message || 'Falha ao enviar pacote do cofre.', 'error');
    }
  };

  const updatePlanCommand = (msgId: string, nextCmd: string) => {
    setMessages(prev => prev.map(m => (
      m.id === msgId && m.actionPlan
        ? { ...m, actionPlan: { ...m.actionPlan, command: nextCmd } }
        : m
    )));
  };

  const handleDispatchChannel = async (channel: 'telegram' | 'discord' | 'slack' | 'webhook', text: string) => {
    setTestingChannel(channel);
    try {
      await dispatchIntegrationNotification(channel, text);
      showToast('Mensagem Enviada', `Despachado com sucesso via ${channel.toUpperCase()}.`, 'success');
    } catch (err: any) {
      showToast('Erro na Integração', err?.message || `Falha ao enviar para ${channel}`, 'error');
    } finally {
      setTestingChannel(null);
    }
  };

  const copyCommand = (id: string, cmd: string) => {
    navigator.clipboard.writeText(cmd);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1800);
  };

  return (
    <div className="space-y-6">
      {/* Fleet & Integration Control Strip */}
      <div className="bg-zinc-950 border border-zinc-800 rounded-3xl p-5 space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="text-[10px] font-black uppercase tracking-widest text-emerald-400 flex items-center gap-2">
              <Radio className="w-3.5 h-3.5 animate-pulse" /> Orquestração Quimera & Servidores Alvo
            </div>
            <p className="text-xs text-zinc-400">
              Selecione o host alvo (este servidor onde a Quimera roda ou qualquer servidor remoto SSH), sonde o hardware ou conecte canais externos.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => handleProbeServer(activeServer.id)}
              disabled={probingServerId === activeServer.id}
              className="px-3.5 py-2 bg-emerald-500 hover:bg-emerald-400 text-zinc-950 rounded-xl text-xs font-black flex items-center gap-1.5 transition-all disabled:opacity-50"
            >
              {probingServerId === activeServer.id ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
              ) : (
                <RefreshCw className="w-3.5 h-3.5" />
              )}
              Sondar Hardware
            </button>

            <button
              onClick={() => setShowAddServer(v => !v)}
              className="px-3.5 py-2 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-zinc-200 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all"
            >
              <Plus className="w-3.5 h-3.5 text-emerald-400" /> Servidor Remoto
            </button>

            <button
              onClick={() => window.dispatchEvent(new CustomEvent('chimera:navigate', { detail: { tab: 'hardware' } }))}
              className="px-3.5 py-2 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-zinc-200 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all"
            >
              <Gauge className="w-3.5 h-3.5 text-blue-400" /> Abrir no Hardware Hub
            </button>

            <button
              onClick={() => setShowIntegrations(v => !v)}
              className={`px-3.5 py-2 border rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all ${
                showIntegrations
                  ? 'bg-purple-500/20 border-purple-500/50 text-purple-300'
                  : 'bg-zinc-900 hover:bg-zinc-800 border-zinc-800 text-zinc-200'
              }`}
            >
              <Bell className="w-3.5 h-3.5 text-purple-400" /> Canais & MCP
            </button>

            <button
              onClick={() => window.dispatchEvent(new CustomEvent('terminal:open'))}
              className="px-3.5 py-2 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-emerald-400 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all"
            >
              <TerminalIcon className="w-3.5 h-3.5" /> Terminal SSH
            </button>
          </div>
        </div>

        {/* Chimera Local Storage & Vault Self-Awareness Strip */}
        <div className="bg-black/50 border border-zinc-800/90 rounded-2xl px-4 py-3 flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-3 text-[11px]">
            <span className="flex items-center gap-1.5 font-bold text-emerald-400">
              <Database className="w-3.5 h-3.5" />
              Autoconsciência HD Quimera:
            </span>
            <span className="font-mono text-zinc-400 truncate max-w-xs" title={vaultStatus?.vaultRoot}>
              {vaultStatus?.vaultRoot || 'Carregando caminho...'}
            </span>
            <span className="px-2 py-0.5 rounded bg-zinc-900 border border-zinc-800 text-zinc-300 font-bold">
              {vaultStatus ? `${vaultStatus.diskFreeGb} GB livres / ${vaultStatus.diskTotalGb} GB` : '...'}
            </span>
            <span className="px-2 py-0.5 rounded bg-blue-500/10 border border-blue-500/30 text-blue-300 font-bold flex items-center gap-1">
              <PackageCheck className="w-3 h-3" /> {vaultStatus?.items.filter(i => i.existsOnDisk !== false).length ?? 0} pacotes offline no banco
            </span>
          </div>
          <button
            onClick={() => window.dispatchEvent(new CustomEvent('chimera:navigate', { detail: { tab: 'vault' } }))}
            className="px-3 py-1.5 bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 rounded-xl text-[11px] font-bold text-emerald-400 flex items-center gap-1.5 shrink-0"
          >
            <HardDrive className="w-3.5 h-3.5" /> Gerenciar Cofre Offline (HD)
          </button>
        </div>

        {/* Target Server Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {servers.map(srv => {
            const isSelected = srv.id === activeServer.id;
            const hw = srv.detectedHardware;
            const hasCreds = srv.mode === 'local' || hasSessionCredentials(srv.id);
            return (
              <div
                key={srv.id}
                onClick={() => setActiveServerId(srv.id)}
                className={`p-3.5 rounded-2xl border cursor-pointer transition-all space-y-2 ${
                  isSelected
                    ? 'bg-emerald-500/10 border-emerald-500/50'
                    : 'bg-zinc-900/50 border-zinc-800 hover:border-zinc-700'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2 min-w-0">
                    <Server className={`w-4 h-4 shrink-0 ${isSelected ? 'text-emerald-400' : 'text-zinc-500'}`} />
                    <div className="min-w-0">
                      <div className="text-xs font-bold text-zinc-100 truncate">{srv.name}</div>
                      <div className="text-[10px] font-mono text-zinc-500 truncate">
                        {srv.mode === 'local' ? 'Host Local (Quimera)' : `${srv.username}@${srv.host}:${srv.port}`}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-1 shrink-0">
                    {srv.mode === 'remote' && (
                      <>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setCredModalServerId(srv.id);
                          }}
                          title="Credenciais SSH da Sessão"
                          className={`p-1.5 rounded-lg border text-[10px] ${
                            hasCreds
                              ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400'
                              : 'bg-amber-500/10 border-amber-500/30 text-amber-400'
                          }`}
                        >
                          <KeyRound className="w-3 h-3" />
                        </button>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            removeRemoteServer(srv.id);
                          }}
                          title="Remover servidor"
                          className="p-1.5 rounded-lg bg-zinc-950 border border-zinc-800 text-zinc-500 hover:text-red-400"
                        >
                          <Trash2 className="w-3 h-3" />
                        </button>
                      </>
                    )}
                  </div>
                </div>

                {hw ? (
                  <div className="text-[11px] text-zinc-300 bg-black/50 border border-zinc-800/80 rounded-xl p-2 space-y-1">
                    <div className="flex items-center justify-between font-bold text-emerald-400">
                      <span className="truncate">{hw.distroPretty}</span>
                      <span className="text-[10px] font-mono uppercase">{hw.pkgManager}</span>
                    </div>
                    <div className="text-[10px] text-zinc-400 flex flex-wrap gap-x-2 gap-y-0.5">
                      <span>{hw.cpuCores} vCPU</span>
                      <span>• {hw.ramTotalGb}GB RAM</span>
                      <span>• {hw.diskFreeGb}GB livre</span>
                      <span>• Docker: {hw.hasDocker ? 'Sim' : 'Não'}</span>
                      {hw.gpuName && <span className="text-purple-400">• {hw.gpuName} ({hw.gpuVramGb}GB)</span>}
                    </div>
                  </div>
                ) : (
                  <div className="text-[10px] text-zinc-500 italic">
                    {srv.distroHint || 'Hardware não sondado ainda'} — clique em "Sondar Hardware"
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Add Remote Server Form */}
        {showAddServer && (
          <form onSubmit={handleAddServerSubmit} className="bg-black/60 border border-zinc-800 rounded-2xl p-4 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-zinc-200 flex items-center gap-2">
                <Plus className="w-4 h-4 text-emerald-400" /> Cadastrar Servidor Linux / VPS Remoto (SSH)
              </span>
              <button type="button" onClick={() => setShowAddServer(false)} className="text-zinc-500 hover:text-zinc-200">
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-6 gap-3">
              <input
                type="text"
                placeholder="Nome (ex: Node GPU)"
                value={newSrvName}
                onChange={e => setNewSrvName(e.target.value)}
                className="bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-xs text-zinc-200 focus:outline-none focus:border-emerald-500/50"
                required
              />
              <input
                type="text"
                placeholder="Host / IP"
                value={newSrvHost}
                onChange={e => setNewSrvHost(e.target.value)}
                className="bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-xs text-zinc-200 font-mono focus:outline-none focus:border-emerald-500/50"
                required
              />
              <input
                type="text"
                placeholder="Porta (22)"
                value={newSrvPort}
                onChange={e => setNewSrvPort(e.target.value)}
                className="bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-xs text-zinc-200 font-mono focus:outline-none focus:border-emerald-500/50"
              />
              <input
                type="text"
                placeholder="Usuário (root)"
                value={newSrvUser}
                onChange={e => setNewSrvUser(e.target.value)}
                className="bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-xs text-zinc-200 font-mono focus:outline-none focus:border-emerald-500/50"
                required
              />
              <input
                type="text"
                placeholder="Distro (Ubuntu / Alpine...)"
                value={newSrvDistro}
                onChange={e => setNewSrvDistro(e.target.value)}
                className="bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-xs text-zinc-200 focus:outline-none focus:border-emerald-500/50"
              />
              <input
                type="password"
                placeholder="Senha SSH (só sessão)"
                value={newSrvPass}
                onChange={e => setNewSrvPass(e.target.value)}
                className="bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-xs text-zinc-200 focus:outline-none focus:border-emerald-500/50"
              />
            </div>
            <div className="flex items-center justify-between text-[11px] text-zinc-500">
              <span>Segurança: senhas e chaves SSH permanecem apenas na memória da sessão e nunca são gravadas no navegador.</span>
              <button
                type="submit"
                className="px-4 py-2 bg-emerald-500 hover:bg-emerald-400 text-zinc-950 rounded-xl font-black text-xs"
              >
                Salvar & Sondar
              </button>
            </div>
          </form>
        )}

        {/* Session SSH Credentials Prompt */}
        {credModalServerId && (
          <form onSubmit={handleSaveSessionCreds} className="bg-amber-500/5 border border-amber-500/30 rounded-2xl p-4 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-amber-300 flex items-center gap-2">
                <KeyRound className="w-4 h-4" /> Credenciais SSH da Sessão — {servers.find(s => s.id === credModalServerId)?.name}
              </span>
              <button type="button" onClick={() => setCredModalServerId(null)} className="text-zinc-500 hover:text-zinc-200">
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <input
                type="password"
                placeholder="Senha SSH"
                value={credPassword}
                onChange={e => setCredPassword(e.target.value)}
                className="bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-xs text-zinc-200 focus:outline-none focus:border-amber-500/50"
              />
              <input
                type="password"
                placeholder="Ou cole sua Chave Privada SSH (OpenSSH PEM)"
                value={credPrivateKey}
                onChange={e => setCredPrivateKey(e.target.value)}
                className="bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-xs text-zinc-200 font-mono focus:outline-none focus:border-amber-500/50"
              />
            </div>
            <div className="flex justify-end">
              <button
                type="submit"
                className="px-4 py-2 bg-amber-500 hover:bg-amber-400 text-zinc-950 rounded-xl font-black text-xs"
              >
                Autenticar na Sessão & Sondar Hardware
              </button>
            </div>
          </form>
        )}

        {/* Integrations Hub Drawer */}
        {showIntegrations && (
          <div className="bg-black/60 border border-purple-500/30 rounded-2xl p-4 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-purple-300 flex items-center gap-2">
                <Share2 className="w-4 h-4" /> Hub de Integrações Externas & Protocolos (Telegram, Discord, Slack, Webhooks, MCP)
              </span>
              <button onClick={() => setShowIntegrations(false)} className="text-zinc-500 hover:text-zinc-200">
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
              {/* Telegram */}
              <div className="bg-zinc-950 border border-zinc-800 rounded-xl p-3 space-y-2">
                <div className="text-[11px] font-bold text-zinc-200">Telegram Bot (Memória + Chat ID)</div>
                <input
                  type="password"
                  placeholder="Bot Token (somente sessão)"
                  value={telegramBotToken}
                  onChange={e => setTelegramBotToken(e.target.value)}
                  className="w-full bg-black border border-zinc-800 rounded-lg px-2.5 py-1.5 text-xs text-zinc-200"
                />
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Chat ID (ex: -100...)"
                    value={channels.telegramChatId}
                    onChange={e => updateChannels({ telegramChatId: e.target.value })}
                    className="flex-1 bg-black border border-zinc-800 rounded-lg px-2.5 py-1.5 text-xs text-zinc-200"
                  />
                  <button
                    onClick={() => handleDispatchChannel('telegram', 'Teste de conexão do Advisor Quimera OK.')}
                    disabled={testingChannel === 'telegram'}
                    className="px-2.5 py-1.5 bg-purple-500/20 hover:bg-purple-500/30 text-purple-300 rounded-lg text-[10px] font-bold"
                  >
                    Testar
                  </button>
                </div>
              </div>

              {/* Discord */}
              <div className="bg-zinc-950 border border-zinc-800 rounded-xl p-3 space-y-2">
                <div className="text-[11px] font-bold text-zinc-200">Discord Webhook (HTTPS)</div>
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="https://discord.com/api/webhooks/..."
                    value={channels.discordWebhookUrl}
                    onChange={e => updateChannels({ discordWebhookUrl: e.target.value })}
                    className="flex-1 bg-black border border-zinc-800 rounded-lg px-2.5 py-1.5 text-xs text-zinc-200"
                  />
                  <button
                    onClick={() => handleDispatchChannel('discord', 'Teste de integração Advisor Quimera conectado.')}
                    disabled={testingChannel === 'discord'}
                    className="px-2.5 py-1.5 bg-purple-500/20 hover:bg-purple-500/30 text-purple-300 rounded-lg text-[10px] font-bold"
                  >
                    Testar
                  </button>
                </div>
              </div>

              {/* Slack */}
              <div className="bg-zinc-950 border border-zinc-800 rounded-xl p-3 space-y-2">
                <div className="text-[11px] font-bold text-zinc-200">Slack Webhook (HTTPS)</div>
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="https://hooks.slack.com/services/..."
                    value={channels.slackWebhookUrl}
                    onChange={e => updateChannels({ slackWebhookUrl: e.target.value })}
                    className="flex-1 bg-black border border-zinc-800 rounded-lg px-2.5 py-1.5 text-xs text-zinc-200"
                  />
                  <button
                    onClick={() => handleDispatchChannel('slack', 'Teste de integração Advisor Quimera conectado.')}
                    disabled={testingChannel === 'slack'}
                    className="px-2.5 py-1.5 bg-purple-500/20 hover:bg-purple-500/30 text-purple-300 rounded-lg text-[10px] font-bold"
                  >
                    Testar
                  </button>
                </div>
              </div>

              {/* Custom Webhook / n8n */}
              <div className="bg-zinc-950 border border-zinc-800 rounded-xl p-3 space-y-2 md:col-span-2">
                <div className="text-[11px] font-bold text-zinc-200">Webhook Genérico / n8n / Activepieces (HTTPS Público)</div>
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="https://seu-n8n.dominio.com/webhook/..."
                    value={channels.customWebhookUrl}
                    onChange={e => updateChannels({ customWebhookUrl: e.target.value })}
                    className="flex-1 bg-black border border-zinc-800 rounded-lg px-2.5 py-1.5 text-xs text-zinc-200"
                  />
                  <button
                    onClick={() => handleDispatchChannel('webhook', 'Ping do Orquestrador Quimera')}
                    disabled={testingChannel === 'webhook'}
                    className="px-2.5 py-1.5 bg-purple-500/20 hover:bg-purple-500/30 text-purple-300 rounded-lg text-[10px] font-bold"
                  >
                    Testar
                  </button>
                </div>
              </div>

              {/* MCP Endpoint */}
              <div className="bg-zinc-950 border border-zinc-800 rounded-xl p-3 space-y-2">
                <div className="text-[11px] font-bold text-zinc-200">MCP / Bridge Endpoint</div>
                <input
                  type="text"
                  placeholder="http://localhost:3100/mcp"
                  value={channels.mcpEndpointUrl}
                  onChange={e => updateChannels({ mcpEndpointUrl: e.target.value })}
                  className="w-full bg-black border border-zinc-800 rounded-lg px-2.5 py-1.5 text-xs text-zinc-200 font-mono"
                />
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Brain Selector + Chat Window */}
      <div className="bg-zinc-950 border border-zinc-800 rounded-3xl overflow-hidden flex flex-col">
        {/* Top Brain Selector Bar */}
        <div className="px-5 py-3.5 bg-zinc-900/60 border-b border-zinc-800 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[10px] font-black uppercase tracking-widest text-zinc-500 mr-1">Cérebro Ativo:</span>
            <button
              onClick={() => setBrainMode('chimera-native')}
              className={`px-3 py-1.5 rounded-xl text-[11px] font-bold flex items-center gap-1.5 transition-all ${
                brainMode === 'chimera-native'
                  ? 'bg-emerald-500 text-zinc-950'
                  : 'bg-zinc-900 text-zinc-400 border border-zinc-800 hover:text-zinc-200'
              }`}
            >
              <Brain className="w-3.5 h-3.5" /> Quimera Nativo (Offline)
            </button>
            <button
              onClick={() => setBrainMode('gemini-server')}
              className={`px-3 py-1.5 rounded-xl text-[11px] font-bold flex items-center gap-1.5 transition-all ${
                brainMode === 'gemini-server'
                  ? 'bg-blue-500 text-zinc-950'
                  : 'bg-zinc-900 text-zinc-400 border border-zinc-800 hover:text-zinc-200'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" /> Gemini (Servidor)
            </button>
            <button
              onClick={() => setBrainMode('local-llm')}
              className={`px-3 py-1.5 rounded-xl text-[11px] font-bold flex items-center gap-1.5 transition-all ${
                brainMode === 'local-llm'
                  ? 'bg-purple-500 text-zinc-950'
                  : 'bg-zinc-900 text-zinc-400 border border-zinc-800 hover:text-zinc-200'
              }`}
            >
              <Plug className="w-3.5 h-3.5" /> LLM Local ({llmModel})
            </button>
          </div>

          {brainMode === 'local-llm' && (
            <button
              onClick={onOpenLlmConfig}
              className="text-[11px] font-bold text-purple-400 hover:text-purple-300 underline"
            >
              Configurar llama.cpp / Ollama
            </button>
          )}
        </div>

        {/* Quick Prompts */}
        <div className="px-5 py-2.5 bg-black/40 border-b border-zinc-900 flex flex-wrap gap-2">
          {[
            'Detecte o hardware do host da Quimera',
            'Implante Open WebUI no servidor alvo',
            'Implante Ollama e faça o balanço de hardware',
            'Implante Coolify no servidor Linux remoto',
            'Compare os servidores disponíveis na frota',
          ].map(q => (
            <button
              key={q}
              onClick={() => handleSendMessage(q)}
              className="px-2.5 py-1 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 rounded-lg text-[10px] font-semibold text-zinc-300 transition-colors"
            >
              {q}
            </button>
          ))}
        </div>

        {/* Messages Feed */}
        <div className="p-5 space-y-4 max-h-[540px] overflow-y-auto bg-black/30">
          {messages.map(msg => (
            <div
              key={msg.id}
              className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}
            >
              <div
                className={`max-w-[92%] md:max-w-[85%] rounded-2xl p-4 space-y-3 ${
                  msg.role === 'user'
                    ? 'bg-emerald-500/10 border border-emerald-500/30 text-zinc-100'
                    : 'bg-zinc-900/90 border border-zinc-800 text-zinc-200'
                }`}
              >
                <div className="flex items-center justify-between gap-4 text-[10px] uppercase tracking-widest font-black text-zinc-500">
                  <span className="flex items-center gap-1.5">
                    {msg.role === 'assistant' ? <Bot className="w-3.5 h-3.5 text-emerald-400" /> : <Cpu className="w-3.5 h-3.5 text-zinc-400" />}
                    {msg.brainLabel}
                  </span>
                  <span>{msg.timestamp}</span>
                </div>

                <div className="text-xs leading-relaxed whitespace-pre-wrap">{msg.content}</div>

                {/* Action Execution Card */}
                {msg.actionPlan && (
                  <div className="bg-zinc-950 border border-emerald-500/30 rounded-2xl p-4 space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <div className="text-xs font-bold text-emerald-400 flex items-center gap-1.5">
                          <Wrench className="w-3.5 h-3.5" /> {msg.actionPlan.title}
                        </div>
                        <div className="text-[10px] text-zinc-400">
                          Alvo: <strong className="text-zinc-200">{msg.actionPlan.targetLabel}</strong> • {msg.actionPlan.distroLabel}
                        </div>
                      </div>
                      <span className="px-2 py-0.5 rounded-md text-[10px] font-black uppercase bg-zinc-900 border border-zinc-800 text-zinc-400">
                        {msg.actionPlan.mode === 'local' ? 'Host Quimera' : 'Remoto SSH'}
                      </span>
                    </div>

                    <textarea
                      value={msg.actionPlan.command}
                      onChange={e => updatePlanCommand(msg.id, e.target.value)}
                      rows={Math.min(8, Math.max(3, msg.actionPlan.command.split('\n').length))}
                      className="w-full bg-black border border-zinc-800 rounded-xl p-3 text-[11px] font-mono text-emerald-300 focus:outline-none focus:border-emerald-500/50"
                    />

                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => copyCommand(msg.actionPlan!.id, msg.actionPlan!.command)}
                          className="px-3 py-1.5 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 rounded-xl text-[11px] font-bold text-zinc-300 flex items-center gap-1.5"
                        >
                          {copiedId === msg.actionPlan.id ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                          Copiar Script
                        </button>
                        <button
                          onClick={() => {
                            window.dispatchEvent(new CustomEvent('terminal:open'));
                            setTimeout(() => {
                              window.dispatchEvent(new CustomEvent('terminal:paste', { detail: msg.actionPlan!.command }));
                            }, 250);
                          }}
                          className="px-3 py-1.5 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 rounded-xl text-[11px] font-bold text-zinc-300 flex items-center gap-1.5"
                        >
                          <TerminalIcon className="w-3 h-3 text-emerald-400" /> Enviar p/ Terminal
                        </button>
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        {msg.actionPlan.catalogItemId && getVaultItem(msg.actionPlan.catalogItemId) && msg.actionPlan.mode === 'remote' && (
                          <button
                            onClick={() => handlePushFromVaultInChat(msg.id)}
                            disabled={msg.actionPlan.status === 'running' || pushingItemId === msg.actionPlan.catalogItemId}
                            className="px-4 py-2 bg-blue-500 hover:bg-blue-400 text-zinc-950 rounded-xl text-xs font-black flex items-center gap-1.5 transition-all disabled:opacity-50"
                          >
                            <UploadCloud className="w-3.5 h-3.5" /> Upload SFTP do Cofre + Extrair
                          </button>
                        )}

                        {msg.actionPlan.catalogItemId && !getVaultItem(msg.actionPlan.catalogItemId) && msg.actionPlan.vaultDownloadPayload && (
                          <button
                            onClick={async () => {
                              try {
                                const saved = await downloadToVault(msg.actionPlan!.vaultDownloadPayload!);
                                showToast('Salvo no Cofre Local', `${saved.itemName} armazenado em ${saved.relativePath}`, 'success');
                              } catch (err: any) {
                                showToast('Erro ao Baixar', err?.message || 'Falha no download.', 'error');
                              }
                            }}
                            disabled={downloadingItemId === msg.actionPlan.catalogItemId}
                            className="px-3.5 py-2 bg-zinc-900 hover:bg-blue-500/20 border border-blue-500/40 text-blue-300 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all disabled:opacity-50"
                          >
                            {downloadingItemId === msg.actionPlan.catalogItemId ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Download className="w-3.5 h-3.5" />}
                            Salvar no Cofre Local (HD)
                          </button>
                        )}

                        <button
                          onClick={() => handleApproveAndExecute(msg.id)}
                          disabled={msg.actionPlan.status === 'running'}
                          className="px-4 py-2 bg-emerald-500 hover:bg-emerald-400 text-zinc-950 rounded-xl text-xs font-black flex items-center gap-1.5 transition-all disabled:opacity-50"
                        >
                          {msg.actionPlan.status === 'running' ? (
                            <Loader2 className="w-3.5 h-3.5 animate-spin" />
                          ) : (
                            <Play className="w-3.5 h-3.5" />
                          )}
                          {msg.actionPlan.status === 'running' ? 'Executando...' : 'Aprovar & Executar no Servidor'}
                        </button>
                      </div>
                    </div>

                    {msg.actionPlan.result && (
                      <div className={`rounded-xl border p-3 space-y-2 text-[11px] ${
                        msg.actionPlan.result.success
                          ? 'bg-emerald-500/5 border-emerald-500/30'
                          : 'bg-red-500/5 border-red-500/30'
                      }`}>
                        <div className="flex items-center justify-between font-bold">
                          <span className="flex items-center gap-1.5">
                            {msg.actionPlan.result.success ? (
                              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                            ) : (
                              <AlertTriangle className="w-3.5 h-3.5 text-red-400" />
                            )}
                            Exit Code: {msg.actionPlan.result.exitCode} ({(msg.actionPlan.result.durationMs / 1000).toFixed(1)}s)
                          </span>
                        </div>
                        {msg.actionPlan.result.stdout && (
                          <pre className="bg-black/80 p-2.5 rounded-lg font-mono text-[10px] text-zinc-300 max-h-40 overflow-y-auto whitespace-pre-wrap">
                            {msg.actionPlan.result.stdout}
                          </pre>
                        )}
                        {msg.actionPlan.result.stderr && (
                          <pre className="bg-black/80 p-2.5 rounded-lg font-mono text-[10px] text-red-300 max-h-32 overflow-y-auto whitespace-pre-wrap">
                            {msg.actionPlan.result.stderr}
                          </pre>
                        )}
                      </div>
                    )}
                  </div>
                )}

                {/* Forward to configured channels */}
                {msg.role === 'assistant' && (telegramBotToken || channels.discordWebhookUrl || channels.slackWebhookUrl || channels.customWebhookUrl) && (
                  <div className="pt-2 border-t border-zinc-800/70 flex flex-wrap items-center gap-1.5 text-[10px]">
                    <span className="text-zinc-500 font-bold">Enviar resposta para:</span>
                    {telegramBotToken && channels.telegramChatId && (
                      <button
                        onClick={() => handleDispatchChannel('telegram', msg.content.slice(0, 3500))}
                        className="px-2 py-0.5 bg-zinc-950 border border-zinc-800 rounded text-zinc-300 hover:border-purple-500/40"
                      >
                        Telegram
                      </button>
                    )}
                    {channels.discordWebhookUrl && (
                      <button
                        onClick={() => handleDispatchChannel('discord', msg.content.slice(0, 1900))}
                        className="px-2 py-0.5 bg-zinc-950 border border-zinc-800 rounded text-zinc-300 hover:border-purple-500/40"
                      >
                        Discord
                      </button>
                    )}
                    {channels.slackWebhookUrl && (
                      <button
                        onClick={() => handleDispatchChannel('slack', msg.content.slice(0, 3000))}
                        className="px-2 py-0.5 bg-zinc-950 border border-zinc-800 rounded text-zinc-300 hover:border-purple-500/40"
                      >
                        Slack
                      </button>
                    )}
                    {channels.customWebhookUrl && (
                      <button
                        onClick={() => handleDispatchChannel('webhook', msg.content.slice(0, 3500))}
                        className="px-2 py-0.5 bg-zinc-950 border border-zinc-800 rounded text-zinc-300 hover:border-purple-500/40"
                      >
                        Webhook
                      </button>
                    )}
                  </div>
                )}
              </div>
            </div>
          ))}
          <div ref={chatEndRef} />
        </div>

        {/* Input Box */}
        <div className="p-4 bg-zinc-950 border-t border-zinc-800 flex items-center gap-3">
          <div className="hidden sm:flex items-center gap-1.5 px-3 py-2 bg-zinc-900 border border-zinc-800 rounded-xl text-[10px] font-bold text-zinc-300 shrink-0">
            <HardDrive className="w-3.5 h-3.5 text-emerald-400" />
            {activeServer.name}
          </div>
          <input
            type="text"
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && handleSendMessage()}
            placeholder="Peça ao agente para implantar uma stack, sondar hardware, comparar servidores ou planejar arquitetura..."
            className="flex-1 bg-black border border-zinc-800 rounded-xl px-4 py-3 text-xs text-zinc-200 focus:outline-none focus:border-emerald-500/50"
          />
          <button
            onClick={() => handleSendMessage()}
            disabled={isSending || !input.trim()}
            className="px-5 py-3 bg-emerald-500 hover:bg-emerald-400 text-zinc-950 rounded-xl text-xs font-black flex items-center gap-1.5 transition-all disabled:opacity-40"
          >
            {isSending ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
            Enviar
          </button>
        </div>
      </div>

      {/* Audit History */}
      {executionHistory.length > 0 && (
        <div className="bg-zinc-950 border border-zinc-800 rounded-2xl p-4 space-y-2">
          <div className="text-[10px] font-black uppercase tracking-widest text-zinc-500 flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" /> Registro Recente de Execuções Aprovadas ({executionHistory.length})
          </div>
          <div className="space-y-1.5 max-h-40 overflow-y-auto">
            {executionHistory.map(item => (
              <div key={item.id} className="flex items-center justify-between text-[11px] bg-black/50 border border-zinc-900 rounded-xl px-3 py-2">
                <div className="truncate pr-4">
                  <span className={item.success ? 'text-emerald-400 font-bold' : 'text-red-400 font-bold'}>
                    {item.success ? 'OK' : `ERR(${item.exitCode})`}
                  </span>{' '}
                  <span className="text-zinc-300 font-semibold">{item.targetLabel}</span> —{' '}
                  <code className="text-zinc-500 font-mono">{item.command.split('\n').slice(-1)[0]}</code>
                </div>
                <span className="text-[10px] text-zinc-500 shrink-0">{(item.durationMs / 1000).toFixed(1)}s</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
