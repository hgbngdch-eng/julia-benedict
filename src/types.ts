export interface Audience {
  title: string;
  description: string;
}

export interface ApplicationExample {
  title: string;
  description: string;
}

export interface CommandEntry {
  title: string;
  description: string;
  command: string;
}

export interface SupportedStack {
  name: string;
  description: string;
}

export interface InstallationStep {
  title: string;
  description: string;
  command?: string;
}

export interface AdvantageDetail {
  tag: string;
  explanation: string;
  youtubeUrl?: string;
}

export interface DeployDetail {
  description: string;
  script?: string;
}

export interface DeployMethods {
  dragNDrop: boolean;
  autoDeploy: boolean;
  ftp: boolean;
  upload: boolean;
  cli: boolean;
}

export interface DistroInfo {
  name: string;
  command: string;
}

export type VisualCategory =
  | 'hypervisor'
  | 'hci'
  | 'k8s'
  | 'microvm'
  | 'unikernel'
  | 'desktop'
  | 'os-server'
  | 'os-immutable'
  | 'os-minimal'
  | 'os-storage'
  | 'os-network'
  | 'os-bsd'
  | 'os-ai';

export interface VideoLink {
  title: string;
  url: string;
  kind: 'official' | 'tutorial' | 'deep-dive' | 'comparison';
  channel?: string;
  year?: string;
  thumbnailUrl?: string;
}

export interface Platform {
  id: string;
  position: number;
  name: string;
  category?: string;
  focus: string;
  advantages: string | (string | AdvantageDetail)[];
  examples: string;
  detailedExamples: (string | ApplicationExample)[];
  hardwareMin: string;
  hardwareRec: string;
  difficulty: 'Muito fácil' | 'Fácil' | 'Médio' | 'Médio-Difícil' | 'Difícil' | 'Muito Difícil';
  targetAudience: string;
  audiences?: Audience[];
  subcategories: string[];
  repoUrl?: string;
  downloadUrl?: string;
  docsUrl?: string;
  zipUrl?: string;
  installCommand?: string;
  installGuide?: string;
  commands?: CommandEntry[];
  supportedStacks?: SupportedStack[];
  installationSteps?: InstallationStep[];
  supportedDistros?: DistroInfo[];
  deployMethods?: DeployMethods;
  deployDetails?: Partial<Record<keyof DeployMethods, DeployDetail>>;
  deployDescription?: string;
  metrics?: {
    tokensPerSec?: string;
    vramUsage?: string;
    latency?: string;
    efficiency?: string;
    scores?: Record<string, number>;
  };
  applicabilityMetrics?: {
    enterpriseReady: number;
    researchFocus: number;
    personalUse: number;
    edgeComputing: number;
  };
  implementationGuide?: string;
  modelName?: string;
  modelFormat?: string;
  modelSize?: string;
  quantization?: string;
  vramRequirement?: string;
  huggingFaceUrl?: string;
  estimatedCost?: 'Grátis' | 'Freemium' | 'Pago';
  thumbnailUrl?: string;
  heroImageUrl?: string;
  imageCaption?: string;
  visualCategory?: VisualCategory;
  accentHex?: string;
  brandCode?: string;
  officialVideoChannelUrl?: string;
  videos?: VideoLink[];
}

export function getPlatformCost(platform: any): 'Grátis' | 'Freemium' | 'Pago' {
  if (platform.estimatedCost) return platform.estimatedCost;
  
  // No Code has freeTier field
  if (platform.freeTier) {
    if (platform.freeTier === 'Sim' || platform.freeTier === 'Open Source') return 'Grátis';
    if (platform.freeTier === 'Limitado') return 'Freemium';
    if (platform.freeTier === 'Não') return 'Pago';
  }

  const name = (platform.name || '').toLowerCase();
  
  // Specific known platforms
  if (name.includes('unraid') || name.includes('vmware') || name.includes('vsphere') || name.includes('esxi') || name.includes('rhel') || name.includes('red hat')) {
    return 'Pago';
  }
  
  // Closed LLM APIs or proprietary models are usually Pago or Freemium (paid in practice)
  if (platform.type === 'closed') {
    if (name.includes('gemini') || name.includes('groq')) return 'Freemium';
    return 'Pago';
  }

  if (name.includes('tailscale') || name.includes('cloudflare') || name.includes('portainer') || name.includes('phidata') || name.includes('docker') || name.includes('ngrok')) {
    return 'Freemium';
  }

  // Fallback for others
  return 'Grátis';
}

export interface NoCodePlatform {
  id: string;
  name: string;
  url: string;
  category: 'Web' | 'Mobile' | 'Automation' | 'AI-First' | 'Database' | 'Local-AI' | 'Full-Stack';
  freeTier: 'Sim' | 'Não' | 'Limitado' | 'Open Source';
  description: string;
  applicabilities: string;
  metrics: { label: string; value: string }[];
  features: string[];
  isLocal?: boolean;
  repoUrl?: string;
  installTips?: string;
}

export interface SummaryGroup {
  category: string;
  suggestions: string[];
}
