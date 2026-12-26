import { Platform, VideoLink, VisualCategory } from './types';

export interface DistroMediaEntry {
  visualCategory: VisualCategory;
  brandCode: string;
  accentHex: string;
  imageCaption: string;
  officialVideoChannelUrl?: string;
  videos: VideoLink[];
}

function ytSearch(query: string): string {
  return `https://www.youtube.com/results?search_query=${encodeURIComponent(query)}`;
}

function buildOsMedia(opts: {
  category: VisualCategory;
  code: string;
  accent: string;
  caption: string;
  name: string;
  queryBase: string;
  officialChannel?: string;
  officialChannelLabel?: string;
  tutorialTitle?: string;
  deepDiveTitle?: string;
  compareQuery?: string;
  compareTitle?: string;
}): DistroMediaEntry {
  const videos: VideoLink[] = [
    {
      title: opts.tutorialTitle || `Instalação e configuração inicial: ${opts.name} (2026)`,
      url: ytSearch(`${opts.queryBase} install setup tutorial 2026`),
      kind: 'tutorial',
      channel: 'YouTube · Guias 2026',
      year: '2026',
    },
    {
      title: opts.deepDiveTitle || `Arquitetura e uso em servidores: ${opts.name}`,
      url: ytSearch(`${opts.queryBase} server virtualization deep dive`),
      kind: 'deep-dive',
      channel: 'YouTube · Deep Dive',
      year: '2025/2026',
    },
  ];

  if (opts.officialChannel) {
    videos.push({
      title: opts.officialChannelLabel || `Canal oficial no YouTube — ${opts.name}`,
      url: opts.officialChannel,
      kind: 'official',
      channel: 'Canal Oficial',
      year: 'Atualizado',
    });
  } else {
    videos.push({
      title: opts.compareTitle || `Comparativos e alternativas envolvendo ${opts.name}`,
      url: ytSearch(opts.compareQuery || `${opts.queryBase} vs alternative 2026`),
      kind: 'comparison',
      channel: 'YouTube · Comparativos',
      year: '2026',
    });
  }

  return {
    visualCategory: opts.category,
    brandCode: opts.code,
    accentHex: opts.accent,
    imageCaption: opts.caption,
    officialVideoChannelUrl: opts.officialChannel,
    videos,
  };
}

export const DISTRO_MEDIA: Record<string, DistroMediaEntry> = {
  // 1–14: Original OSes
  'alpine-linux': buildOsMedia({
    category: 'os-minimal',
    code: 'ALP',
    accent: '#06b6d4',
    caption: 'Linux ultraleve (~130 MB) baseado em musl libc e BusyBox para containers, edge e VMs enxutas.',
    name: 'Alpine Linux',
    queryBase: 'Alpine Linux server Docker LXC',
    tutorialTitle: 'Alpine Linux em produção: instalação, apk e OpenRC (2026)',
    deepDiveTitle: 'Por que o Alpine domina imagens Docker e containers LXC',
    compareQuery: 'Alpine Linux vs Debian Slim vs Wolfi',
    compareTitle: 'Alpine Linux vs Debian Slim vs Wolfi OS',
  }),
  'talos-linux': buildOsMedia({
    category: 'os-immutable',
    code: 'TLS',
    accent: '#f97316',
    caption: 'SO Linux imutável, sem SSH e 100% gerenciado por API para clusters Kubernetes e KubeVirt.',
    name: 'Talos Linux',
    queryBase: 'Talos Linux Kubernetes bare metal',
    officialChannel: 'https://www.youtube.com/@TalosBySidero',
    officialChannelLabel: 'Canal oficial Talos Linux (@TalosBySidero)',
    tutorialTitle: 'Talos Linux: cluster Kubernetes imutável passo a passo (2026)',
    deepDiveTitle: 'TalosCon 2026: arquitetura reativa COSI e segurança sem SSH',
  }),
  'flatcar-linux': buildOsMedia({
    category: 'os-immutable',
    code: 'FLT',
    accent: '#38bdf8',
    caption: 'Sucessor comunitário do CoreOS com partições A/B, updates atômicos e provisionamento Ignition.',
    name: 'Flatcar Container Linux',
    queryBase: 'Flatcar Container Linux Ignition',
    tutorialTitle: 'Flatcar Container Linux: setup com Ignition e Docker/Podman (2026)',
    deepDiveTitle: 'Atualizações atômicas A/B e clusters imutáveis com Flatcar',
    compareQuery: 'Flatcar vs Talos vs Fedora CoreOS',
    compareTitle: 'Flatcar vs Talos Linux vs Fedora CoreOS (2026)',
  }),
  'fedora-coreos': buildOsMedia({
    category: 'os-immutable',
    code: 'FCOS',
    accent: '#3b82f6',
    caption: 'SO minimalista auto-atualizável da família Fedora/Red Hat para frotas de containers e bootc.',
    name: 'Fedora CoreOS',
    queryBase: 'Fedora CoreOS Ignition Butane',
    officialChannel: 'https://www.youtube.com/@fedora',
    officialChannelLabel: 'Canal oficial Fedora Project (@fedora)',
    tutorialTitle: 'Fedora CoreOS: provisionando hosts com Butane e Ignition',
    deepDiveTitle: 'ECossistema bootc e imagens OCI bootáveis no Fedora',
  }),
  'debian-stable': buildOsMedia({
    category: 'os-server',
    code: 'DEB',
    accent: '#ec4899',
    caption: 'A base universal mais estável para servidores, clusters KVM, Proxmox e hospedagem crítica.',
    name: 'Debian Stable',
    queryBase: 'Debian 13 Trixie server KVM',
    officialChannel: 'https://www.youtube.com/@DebianBrasilOficial',
    officialChannelLabel: 'Debian Brasil Oficial (@DebianBrasilOficial)',
    tutorialTitle: 'Debian 13 Server: instalação limpa, hardening e KVM (2026)',
    deepDiveTitle: 'Por que o Debian continua sendo a base do Proxmox e TrueNAS SCALE',
  }),
  'ubuntu-server': buildOsMedia({
    category: 'os-server',
    code: 'UBU',
    accent: '#f97316',
    caption: 'Equilíbrio entre estabilidade LTS, kernels HWE modernos e suporte amplo a GPUs/IA.',
    name: 'Ubuntu Server',
    queryBase: 'Ubuntu Server 26.04 LTS KVM GPU',
    officialChannel: 'https://www.youtube.com/@CanonicalUbuntu',
    officialChannelLabel: 'Canal oficial Canonical Ubuntu (@CanonicalUbuntu)',
    tutorialTitle: 'Ubuntu Server LTS: instalação, netplan, UFW e Docker (2026)',
    deepDiveTitle: 'GPU passthrough, CUDA e virtualização KVM no Ubuntu Server',
  }),
  'rocky-alma-linux': buildOsMedia({
    category: 'os-server',
    code: 'RKY',
    accent: '#10b981',
    caption: 'Reconstrução enterprise 1:1 compatível com Red Hat Enterprise Linux (ciclo de 10 anos).',
    name: 'Rocky Linux',
    queryBase: 'Rocky Linux 9 10 server KVM',
    officialChannel: 'https://www.youtube.com/@rockylinux',
    officialChannelLabel: 'Canal oficial Rocky Linux (@rockylinux)',
    tutorialTitle: 'Rocky Linux: instalação corporativa, SELinux e Cockpit/KVM',
    deepDiveTitle: 'Rocky Linux vs AlmaLinux vs RHEL em produção (2026)',
  }),
  'clear-linux': buildOsMedia({
    category: 'os-server',
    code: 'CLR',
    accent: '#0ea5e9',
    caption: 'Distribuição stateless com otimizações agressivas de compilador para arquiteturas Intel.',
    name: 'Clear Linux',
    queryBase: 'Intel Clear Linux server benchmark',
    tutorialTitle: 'Clear Linux OS: instalação e uso com swupd/containers',
    deepDiveTitle: 'Benchmarks de CPU e arquitetura stateless do Clear Linux',
    compareQuery: 'Clear Linux vs Ubuntu vs Debian benchmark',
    compareTitle: 'Clear Linux vs Ubuntu e Debian em performance',
  }),
  'arch-linux-lts': buildOsMedia({
    category: 'os-server',
    code: 'ARC',
    accent: '#0ea5e9',
    caption: 'Distribuição KISS enxuta com kernel LTS para quem exige controle total de KVM e VFIO.',
    name: 'Arch Linux (LTS)',
    queryBase: 'Arch Linux LTS server VFIO KVM',
    tutorialTitle: 'Arch Linux com kernel LTS: base minimalista e hardening',
    deepDiveTitle: 'GPU passthrough VFIO avançado em hosts Arch Linux',
    compareQuery: 'Arch Linux LTS vs Debian vs Void Linux',
    compareTitle: 'Arch Linux LTS vs Debian vs Void para power users',
  }),
  dietpi: buildOsMedia({
    category: 'os-bsd',
    code: 'DPI',
    accent: '#84cc16',
    caption: 'Derivado ultraleve do Debian otimizado para SBCs (Raspberry Pi, Orange Pi) e mini-PCs.',
    name: 'DietPi',
    queryBase: 'DietPi Raspberry Pi mini PC server',
    tutorialTitle: 'DietPi: transformando SBCs e mini-PCs em servidores leves',
    deepDiveTitle: 'Automação via dietpi-software: Docker, Pi-hole e VPN',
    compareQuery: 'DietPi vs Raspberry Pi OS Lite vs Armbian',
    compareTitle: 'DietPi vs Raspberry Pi OS Lite vs Armbian (2026)',
  }),
  freebsd: buildOsMedia({
    category: 'os-bsd',
    code: 'FBD',
    accent: '#ef4444',
    caption: 'Sistema Unix completo com OpenZFS, Jails, firewall PF e hipervisor nativo bhyve.',
    name: 'FreeBSD',
    queryBase: 'FreeBSD 14 server ZFS Jails bhyve',
    officialChannel: 'https://www.youtube.com/@FreeBSDProject',
    officialChannelLabel: 'Canal oficial FreeBSD (@FreeBSDProject)',
    tutorialTitle: 'FreeBSD para servidores: ZFS, Jails e bhyve na prática',
    deepDiveTitle: 'Por que FreeBSD se destaca em redes, storage e segurança',
  }),
  sel4: buildOsMedia({
    category: 'os-minimal',
    code: 'SL4',
    accent: '#a855f7',
    caption: 'Microkernel formalmente verificado matematicamente para sistemas críticos e tempo real.',
    name: 'seL4',
    queryBase: 'seL4 microkernel formal verification',
    tutorialTitle: 'Introdução ao seL4: compilando e rodando exemplos',
    deepDiveTitle: 'Verificação formal e isolamento extremo no microkernel seL4',
    compareQuery: 'seL4 vs QNX vs Zephyr RTOS',
    compareTitle: 'seL4 vs QNX e outros microkernels em tempo real',
  }),
  nixos: buildOsMedia({
    category: 'os-immutable',
    code: 'NIX',
    accent: '#38bdf8',
    caption: 'SO declarativo e reproduzível com rollbacks atômicos definidos em código (.nix / Flakes).',
    name: 'NixOS',
    queryBase: 'NixOS server flakes homelab 2026',
    officialChannel: 'https://www.youtube.com/@NixOS-Foundation',
    officialChannelLabel: 'Canal oficial NixOS (@NixOS-Foundation)',
    tutorialTitle: 'NixOS em servidores: configuration.nix, Flakes e rollbacks',
    deepDiveTitle: 'Infraestrutura 100% reproduzível com NixOS + Colmena/Deploy-rs',
  }),

  // 15–22: Immutable / Container / K8s OSes
  bottlerocket: buildOsMedia({
    category: 'os-immutable',
    code: 'BTR',
    accent: '#f59e0b',
    caption: 'SO Linux minimalista da AWS focado exclusivamente em hospedar containers (EKS/ECS/K8s).',
    name: 'Bottlerocket',
    queryBase: 'AWS Bottlerocket OS EKS containers',
    tutorialTitle: 'AWS Bottlerocket: nós seguros para Kubernetes e EKS',
    deepDiveTitle: 'API settings, admin container e updates atômicos no Bottlerocket',
    compareQuery: 'Bottlerocket vs Talos vs Flatcar',
    compareTitle: 'Bottlerocket vs Talos Linux vs Flatcar',
  }),
  kairos: buildOsMedia({
    category: 'os-immutable',
    code: 'KRS',
    accent: '#14b8a6',
    caption: 'Meta-distribuição que transforma Ubuntu, Rocky, Alpine ou openSUSE em SO edge imutável.',
    name: 'Kairos',
    queryBase: 'Kairos immutable edge Linux K3s',
    tutorialTitle: 'Kairos: transformando sua distro favorita em SO edge imutável',
    deepDiveTitle: 'Clusters P2P auto-organizáveis e upgrades via OCI no Kairos',
    compareQuery: 'Kairos vs Talos vs MicroOS edge',
    compareTitle: 'Kairos vs Talos Linux vs openSUSE MicroOS',
  }),
  'opensuse-microos': buildOsMedia({
    category: 'os-immutable',
    code: 'MOS',
    accent: '#22c55e',
    caption: 'SO transacional da SUSE/openSUSE com Btrfs read-only, snapshots e rollback automático.',
    name: 'openSUSE MicroOS',
    queryBase: 'openSUSE MicroOS transactional server',
    officialChannel: 'https://www.youtube.com/@openSUSE',
    officialChannelLabel: 'Canal oficial openSUSE (@openSUSE)',
    tutorialTitle: 'openSUSE MicroOS: host transacional com Podman e Btrfs',
    deepDiveTitle: 'MicroOS + Combustão/Ignition para servidores imutáveis',
  }),
  'photon-os': buildOsMedia({
    category: 'os-immutable',
    code: 'PHT',
    accent: '#3b82f6',
    caption: 'Host Linux minimalista da VMware/Broadcom otimizado para ESXi, vSphere e containers.',
    name: 'Photon OS',
    queryBase: 'VMware Photon OS container host',
    tutorialTitle: 'Photon OS: deploy leve para containers e appliances VMware',
    deepDiveTitle: 'Otimizações de kernel e pacotes tdnf no Photon OS',
    compareQuery: 'Photon OS vs Alpine vs Flatcar',
    compareTitle: 'Photon OS vs Alpine Linux vs Flatcar',
  }),
  'azure-linux': buildOsMedia({
    category: 'os-immutable',
    code: 'AZL',
    accent: '#0ea5e9',
    caption: 'Distribuição Linux corporativa da Microsoft (ex-CBL-Mariner) para AKS e edge cloud.',
    name: 'Azure Linux',
    queryBase: 'Microsoft Azure Linux CBL-Mariner AKS',
    tutorialTitle: 'Azure Linux: visão geral, ISO e uso em containers AKS',
    deepDiveTitle: 'Segurança de supply chain e kernel enxuto no Azure Linux',
    compareQuery: 'Azure Linux vs Bottlerocket vs Ubuntu',
    compareTitle: 'Azure Linux vs AWS Bottlerocket em Kubernetes',
  }),
  'ubuntu-core': buildOsMedia({
    category: 'os-immutable',
    code: 'UCR',
    accent: '#f97316',
    caption: 'Edição imutável transacional do Ubuntu baseada em Snaps para IoT, robótica e edge.',
    name: 'Ubuntu Core',
    queryBase: 'Ubuntu Core IoT immutable snaps',
    officialChannel: 'https://www.youtube.com/@CanonicalUbuntu',
    officialChannelLabel: 'Canal oficial Canonical Ubuntu (@CanonicalUbuntu)',
    tutorialTitle: 'Ubuntu Core: instalação em Raspberry Pi e dispositivos edge',
    deepDiveTitle: 'Full-disk encryption, TPM e OTA atômico com Snaps',
  }),
  'garden-linux': buildOsMedia({
    category: 'os-immutable',
    code: 'GDN',
    accent: '#10b981',
    caption: 'Distribuição Debian customizada pela SAP para clusters Kubernetes em multi-cloud.',
    name: 'Garden Linux',
    queryBase: 'Garden Linux SAP Gardener Kubernetes',
    tutorialTitle: 'Garden Linux: imagem cloud mínima derivada do Debian',
    deepDiveTitle: 'Como o projeto Gardener usa Garden Linux em escala',
    compareQuery: 'Garden Linux vs Debian Cloud vs Flatcar',
    compareTitle: 'Garden Linux vs Debian Cloud e Flatcar',
  }),
  wolfi: buildOsMedia({
    category: 'os-minimal',
    code: 'WLF',
    accent: '#6366f1',
    caption: 'Un-distro Linux voltada a containers com glibc, apk e foco radical em zero-CVE.',
    name: 'Wolfi OS',
    queryBase: 'Wolfi Chainguard container OS zero CVE',
    tutorialTitle: 'Wolfi OS + Melange/Apko: criando imagens seguras mínimas',
    deepDiveTitle: 'Wolfi (glibc) vs Alpine (musl): compatibilidade e CVEs',
    compareQuery: 'Wolfi vs Alpine vs Distroless',
    compareTitle: 'Wolfi vs Alpine vs Distroless em segurança cloud',
  }),

  // 23–32: Enterprise & General-Purpose Servers
  almalinux: buildOsMedia({
    category: 'os-server',
    code: 'ALM',
    accent: '#0ea5e9',
    caption: 'Distribuição empresarial ABI-compatível com RHEL mantida por fundação comunitária aberta.',
    name: 'AlmaLinux',
    queryBase: 'AlmaLinux 9 10 enterprise server',
    officialChannel: 'https://www.youtube.com/@almalinuxos',
    officialChannelLabel: 'Canal oficial AlmaLinux (@almalinuxos)',
    tutorialTitle: 'AlmaLinux: instalação server, hardening e KVM/Cockpit',
    deepDiveTitle: 'AlmaLinux vs Rocky Linux: diferenças de estratégia e ABI',
  }),
  rhel: buildOsMedia({
    category: 'os-server',
    code: 'RHL',
    accent: '#ef4444',
    caption: 'Referência global de Linux corporativo com suporte comercial, SELinux e certificação total.',
    name: 'Red Hat Enterprise Linux',
    queryBase: 'RHEL 9 10 server image mode bootc',
    officialChannel: 'https://www.youtube.com/@redhat',
    officialChannelLabel: 'Canal oficial Red Hat (@redhat)',
    tutorialTitle: 'RHEL Developer Subscription: como baixar e usar grátis em labs',
    deepDiveTitle: 'RHEL Image Mode (bootc), Podman e virtualização corporativa',
  }),
  'centos-stream': buildOsMedia({
    category: 'os-server',
    code: 'CTS',
    accent: '#a855f7',
    caption: 'Upstream contínuo do RHEL ideal para validar cargas corporativas, KVM e OpenStack.',
    name: 'CentOS Stream',
    queryBase: 'CentOS Stream 10 server KVM',
    officialChannel: 'https://www.youtube.com/@redhat',
    officialChannelLabel: 'Canal oficial Red Hat (@redhat)',
    tutorialTitle: 'CentOS Stream: instalação e fluxo de desenvolvimento upstream',
    deepDiveTitle: 'Quando escolher CentOS Stream vs Rocky/AlmaLinux',
  }),
  'oracle-linux': buildOsMedia({
    category: 'os-server',
    code: 'ORL',
    accent: '#dc2626',
    caption: 'SO enterprise gratuito baseado em RHEL com kernel UEK, DTrace, Ksplice e KVM.',
    name: 'Oracle Linux',
    queryBase: 'Oracle Linux 9 UEK KVM OLVM',
    officialChannel: 'https://www.youtube.com/@OracleLinux',
    officialChannelLabel: 'Canal oficial Oracle Linux (@OracleLinux)',
    tutorialTitle: 'Oracle Linux: instalação, kernel UEK e repositórios gratuitos',
    deepDiveTitle: 'Zero-downtime patching com Ksplice e integração com OLVM',
  }),
  'fedora-server': buildOsMedia({
    category: 'os-server',
    code: 'FSV',
    accent: '#2563eb',
    caption: 'Servidor Linux moderno com Cockpit pré-instalado, Podman, SELinux e kernels recentes.',
    name: 'Fedora Server',
    queryBase: 'Fedora Server Cockpit Podman KVM',
    officialChannel: 'https://www.youtube.com/@fedora',
    officialChannelLabel: 'Canal oficial Fedora Project (@fedora)',
    tutorialTitle: 'Fedora Server: painel Cockpit, Podman e VMs KVM (2026)',
    deepDiveTitle: 'Por que usar Fedora Server como laboratório moderno RHEL',
  }),
  'opensuse-leap': buildOsMedia({
    category: 'os-server',
    code: 'LPT',
    accent: '#22c55e',
    caption: 'Distribuição servidor estável alinhada ao SUSE Linux Enterprise com YaST e Btrfs.',
    name: 'openSUSE Leap',
    queryBase: 'openSUSE Leap server YaST Btrfs',
    officialChannel: 'https://www.youtube.com/@openSUSE',
    officialChannelLabel: 'Canal oficial openSUSE (@openSUSE)',
    tutorialTitle: 'openSUSE Leap: instalação, YaST, Snapper e KVM',
    deepDiveTitle: 'Snapshots Btrfs com Snapper em servidores openSUSE',
  }),
  openeuler: buildOsMedia({
    category: 'os-server',
    code: 'OEL',
    accent: '#ef4444',
    caption: 'SO servidor enterprise aberto voltado a x86_64, ARM64, RISC-V, IA e StratoVirt.',
    name: 'openEuler',
    queryBase: 'openEuler Linux server StratoVirt ARM',
    tutorialTitle: 'openEuler: instalação em x86/ARM e gestão de servidores',
    deepDiveTitle: 'Ecossistema openEuler com StratoVirt e cargas de IA',
    compareQuery: 'openEuler vs Rocky Linux vs CentOS',
    compareTitle: 'openEuler vs Rocky Linux e CentOS Stream',
  }),
  'void-linux': buildOsMedia({
    category: 'os-minimal',
    code: 'VOD',
    accent: '#10b981',
    caption: 'Distribuição independente leve com runit (sem systemd), XBPS e suporte glibc ou musl.',
    name: 'Void Linux',
    queryBase: 'Void Linux server runit XBPS musl',
    tutorialTitle: 'Void Linux: instalação, gerenciador XBPS e serviços runit',
    deepDiveTitle: 'Void Linux musl como servidor enxuto e estável',
    compareQuery: 'Void Linux vs Alpine vs Arch LTS',
    compareTitle: 'Void Linux vs Alpine Linux vs Arch LTS',
  }),
  'chimera-linux': buildOsMedia({
    category: 'os-minimal',
    code: 'CHM',
    accent: '#f43f5e',
    caption: 'Distribuição independente moderna com LLVM/Clang, musl, Dinit e userland BSD.',
    name: 'Chimera Linux',
    queryBase: 'Chimera Linux LLVM musl dinit',
    tutorialTitle: 'Conhecendo o Chimera Linux: userland BSD + kernel Linux',
    deepDiveTitle: 'Dinit, apk-tools e toolchain LLVM no Chimera Linux',
    compareQuery: 'Chimera Linux vs Alpine vs Void',
    compareTitle: 'Chimera Linux vs Alpine vs Void Linux',
  }),
  gentoo: buildOsMedia({
    category: 'os-server',
    code: 'GNT',
    accent: '#8b5cf6',
    caption: 'Meta-distribuição clássica compilada sob medida com Portage, USE flags e OpenRC.',
    name: 'Gentoo Linux',
    queryBase: 'Gentoo Linux server Portage binhost',
    tutorialTitle: 'Gentoo Linux: instalação moderna com pacotes binários e Portage',
    deepDiveTitle: 'Hardened Gentoo e otimizações finas para servidores/KVM',
    compareQuery: 'Gentoo vs Arch Linux vs NixOS',
    compareTitle: 'Gentoo vs Arch Linux vs NixOS para entusiastas',
  }),

  // 41–45: Firewalls, Routers & Networking OS
  opnsense: buildOsMedia({
    category: 'os-network',
    code: 'OPN',
    accent: '#f97316',
    caption: 'Firewall/roteador open-source baseado em FreeBSD com interface moderna, VLANs e IDS/IPS.',
    name: 'OPNsense',
    queryBase: 'OPNsense firewall setup VLAN WireGuard 2026',
    tutorialTitle: 'OPNsense do zero: WAN/LAN, VLANs, firewall e WireGuard',
    deepDiveTitle: 'IDS/IPS com Suricata, Zenarmor e alta disponibilidade CARP',
    compareQuery: 'OPNsense vs pfSense 2026',
    compareTitle: 'OPNsense vs pfSense em 2026: qual escolher',
  }),
  pfsense: buildOsMedia({
    category: 'os-network',
    code: 'PFS',
    accent: '#3b82f6',
    caption: 'Firewall/roteador clássico em FreeBSD mantido pela Netgate para redes SMB e homelabs.',
    name: 'pfSense CE',
    queryBase: 'pfSense CE firewall VLAN OpenVPN',
    officialChannel: 'https://www.youtube.com/@NetgateOfficial',
    officialChannelLabel: 'Canal oficial Netgate (@NetgateOfficial)',
    tutorialTitle: 'pfSense: configuração inicial, regras de NAT e VPN',
    deepDiveTitle: 'pfBlockerNG, WireGuard e roteamento multi-WAN no pfSense',
  }),
  vyos: buildOsMedia({
    category: 'os-network',
    code: 'VYO',
    accent: '#f59e0b',
    caption: 'Sistema operacional de roteamento Linux (BGP, OSPF, WireGuard, VXLAN) gerenciado via CLI.',
    name: 'VyOS',
    queryBase: 'VyOS router BGP WireGuard Debian',
    officialChannel: 'https://www.youtube.com/@vyos',
    officialChannelLabel: 'Canal oficial VyOS (@vyos)',
    tutorialTitle: 'VyOS: roteamento virtual, NAT, DHCP e WireGuard via CLI',
    deepDiveTitle: 'Configuração declarativa BGP/OSPF e VRFs com VyOS',
  }),
  openwrt: buildOsMedia({
    category: 'os-network',
    code: 'WRT',
    accent: '#06b6d4',
    caption: 'Linux embarcado ultraleve líder para roteadores Wi-Fi, access points e appliances ARM.',
    name: 'OpenWrt',
    queryBase: 'OpenWrt router VLAN WireGuard SQM 2026',
    tutorialTitle: 'OpenWrt: instalação, interface LuCI, VLANs e Wi-Fi seguro',
    deepDiveTitle: 'Eliminando bufferbloat com SQM/CAKE e VPN no OpenWrt',
    compareQuery: 'OpenWrt vs OPNsense vs MikroTik',
    compareTitle: 'OpenWrt vs OPNsense em roteadores e mini-PCs',
  }),
  ipfire: buildOsMedia({
    category: 'os-network',
    code: 'IPF',
    accent: '#ef4444',
    caption: 'Firewall Linux focado em segurança modular (zonas Red/Green/Orange/Blue) e IPS nativo.',
    name: 'IPFire',
    queryBase: 'IPFire firewall zones IPS tutorial',
    tutorialTitle: 'IPFire: configuração de zonas de rede e firewall stateful',
    deepDiveTitle: 'Detecção de intrusão (Suricata) e proxy web no IPFire',
    compareQuery: 'IPFire vs OPNsense vs pfSense',
    compareTitle: 'IPFire vs OPNsense vs pfSense',
  }),

  // 46–47: SBC / ARM / Homelab
  armbian: buildOsMedia({
    category: 'os-bsd',
    code: 'ARM',
    accent: '#f97316',
    caption: 'Linux otimizado para dezenas de SBCs ARM/RISC-V (Orange Pi, Rockchip, NanoPi, Odroid).',
    name: 'Armbian',
    queryBase: 'Armbian SBC Orange Pi server',
    tutorialTitle: 'Armbian: instalando Debian/Ubuntu otimizado em SBCs ARM',
    deepDiveTitle: 'armbian-config, tuning de kernel e NVMe em placas Rockchip',
    compareQuery: 'Armbian vs DietPi vs Raspberry Pi OS',
    compareTitle: 'Armbian vs DietPi vs Raspberry Pi OS em SBCs',
  }),
  'raspberry-pi-os': buildOsMedia({
    category: 'os-bsd',
    code: 'RPI',
    accent: '#ec4899',
    caption: 'SO oficial da Raspberry Pi Foundation (edição Lite 64-bit sem GUI para servidores ARM).',
    name: 'Raspberry Pi OS (Lite)',
    queryBase: 'Raspberry Pi OS Lite 64 bit server',
    officialChannel: 'https://www.youtube.com/@RaspberryPi',
    officialChannelLabel: 'Canal oficial Raspberry Pi (@RaspberryPi)',
    tutorialTitle: 'Raspberry Pi OS Lite 64-bit: setup headless com Imager e SSH',
    deepDiveTitle: 'NVMe PCIe, Docker e tuning no Raspberry Pi 5',
  }),

  // 48–52: BSD, Security & illumos
  openbsd: buildOsMedia({
    category: 'os-bsd',
    code: 'OBD',
    accent: '#eab308',
    caption: 'SO Unix auditado por segurança extrema com PF, OpenSSH, pledge/unveil e vmm nativo.',
    name: 'OpenBSD',
    queryBase: 'OpenBSD server PF firewall relayd',
    tutorialTitle: 'OpenBSD: instalação limpa, firewall PF e httpd/relayd',
    deepDiveTitle: 'Filosofia de segurança: pledge, unveil e privilege separation',
    compareQuery: 'OpenBSD vs FreeBSD vs Linux server',
    compareTitle: 'OpenBSD vs FreeBSD vs Linux em segurança',
  }),
  netbsd: buildOsMedia({
    category: 'os-bsd',
    code: 'NBD',
    accent: '#f97316',
    caption: 'Sistema BSD conhecido pela portabilidade universal, código limpo e acelerador NVMM.',
    name: 'NetBSD',
    queryBase: 'NetBSD server pkgsrc NVMM',
    tutorialTitle: 'NetBSD: instalação, pkgsrc e configuração básica de servidor',
    deepDiveTitle: 'Virtualização leve com NVMM e portabilidade multi-arquitetura',
    compareQuery: 'NetBSD vs FreeBSD vs OpenBSD',
    compareTitle: 'FreeBSD vs OpenBSD vs NetBSD: diferenças práticas',
  }),
  dragonflybsd: buildOsMedia({
    category: 'os-bsd',
    code: 'DFB',
    accent: '#ef4444',
    caption: 'BSD focado em SMP e no sistema de arquivos moderno HAMMER2 com snapshots e replicação.',
    name: 'DragonFly BSD',
    queryBase: 'DragonFly BSD HAMMER2 server',
    tutorialTitle: 'DragonFly BSD: conhecendo instalação e filesystem HAMMER2',
    deepDiveTitle: 'Por que HAMMER2 e NVMM tornam o DragonFly único',
    compareQuery: 'DragonFly BSD HAMMER2 vs ZFS',
    compareTitle: 'HAMMER2 vs OpenZFS em servidores BSD',
  }),
  hardenedbsd: buildOsMedia({
    category: 'os-minimal',
    code: 'HBD',
    accent: '#dc2626',
    caption: 'Fork do FreeBSD focado em mitigações extras de memória (ASLR, SafeStack, CFI) e segurança.',
    name: 'HardenedBSD',
    queryBase: 'HardenedBSD security FreeBSD fork',
    tutorialTitle: 'HardenedBSD: overview de instalação e mitigações ativas',
    deepDiveTitle: 'Comparando hardening de memória no HardenedBSD vs OpenBSD',
    compareQuery: 'HardenedBSD vs FreeBSD vs OpenBSD',
    compareTitle: 'HardenedBSD vs FreeBSD vs OpenBSD',
  }),
  openindiana: buildOsMedia({
    category: 'os-bsd',
    code: 'OIA',
    accent: '#06b6d4',
    caption: 'Distribuição comunitária illumos (OpenSolaris) com ZFS, DTrace, Zones e bhyve.',
    name: 'OpenIndiana',
    queryBase: 'OpenIndiana illumos ZFS Zones',
    tutorialTitle: 'OpenIndiana: instalando e gerenciando pools ZFS e Zones',
    deepDiveTitle: 'Boot Environments com beadm e herança Solaris no OpenIndiana',
    compareQuery: 'OpenIndiana vs OmniOS vs SmartOS',
    compareTitle: 'OpenIndiana vs OmniOS vs SmartOS (illumos)',
  }),

  // IA, LLM, GPUs & Agentes
  cachyos: buildOsMedia({
    category: 'os-ai',
    code: 'CCH',
    accent: '#10b981',
    caption: 'Arch otimizado (x86-64-v3/v4, kernel linux-cachyos, BORE/EEVDF) — destaque para LLMs locais, Strix Halo e agentes.',
    name: 'CachyOS',
    queryBase: 'CachyOS AI LLM Ollama Strix Halo performance 2026',
    tutorialTitle: 'CachyOS: instalação, kernel otimizado e stack LLM local (2026)',
    deepDiveTitle: 'Por que o CachyOS brilha em inferência local (CUDA/ROCm) e gaming',
    compareQuery: 'CachyOS vs Pop OS vs Ubuntu AI LLM',
    compareTitle: 'CachyOS vs Pop!_OS vs Ubuntu para IA e LLMs locais',
  }),
  agentux: buildOsMedia({
    category: 'os-ai',
    code: 'AGX',
    accent: '#14b8a6',
    caption: 'Distro Linux imutável (Fedora/bootc) com Agent Cockpit, barramento mediado e agentes de código pré-integrados.',
    name: 'AgentUX',
    queryBase: 'AgentUX OS Linux bootc AI coding agents',
    tutorialTitle: 'AgentUX: instalando o SO imutável para agentes de código (2026)',
    deepDiveTitle: 'Agent Cockpit, Git worktrees e Podman rootless no AgentUX',
    compareQuery: 'AgentUX vs Bluefin DX AI agents Linux',
    compareTitle: 'AgentUX vs Bluefin DX para desenvolvimento agentic',
  }),
  'aios-agent-os': buildOsMedia({
    category: 'os-ai',
    code: 'AIO',
    accent: '#06b6d4',
    caption: 'Kernel/SO open-source de agentes LLM (agiresearch) com agendamento, gestão de contexto e sandboxes MCP.',
    name: 'AIOS (agiresearch)',
    queryBase: 'AIOS LLM Agent Operating System agiresearch',
    tutorialTitle: 'AIOS: arquitetura e setup do kernel para agentes LLM',
    deepDiveTitle: 'Scheduling concorrente, memória e ferramentas MCP no AIOS',
    compareQuery: 'AIOS agiresearch vs LangGraph vs CrewAI',
    compareTitle: 'AIOS Kernel vs frameworks de agentes LLM',
  }),
  'linux-ai-os': buildOsMedia({
    category: 'os-ai',
    code: 'LAI',
    accent: '#22c55e',
    caption: 'Distro desktop Ubuntu pré-integrada com Ollama e assistentes locais offline fora da caixa.',
    name: 'Linux-AI OS',
    queryBase: 'Linux-AI OS Ubuntu Ollama review',
    tutorialTitle: 'Linux-AI OS: instalação e uso de Ollama offline no desktop',
    deepDiveTitle: 'Assistentes locais integrados vs setup manual no Ubuntu',
    compareQuery: 'Linux-AI OS vs MakuluLinux vs Pop OS',
    compareTitle: 'Comparativo: distros desktop prontas para IA local',
  }),
  'makululinux-ai': buildOsMedia({
    category: 'os-ai',
    code: 'MKL',
    accent: '#a855f7',
    caption: 'Desktop AI-first com Rift Desktop, Electra AI Center e modelos locais compactos Electra-Micro.',
    name: 'MakuluLinux AI-OS',
    queryBase: 'MakuluLinux AI-OS Electra Rift Desktop',
    tutorialTitle: 'MakuluLinux AI-OS: conhecendo Rift Desktop e Electra AI Center',
    deepDiveTitle: 'Rodando modelos compactos Electra-Micro offline',
    compareQuery: 'MakuluLinux AI OS vs Linux-AI OS',
    compareTitle: 'MakuluLinux AI-OS vs Linux-AI OS (2026)',
  }),
  'pop-os-nvidia': buildOsMedia({
    category: 'os-ai',
    code: 'POP',
    accent: '#06b6d4',
    caption: 'Workstation System76 com ISO dedicada NVIDIA (drivers prontos) para Ollama, LM Studio, CUDA e vLLM.',
    name: 'Pop!_OS (NVIDIA)',
    queryBase: 'Pop OS NVIDIA AI LLM Ollama CUDA setup',
    officialChannel: 'https://www.youtube.com/@system76',
    officialChannelLabel: 'Canal oficial System76 (@system76)',
    tutorialTitle: 'Pop!_OS NVIDIA Edition: setup sem fricção para IA local (2026)',
    deepDiveTitle: 'CUDA, Docker GPU e desktop COSMIC no Pop!_OS',
  }),
  'rhel-ai': buildOsMedia({
    category: 'os-ai',
    code: 'RAI',
    accent: '#ef4444',
    caption: 'Plataforma empresarial bootável Red Hat/IBM com InstructLab, Granite e vLLM para NVIDIA/AMD.',
    name: 'RHEL AI',
    queryBase: 'Red Hat Enterprise Linux AI RHEL AI InstructLab',
    officialChannel: 'https://www.youtube.com/@redhat',
    officialChannelLabel: 'Canal oficial Red Hat (@redhat)',
    tutorialTitle: 'RHEL AI: alinhando e servindo modelos com InstructLab e vLLM',
    deepDiveTitle: 'Arquitetura empresarial RHEL AI com bootc e aceleradores GPU',
  }),
  'nvidia-dgx-os': buildOsMedia({
    category: 'os-ai',
    code: 'DGX',
    accent: '#84cc16',
    caption: 'SO turnkey da NVIDIA para servidores DGX (H100/H200/B200) com TensorRT-LLM, cuDNN e NCCL.',
    name: 'NVIDIA DGX OS',
    queryBase: 'NVIDIA DGX OS H100 B200 TensorRT-LLM',
    officialChannel: 'https://www.youtube.com/@nvidia',
    officialChannelLabel: 'Canal oficial NVIDIA (@nvidia)',
    tutorialTitle: 'NVIDIA DGX OS: visão geral do stack CUDA/TensorRT-LLM',
    deepDiveTitle: 'Topologia NVLink, NCCL e paralelismo multi-GPU em nós DGX',
  }),
  'nvidia-dgx-spark-os': buildOsMedia({
    category: 'os-ai',
    code: 'SPK',
    accent: '#22c55e',
    caption: 'Ambiente DGX Spark + Dashboard para prototipagem e inferência LLM com memória unificada em mesa.',
    name: 'NVIDIA DGX Spark OS',
    queryBase: 'NVIDIA DGX Spark setup local LLM 2026',
    officialChannel: 'https://www.youtube.com/@nvidia',
    officialChannelLabel: 'Canal oficial NVIDIA (@nvidia)',
    tutorialTitle: 'NVIDIA DGX Spark: primeiros passos, DGX Dashboard e LLMs',
    deepDiveTitle: 'Performance e casos de uso do Grace Blackwell na mesa',
  }),
  'nvidia-jetpack-l4t': buildOsMedia({
    category: 'os-ai',
    code: 'JPK',
    accent: '#84cc16',
    caption: 'Ubuntu L4T oficial da NVIDIA com CUDA/TensorRT para Edge AI, visão e robótica (Jetson Orin/Thor).',
    name: 'NVIDIA JetPack OS',
    queryBase: 'NVIDIA JetPack L4T Jetson Orin local LLM',
    officialChannel: 'https://www.youtube.com/@nvidia',
    officialChannelLabel: 'Canal oficial NVIDIA (@nvidia)',
    tutorialTitle: 'NVIDIA JetPack L4T: flash no Jetson Orin e TensorRT-LLM',
    deepDiveTitle: 'Executando VLMs e agentes de voz em borda com baixo consumo',
  }),
  'suse-ai': buildOsMedia({
    category: 'os-ai',
    code: 'SAI',
    accent: '#10b981',
    caption: 'Plataforma enterprise Kubernetes sobre SUSE Linux Micro imutável para IA privada e RAG.',
    name: 'SUSE AI',
    queryBase: 'SUSE AI Linux Micro Kubernetes LLM',
    officialChannel: 'https://www.youtube.com/@openSUSE',
    officialChannelLabel: 'Ecossistema SUSE / openSUSE (@openSUSE)',
    tutorialTitle: 'SUSE AI: implantação privada com Linux Micro e Helm Deployer',
    deepDiveTitle: 'Segurança e observabilidade em clusters IA corporativos',
  }),
  'deepin-uos-ai': buildOsMedia({
    category: 'os-ai',
    code: 'DPN',
    accent: '#3b82f6',
    caption: 'Desktop Linux moderno baseado em Debian com integração nativa do assistente UOS AI.',
    name: 'Deepin (UOS AI)',
    queryBase: 'Deepin OS UOS AI review setup',
    tutorialTitle: 'Deepin com UOS AI: visão geral e configuração de modelos',
    deepDiveTitle: 'Integração nativa de IA no desktop DDE do Deepin',
    compareQuery: 'Deepin UOS AI vs Linux-AI OS',
    compareTitle: 'Deepin UOS AI vs alternativas desktop com IA',
  }),
  'bluefin-dx': buildOsMedia({
    category: 'os-ai',
    code: 'BFX',
    accent: '#3b82f6',
    caption: 'Workstation imutável Fedora/bootc (GNOME) da Universal Blue feita para devs, containers e IA.',
    name: 'Bluefin DX',
    queryBase: 'Project Bluefin DX immutable developer Linux',
    officialChannel: 'https://www.youtube.com/@fedora',
    officialChannelLabel: 'Base Fedora (@fedora)',
    tutorialTitle: 'Bluefin DX: setup cloud-native, Distrobox e receitas ujust',
    deepDiveTitle: 'Por que workstations imutáveis são ideais para agentes de IA',
  }),
  'aurora-dx': buildOsMedia({
    category: 'os-ai',
    code: 'AUR',
    accent: '#8b5cf6',
    caption: 'Workstation imutável KDE Plasma da família Universal Blue (bootc) para devs e cargas containerizadas.',
    name: 'Aurora DX',
    queryBase: 'Aurora DX Universal Blue KDE Linux review',
    officialChannel: 'https://www.youtube.com/@fedora',
    officialChannelLabel: 'Base Fedora (@fedora)',
    tutorialTitle: 'Aurora DX: instalação, imagens NVIDIA e devcontainers',
    deepDiveTitle: 'Aurora DX vs Bluefin DX: qual workstation imutável escolher',
  }),
  'omarchy-linux': buildOsMedia({
    category: 'os-ai',
    code: 'OMR',
    accent: '#14b8a6',
    caption: 'Arch + Hyprland voltado a devs modernos, Neovim e orquestração rápida de agentes de código CLI.',
    name: 'Omarchy Linux',
    queryBase: 'Omarchy Linux Arch Hyprland developer setup',
    tutorialTitle: 'Omarchy Linux: workflow Arch + Hyprland para devs e agentes CLI',
    deepDiveTitle: 'Configurando múltiplos agentes de código em janelas tiling',
    compareQuery: 'Omarchy vs CachyOS vs EndeavourOS',
    compareTitle: 'Omarchy vs CachyOS vs EndeavourOS (2026)',
  }),
  biglinux: buildOsMedia({
    category: 'os-ai',
    code: 'BIG',
    accent: '#0ea5e9',
    caption: 'Distro brasileira Arch/Manjaro + KDE com atalhos amigáveis para IA local/web, Docker e drivers GPU.',
    name: 'BigLinux',
    queryBase: 'BigLinux IA Docker review 2026',
    officialChannel: 'https://www.youtube.com/@BigLinuxx',
    officialChannelLabel: 'Canal oficial BigLinux (@BigLinuxx)',
    tutorialTitle: 'BigLinux: instalando Docker, GPU drivers e ferramentas de IA',
    deepDiveTitle: 'Recursos integrados e produtividade em português no BigLinux',
  }),
  'garuda-linux': buildOsMedia({
    category: 'os-ai',
    code: 'GRD',
    accent: '#ec4899',
    caption: 'Arch de performance com kernel Zen, snapshots Btrfs automáticos (segurança ao atualizar ROCm/CUDA) e AUR.',
    name: 'Garuda Linux',
    queryBase: 'Garuda Linux performance AI Ollama Btrfs',
    tutorialTitle: 'Garuda Linux: snapshots Btrfs e instalação de stacks LLM/AUR',
    deepDiveTitle: 'Por que snapshots automáticos salvam setups ROCm e CUDA',
    compareQuery: 'Garuda Linux vs CachyOS vs EndeavourOS',
    compareTitle: 'Garuda vs CachyOS vs EndeavourOS em performance',
  }),
  endeavouros: buildOsMedia({
    category: 'os-ai',
    code: 'EOS',
    accent: '#a855f7',
    caption: 'Base Arch enxuta preferida para Strix Halo (gfx1151), AMD ROCm e setups CUDA com overhead mínimo.',
    name: 'EndeavourOS',
    queryBase: 'EndeavourOS AMD ROCm Strix Halo AI setup',
    officialChannel: 'https://www.youtube.com/@amd',
    officialChannelLabel: 'Canal oficial AMD / ROCm (@amd)',
    tutorialTitle: 'EndeavourOS: base limpa para AMD ROCm, Strix Halo e CUDA',
    deepDiveTitle: 'Ajustando TTM/GTT e kernel 6.18+ para LLMs em APUs AMD',
  }),
  'nobara-linux': buildOsMedia({
    category: 'os-ai',
    code: 'NBR',
    accent: '#f97316',
    caption: 'Fedora otimizado por GloriousEggroll com drivers GPU fáceis para gaming, ComfyUI e IA criativa.',
    name: 'Nobara Linux',
    queryBase: 'Nobara Linux NVIDIA ComfyUI AI setup',
    tutorialTitle: 'Nobara Linux: drivers GPU simplificados para criação e IA local',
    deepDiveTitle: 'Rodando ComfyUI, Blender e LLMs em estação híbrida Nobara',
    compareQuery: 'Nobara vs CachyOS vs Bazzite',
    compareTitle: 'Nobara vs CachyOS em performance GPU',
  }),
  'tuxedo-os': buildOsMedia({
    category: 'os-ai',
    code: 'TUX',
    accent: '#3b82f6',
    caption: 'Ubuntu + KDE com kernels recentes e controle térmico/energético para laptops de desenvolvimento IA.',
    name: 'TUXEDO OS',
    queryBase: 'TUXEDO OS KDE Linux review developer',
    tutorialTitle: 'TUXEDO OS: instalação, Control Center e drivers NVIDIA/AMD',
    deepDiveTitle: 'Equilibrando autonomia e potência em notebooks para LLMs locais',
    compareQuery: 'TUXEDO OS vs Pop OS vs Ubuntu',
    compareTitle: 'TUXEDO OS vs Pop!_OS para notebooks de dev e IA',
  }),
  'alibaba-cloud-linux-agentic': buildOsMedia({
    category: 'os-ai',
    code: 'ACL',
    accent: '#f97316',
    caption: 'SO agent-first cloud-nativo com Copilot Shell (cosh), segurança AgentSecCore, observabilidade eBPF AgentSight e compressão Token-Less.',
    name: 'Alibaba Cloud Linux 4 Agentic Edition',
    queryBase: 'Alibaba Cloud Linux 4 Agentic Edition cosh AgentSight',
    tutorialTitle: 'Alibaba Cloud Linux 4 Agentic Edition: visão geral e recursos (2026)',
    deepDiveTitle: 'AgentSecCore, AgentSight (eBPF) e compressão Token-Less para agentes',
    compareQuery: 'Agentic OS Alibaba Cloud Linux vs AgentUX',
    compareTitle: 'Comparativo: sistemas operacionais orientados a agentes (2026)',
  }),
  'letta-agent-os': buildOsMedia({
    category: 'os-ai',
    code: 'LTA',
    accent: '#8b5cf6',
    caption: 'O sistema operacional de memória para agentes LLM (ex-MemGPT) com memória hierárquica e processos persistentes.',
    name: 'Letta (The OS for LLM Agents)',
    queryBase: 'Letta MemGPT LLM agent OS memory',
    tutorialTitle: 'Letta: instalando e criando agentes com memória infinita (2026)',
    deepDiveTitle: 'Hierarquia de memória virtual e processos de agentes no Letta',
    compareQuery: 'Letta vs MemGPT vs LangGraph',
    compareTitle: 'Letta vs LangGraph: arquiteturas de memória para agentes',
  }),
  'vstorm-agentic-os': buildOsMedia({
    category: 'os-ai',
    code: 'VOS',
    accent: '#06b6d4',
    caption: 'Sistema operacional open-source para colegas digitais autônomos com Pydantic AI, MCP e automação web.',
    name: 'Agentic-OS (vStorm)',
    queryBase: 'Agentic-OS vstorm Pydantic AI MCP server',
    tutorialTitle: 'Agentic-OS vStorm: setup com Docker Compose e servidores MCP',
    deepDiveTitle: 'Orquestração de digital coworkers, governança e orçamentos de tokens',
    compareQuery: 'Agentic-OS vStorm vs AgentUX',
    compareTitle: 'Agentic-OS vs AgentUX: plataformas self-hosted para agentes',
  }),
  'agentsea-agentdesk': buildOsMedia({
    category: 'os-ai',
    code: 'AGD',
    accent: '#3b82f6',
    caption: 'Ambiente de desktop virtual e daemon agentd sob medida para agentes de computer-use operarem GUI.',
    name: 'AgentDesk (AgentSea)',
    queryBase: 'AgentSea AgentDesk computer use agentd virtual desktop',
    tutorialTitle: 'AgentDesk: criando desktops virtuais para agentes Claude Computer Use',
    deepDiveTitle: 'Protocolo DeviceBay, daemon agentd e isolamento de sandboxes GUI',
    compareQuery: 'AgentDesk vs OSWorld vs Anthropic Computer Use',
    compareTitle: 'AgentDesk vs alternativas de ambiente para computer-use',
  }),
  'os-copilot-friday': buildOsMedia({
    category: 'os-ai',
    code: 'FRI',
    accent: '#ec4899',
    caption: 'Framework e agente geral de SO com biblioteca auto-evolutiva de skills para automação de GUI, shell e arquivos.',
    name: 'OS-Copilot / FRIDAY',
    queryBase: 'OS-Copilot FRIDAY generalist computer agent Tsinghua',
    tutorialTitle: 'OS-Copilot e FRIDAY: automação geral do sistema operacional',
    deepDiveTitle: 'Auto-evolução de skills e interação holística com o SO no FRIDAY',
    compareQuery: 'OS-Copilot vs Open Interpreter vs AutoGPT',
    compareTitle: 'OS-Copilot vs Open Interpreter em automação de desktop',
  }),
  'openhands-sandbox': buildOsMedia({
    category: 'os-ai',
    code: 'OPH',
    accent: '#10b981',
    caption: 'Ambiente sandbox de SO isolado em Docker da All-Hands AI para agentes de engenharia de software.',
    name: 'OpenHands Sandbox OS',
    queryBase: 'OpenHands All Hands AI sandbox docker software engineer',
    tutorialTitle: 'OpenHands: instalando a sandbox segura para agentes de código via Docker',
    deepDiveTitle: 'Isolamento de containers, CodeAct e execução autônoma no OpenHands',
    compareQuery: 'OpenHands vs Devin vs Claude Code',
    compareTitle: 'OpenHands vs Devin e agentes autônomos de software',
  }),
  'open-interpreter-01-os': buildOsMedia({
    category: 'os-ai',
    code: '01O',
    accent: '#f97316',
    caption: 'Ecossistema de SO com interface por voz e execução de ações locais para computador e hardware 01 Light.',
    name: '01 OS (Open Interpreter)',
    queryBase: 'Open Interpreter 01 Light OS agent voice local',
    tutorialTitle: 'Open Interpreter e 01 OS: controlando seu computador por voz',
    deepDiveTitle: 'Arquitetura do 01 OS: servidores locais, privacidade e hardware ESP32',
    compareQuery: 'Open Interpreter 01 vs Rabbit R1 vs Humane Pin',
    compareTitle: 'Open Interpreter 01 vs dispositivos proprietários de IA',
  }),
};

export function getDistroMedia(id: string): DistroMediaEntry | undefined {
  return DISTRO_MEDIA[id];
}

const OS_STACK_TAG_DESCRIPTIONS: Record<string, string> = {
  Minimalista: 'Superfície de ataque reduzida e baixo consumo de disco/RAM.',
  Imutável: 'Sistema de arquivos somente-leitura com atualizações atômicas.',
  'Cloud-Native': 'Projetado para containers, orquestração e automação declarativa.',
  Kubernetes: 'Otimizado para hospedar nós de clusters Kubernetes.',
  Containers: 'Base enxuta dedicada à execução de Docker, Podman ou containerd.',
  Segurança: 'Hardening, isolamento forte ou mitigação avançada de falhas.',
  Automação: 'Provisionamento reproduzível via Ignition, cloud-init ou API.',
  Geral: 'Sistema operacional versátil adequado a múltiplos perfis de servidor.',
  Estável: 'Ciclo previsível voltado a longos períodos de operação contínua.',
  'Hipervisor Base': 'Excelente base para instalar KVM, Proxmox ou pilhas de virtualização.',
  IA: 'Suporte sólido a drivers GPU e workloads de inteligência artificial.',
  LXD: 'Integração nativa com containers de sistema LXD/Incus.',
  Enterprise: 'Focado em ambientes corporativos críticos e longo ciclo de suporte.',
  RHEL: 'Compatibilidade binária ou ecossistema alinhado ao Red Hat Enterprise Linux.',
  Performance: 'Otimizações de kernel, compilador ou agendamento para alto throughput.',
  Intel: 'Ajustado para recursos e instruções de processadores Intel.',
  Multimídia: 'Indicado para transcodificação, streaming e processamento de mídia.',
  Custom: 'Controle granular sobre pacotes, kernel e serviços instalados.',
  KISS: 'Filosofia minimalista mantendo apenas os componentes essenciais.',
  'Rolling Release': 'Atualizações contínuas com acesso rápido a versões recentes.',
  SBC: 'Otimizado para computadores de placa única (Raspberry Pi, Orange Pi, etc.).',
  Leve: 'Baixíssimo consumo de memória e armazenamento.',
  Unix: 'Sistema da linhagem BSD ou illumos/Solaris com ferramentas clássicas.',
  Solaris: 'Herança técnica do OpenSolaris/illumos (Zones, DTrace, SMF).',
  ZFS: 'Integração nativa ou de primeira classe com o sistema de arquivos OpenZFS.',
  Redes: 'Pilha de rede robusta para roteamento, firewall e serviços de borda.',
  'Micro-kernel': 'Núcleo mínimo isolando drivers e serviços em user-space.',
  Pesquisa: 'Voltado também a validação formal, ensino e projetos críticos.',
  Declarativo: 'Configuração inteira descrita em código versionável.',
  IaC: 'Infraestrutura como código com reprodutibilidade garantida.',
  Moderno: 'Ferramental atual alinhado a práticas recentes de engenharia.',
  Edge: 'Adequado a locais remotos, filiais e dispositivos distribuídos.',
  NAS: 'Armazenamento em rede com compartilhamentos SMB/NFS/iSCSI.',
  Backup: 'Foco em snapshots, deduplicação e proteção de dados.',
  HomeServer: 'Interface amigável e loja de aplicativos para auto-hospedagem.',
  Firewall: 'Filtragem stateful, VLANs, VPN e prevenção de intrusões.',
  Roteamento: 'Suporte a protocolos dinâmicos (BGP/OSPF) e NAT avançado.',
  BSD: 'Família de sistemas operacionais derivada do Berkeley Software Distribution.',
  illumos: 'Kernel aberto comunitário sucessor do OpenSolaris.',
  ARM: 'Suporte otimizado a processadores ARM64 / aarch64.',
  OpenSource: 'Código-fonte aberto e auditável pela comunidade.',
  'IA/LLM': 'Otimizado para inferência, treinamento ou integração nativa de modelos LLM locais.',
  Agentes: 'Compatível com orquestração, sandboxes e execução de agentes autônomos de IA.',
  'GPU/CUDA': 'Suporte direto a aceleração NVIDIA CUDA, TensorRT e containers GPU.',
  ROCm: 'Suporte à pilha aberta AMD ROCm para placas Radeon e APUs Strix Halo.',
  Workstation: 'Sistema desktop voltado a produtividade, desenvolvimento e estações de IA.',
};

function deriveAudiences(platform: Platform) {
  const parts = (platform.targetAudience || '')
    .split(/,\s*|\s+e\s+/)
    .map((s) => s.trim())
    .filter(Boolean);

  if (parts.length === 0) return undefined;

  return parts.map((title, idx) => ({
    title,
    description:
      idx === 0
        ? platform.focus
        : `Cenários típicos incluem: ${platform.examples}.`,
  }));
}

function deriveSupportedStacks(platform: Platform) {
  const seen = new Set<string>();
  const stacks: { name: string; description: string }[] = [];

  for (const tag of platform.subcategories || []) {
    if (!tag || seen.has(tag)) continue;
    seen.add(tag);
    stacks.push({
      name: tag,
      description: OS_STACK_TAG_DESCRIPTIONS[tag] || `Categoria técnica associada a ${platform.name}.`,
    });
  }

  return stacks.length > 0 ? stacks : undefined;
}

function deriveDeployDetails(platform: Platform) {
  const methods = platform.deployMethods;
  if (!methods) return platform.deployDetails;

  const existing = platform.deployDetails ?? {};
  const next: NonNullable<Platform['deployDetails']> = { ...existing };
  const firstCmd = platform.commands?.[0]?.command;
  const cliScript = platform.installCommand || firstCmd;

  if (methods.cli && !next.cli) {
    next.cli = {
      description: `Operação via linha de comando para ${platform.name}.`,
      ...(cliScript ? { script: cliScript } : {}),
    };
  }
  if (methods.ftp && !next.ftp) {
    next.ftp = {
      description: 'Transferência de imagens, configs e arquivos via SFTP/SSH.',
    };
  }
  if (methods.upload && !next.upload) {
    next.upload = {
      description: 'Importação de ISO, imagem ou configuração através do instalador/painel oficial.',
    };
  }
  if (methods.autoDeploy && !next.autoDeploy) {
    next.autoDeploy = {
      description: 'Provisionamento automatizado suportado (Ignition, cloud-init, Preseed, Kickstart ou API).',
    };
  }
  if (methods.dragNDrop && !next.dragNDrop) {
    next.dragNDrop = {
      description: 'Ação visual direta suportada pela interface web.',
    };
  }

  return Object.keys(next).length > 0 ? next : undefined;
}

export function attachDistroMedia(platforms: Platform[]): Platform[] {
  return platforms.map((platform) => {
    const media = DISTRO_MEDIA[platform.id];
    const audiences =
      platform.audiences && platform.audiences.length > 0
        ? platform.audiences
        : deriveAudiences(platform);
    const supportedStacks =
      platform.supportedStacks && platform.supportedStacks.length > 0
        ? platform.supportedStacks
        : deriveSupportedStacks(platform);
    const deployDetails = deriveDeployDetails(platform);
    const deployDescription = platform.deployDescription || platform.implementationGuide;

    return {
      ...platform,
      audiences,
      supportedStacks,
      deployDetails,
      deployDescription,
      ...(media
        ? {
            visualCategory: platform.visualCategory ?? media.visualCategory,
            brandCode: platform.brandCode ?? media.brandCode,
            accentHex: platform.accentHex ?? media.accentHex,
            imageCaption: platform.imageCaption ?? media.imageCaption,
            officialVideoChannelUrl: platform.officialVideoChannelUrl ?? media.officialVideoChannelUrl,
            videos: platform.videos && platform.videos.length > 0 ? platform.videos : media.videos,
          }
        : {}),
    };
  });
}
