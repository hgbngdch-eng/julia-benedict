import hypervisorClusterImg from '../assets/images/virt_hypervisor_cluster_1798318004131.jpg';
import hciCloudImg from '../assets/images/virt_hci_cloud_1798318004397.jpg';
import k8sKubevirtImg from '../assets/images/virt_k8s_kubevirt_1798318004806.jpg';
import microvmRustImg from '../assets/images/virt_microvm_rust_1798318005373.jpg';
import unikernelWasmImg from '../assets/images/virt_unikernel_wasm_1798318005718.jpg';
import desktopBsdImg from '../assets/images/virt_desktop_bsd_1798318006644.jpg';
import osServerLinuxImg from '../assets/images/os_server_linux_1798318773817.jpg';
import osImmutableContainerImg from '../assets/images/os_immutable_container_1798318774312.jpg';
import osMinimalSecurityImg from '../assets/images/os_minimal_security_1798318773722.jpg';
import osNasStorageImg from '../assets/images/os_nas_storage_1798318774885.jpg';
import osFirewallNetworkImg from '../assets/images/os_firewall_network_1798318775445.jpg';
import osBsdSbcImg from '../assets/images/os_bsd_sbc_1798318775404.jpg';
import osAiLlmAgentsImg from '../assets/images/os_ai_llm_agents_1798319330035.jpg';
import { VisualCategory } from '../types';

export interface CategoryVisualMeta {
  image: string;
  label: string;
  shortLabel: string;
  defaultAccent: string;
}

export const VIRT_CATEGORY_ASSETS: Record<VisualCategory, CategoryVisualMeta> = {
  hypervisor: {
    image: hypervisorClusterImg,
    label: 'Hipervisor Bare-Metal & Datacenter',
    shortLabel: 'Bare-Metal',
    defaultAccent: '#10b981',
  },
  hci: {
    image: hciCloudImg,
    label: 'Infraestrutura Hiperconvergente & Cloud Privada',
    shortLabel: 'HCI / Cloud',
    defaultAccent: '#06b6d4',
  },
  k8s: {
    image: k8sKubevirtImg,
    label: 'Virtualização Cloud-Native & Containers',
    shortLabel: 'K8s / LXC',
    defaultAccent: '#3b82f6',
  },
  microvm: {
    image: microvmRustImg,
    label: 'MicroVMs, Rust-vmm & Sandboxes Isolados',
    shortLabel: 'MicroVM',
    defaultAccent: '#f59e0b',
  },
  unikernel: {
    image: unikernelWasmImg,
    label: 'Unikernels & Runtimes WebAssembly',
    shortLabel: 'Wasm / Uni',
    defaultAccent: '#a855f7',
  },
  desktop: {
    image: desktopBsdImg,
    label: 'Desktop, Apple Silicon & BSD/Unix',
    shortLabel: 'Desktop / BSD',
    defaultAccent: '#14b8a6',
  },
  'os-server': {
    image: osServerLinuxImg,
    label: 'Linux Server & Enterprise',
    shortLabel: 'Linux Server',
    defaultAccent: '#10b981',
  },
  'os-immutable': {
    image: osImmutableContainerImg,
    label: 'SO Imutável, Containers & Kubernetes',
    shortLabel: 'Imutável / K8s',
    defaultAccent: '#06b6d4',
  },
  'os-minimal': {
    image: osMinimalSecurityImg,
    label: 'SO Minimalista, Microkernel & Segurança',
    shortLabel: 'Minimal / Sec',
    defaultAccent: '#a855f7',
  },
  'os-storage': {
    image: osNasStorageImg,
    label: 'NAS, OpenZFS, Backup & Home Server',
    shortLabel: 'NAS / Storage',
    defaultAccent: '#14b8a6',
  },
  'os-network': {
    image: osFirewallNetworkImg,
    label: 'Firewall, Roteamento & Segurança de Borda',
    shortLabel: 'Firewall / Net',
    defaultAccent: '#3b82f6',
  },
  'os-bsd': {
    image: osBsdSbcImg,
    label: 'BSD, illumos/Unix & SBCs ARM',
    shortLabel: 'BSD / ARM',
    defaultAccent: '#f59e0b',
  },
  'os-ai': {
    image: osAiLlmAgentsImg,
    label: 'SO para IA, LLM, GPUs & Agentes Autônomos',
    shortLabel: 'IA / LLM / Agentes',
    defaultAccent: '#10b981',
  },
};

export function getCategoryAsset(category?: VisualCategory): CategoryVisualMeta {
  return VIRT_CATEGORY_ASSETS[category || 'hypervisor'];
}
