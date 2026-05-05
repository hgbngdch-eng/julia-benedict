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

export interface Platform {
  id: string;
  position: number;
  name: string;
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
