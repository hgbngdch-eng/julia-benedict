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

  // === WORKSTATIONS IA & AGÊNTICOS (21): 1 pure | 9 enhanced | 11 turnkey ===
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

  // Turnkey / Soluções Completas de IA & Agentes (11)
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
};

export function getOsDeliveryTier(id: string): (OsTierEntry & OsTierDefinition) | undefined {
  const entry = OS_DELIVERY_TIERS[id];
  if (!entry) return undefined;
  return {
    ...entry,
    ...OS_TIER_DEFINITIONS[entry.tier],
  };
}
