export type OsDeliveryTier = 'pure' | 'enhanced' | 'turnkey';

export interface OsTierDefinition {
  key: OsDeliveryTier;
  label: string;
  shortLabel: string;
  description: string;
  dotClass: string;
  textClass: string;
  activeBtnClass: string;
  headerBadgeClass: string;
}

export const OS_TIER_DEFINITIONS: Record<OsDeliveryTier, OsTierDefinition> = {
  pure: {
    key: 'pure',
    label: 'Puro / Base',
    shortLabel: 'Puro',
    description:
      'Sistema operacional base e enxuto, sem suítes prontas nem drivers proprietários embutidos de fábrica. Máximo controle para você montar a stack do zero.',
    dotClass: 'bg-sky-400',
    textClass: 'text-sky-400',
    activeBtnClass: 'bg-sky-500 text-zinc-950 border-sky-400 shadow-lg shadow-sky-500/20',
    headerBadgeClass: 'bg-sky-500/10 text-sky-400 border-sky-500/25',
  },
  enhanced: {
    key: 'enhanced',
    label: 'Com Melhorias / Drivers',
    shortLabel: 'Melhorias',
    description:
      'Ainda é um SO base flexível (não é um appliance fechado), mas já entrega kernels ajustados, drivers prontos (GPU/SBC), snapshots, devcontainers ou automação de fábrica.',
    dotClass: 'bg-amber-400',
    textClass: 'text-amber-400',
    activeBtnClass: 'bg-amber-500 text-zinc-950 border-amber-400 shadow-lg shadow-amber-500/20',
    headerBadgeClass: 'bg-amber-500/10 text-amber-400 border-amber-500/25',
  },
  turnkey: {
    key: 'turnkey',
    label: 'Turnkey (Completo / Pronto)',
    shortLabel: 'Turnkey',
    description:
      'Solução completa e opinativa voltada a uma finalidade específica — já sobe pronta para operar com painel dedicado, firewall, pilha corporativa de IA ou camada agêntica integrada.',
    dotClass: 'bg-emerald-400',
    textClass: 'text-emerald-400',
    activeBtnClass: 'bg-emerald-500 text-zinc-950 border-emerald-400 shadow-lg shadow-emerald-500/20',
    headerBadgeClass: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/25',
  },
};

export interface OsTierEntry {
  tier: OsDeliveryTier;
  rationale: string;
}

export const OS_DELIVERY_TIERS: Record<string, OsTierEntry> = {
  // === SISTEMAS OS (43): 27 pure | 10 enhanced | 6 turnkey ===
  // Pure / Base (27)
  'alpine-linux': { tier: 'pure', rationale: 'Base Linux mínima (musl + BusyBox) para instalar exatamente o necessário via apk.' },
  'flatcar-linux': { tier: 'pure', rationale: 'Base imutável limpa de containers com updates A/B, sem suítes de aplicativos.' },
  'fedora-coreos': { tier: 'pure', rationale: 'Base imutável minimalista provisionada via Butane/Ignition.' },
  'debian-stable': { tier: 'pure', rationale: 'Base universal pura para servidores, KVM e infraestrutura crítica.' },
  'ubuntu-server': { tier: 'pure', rationale: 'Base LTS de servidor limpa; stacks de GPU, Docker ou KVM são instaladas sob demanda.' },
  'rocky-alma-linux': { tier: 'pure', rationale: 'Base corporativa 1:1 com RHEL sem camadas extras opinionadas.' },
  'arch-linux-lts': { tier: 'pure', rationale: 'Distribuição KISS pura onde o administrador define cada componente.' },
  freebsd: { tier: 'pure', rationale: 'Sistema Unix base limpo com ZFS, Jails e bhyve para construção manual.' },
  sel4: { tier: 'pure', rationale: 'Microkernel formalmente verificado — núcleo mínimo para sistemas críticos.' },
  nixos: { tier: 'pure', rationale: 'Base declarativa pura: todo o comportamento é definido pelo administrador em código Nix.' },
  bottlerocket: { tier: 'pure', rationale: 'Host minimalista da AWS voltado exclusivamente a hospedar nós de containers.' },
  'photon-os': { tier: 'pure', rationale: 'Base enxuta otimizada pela VMware/Broadcom para containers e VMs.' },
  'azure-linux': { tier: 'pure', rationale: 'Base Linux corporativa mínima da Microsoft para containers e AKS.' },
  'garden-linux': { tier: 'pure', rationale: 'Base Debian enxuta mantida pela SAP para clusters Kubernetes cloud.' },
  wolfi: { tier: 'pure', rationale: 'Un-distro mínima glibc/apk com foco em zero-CVE para containers.' },
  almalinux: { tier: 'pure', rationale: 'Base empresarial ABI-compatível com RHEL.' },
  rhel: { tier: 'pure', rationale: 'Base corporativa padrão Red Hat (sem a suíte RHEL AI pré-embarcada).' },
  'centos-stream': { tier: 'pure', rationale: 'Base upstream contínua do ecossistema RHEL.' },
  openeuler: { tier: 'pure', rationale: 'Base servidor corporativa aberta multi-arquitetura.' },
  'void-linux': { tier: 'pure', rationale: 'Base minimalista independente com runit e XBPS.' },
  'chimera-linux': { tier: 'pure', rationale: 'Base minimalista independente com LLVM/Clang, musl e userland BSD.' },
  gentoo: { tier: 'pure', rationale: 'Meta-distribuição base de controle granular via Portage.' },
  'raspberry-pi-os': { tier: 'pure', rationale: 'Edição Lite 64-bit sem interface gráfica — base Debian limpa para ARM.' },
  openbsd: { tier: 'pure', rationale: 'Sistema Unix base auditado com PF, OpenSSH e vmm.' },
  netbsd: { tier: 'pure', rationale: 'BSD base minimalista e portátil com pkgsrc e NVMM.' },
  dragonflybsd: { tier: 'pure', rationale: 'BSD base focado em SMP e sistema de arquivos HAMMER2.' },
  openindiana: { tier: 'pure', rationale: 'Base comunitária illumos com ZFS, Zones e DTrace.' },

  // Enhanced / Base com Melhorias & Automação (10)
  'clear-linux': { tier: 'enhanced', rationale: 'Base Intel aprimorada com otimizações agressivas de compilador e modelo stateless.' },
  dietpi: { tier: 'enhanced', rationale: 'Derivado do Debian com tuning leve e assistente dietpi-software automatizado.' },
  armbian: { tier: 'enhanced', rationale: 'Debian/Ubuntu com kernels afinados para SBCs ARM/RISC-V e painel armbian-config.' },
  'oracle-linux': { tier: 'enhanced', rationale: 'Base RHEL aprimorada com kernel UEK próprio, DTrace e suporte a Ksplice.' },
  'fedora-server': { tier: 'enhanced', rationale: 'Base Fedora que já entrega painel web Cockpit, Podman e SELinux pré-configurados.' },
  'opensuse-leap': { tier: 'enhanced', rationale: 'Servidor alinhado ao SLE com YaST, Btrfs e Snapper (snapshots/rollback) prontos.' },
  'opensuse-microos': { tier: 'enhanced', rationale: 'Host transacional Btrfs pronto para rollback automático e provisionamento Ignition.' },
  'ubuntu-core': { tier: 'enhanced', rationale: 'Ubuntu endurecido e transacional via Snaps com OTA atômico e suporte TPM/FDE.' },
  kairos: { tier: 'enhanced', rationale: 'Meta-distribuição que transforma bases Linux em nós edge imutáveis com upgrades OCI.' },
  hardenedbsd: { tier: 'enhanced', rationale: 'Fork do FreeBSD aprimorado com mitigações extras de memória (ASLR, SafeStack, CFI).' },

  // Turnkey / Soluções Completas Prontas (6)
  opnsense: { tier: 'turnkey', rationale: 'Appliance completa de firewall/roteador FreeBSD com interface web, VLANs, VPN e IDS/IPS.' },
  pfsense: { tier: 'turnkey', rationale: 'Appliance completa de firewall/roteador FreeBSD pronta para produção e borda de rede.' },
  vyos: { tier: 'turnkey', rationale: 'SO de roteamento completo com CLI unificada para BGP, OSPF, WireGuard e VXLAN.' },
  openwrt: { tier: 'turnkey', rationale: 'Sistema embarcado completo de roteador/AP com interface web LuCI e gestão SQM/Wi-Fi.' },
  ipfire: { tier: 'turnkey', rationale: 'Firewall modular completo por zonas de rede com IPS e proxy integrados.' },
  'talos-linux': { tier: 'turnkey', rationale: 'SO imutável sem SSH que sobe diretamente como nó gerenciado por API Kubernetes (talosctl).' },

  // === WORKSTATIONS IA & AGÊNTICOS (27): 1 pure | 9 enhanced | 17 turnkey ===
  // Pure / Base (1)
  endeavouros: { tier: 'pure', rationale: 'Base Arch enxuta e próxima do vanilla — ideal para montar CUDA/ROCm/Strix Halo sem bloat.' },

  // Enhanced / Workstations com Drivers & Melhorias (9)
  cachyos: { tier: 'enhanced', rationale: 'Arch com pacotes x86-64-v3/v4, kernel linux-cachyos e escalonador BORE/EEVDF.' },
  'pop-os-nvidia': { tier: 'enhanced', rationale: 'Ubuntu/COSMIC com ISO oficial já trazendo driver NVIDIA proprietário e base CUDA.' },
  'garuda-linux': { tier: 'enhanced', rationale: 'Arch com kernel Zen e snapshots Btrfs automáticos para testar CUDA/ROCm com segurança.' },
  'nobara-linux': { tier: 'enhanced', rationale: 'Fedora com patches de performance e assistente simplificado de drivers GPU/codecs.' },
  biglinux: { tier: 'enhanced', rationale: 'Arch/Manjaro + KDE com central gráfica e atalhos fáceis para Docker, drivers e IA.' },
  'tuxedo-os': { tier: 'enhanced', rationale: 'Ubuntu + KDE com kernels recentes e TUXEDO Control Center para controle térmico/GPU.' },
  'bluefin-dx': { tier: 'enhanced', rationale: 'Fedora/bootc imutável (GNOME) com devcontainers, Distrobox e variante NVIDIA assinada.' },
  'aurora-dx': { tier: 'enhanced', rationale: 'Fedora/bootc imutável (KDE) com devcontainers, Distrobox e variante NVIDIA OCI.' },
  'omarchy-linux': { tier: 'enhanced', rationale: 'Arch + Hyprland + Neovim pré-ajustado com Agents Panel para fluxos CLI de código.' },

  // Turnkey / Soluções Completas de IA & Agentes (17)
  'linux-ai-os': { tier: 'turnkey', rationale: 'Desktop pronto com Ollama e assistentes locais integrados fora da caixa.' },
  'makululinux-ai': { tier: 'turnkey', rationale: 'Desktop completo com Rift Desktop, Electra AI Center e modelos Electra-Micro.' },
  'deepin-uos-ai': { tier: 'turnkey', rationale: 'Desktop refinado com ecossistema UOS AI integrado nativamente aos apps do sistema.' },
  'nvidia-dgx-os': { tier: 'turnkey', rationale: 'Pilha completa de datacenter calibrada pela NVIDIA (CUDA, cuDNN, NCCL, TensorRT-LLM).' },
  'nvidia-dgx-spark-os': { tier: 'turnkey', rationale: 'Imagem completa com DGX Dashboard dedicada ao supercomputador de mesa DGX Spark.' },
  'nvidia-jetpack-l4t': { tier: 'turnkey', rationale: 'Plataforma completa L4T (CUDA, TensorRT, cuDNN) para robótica e Edge AI Jetson.' },
  'rhel-ai': { tier: 'turnkey', rationale: 'Plataforma enterprise bootável completa com InstructLab, Granite e vLLM validados.' },
  'suse-ai': { tier: 'turnkey', rationale: 'Plataforma corporativa completa Kubernetes + Linux Micro + charts de IA privada e RAG.' },
  agentux: { tier: 'turnkey', rationale: 'SO agêntico imutável completo com Agent Cockpit, barramento mediado e agentes integrados.' },
  'aios-agent-os': { tier: 'turnkey', rationale: 'Kernel/runtime completo dedicado a escalonamento multi-agente, memória e sandboxes MCP.' },
  'alibaba-cloud-linux-agentic': { tier: 'turnkey', rationale: 'SO cloud agent-first completo com cosh, AgentSecCore, AgentSight (eBPF) e Token-Less.' },
  'letta-agent-os': { tier: 'turnkey', rationale: 'Sistema operacional de memória completo para agentes com persistência, RAM virtual e tool calling.' },
  'vstorm-agentic-os': { tier: 'turnkey', rationale: 'Plataforma enterprise self-hosted completa para gerenciar digital coworkers com MCP e navegador.' },
  'agentsea-agentdesk': { tier: 'turnkey', rationale: 'Ambiente desktop virtual completo com daemon agentd e DeviceBay para agentes de computer-use.' },
  'os-copilot-friday': { tier: 'turnkey', rationale: 'Framework geral de SO completo com agente FRIDAY e biblioteca cumulativa auto-sintetizada de skills.' },
  'openhands-sandbox': { tier: 'turnkey', rationale: 'Sandbox de SO isolada completa em Docker para execução segura de agentes de engenharia de software.' },
  'open-interpreter-01-os': { tier: 'turnkey', rationale: 'Ecossistema completo de SO conversacional para controle do computador por voz e execução local.' },

  // === HOSTS DE APLICAÇÃO & STORAGE (30): 0 pure | 5 enhanced | 25 turnkey ===
  // Enhanced / Camadas Modulares com Drivers & Automação (5)
  openmediavault: { tier: 'enhanced', rationale: 'Base Debian aberta com extensões omv-extras, ZFS modular e gerenciador de plugins de storage.' },
  'dockge-host': { tier: 'enhanced', rationale: 'Gerenciador moderno e reativo de múltiplos compose.yaml mantendo o sistema Linux base intacto.' },
  'arc-loader-nas': { tier: 'enhanced', rationale: 'Bootloader inteligente com injeção automática de drivers e patches de hardware bare-metal.' },
  rockstor: { tier: 'enhanced', rationale: 'Appliance de storage construída sobre openSUSE Leap com kernel afinado e automação Btrfs Rock-ons.' },
  easynas: { tier: 'enhanced', rationale: 'Distribuição aberta construída em openSUSE com gerenciamento web nativo de subvolumes e RAID Btrfs.' },

  // Turnkey / Soluções Completas Prontas & Appliances (25)
  'zimaos-host': { tier: 'turnkey', rationale: 'Sistema operacional completo de nuvem pessoal com Docker embutido, RAID facilitado e suporte nativo a apps de IA.' },
  umbrelos: { tier: 'turnkey', rationale: 'SO turnkey doméstico com app store de 1 clique, nós de Bitcoin/Lightning e gerenciador de containers isolados.' },
  'casaos-host': { tier: 'turnkey', rationale: 'Painel e ecossistema turnkey para x86/ARM com visual moderno, terminal integrado e catálogo com centenas de apps.' },
  'unraid-os': { tier: 'turnkey', rationale: 'SO turnkey proprietário que roda em RAM com array de discos heterogêneos, cache SSD e vasta loja Community Apps.' },
  'truenas-scale-os': { tier: 'turnkey', rationale: 'Appliance empresarial pronta baseada em Debian com OpenZFS, Docker/Compose nativo e catálogo TrueCharts.' },
  'yunohost-host': { tier: 'turnkey', rationale: 'Appliance Debian completa com SSO web, servidor de e-mail integrado, DNS dinâmico e empacotamento declarativo.' },
  'easypanel-host': { tier: 'turnkey', rationale: 'PaaS turnkey moderno alimentado por Docker com proxy Traefik integrado, SSL automático e banco de dados gerenciado.' },
  'sandstorm-host': { tier: 'turnkey', rationale: 'Appliance de produtividade focada em segurança criptográfica com grãos granulares de permissão por documento.' },
  'runtipi-host': { tier: 'turnkey', rationale: 'Orquestrador turnkey de homelab com app store curada, Traefik reverse proxy e configuração zero-touch.' },
  'cosmos-host': { tier: 'turnkey', rationale: 'Servidor seguro com Smart Shield, proxy reverso anti-DDoS, autenticação multi-fator e Docker marketplace.' },
  startos: { tier: 'turnkey', rationale: 'SO turnkey focado em soberania digital com rede Tor nativa, backups criptografados e sandbox de serviços.' },
  'home-assistant-os': { tier: 'turnkey', rationale: 'Appliance embarcada completa com Home Assistant Core, Supervisor de add-ons Docker e drivers de IoT.' },
  'synology-dsm-host': { tier: 'turnkey', rationale: 'Sistema operacional proprietário da Synology com interface desktop web, SHR, Btrfs e centro de pacotes.' },
  'qnap-qts-host': { tier: 'turnkey', rationale: 'Sistema operacional proprietário da QNAP com Qtier, Container Station, Virtualization Station e QTS App Center.' },
  'asustor-adm-host': { tier: 'turnkey', rationale: 'Sistema proprietário da Asustor com painel estilo tablet, MyArchive, App Central e suporte a containers Docker.' },
  'terramaster-tos-host': { tier: 'turnkey', rationale: 'Sistema proprietário da TerraMaster com suporte a TRAID+, centro de aplicações e virtualização de containers.' },
  'nextcloud-aio': { tier: 'turnkey', rationale: 'Suíte completa e orquestrada de colaboração, arquivos, escritório Collabora e backups Borg automatizados.' },
  cloudron: { tier: 'turnkey', rationale: 'Plataforma empresarial de hospedagem com gerenciamento automatizado de DNS, e-mail, SSL e atualizações de apps.' },
  'cozy-cloud-host': { tier: 'turnkey', rationale: 'Nuvem pessoal soberana com conectores automáticos de faturas/bancos e armazenamento unificado de dados.' },
  hexos: { tier: 'turnkey', rationale: 'Appliance de storage simplificada construída em parceria sobre TrueNAS SCALE com assistente guiado de setup.' },
  xigmanas: { tier: 'turnkey', rationale: 'Appliance completa e robusta baseada em FreeBSD com OpenZFS, iSCSI target, SMB/NFS e baixo consumo de RAM.' },
  freedombox: { tier: 'turnkey', rationale: 'Servidor pessoal voltado a privacidade com Plinth, Tor, VPN e serviços federados em hardware de baixo custo.' },
  nethserver: { tier: 'turnkey', rationale: 'Appliance all-in-one corporativa e doméstica modularizada em microsserviços containers sobre Rocky Linux.' },
  'univention-ucs': { tier: 'turnkey', rationale: 'Servidor corporativo e educacional completo com Active Directory, portal web SSO e App Center auditado.' },
  'turnkey-linux': { tier: 'turnkey', rationale: 'Biblioteca com mais de 100 appliances prontas para uso imediato com Webmin e backup TKLBAM.' },
};

export function getOsDeliveryTier(id: string): (OsTierEntry & OsTierDefinition) | undefined {
  const entry = OS_DELIVERY_TIERS[id];
  if (!entry) return undefined;
  return {
    ...entry,
    ...OS_TIER_DEFINITIONS[entry.tier],
  };
}
