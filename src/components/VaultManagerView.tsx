import React, { useState, useMemo } from 'react';
import {
  HardDrive,
  Download,
  UploadCloud,
  Trash2,
  FolderOpen,
  CheckCircle2,
  Search,
  RefreshCw,
  Loader2,
  Server,
  ShieldCheck,
  Database,
  PackageCheck,
  ArrowRight,
  KeyRound,
  AlertTriangle,
  Bot
} from 'lucide-react';
import { PLATFORMS, WHITE_LABEL_PLATFORMS, LLM_PLATFORMS, STACK_PLATFORMS } from '../data';
import { VIRTUALIZATION_PLATFORMS } from '../virtualizationData';
import { DISTRO_PLATFORMS } from '../distroData';
import { AI_OS_PLATFORMS } from '../aiOsData';
import { APP_HOSTS_PLATFORMS } from '../appHostsData';
import { AGENT_PLATFORMS } from '../agentsData';
import { OSINT_PLATFORMS } from '../osintData';
import { ALL_DEV_STACKS } from '../devStackData';
import { useServerFleet, VaultSector, VaultDownloadPayload, VaultPushResult } from './ServerFleetContext';
import { useToast } from './Toast';
import { ChimeraEmblem } from './ChimeraEmblem';

function formatBytes(bytes: number): string {
  if (!bytes || bytes <= 0) return '0 B';
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  if (bytes < 1024 * 1024 * 1024) return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  return `${(bytes / (1024 * 1024 * 1024)).toFixed(2)} GB`;
}

const SECTOR_LABELS: Record<VaultSector, string> = {
  stacks: 'Pilhas Dev & IA',
  platforms: 'Plataformas & PaaS',
  agents: 'AgentesAI Stack',
  llm: 'Motores LLM',
  osint: 'OSINT & Recon',
  distros: 'Sistemas OS & Distros',
  bundles: 'Pacotes Customizados',
};

export const VaultManagerView: React.FC = () => {
  const {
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
    servers,
    hasSessionCredentials,
    setSessionCredentials,
  } = useServerFleet();

  const { showToast } = useToast();

  const [viewFilter, setViewFilter] = useState<'cached' | 'catalog'>('cached');
  const [sectorFilter, setSectorFilter] = useState<'all' | VaultSector>('all');
  const [search, setSearch] = useState('');
  const [vaultPathInput, setVaultPathInput] = useState('');
  const [showPathConfig, setShowPathConfig] = useState(false);
  const [selectedRemoteId, setSelectedRemoteId] = useState<string>('');
  const [remoteDir, setRemoteDir] = useState('/opt/chimera-vault');
  const [postCommand, setPostCommand] = useState('');
  const [pushResult, setPushResult] = useState<VaultPushResult | null>(null);
  const [credPromptServerId, setCredPromptServerId] = useState<string | null>(null);
  const [credPassword, setCredPassword] = useState('');

  const remoteServers = useMemo(() => servers.filter(s => s.mode === 'remote'), [servers]);
  const activeRemote = useMemo(
    () => remoteServers.find(s => s.id === selectedRemoteId) || remoteServers[0] || null,
    [remoteServers, selectedRemoteId]
  );

  // Build unified downloadable catalog entries
  const catalogEntries = useMemo<VaultDownloadPayload[]>(() => {
    const out: VaultDownloadPayload[] = [];
    const seen = new Set<string>();

    const pushPlatformList = (list: typeof PLATFORMS, sector: VaultSector) => {
      for (const p of list) {
        if (seen.has(p.id)) continue;
        if (!p.repoUrl && !p.downloadUrl && !p.zipUrl && !p.installCommand) continue;
        seen.add(p.id);
        out.push({
          itemId: p.id,
          itemName: p.name,
          sector,
          downloadUrl: p.downloadUrl,
          zipUrl: p.zipUrl,
          repoUrl: p.repoUrl,
          installCommand: p.installCommand,
          technologies: p.subcategories.join(', '),
          hardwareMin: p.hardwareMin,
        });
      }
    };

    pushPlatformList(AGENT_PLATFORMS, 'agents');
    pushPlatformList(LLM_PLATFORMS, 'llm');
    pushPlatformList(OSINT_PLATFORMS, 'osint');
    pushPlatformList(DISTRO_PLATFORMS, 'distros');
    pushPlatformList(AI_OS_PLATFORMS, 'distros');
    pushPlatformList(APP_HOSTS_PLATFORMS, 'platforms');
    pushPlatformList(VIRTUALIZATION_PLATFORMS, 'platforms');
    pushPlatformList(WHITE_LABEL_PLATFORMS, 'platforms');
    pushPlatformList(PLATFORMS, 'platforms');
    pushPlatformList(STACK_PLATFORMS, 'stacks');

    for (const s of ALL_DEV_STACKS) {
      if (seen.has(s.id)) continue;
      if (!s.githubUrl && !s.downloadUrl && !s.commands?.length) continue;
      seen.add(s.id);
      out.push({
        itemId: s.id,
        itemName: s.name,
        sector: 'stacks',
        downloadUrl: s.downloadUrl,
        repoUrl: s.githubUrl,
        installCommand: s.commands?.[0]?.cmd,
        technologies: s.technologies,
      });
    }

    return out;
  }, []);

  const filteredCached = useMemo(() => {
    const items = vaultStatus?.items || [];
    const q = search.trim().toLowerCase();
    return items.filter(i => {
      const matchSector = sectorFilter === 'all' || i.sector === sectorFilter;
      const matchSearch = !q || i.itemName.toLowerCase().includes(q) || i.fileName.toLowerCase().includes(q) || (i.technologies || '').toLowerCase().includes(q);
      return matchSector && matchSearch;
    });
  }, [vaultStatus, sectorFilter, search]);

  const filteredCatalog = useMemo(() => {
    const q = search.trim().toLowerCase();
    return catalogEntries.filter(c => {
      const matchSector = sectorFilter === 'all' || c.sector === sectorFilter;
      const matchSearch = !q || c.itemName.toLowerCase().includes(q) || (c.technologies || '').toLowerCase().includes(q);
      return matchSector && matchSearch;
    });
  }, [catalogEntries, sectorFilter, search]);

  const handleSaveVaultPath = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!vaultPathInput.trim()) return;
    try {
      await configureVaultRoot(vaultPathInput.trim());
      setShowPathConfig(false);
      showToast('Armazenamento Atualizado', `Cofre Quimera apontado para ${vaultPathInput.trim()}`, 'success');
    } catch (err: any) {
      showToast('Erro ao Alterar Pasta', err?.message || 'Caminho inválido.', 'error');
    }
  };

  const handleDownload = async (entry: VaultDownloadPayload) => {
    try {
      const saved = await downloadToVault(entry);
      showToast(
        'Salvo no Cofre Quimera',
        `${saved.itemName} (${formatBytes(saved.sizeBytes)}) gravado em ${saved.sector}/`,
        'success'
      );
    } catch (err: any) {
      showToast('Erro no Download', err?.message || 'Não foi possível baixar para o cofre.', 'error');
    }
  };

  const handlePushToRemote = async (itemId: string) => {
    if (!activeRemote) {
      showToast('Sem Servidor Remoto', 'Cadastre um servidor remoto no Advisor ou Hardware Hub primeiro.', 'info');
      return;
    }
    if (!hasSessionCredentials(activeRemote.id)) {
      setCredPromptServerId(activeRemote.id);
      return;
    }
    try {
      const result = await pushVaultItemToRemote({
        itemId,
        serverId: activeRemote.id,
        remoteDir,
        autoExtract: true,
        postCommand: postCommand.trim() || undefined,
        confirmed: true,
      });
      setPushResult(result);
      showToast(
        result.success ? 'Enviado via SFTP com Sucesso' : 'Envio Finalizado com Avisos',
        `${activeRemote.name} • ${formatBytes(result.bytesTransferred || 0)}`,
        result.success ? 'success' : 'error'
      );
    } catch (err: any) {
      showToast('Erro no Envio Remoto', err?.message || 'Falha SFTP.', 'error');
    }
  };

  const diskPct = useMemo(() => {
    if (!vaultStatus || vaultStatus.diskTotalGb <= 0) return 0;
    const used = vaultStatus.diskTotalGb - vaultStatus.diskFreeGb;
    return Math.min(100, Math.round((used / vaultStatus.diskTotalGb) * 100));
  }, [vaultStatus]);

  return (
    <div className="space-y-8">
      {/* Header & Self-Awareness Telemetry */}
      <div className="bg-gradient-to-br from-emerald-500/10 via-zinc-950 to-blue-500/10 border border-zinc-800 rounded-3xl p-6 md:p-8 space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-2">
            <div className="text-xs font-black uppercase tracking-widest text-emerald-400 flex items-center gap-2">
              <ChimeraEmblem className="w-4 h-4 text-emerald-400" /> Cofre Offline da Quimera — Autoconsciência de Disco & Espelhamento
            </div>
            <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-zinc-100">
              Armazene Stacks, Agentes & Ferramentas Dentro da Própria Quimera
            </h2>
            <p className="text-xs md:text-sm text-zinc-400 max-w-3xl leading-relaxed">
              Tudo que possui download pode ser baixado e setorizado diretamente no HD onde a Quimera está instalada (ideal para HDs dedicados de 1 TB+). Quando você precisar aplicar em um servidor remoto, a Quimera reconhece que já possui o pacote no banco local e envia via SFTP + SSH sem depender de links externos.
            </p>
          </div>

          <div className="flex flex-wrap gap-2 shrink-0">
            <button
              onClick={() => refreshVault()}
              disabled={vaultLoading}
              className="px-4 py-2.5 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 rounded-xl text-xs font-bold text-zinc-200 flex items-center gap-1.5"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${vaultLoading ? 'animate-spin' : ''}`} /> Atualizar Disco
            </button>
            <button
              onClick={() => {
                setVaultPathInput(vaultStatus?.vaultRoot || '');
                setShowPathConfig(v => !v);
              }}
              className="px-4 py-2.5 bg-emerald-500 hover:bg-emerald-400 text-zinc-950 rounded-xl text-xs font-black flex items-center gap-1.5"
            >
              <FolderOpen className="w-3.5 h-3.5" /> Apontar HD / Diretório
            </button>
          </div>
        </div>

        {/* Configure Vault Root Form */}
        {showPathConfig && (
          <form onSubmit={handleSaveVaultPath} className="bg-black/60 border border-emerald-500/30 rounded-2xl p-4 flex flex-col sm:flex-row gap-3 items-end">
            <div className="flex-1 w-full space-y-1">
              <label className="text-[10px] font-black uppercase tracking-widest text-zinc-400">
                Caminho Absoluto do Cofre no HD (ex: /mnt/hd1tb/chimera-vault)
              </label>
              <input
                type="text"
                value={vaultPathInput}
                onChange={e => setVaultPathInput(e.target.value)}
                placeholder="/mnt/hd1tb/chimera-vault"
                className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3.5 py-2.5 text-xs text-zinc-200 font-mono"
                required
              />
            </div>
            <button type="submit" className="px-5 py-2.5 bg-emerald-500 hover:bg-emerald-400 text-zinc-950 rounded-xl text-xs font-black">
              Salvar Diretório do HD
            </button>
          </form>
        )}

        {/* Storage Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-zinc-950/90 border border-zinc-800 rounded-2xl p-4 space-y-1">
            <div className="text-[10px] font-black uppercase tracking-widest text-zinc-500">Onde a Quimera Roda</div>
            <div className="text-xs font-mono text-emerald-400 truncate" title={vaultStatus?.chimeraInstallPath}>
              {vaultStatus?.chimeraInstallPath || '...'}
            </div>
            <div className="text-[10px] text-zinc-500 truncate" title={vaultStatus?.vaultRoot}>
              Cofre: {vaultStatus?.vaultRoot || '...'}
            </div>
          </div>

          <div className="bg-zinc-950/90 border border-zinc-800 rounded-2xl p-4 space-y-1.5">
            <div className="text-[10px] font-black uppercase tracking-widest text-zinc-500">
              Capacidade do HD ({vaultStatus?.diskMountPoint || '/'})
            </div>
            <div className="text-lg font-black text-zinc-100">
              {vaultStatus ? `${vaultStatus.diskFreeGb} GB livres` : '...'}
              <span className="text-xs font-normal text-zinc-500"> / {vaultStatus?.diskTotalGb ?? 0} GB</span>
            </div>
            <div className="h-1.5 bg-zinc-900 rounded-full overflow-hidden">
              <div className="h-full bg-emerald-500" style={{ width: `${diskPct}%` }} />
            </div>
          </div>

          <div className="bg-zinc-950/90 border border-zinc-800 rounded-2xl p-4 space-y-1">
            <div className="text-[10px] font-black uppercase tracking-widest text-zinc-500">Espaço Usado pelo Cofre</div>
            <div className="text-lg font-black text-blue-400">
              {vaultStatus ? `${vaultStatus.usedByVaultMb} MB` : '0 MB'}
            </div>
            <div className="text-[10px] text-zinc-500">Reserva segura de {vaultStatus?.headroomReserveGb ?? 2} GB protegida</div>
          </div>

          <div className="bg-zinc-950/90 border border-zinc-800 rounded-2xl p-4 space-y-1">
            <div className="text-[10px] font-black uppercase tracking-widest text-zinc-500">Pacotes Prontos Offline</div>
            <div className="text-lg font-black text-purple-400">
              {vaultStatus?.items.filter(i => i.existsOnDisk !== false).length ?? 0}
              <span className="text-xs font-normal text-zinc-500"> / {catalogEntries.length} catalogados</span>
            </div>
            <div className="text-[10px] text-zinc-500">Indexados em vault-index.json</div>
          </div>
        </div>

        {/* Sectors Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2">
          {(Object.keys(SECTOR_LABELS) as VaultSector[]).map(sec => {
            const st = vaultStatus?.sectorStats?.[sec] || { count: 0, totalBytes: 0 };
            return (
              <button
                key={sec}
                onClick={() => setSectorFilter(sectorFilter === sec ? 'all' : sec)}
                className={`p-3 rounded-xl border text-left transition-all ${
                  sectorFilter === sec
                    ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-300'
                    : 'bg-black/40 border-zinc-800 hover:border-zinc-700 text-zinc-300'
                }`}
              >
                <div className="text-[10px] font-black uppercase tracking-wider truncate">{SECTOR_LABELS[sec]}</div>
                <div className="text-xs font-bold mt-1">{st.count} itens</div>
                <div className="text-[10px] text-zinc-500 font-mono">{formatBytes(st.totalBytes)}</div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Remote SFTP Target Bar */}
      <div className="bg-zinc-950 border border-zinc-800 rounded-2xl p-5 space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <div className="text-[10px] font-black uppercase tracking-widest text-blue-400 flex items-center gap-1.5">
              <UploadCloud className="w-3.5 h-3.5" /> Destino para Upload SFTP & Implantação Direta do Cofre
            </div>
            <p className="text-xs text-zinc-400 mt-1">
              Escolha um servidor remoto cadastrado para enviar qualquer stack armazenada no HD da Quimera diretamente via SFTP.
            </p>
          </div>
          <button
            onClick={() => window.dispatchEvent(new CustomEvent('chimera:navigate', { detail: { tab: 'archadvisor' } }))}
            className="px-3.5 py-2 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 rounded-xl text-xs font-bold text-emerald-400 flex items-center gap-1.5 shrink-0"
          >
            <Bot className="w-3.5 h-3.5" /> Gerenciar Servidores no Advisor <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <div>
            <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-500 mb-1 block">Servidor Remoto Alvo</label>
            <select
              value={activeRemote?.id || ''}
              onChange={e => setSelectedRemoteId(e.target.value)}
              className="w-full bg-black border border-zinc-800 rounded-xl px-3 py-2.5 text-xs text-zinc-200"
            >
              {remoteServers.length === 0 ? (
                <option value="">Nenhum servidor remoto cadastrado</option>
              ) : (
                remoteServers.map(s => (
                  <option key={s.id} value={s.id}>
                    {s.name} ({s.username}@{s.host}:{s.port})
                  </option>
                ))
              )}
            </select>
          </div>
          <div>
            <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-500 mb-1 block">Pasta Destino no Remoto</label>
            <input
              type="text"
              value={remoteDir}
              onChange={e => setRemoteDir(e.target.value)}
              className="w-full bg-black border border-zinc-800 rounded-xl px-3 py-2.5 text-xs font-mono text-zinc-200"
            />
          </div>
          <div>
            <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-500 mb-1 block">Comando Pós-Upload (Opcional)</label>
            <input
              type="text"
              value={postCommand}
              onChange={e => setPostCommand(e.target.value)}
              placeholder="ex: docker compose up -d"
              className="w-full bg-black border border-zinc-800 rounded-xl px-3 py-2.5 text-xs font-mono text-zinc-200"
            />
          </div>
        </div>

        {credPromptServerId && (
          <form
            onSubmit={e => {
              e.preventDefault();
              setSessionCredentials(credPromptServerId, { password: credPassword });
              setCredPromptServerId(null);
              setCredPassword('');
              showToast('SSH Autenticado', 'Agora clique novamente em "Enviar p/ Remoto".', 'success');
            }}
            className="bg-amber-500/5 border border-amber-500/30 rounded-xl p-3 flex flex-wrap items-center gap-3"
          >
            <KeyRound className="w-4 h-4 text-amber-400" />
            <input
              type="password"
              value={credPassword}
              onChange={e => setCredPassword(e.target.value)}
              placeholder="Senha SSH da sessão para transferência SFTP"
              className="flex-1 min-w-[200px] bg-zinc-950 border border-zinc-800 rounded-lg px-3 py-2 text-xs text-zinc-200"
              required
            />
            <button type="submit" className="px-4 py-2 bg-amber-500 text-zinc-950 rounded-lg text-xs font-black">
              Autenticar
            </button>
          </form>
        )}

        {pushResult && (
          <div className={`rounded-xl border p-3 text-xs space-y-2 ${
            pushResult.success ? 'bg-emerald-500/5 border-emerald-500/30' : 'bg-red-500/5 border-red-500/30'
          }`}>
            <div className="font-bold flex items-center gap-2">
              {pushResult.success ? <CheckCircle2 className="w-4 h-4 text-emerald-400" /> : <AlertTriangle className="w-4 h-4 text-red-400" />}
              {pushResult.success ? 'Transferência e execução concluídas' : `Finalizado com código ${pushResult.exitCode}`}
            </div>
            {pushResult.stdout && <pre className="bg-black/70 p-2 rounded-lg text-[11px] font-mono text-zinc-300 whitespace-pre-wrap">{pushResult.stdout}</pre>}
            {pushResult.stderr && <pre className="bg-black/70 p-2 rounded-lg text-[11px] font-mono text-red-300 whitespace-pre-wrap">{pushResult.stderr}</pre>}
          </div>
        )}
      </div>

      {/* Filter & Search Bar */}
      <div className="flex flex-col md:flex-row gap-3 items-center justify-between">
        <div className="flex items-center bg-zinc-900 border border-zinc-800 p-1 rounded-2xl w-full md:w-auto">
          <button
            onClick={() => setViewFilter('cached')}
            className={`flex-1 md:flex-initial px-4 py-2 rounded-xl text-xs font-black flex items-center justify-center gap-2 transition-all ${
              viewFilter === 'cached' ? 'bg-emerald-500 text-zinc-950' : 'text-zinc-400 hover:text-zinc-200'
            }`}
          >
            <PackageCheck className="w-4 h-4" /> Baixados no Cofre ({vaultStatus?.items.length ?? 0})
          </button>
          <button
            onClick={() => setViewFilter('catalog')}
            className={`flex-1 md:flex-initial px-4 py-2 rounded-xl text-xs font-black flex items-center justify-center gap-2 transition-all ${
              viewFilter === 'catalog' ? 'bg-blue-500 text-zinc-950' : 'text-zinc-400 hover:text-zinc-200'
            }`}
          >
            <Database className="w-4 h-4" /> Catálogo Baixável ({catalogEntries.length})
          </button>
        </div>

        <div className="relative flex-1 w-full">
          <Search className="w-4 h-4 text-zinc-500 absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Filtrar por nome, tecnologia, setor ou arquivo..."
            className="w-full bg-zinc-900 border border-zinc-800 rounded-xl py-2.5 pl-11 pr-4 text-xs text-zinc-200 focus:outline-none focus:border-emerald-500/50"
          />
        </div>
      </div>

      {/* Items List */}
      {viewFilter === 'cached' ? (
        filteredCached.length === 0 ? (
          <div className="bg-zinc-950 border border-dashed border-zinc-800 rounded-3xl p-12 text-center space-y-3">
            <HardDrive className="w-10 h-10 text-zinc-700 mx-auto" />
            <div className="text-sm font-bold text-zinc-300">Nenhum pacote armazenado neste filtro ainda</div>
            <p className="text-xs text-zinc-500 max-w-md mx-auto">
              Alterne para <strong>Catálogo Baixável</strong> ou clique em <strong>Salvar no Cofre Quimera</strong> em qualquer stack/plataforma para espelhar dentro do HD local.
            </p>
            <button
              onClick={() => setViewFilter('catalog')}
              className="px-4 py-2 bg-blue-500 hover:bg-blue-400 text-zinc-950 rounded-xl text-xs font-black"
            >
              Explorar Catálogo Baixável
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredCached.map(item => (
              <div key={item.itemId} className="bg-zinc-950 border border-zinc-800 rounded-2xl p-5 space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-bold text-zinc-100">{item.itemName}</span>
                      <span className="px-2 py-0.5 rounded bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 text-[10px] font-black uppercase">
                        {SECTOR_LABELS[item.sector]}
                      </span>
                    </div>
                    <div className="text-[11px] font-mono text-zinc-400 mt-1">{item.relativePath}</div>
                  </div>
                  <span className="text-xs font-mono font-bold text-blue-400 shrink-0">
                    {formatBytes(item.sizeBytes)}
                  </span>
                </div>

                {item.technologies && (
                  <div className="text-[11px] text-zinc-400 truncate">{item.technologies}</div>
                )}

                <div className="text-[10px] font-mono text-zinc-600 truncate">
                  SHA-256: {item.sha256}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-zinc-900">
                  <button
                    onClick={() => handlePushToRemote(item.itemId)}
                    disabled={pushingItemId === item.itemId || !activeRemote}
                    className="px-3.5 py-2 bg-blue-500 hover:bg-blue-400 text-zinc-950 rounded-xl text-xs font-black flex items-center gap-1.5 disabled:opacity-40"
                  >
                    {pushingItemId === item.itemId ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <UploadCloud className="w-3.5 h-3.5" />}
                    Enviar p/ Remoto ({activeRemote?.name || 'Sem SSH'})
                  </button>

                  <button
                    onClick={() => removeVaultItem(item.itemId)}
                    className="px-3 py-2 bg-zinc-900 hover:bg-red-500/10 border border-zinc-800 hover:border-red-500/30 text-zinc-400 hover:text-red-400 rounded-xl text-xs font-bold flex items-center gap-1"
                  >
                    <Trash2 className="w-3.5 h-3.5" /> Remover
                  </button>
                </div>
              </div>
            ))}
          </div>
        )
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredCatalog.slice(0, 90).map(entry => {
            const cached = getVaultItem(entry.itemId);
            const isDownloading = downloadingItemId === entry.itemId;
            return (
              <div key={entry.itemId} className="bg-zinc-950 border border-zinc-800 rounded-2xl p-4 flex flex-col justify-between gap-3">
                <div className="space-y-1.5">
                  <div className="flex items-start justify-between gap-2">
                    <span className="text-xs font-bold text-zinc-100">{entry.itemName}</span>
                    <span className="px-2 py-0.5 rounded bg-zinc-900 border border-zinc-800 text-[9px] font-black uppercase text-zinc-400 shrink-0">
                      {entry.sector}
                    </span>
                  </div>
                  {entry.technologies && (
                    <div className="text-[11px] text-zinc-500 line-clamp-2">{entry.technologies}</div>
                  )}
                  <div className="text-[10px] font-mono text-zinc-600 truncate">
                    {entry.zipUrl || entry.downloadUrl || entry.repoUrl || 'Receita de Instalação'}
                  </div>
                </div>

                {cached ? (
                  <div className="flex items-center justify-between gap-2 pt-2 border-t border-zinc-900">
                    <span className="text-[11px] font-bold text-emerald-400 flex items-center gap-1">
                      <ShieldCheck className="w-3.5 h-3.5" /> No Cofre ({formatBytes(cached.sizeBytes)})
                    </span>
                    <button
                      onClick={() => handlePushToRemote(entry.itemId)}
                      disabled={!activeRemote || pushingItemId === entry.itemId}
                      className="px-2.5 py-1.5 bg-blue-500/15 hover:bg-blue-500/25 border border-blue-500/30 text-blue-300 rounded-lg text-[10px] font-bold disabled:opacity-40"
                    >
                      Upload SFTP
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={() => handleDownload(entry)}
                    disabled={isDownloading}
                    className="w-full py-2 bg-zinc-900 hover:bg-emerald-500 hover:text-zinc-950 border border-zinc-800 text-zinc-200 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-all disabled:opacity-50"
                  >
                    {isDownloading ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Download className="w-3.5 h-3.5" />}
                    {isDownloading ? 'Baixando p/ HD...' : 'Baixar p/ Cofre Local'}
                  </button>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
