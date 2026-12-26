import { UncensoredModel } from '../uncensoredModelsData';
import { LLMModel } from '../llmData';

export type ModelKind = 'dense' | 'moe' | 'ternary' | 'image' | 'video' | 'audio' | 'cloud';

export interface HardwareTierEstimate {
  tier: 'Modesto' | 'Intermediário' | 'Avançado' | 'High-End';
  label: string;
  exampleHardware: string;
  recommendedFormat: string;
  memoryAllocation: string;
  estimatedMetric: string;
  contextCeiling: string;
  verdict: 'Ideal' | 'Viável' | 'Lento' | 'Inviável';
  notes: string;
}

export interface MemoryBreakdownRow {
  label: string;
  vram: string;
  ram: string;
  notes: string;
}

export interface ProductiveScenario {
  title: string;
  description: string;
  fit: 'Excelente' | 'Bom' | 'Adequado';
}

export interface RecommendedStack {
  name: string;
  components: string;
  whenToUse: string;
  commandOrHint: string;
}

export interface DownloadLinkItem {
  label: string;
  subtitle: string;
  url: string;
  kind: 'huggingface' | 'family' | 'ollama' | 'quant' | 'official' | 'github';
}

export interface ModelDetailProfile {
  id: string;
  source: 'uncensored' | 'catalog';
  name: string;
  subtitle: string;
  publisher: string;
  baseModel?: string;
  releaseDate: string;
  category: string;
  modalityLabel: string;
  kind: ModelKind;
  license: string;
  architecture: string;
  parametersLabel: string;
  activeParametersLabel?: string;
  contextWindow: string;
  removalMethodLabel?: string;
  description: string;
  specs: Array<{ label: string; value: string }>;
  features: Array<{ label: string; active: boolean }>;
  bestFor: string[];
  compatibleEngines: string[];
  memorySummary: {
    weightsLow: string;
    weightsMid: string;
    weightsHigh: string;
    kvCacheNote: string;
    overheadNote: string;
    hybridLabel: string;
    hybridNotes: string;
    rows: MemoryBreakdownRow[];
  };
  hardwareTiers: HardwareTierEstimate[];
  scenarios: ProductiveScenario[];
  stacks: RecommendedStack[];
  downloads: DownloadLinkItem[];
  commands: Array<{ title: string; command: string }>;
  systemPromptTip?: string;
  mmprojRequired?: boolean;
  caveat?: string;
}

function parseParamScaleB(text: string): number {
  const lower = text.toLowerCase();
  const mMatch = lower.match(/(\d+(?:\.\d+)?)\s*m\b/);
  const bMatches = Array.from(lower.matchAll(/(\d+(?:\.\d+)?)\s*b\b/g)).map((m) => parseFloat(m[1]));
  if (bMatches.length > 0) {
    // Pick the primary (largest) parameter count
    return Math.max(...bMatches);
  }
  if (mMatch) {
    return parseFloat(mMatch[1]) / 1000;
  }
  return 8;
}

function parseActiveParamB(totalB: number, text?: string, isMoE?: boolean): number {
  if (!isMoE) return totalB;
  if (text) {
    const m = text.toLowerCase().match(/a(\d+(?:\.\d+)?)\s*b|(\d+(?:\.\d+)?)\s*b\s*ativ/);
    if (m) {
      return parseFloat(m[1] || m[2]);
    }
    const bMatches = Array.from(text.toLowerCase().matchAll(/(\d+(?:\.\d+)?)\s*b\b/g)).map((x) => parseFloat(x[1]));
    if (bMatches.length > 0) {
      const smallest = Math.min(...bMatches);
      if (smallest < totalB) return smallest;
    }
  }
  return Math.max(1.5, Number((totalB * 0.14).toFixed(1)));
}

function extractFamilyQuery(name: string, baseModel?: string): string {
  const raw = (baseModel || name)
    .split('/')[0]
    .replace(/\(.*?\)/g, '')
    .trim();
  const nameCleaned = name
    .replace(/\(.*?\)/g, '')
    .replace(/Abliterated|Uncensored|Heretic|OBLITERATED|Instruct|Flash|Turbo|GGUF|Preview|Edition/gi, '')
    .split('/')[0]
    .trim();
  const token = nameCleaned.split(/\s+/).slice(0, 2).join(' ').trim();
  return token || raw || name;
}

function estimateContextCap(contextWindow: string, freeVramGb: number, paramB: number, kind: ModelKind): string {
  if (kind === 'image') return 'Resolução 1024×1024 – 1536×1536';
  if (kind === 'video') return freeVramGb >= 24 ? '720p · 5–15s+' : '480p–720p · clip curto / FramePack';
  if (kind === 'audio') return 'Áudio contínuo / chunked';
  const lowCtx = contextWindow.toLowerCase();
  if (freeVramGb <= 0.5) return '2k–4k tokens';
  if (paramB >= 200) return freeVramGb >= 64 ? '64k–128k tokens' : '8k–32k tokens';
  if (paramB >= 60) return freeVramGb >= 24 ? '32k–64k tokens' : '8k–16k tokens';
  if (lowCtx.includes('10m') || lowCtx.includes('1m') || lowCtx.includes('256k') || lowCtx.includes('262k')) {
    return freeVramGb >= 16 ? '64k–256k tokens' : freeVramGb >= 8 ? '16k–64k tokens' : '8k–16k tokens';
  }
  if (lowCtx.includes('128k')) return freeVramGb >= 10 ? '32k–128k tokens' : '8k–32k tokens';
  return freeVramGb >= 6 ? '16k–32k tokens' : '4k–16k tokens';
}

function buildMemoryRows(
  kind: ModelKind,
  totalB: number,
  activeB: number,
  q4Label: string,
  q8Label: string,
  bf16Label: string
): MemoryBreakdownRow[] {
  if (kind === 'cloud') {
    return [
      {
        label: 'Inferência em Nuvem (API)',
        vram: '0 GB local',
        ram: '0 GB local',
        notes: 'Executado integralmente nos servidores do provedor; requer apenas cliente HTTP/SDK.'
      },
      {
        label: 'Contexto & Cache de Prompt',
        vram: 'Gerenciado pela API',
        ram: '—',
        notes: 'Custo varia conforme tokens de entrada, saída e prompt caching do provedor.'
      }
    ];
  }

  if (kind === 'video') {
    return [
      {
        label: 'Pesos do modelo (FP8 / Quantizado)',
        vram: q4Label,
        ram: `${Math.max(16, Math.round(totalB * 2.2))} GB RAM recomendada`,
        notes: 'Modelos DiT de vídeo se beneficiam de CPU offload e tiling VAE em GPUs de 8–16 GB.'
      },
      {
        label: 'Buffer temporal / Frames & VAE',
        vram: '+3 a 10 GB VRAM',
        ram: '+8 a 16 GB RAM',
        notes: 'Aumenta conforme resolução (480p vs 720p/1080p) e duração; FramePack mantém uso quase constante.'
      },
      {
        label: 'Precisão alta (BF16 / FP16)',
        vram: bf16Label,
        ram: '32–64 GB RAM',
        notes: 'Recomendado apenas para 24–48 GB+ VRAM ou pipelines de estúdio.'
      }
    ];
  }

  if (kind === 'image') {
    return [
      {
        label: 'Modelo quantizado (FP8 / GGUF Q4–Q8)',
        vram: q4Label,
        ram: `${Math.max(16, Math.round(totalB * 1.8))} GB RAM recomendada`,
        notes: 'Carregado com text encoder (T5/CLIP) em CPU ou quantizado para economizar VRAM.'
      },
      {
        label: 'Text Encoders + VAE + ControlNet/LoRA',
        vram: '+2 a 5 GB VRAM',
        ram: '+6 a 12 GB RAM',
        notes: 'Múltiplas LoRAs, IP-Adapter e upscale HiresFix adicionam picos rápidos de VRAM.'
      },
      {
        label: 'Precisão cheia (BF16 / FP16)',
        vram: bf16Label,
        ram: '32–64 GB RAM',
        notes: 'Entrega fidelidade máxima de texto na imagem e anatomia em GPUs de 24–32 GB+.'
      }
    ];
  }

  if (kind === 'audio') {
    return [
      {
        label: 'Pesos do modelo (TTS / Áudio)',
        vram: q4Label,
        ram: '4–16 GB RAM',
        notes: 'Maioria dos modelos de voz roda com folga em GPUs de entrada ou CPU moderna.'
      },
      {
        label: 'Encoder/Vocoder + Buffer de áudio',
        vram: '+0.5 a 2 GB VRAM',
        ram: '+1 a 4 GB RAM',
        notes: 'Geração de diálogos longos ou clonagem zero-shot usa pequenos picos para o vocoder neural.'
      },
      {
        label: 'Precisão alta (FP16 / BF16)',
        vram: bf16Label,
        ram: '8–16 GB RAM',
        notes: 'Ideal para síntese em tempo real com múltiplos streams simultâneos.'
      }
    ];
  }

  if (kind === 'ternary') {
    const kvShort = totalB >= 20 ? '+1.0–2.5 GB' : '+0.2–0.8 GB';
    const kvLong = totalB >= 20 ? '+3.5–8 GB' : '+0.8–2.5 GB';
    return [
      {
        label: 'Pesos Ternários / 1-bit (PQ2_0 / Q2_0)',
        vram: q4Label,
        ram: q4Label,
        notes: 'Compressão extrema {-1, 0, +1}: ocupa de 5x a 8x menos memória que modelos FP16 equivalentes.'
      },
      {
        label: 'KV Cache (8k–32k tokens, q8_0/f16)',
        vram: kvShort,
        ram: kvShort,
        notes: 'Mantenha o KV cache em q8_0 quando disponível para preservar contexto longo em pouca VRAM.'
      },
      {
        label: 'KV Cache (64k–128k) + Overhead runtime',
        vram: kvLong,
        ram: kvLong,
        notes: 'Inclui kernels Hadamard/BitNet e buffers do sistema operacional (~0.8–1.5 GB).'
      },
      {
        label: 'Referência desempacotada / BF16',
        vram: bf16Label,
        ram: `${Math.max(16, Math.round(totalB * 2.2))} GB RAM`,
        notes: 'Usado apenas para fine-tuning (ex: onebitllms) ou abliteração vetorial antes de re-empacotar.'
      }
    ];
  }

  const q4EstGb = Math.max(0.8, Number((totalB * 0.6).toFixed(1)));
  const q8EstGb = Math.max(1.4, Number((totalB * 1.1).toFixed(1)));
  const kvBase = Math.max(0.4, Number((activeB * 0.08).toFixed(1)));
  const kvLong = Math.max(1.5, Number((activeB * 0.35).toFixed(1)));

  return [
    {
      label: 'Pesos quantizados (Q4_K_M / IQ4 / EXL3)',
      vram: q4Label || `~${q4EstGb} GB`,
      ram: `~${Math.ceil(q4EstGb * 1.15)} GB em modo híbrido/CPU`,
      notes: 'Melhor ponto de equilíbrio entre qualidade lógica, espaço em disco e velocidade local.'
    },
    {
      label: 'Pesos alta fidelidade (Q8_0 / FP8)',
      vram: q8Label || `~${q8EstGb} GB`,
      ram: `~${Math.ceil(q8EstGb * 1.15)} GB em RAM`,
      notes: 'Praticamente indistinguível do BF16 para código, raciocínio e tool calling.'
    },
    {
      label: 'KV Cache (8k–32k tokens)',
      vram: `+${kvBase} a ${(kvBase * 2.5).toFixed(1)} GB`,
      ram: 'Compartilhado se offload ativo',
      notes: 'Com KV Cache quantizado (q8_0/q4_0 no llama.cpp ou FP8 no vLLM/SGLang), o consumo cai pela metade.'
    },
    {
      label: 'KV Cache longo (64k–128k+) + Overhead',
      vram: `+${kvLong} a ${(kvLong * 2.2).toFixed(1)} GB`,
      ram: '+1.5 a 3.0 GB SO/runtime',
      notes: 'Soma buffers CUDA/ROCm/Metal, janela gráfica do SO e eventual projector visual (mmproj).'
    }
  ];
}

function buildHardwareTiers(
  kind: ModelKind,
  totalB: number,
  activeB: number,
  minVramGb: number,
  contextWindow: string,
  isMoE: boolean
): HardwareTierEstimate[] {
  if (kind === 'cloud') {
    return [
      {
        tier: 'Modesto',
        label: 'Notebook / Mini-PC / Smartphone',
        exampleHardware: 'CPU básica · 4–8 GB RAM · sem GPU',
        recommendedFormat: 'API HTTPS / Streaming',
        memoryAllocation: '0 GB VRAM · <150 MB RAM (cliente)',
        estimatedMetric: 'Depende da latência da API (~40–120 t/s)',
        contextCeiling: contextWindow,
        verdict: 'Ideal',
        notes: 'Qualquer máquina com internet executa chamadas com a mesma inteligência máxima.'
      },
      {
        tier: 'Intermediário',
        label: 'Desktop Dev / Estação Remota',
        exampleHardware: '16 GB RAM · Docker / Node / Python',
        recommendedFormat: 'SDK oficial + OpenAI-compatible proxy',
        memoryAllocation: '0 GB VRAM local',
        estimatedMetric: 'Alta vazão assíncrona / múltiplos agentes',
        contextCeiling: contextWindow,
        verdict: 'Ideal',
        notes: 'Excelente para acoplar a ferramentas como Cline, OpenCode, n8n e LangGraph.'
      },
      {
        tier: 'Avançado',
        label: 'Servidor Homelab / VPS de Orquestração',
        exampleHardware: '32 GB RAM · LiteLLM + Redis cache',
        recommendedFormat: 'API + Prompt Caching / Batch',
        memoryAllocation: '0 GB VRAM local',
        estimatedMetric: 'Baixo TTFT + economia de custo por cache',
        contextCeiling: contextWindow,
        verdict: 'Ideal',
        notes: 'Centraliza chaves, logs, rate-limits e fallback automático para modelos locais.'
      },
      {
        tier: 'High-End',
        label: 'Infraestrutura Enterprise Multi-Região',
        exampleHardware: 'Gateway redundante + VPC / Vertex / Bedrock',
        recommendedFormat: 'Tier provisionado / Throughput reservado',
        memoryAllocation: 'SLA gerenciado pelo provedor',
        estimatedMetric: 'Centenas de req/s concorrentes',
        contextCeiling: contextWindow,
        verdict: 'Ideal',
        notes: 'Ideal para aplicações de missão crítica com conformidade corporativa.'
      }
    ];
  }

  if (kind === 'image') {
    const heavy = totalB >= 12;
    return [
      {
        tier: 'Modesto',
        label: 'Entrada (RTX 3060 6–8 GB / RX 6600)',
        exampleHardware: '6–8 GB VRAM · 16 GB RAM DDR4',
        recommendedFormat: heavy ? 'GGUF Q4_K_S + T5 CPU offload' : 'FP8 / Q4_K_M',
        memoryAllocation: heavy ? '6–8 GB VRAM + 12–16 GB RAM' : '5–7 GB VRAM',
        estimatedMetric: heavy ? '25–60 s / imagem (1024px)' : '6–18 s / imagem (1024px)',
        contextCeiling: '1024×1024 · batch 1',
        verdict: heavy ? 'Lento' : 'Viável',
        notes: 'Use ComfyUI com --lowvram ou quantizações GGUF para evitar erros de OOM.'
      },
      {
        tier: 'Intermediário',
        label: 'Intermediário (RTX 3060 12 GB / 4060 Ti 16 GB)',
        exampleHardware: '12–16 GB VRAM · 32 GB RAM',
        recommendedFormat: 'FP8 / GGUF Q6–Q8',
        memoryAllocation: '10–14 GB VRAM + 8 GB RAM',
        estimatedMetric: heavy ? '10–25 s / imagem' : '3–8 s / imagem',
        contextCeiling: '1024×1024 – 1280×1280',
        verdict: 'Viável',
        notes: 'Excelente equilíbrio doméstico com suporte fluido a LoRAs e ControlNet.'
      },
      {
        tier: 'Avançado',
        label: 'Workstation (RTX 3090 / 4090 24 GB)',
        exampleHardware: '24 GB VRAM · 32–64 GB RAM DDR5',
        recommendedFormat: 'FP8 / BF16 seletivo',
        memoryAllocation: '14–22 GB VRAM',
        estimatedMetric: heavy ? '4–10 s / imagem' : '1.5–4 s / imagem',
        contextCeiling: '1536×1536 + HiresFix',
        verdict: 'Ideal',
        notes: 'Mantém modelo, text encoders e múltiplas LoRAs residentes na VRAM.'
      },
      {
        tier: 'High-End',
        label: 'Estúdio (RTX 5090 32 GB / L40S / A100)',
        exampleHardware: '32–80 GB VRAM · 64–128 GB RAM',
        recommendedFormat: 'BF16 / FP16 nativo',
        memoryAllocation: '20–30 GB VRAM (multi-batch)',
        estimatedMetric: '1–4 s / imagem · batch 2–4',
        contextCeiling: '2048×2048 + pipelines em série',
        verdict: 'Ideal',
        notes: 'Volumetria alta para catálogos, storyboards e APIs internas.'
      }
    ];
  }

  if (kind === 'video') {
    const framepack = totalB <= 14;
    return [
      {
        tier: 'Modesto',
        label: 'Entrada (RTX 3060 6–8 GB)',
        exampleHardware: '6–8 GB VRAM · 16–32 GB RAM',
        recommendedFormat: 'FramePack / GGUF Q4 + CPU offload',
        memoryAllocation: '6–8 GB VRAM + 16–24 GB RAM',
        estimatedMetric: framepack ? '2–6 min / clip 5s (480p)' : 'Muito lento (swap intenso)',
        contextCeiling: '480p · 3–5s',
        verdict: framepack ? 'Viável' : 'Lento',
        notes: 'Prefira FramePack/tiling VAE e resoluções menores em placas de 6–8 GB.'
      },
      {
        tier: 'Intermediário',
        label: 'Intermediário (RTX 4060 Ti 16 GB / 3060 12 GB)',
        exampleHardware: '12–16 GB VRAM · 32 GB RAM',
        recommendedFormat: 'FP8 / Q4_K_M + VAE tiling',
        memoryAllocation: '12–16 GB VRAM + 16 GB RAM',
        estimatedMetric: '60–180 s / clip 5s (480p–720p)',
        contextCeiling: '480p–720p · 5–10s',
        verdict: 'Viável',
        notes: 'Ótimo ponto de entrada para criadores solo com ComfyUI ou FramePack.'
      },
      {
        tier: 'Avançado',
        label: 'Workstation (RTX 3090 / 4090 24 GB)',
        exampleHardware: '24 GB VRAM · 64 GB RAM DDR5',
        recommendedFormat: 'FP8 / Quantizado + SageAttention',
        memoryAllocation: '18–23 GB VRAM',
        estimatedMetric: '30–90 s / clip 5s (720p)',
        contextCeiling: '720p · 5–30s+ (progressivo)',
        verdict: 'Ideal',
        notes: 'Gera clips consistentes com boa agilidade e espaço para ControlNet/LoRA de movimento.'
      },
      {
        tier: 'High-End',
        label: 'Estúdio (RTX 5090 32 GB / A100 / H100)',
        exampleHardware: '32–80 GB VRAM · 128 GB RAM',
        recommendedFormat: 'BF16 / FP8 multi-step',
        memoryAllocation: '24–60 GB VRAM',
        estimatedMetric: '10–40 s / clip 5s (720p–1080p)',
        contextCeiling: '720p–1080p · lotes concorrentes',
        verdict: 'Ideal',
        notes: 'Indicado para renderização automatizada em fila e pós-produção.'
      }
    ];
  }

  if (kind === 'audio') {
    return [
      {
        tier: 'Modesto',
        label: 'CPU Moderna / Notebook 8 GB RAM',
        exampleHardware: 'Ryzen 5 / Core i5 · sem GPU dedicada',
        recommendedFormat: 'ONNX / INT8 / CPU PyTorch',
        memoryAllocation: '0 GB VRAM · 1–4 GB RAM',
        estimatedMetric: totalB <= 0.5 ? 'Mais rápido que tempo real (0.1–0.4x RTF)' : '0.8–2.5x RTF (quase tempo real)',
        contextCeiling: 'Frases / parágrafos em streaming',
        verdict: totalB <= 0.5 ? 'Ideal' : 'Viável',
        notes: 'Modelos ultraleves como Kokoro-82M brilham em CPU pura com baixíssima latência.'
      },
      {
        tier: 'Intermediário',
        label: 'GPU de Entrada (RTX 3050/3060 6–8 GB)',
        exampleHardware: '6–8 GB VRAM · 16 GB RAM',
        recommendedFormat: 'FP16 / FP32 local',
        memoryAllocation: '2–6 GB VRAM',
        estimatedMetric: '0.05–0.3x RTF (muito mais rápido que tempo real)',
        contextCeiling: 'Capítulos longos / diálogos multi-falante',
        verdict: 'Ideal',
        notes: 'Sobra memória para rodar LLM de chat em paralelo na mesma GPU.'
      },
      {
        tier: 'Avançado',
        label: 'Workstation (RTX 3090 / 4090 24 GB)',
        exampleHardware: '24 GB VRAM · 32 GB RAM',
        recommendedFormat: 'FP16 / BF16 batching',
        memoryAllocation: '3–10 GB VRAM',
        estimatedMetric: 'Múltiplos streams de voz em paralelo',
        contextCeiling: 'Audiolivros e podcasts em lote',
        verdict: 'Ideal',
        notes: 'Permite integrar TTS + Whisper STT + LLM local em um único assistente de voz.'
      },
      {
        tier: 'High-End',
        label: 'Servidor de Voz (L4 / A10 / RTX 5090)',
        exampleHardware: '24–48 GB VRAM · NVMe rápido',
        recommendedFormat: 'FP16 + fila assíncrona',
        memoryAllocation: '4–12 GB VRAM',
        estimatedMetric: 'Dezenas de usuários simultâneos (<150ms TTFB)',
        contextCeiling: 'Atendimento em tempo real escalável',
        verdict: 'Ideal',
        notes: 'Fácil containerização em Docker com API REST/WebSocket.'
      }
    ];
  }

  if (kind === 'ternary') {
    const is27b = totalB >= 20;
    return [
      {
        tier: 'Modesto',
        label: is27b ? 'Notebook / CPU ou GPU 4–6 GB' : 'Mini-PC / Celular / Raspberry Pi 5',
        exampleHardware: is27b ? 'GTX 1660 / RTX 3050 6 GB · 16 GB RAM' : 'CPU ARM/x86 · 4–8 GB RAM · sem GPU',
        recommendedFormat: is27b ? 'PQ2_0 / Q2_0 (fork PrismML)' : '1-bit / 1.58-bit nativo (GGUF / BitNet)',
        memoryAllocation: is27b ? '4.5–6.2 GB VRAM ou 8 GB RAM' : '0.4–2.4 GB RAM',
        estimatedMetric: is27b ? '8–22 t/s (parcial) · 18–35 t/s (GPU)' : '15–60 t/s em CPU',
        contextCeiling: is27b ? '8k–16k tokens' : '4k–16k tokens',
        verdict: is27b ? 'Viável' : 'Ideal',
        notes: is27b
          ? 'Compacta um 27B em ~5 GB; exige kernels PQ2_0 do fork PrismML do llama.cpp.'
          : 'Desenhado para rodar em dispositivos de baixíssimo consumo e memória crítica.'
      },
      {
        tier: 'Intermediário',
        label: 'RTX 3060 12 GB / 4060 Ti 16 GB / Mac 16 GB',
        exampleHardware: '12–16 GB VRAM ou Apple Silicon M2/M3 16 GB',
        recommendedFormat: is27b ? 'PQ2_0 / Q2_0 + KV q8_0' : '1.58-bit / MLX 1–2bit',
        memoryAllocation: is27b ? '5–8 GB VRAM total' : '1–3 GB VRAM/unificada',
        estimatedMetric: is27b ? '30–55 t/s' : '60–140 t/s',
        contextCeiling: is27b ? '32k–64k tokens' : '32k tokens',
        verdict: 'Ideal',
        notes: 'Excelente folga de VRAM para rodar contexto longo ou ferramentas locais em paralelo.'
      },
      {
        tier: 'Avançado',
        label: 'Workstation (RTX 3090 / 4090 24 GB / Mac 36 GB+)',
        exampleHardware: '24 GB VRAM · DDR5',
        recommendedFormat: is27b ? 'PQ2_0 / unpacked abliterated Q4/Q8' : 'BF16 (para fine-tune onebitllms)',
        memoryAllocation: is27b ? '6–16 GB VRAM' : '2–8 GB VRAM',
        estimatedMetric: is27b ? '55–100+ t/s' : '120–250+ t/s',
        contextCeiling: contextWindow,
        verdict: 'Ideal',
        notes: 'Permite testar tanto o formato ternário quanto versões unpacked ou fine-tuning.'
      },
      {
        tier: 'High-End',
        label: 'Servidor (RTX 5090 / Mac Ultra / H100)',
        exampleHardware: '32–80 GB VRAM · Alta largura de banda',
        recommendedFormat: 'Múltiplas instâncias / Fine-tuning BF16',
        memoryAllocation: '10–54 GB (apenas se em BF16 para treino)',
        estimatedMetric: 'Alta vazão concorrente (>150 t/s agregado)',
        contextCeiling: contextWindow,
        verdict: 'Ideal',
        notes: 'Ideal para pesquisa, re-quantização em lote e abliteração em grade ternária.'
      }
    ];
  }

  // Dense and MoE LLM/VLM tiers based on total & active parameter counts
  const q4Gb = totalB * 0.6;
  const estTps = (bandwidthGBs: number, effectiveB: number, overheadFactor = 1.25) => {
    const bytesPerToken = effectiveB * 0.62; // ~4.96 bits incl. scales/overhead
    if (bytesPerToken <= 0) return 0;
    return Math.round(bandwidthGBs / (bytesPerToken * overheadFactor));
  };

  const modestSpeed = () => {
    if (totalB <= 4) return `${Math.max(18, Math.min(85, estTps(192, activeB, 1.3)))}–${Math.max(30, Math.min(115, estTps(288, activeB, 1.15)))} t/s`;
    if (totalB <= 9) return `${Math.max(12, Math.min(55, estTps(224, activeB, 1.35)))}–${Math.max(20, Math.min(75, estTps(360, activeB, 1.2)))} t/s`;
    if (isMoE && activeB <= 4) return '10–24 t/s (VRAM + RAM DDR4/5)';
    if (isMoE && activeB <= 17) return '4–12 t/s (RAM 64GB+ / lento)';
    if (totalB <= 32) return '1.5–6 t/s (offload pesado)';
    return '< 2 t/s (ou AirLLM camada/camada)';
  };

  const midSpeed = () => {
    if (totalB <= 9) return `${Math.max(30, Math.min(120, estTps(360, activeB, 1.15)))}–${Math.max(45, Math.min(160, estTps(448, activeB, 1.05)))} t/s`;
    if (isMoE && activeB <= 5) return '22–50 t/s (atenção GPU + experts RAM)';
    if (totalB <= 24) return '12–32 t/s (Q4 na VRAM 12–16 GB)';
    if (totalB <= 35) return '8–18 t/s (offload leve VRAM+RAM)';
    if (isMoE && totalB <= 125) return '6–16 t/s (VRAM + 64–96 GB RAM)';
    return '2–8 t/s (exige 96–256 GB RAM)';
  };

  const advSpeed = () => {
    if (totalB <= 14) return '65–140+ t/s (Q8/FP8 na VRAM)';
    if (isMoE && activeB <= 5) return '45–90+ t/s (100% GPU ou híbrido DDR5)';
    if (totalB <= 36) return '25–55 t/s (Q4/EXL3 em 24 GB VRAM)';
    if (totalB <= 75) return '8–20 t/s (IQ3/EXL3 ou híbrido 64 GB RAM)';
    if (isMoE && activeB <= 22) return '12–28 t/s (KTransformers / ik_llama.cpp)';
    return '4–12 t/s (24 GB VRAM + 192–256 GB RAM)';
  };

  const highSpeed = () => {
    if (totalB <= 35) return '70–150+ t/s (RTX 5090 / Dual 3090)';
    if (totalB <= 125) return '30–80+ t/s (Dual/Quad GPU ou Mac Ultra)';
    return '15–45+ t/s (KTransformers AMX / Multi-GPU / H100)';
  };

  const modestVerdict: HardwareTierEstimate['verdict'] =
    q4Gb <= 6.5 ? 'Ideal' : q4Gb <= 9.5 || (isMoE && activeB <= 4 && totalB <= 40) ? 'Viável' : totalB <= 75 ? 'Lento' : 'Inviável';

  const midVerdict: HardwareTierEstimate['verdict'] =
    q4Gb <= 13 ? 'Ideal' : q4Gb <= 24 || (isMoE && activeB <= 6 && totalB <= 85) ? 'Viável' : totalB <= 140 ? 'Lento' : 'Inviável';

  const advVerdict: HardwareTierEstimate['verdict'] =
    q4Gb <= 23 || (isMoE && activeB <= 4 && totalB <= 40) ? 'Ideal' : totalB <= 130 || (isMoE && activeB <= 22) ? 'Viável' : 'Lento';

  const highVerdict: HardwareTierEstimate['verdict'] = 'Ideal';

  return [
    {
      tier: 'Modesto',
      label: 'Entrada (CPU moderna ou GPU 6–8 GB)',
      exampleHardware: 'RTX 3050/3060 6–8 GB · 16–32 GB RAM',
      recommendedFormat: totalB <= 9 ? 'GGUF Q4_K_M' : isMoE ? 'GGUF IQ3/Q4 + --cpu-moe' : 'IQ3_XXS / IQ2_XS / AirLLM',
      memoryAllocation:
        totalB <= 9
          ? `~${q4Gb.toFixed(1)} GB VRAM`
          : `6–8 GB VRAM + ${Math.max(16, Math.ceil(q4Gb))} GB RAM`,
      estimatedMetric: modestSpeed(),
      contextCeiling: estimateContextCap(contextWindow, Math.max(0.5, 7 - Math.min(6, q4Gb)), totalB, kind),
      verdict: modestVerdict,
      notes:
        modestVerdict === 'Inviável'
          ? 'Requer RAM muito alta (128 GB+) ou uso via API/AirLLM; não indicado para uso interativo neste perfil.'
          : isMoE
          ? 'Aproveite --cpu-moe / --moe-cache no llama.cpp para manter apenas atenção na GPU.'
          : 'Ótimo ponto de partida com Ollama, Jan ou LM Studio.'
    },
    {
      tier: 'Intermediário',
      label: 'Intermediário (12–16 GB VRAM / Mac 16–24 GB)',
      exampleHardware: 'RTX 3060 12 GB · 4060 Ti 16 GB · Mac M-Series',
      recommendedFormat: totalB <= 14 ? 'Q6_K / Q8_0 / EXL3 5bpw' : isMoE ? 'Q4_K_M + offload MoE' : 'IQ4_XS / Q4_K_M',
      memoryAllocation:
        q4Gb <= 15
          ? `~${q4Gb.toFixed(1)} GB VRAM (+KV)`
          : `12–16 GB VRAM + ${Math.max(24, Math.ceil(q4Gb - 10))} GB RAM`,
      estimatedMetric: midSpeed(),
      contextCeiling: estimateContextCap(contextWindow, Math.max(2, 15 - Math.min(13, q4Gb)), totalB, kind),
      verdict: midVerdict,
      notes:
        minVramGb <= 16
          ? 'Atende muito bem uso diário local com contexto moderado e boa responsividade.'
          : 'Viável em modo híbrido VRAM + RAM DDR5 ou com quantização agressiva (IQ3/EXL3).'
    },
    {
      tier: 'Avançado',
      label: 'Workstation (24 GB VRAM / Mac 36–64 GB)',
      exampleHardware: 'RTX 3090 / 4090 24 GB · RX 7900 XTX · 64 GB RAM',
      recommendedFormat: totalB <= 14 ? 'Q8_0 / FP8 / EXL3' : totalB <= 36 ? 'Q4_K_M / EXL3 4bpw' : 'IQ3/Q4 + KTransformers/ik_llama',
      memoryAllocation:
        q4Gb <= 22
          ? `~${q4Gb.toFixed(1)}–${Math.min(23, q4Gb * 1.15).toFixed(1)} GB VRAM`
          : `24 GB VRAM + ${Math.max(32, Math.ceil(q4Gb - 16))} GB RAM`,
      estimatedMetric: advSpeed(),
      contextCeiling: estimateContextCap(contextWindow, Math.max(4, 23 - Math.min(19, q4Gb)), totalB, kind),
      verdict: advVerdict,
      notes:
        isMoE && totalB > 60
          ? 'Cenário clássico de KTransformers ou ik_llama.cpp: atenção na GPU 24 GB e experts na RAM DDR5.'
          : 'Excelente vazão e janela de contexto confortável com ExLlamaV3/TabbyAPI ou llama.cpp.'
    },
    {
      tier: 'High-End',
      label: 'High-End / Servidor (32–80 GB+ VRAM / Mac Ultra)',
      exampleHardware: 'RTX 5090 32 GB · Dual 3090/4090 · Mac 128–192 GB · H100',
      recommendedFormat: totalB <= 35 ? 'FP8 / Q8_0 / BF16' : 'FP8 / AWQ / EXL3 / KTransformers AMX',
      memoryAllocation:
        totalB <= 75
          ? `${Math.min(64, Math.ceil(totalB * 1.05))} GB VRAM dedicada`
          : `48–80 GB VRAM ou 24–48 GB + 256–512 GB DDR5`,
      estimatedMetric: highSpeed(),
      contextCeiling: contextWindow,
      verdict: highVerdict,
      notes: 'Permite múltiplos usuários simultâneos via vLLM/SGLang, contexto máximo e tool calling contínuo.'
    }
  ];
}

function buildScenarios(
  kind: ModelKind,
  caps: {
    naturalLanguage?: boolean;
    vision?: boolean;
    imageGen?: boolean;
    videoGen?: boolean;
    audioGen?: boolean;
    reasoning?: boolean;
    coding?: boolean;
    toolCalling?: boolean;
    longContext?: boolean;
    multilingualPtBr?: boolean;
  },
  isUncensored: boolean,
  category: string,
  totalB: number
): ProductiveScenario[] {
  const list: ProductiveScenario[] = [];

  if (kind === 'image') {
    list.push(
      { title: 'Direção de arte & concept art local', description: 'Geração de ilustrações, personagens, cenários e peças conceituais sem filtros externos ou assinatura por imagem.', fit: 'Excelente' },
      { title: 'Design de produto, mockups e marketing', description: 'Renderização de tipografia, embalagens e composições fotográficas com total privacidade de ativos.', fit: 'Excelente' },
      { title: 'Inpainting, img2img e consistência via LoRA', description: 'Pipelines modulares no ComfyUI com ControlNet, IP-Adapter e estilos treinados sob medida.', fit: 'Bom' },
      { title: 'Base visual para geração de vídeo', description: 'Produção de keyframes limpos para animar posteriormente com Wan2.2, HunyuanVideo ou FramePack.', fit: 'Excelente' }
    );
    return list;
  }

  if (kind === 'video') {
    list.push(
      { title: 'Image-to-Video (I2V) em estúdio local', description: 'Animação de ilustrações, fotos e storyboards em clipes curtos ou sequências estendidas via FramePack.', fit: 'Excelente' },
      { title: 'B-roll criativo e prototipagem audiovisual', description: 'Criação rápida de planos conceituais para edição, redes sociais e campanhas sem custo por segundo.', fit: 'Excelente' },
      { title: 'Automação de vídeo em lote (ComfyUI API)', description: 'Integração com fluxos n8n/Python para gerar variações de cenas automaticamente.', fit: 'Bom' }
    );
    return list;
  }

  if (kind === 'audio') {
    list.push(
      { title: 'Narração, audiolivros e dublagem offline', description: 'Síntese de voz natural com baixa latência e zero envio de roteiros para APIs de terceiros.', fit: 'Excelente' },
      { title: 'Assistentes de voz locais em tempo real', description: 'Acoplamento direto com Whisper (STT) + Ollama/llama.cpp para conversa por voz 100% privada.', fit: 'Excelente' },
      { title: 'Podcasts, diálogos e acessibilidade', description: 'Geração de vozes expressivas, múltiplos locutores e leitura de documentos em pipelines locais.', fit: 'Bom' }
    );
    return list;
  }

  if (caps.coding) {
    list.push({
      title: 'Desenvolvimento assistido e refatoração',
      description: 'Edição de código, revisão de PRs, geração de testes e debugging conectados a Cline, Aider, OpenCode ou Goose.',
      fit: totalB >= 14 || kind === 'cloud' ? 'Excelente' : 'Bom'
    });
  }
  if (caps.reasoning) {
    list.push({
      title: 'Análise técnica, matemática e planejamento',
      description: 'Quebra de problemas complexos em etapas (CoT / Thinking), auditoria de arquitetura e revisão de segurança defensiva.',
      fit: 'Excelente'
    });
  }
  if (caps.vision) {
    list.push({
      title: 'Visão computacional, OCR e leitura de UI',
      description: 'Extração estruturada de tabelas, PDFs digitalizados, screenshots de erro e diagramas técnicos.',
      fit: 'Excelente'
    });
  }
  if (caps.toolCalling) {
    list.push({
      title: 'Agentes autônomos e automação via MCP',
      description: 'Chamadas confiáveis de ferramentas, APIs, bancos de dados e navegação web via n8n, LangGraph, CrewAI ou Goose.',
      fit: 'Excelente'
    });
  }
  if (caps.longContext) {
    list.push({
      title: 'RAG local e síntese de documentos extensos',
      description: 'Análise de bases de conhecimento, contratos, logs extensos e repositórios completos em uma única janela.',
      fit: 'Excelente'
    });
  }
  if (isUncensored || category.toLowerCase().includes('roleplay')) {
    list.push({
      title: 'Escrita criativa, ficção e roleplay sem sermões',
      description: 'Aderência fiel ao system prompt do usuário para narrativas adultas/ficcionais, NPCs e brainstorming livre.',
      fit: 'Excelente'
    });
  }
  if (kind === 'ternary' || totalB <= 8) {
    list.push({
      title: 'Edge AI, dispositivos offline e triagem rápida',
      description: 'Classificação, resumo, tradução e resposta imediata em laptops modestos, mini-PCs, Raspberry Pi ou mobile.',
      fit: 'Excelente'
    });
  }
  if (list.length < 3) {
    list.push(
      { title: 'Assistente privado no homelab', description: 'Chat diário offline via Open WebUI ou Jan sem telemetria nem limites de quota.', fit: 'Excelente' },
      { title: 'Automação de texto e produtividade', description: 'Rascunho de e-mails, resumos de reuniões, tradução técnica e organização de notas.', fit: 'Bom' }
    );
  }
  return list.slice(0, 6);
}

function buildStacks(
  kind: ModelKind,
  engines: string[],
  isUncensored: boolean,
  hasTools: boolean,
  isTernary: boolean
): RecommendedStack[] {
  const eSet = new Set(engines.map((e) => e.toLowerCase()));
  const stacks: RecommendedStack[] = [];

  if (kind === 'cloud') {
    stacks.push(
      {
        name: 'Coding Agent + Gateway',
        components: 'OpenCode / Cline / Claude Code + LiteLLM',
        whenToUse: 'Equipes de dev que precisam de fallback automático e controle de custo.',
        commandOrHint: 'Configurar endpoint OpenAI-compatible no LiteLLM Proxy'
      },
      {
        name: 'Orquestração Multi-Agente',
        components: 'LangGraph / Mastra + Servidores MCP + PostgreSQL',
        whenToUse: 'Automações de negócio, atendimento inteligente e pesquisa estruturada.',
        commandOrHint: 'Docker Compose com app + Redis + Postgres + MCP servers'
      }
    );
    return stacks;
  }

  if (kind === 'image') {
    stacks.push(
      {
        name: 'Estúdio Visual Modular',
        components: 'ComfyUI + Manager + LoRAs / ControlNet / GGUF Loader',
        whenToUse: 'Maior controle criativo, workflows reproduzíveis e economia de VRAM.',
        commandOrHint: 'python main.py --lowvram  # se usar 6–8 GB VRAM'
      },
      {
        name: 'API de Geração Interna',
        components: 'ComfyUI Headless + n8n + MinIO / S3 local',
        whenToUse: 'Automatizar geração de thumbnails, banners e ativos em lote.',
        commandOrHint: 'POST /prompt na API local do ComfyUI a partir do n8n'
      }
    );
    return stacks;
  }

  if (kind === 'video') {
    stacks.push(
      {
        name: 'Pipeline Vídeo Doméstico (Low VRAM)',
        components: 'ComfyUI + FramePack / VAE Tiling + FFmpeg',
        whenToUse: 'Gerar clipes coerentes em placas de 6–16 GB VRAM.',
        commandOrHint: 'Ativar CPU offload + tiling no workflow I2V'
      },
      {
        name: 'Pós-Produção IA Completa',
        components: 'HiDream / FLUX (keyframe) → Vídeo DiT → Topaz/Real-ESRGAN → FFmpeg',
        whenToUse: 'Fluxo criativo completo ponta a ponta offline.',
        commandOrHint: 'Exportar frames PNG + interpolar FPS com RIFE/FFmpeg'
      }
    );
    return stacks;
  }

  if (kind === 'audio') {
    stacks.push(
      {
        name: 'Assistente de Voz Local Completo',
        components: 'Whisper / Faster-Whisper (STT) + Ollama (LLM) + Este modelo (TTS)',
        whenToUse: 'Conversa por voz em tempo real 100% offline e privada.',
        commandOrHint: 'Integrar via API FastAPI / Pipecat / Open WebUI'
      },
      {
        name: 'Pipeline de Áudio & Podcast',
        components: 'Roteiro (LLM) + TTS Multi-falante + FFmpeg / Audacity',
        whenToUse: 'Produção automatizada de narrações, audiolivros e diálogos.',
        commandOrHint: 'Gerar segmentos WAV por locutor e normalizar LUFS no FFmpeg'
      }
    );
    return stacks;
  }

  if (isTernary) {
    stacks.push(
      {
        name: 'Runtime Ternário / 1-bit Nativo',
        components: 'PrismML llama.cpp fork (ou BitNet.cpp / onebitllms) + CLI/Server',
        whenToUse: 'Extrair máxima velocidade e economia dos pesos {-1, 0, +1}.',
        commandOrHint: './build/bin/llama-server -m modelo.gguf -ngl 99 --port 8080'
      },
      {
        name: 'Edge / Apple Silicon Stack',
        components: 'MLX (mlx-lm) + Interface Web Leve / App Mobile',
        whenToUse: 'Notebooks Mac, mini-PCs e dispositivos embarcados.',
        commandOrHint: 'mlx_lm.generate --model <repo-hf> --prompt "Olá!"'
      }
    );
  }

  if (eSet.has('ollama') || eSet.has('jan') || eSet.has('lm studio') || !isTernary) {
    stacks.push({
      name: 'Homelab Chat & RAG Privado',
      components: 'Ollama / llama.cpp + Open WebUI + Qdrant (ou pgvector) + SearXNG',
      whenToUse: 'Experiência estilo ChatGPT 100% local com busca web e upload de PDFs.',
      commandOrHint: 'docker compose up -d open-webui ollama searxng'
    });
  }

  if (hasTools || eSet.has('llama.cpp') || eSet.has('ollama')) {
    stacks.push({
      name: 'Stack de Código & Agentes MCP',
      components: 'llama-server / Ollama + OpenCode / Cline / Goose + Servidores MCP',
      whenToUse: 'Desenvolvimento assistido offline integrado ao Git, terminal e banco de dados.',
      commandOrHint: 'Apontar Base URL para http://localhost:11434/v1 ou :8080/v1'
    });
  }

  if (isUncensored || eSet.has('koboldcpp') || eSet.has('exllamav3 / tabbyapi') || eSet.has('aphrodite engine')) {
    stacks.push({
      name: 'Roleplay & Escrita Criativa Avançada',
      components: 'KoboldCPP / TabbyAPI (EXL3) / Aphrodite + SillyTavern',
      whenToUse: 'Máxima qualidade de prosa com samplers DRY, XTC e Min-P.',
      commandOrHint: 'Conectar SillyTavern via API KoboldCPP ou OpenAI-compatible'
    });
  }

  if (eSet.has('vllm') || eSet.has('sglang') || eSet.has('ktransformers')) {
    stacks.push({
      name: 'Produção Multi-Usuário / MoE Gigante',
      components: 'vLLM / SGLang / KTransformers + LiteLLM + LangGraph / n8n',
      whenToUse: 'Atender equipes, alta concorrência ou rodar MoEs de 100B–763B em VRAM + RAM.',
      commandOrHint: 'vllm serve <modelo> --max-model-len 32768 --enable-auto-tool-choice'
    });
  }

  return stacks.slice(0, 4);
}

export function buildUncensoredModelProfile(m: UncensoredModel): ModelDetailProfile {
  const kind: ModelKind = m.capabilities.videoGen
    ? 'video'
    : m.capabilities.imageGen
    ? 'image'
    : m.capabilities.audioGen
    ? 'audio'
    : m.architecture.toLowerCase().includes('ternary') ||
      m.architecture.toLowerCase().includes('1-bit') ||
      m.architecture.toLowerCase().includes('1.58-bit') ||
      m.architecture.toLowerCase().includes('bitnet')
    ? 'ternary'
    : m.isMoE
    ? 'moe'
    : 'dense';

  const totalB = parseParamScaleB(m.parameters);
  const activeB = parseActiveParamB(totalB, m.activeParameters || m.parameters, m.isMoE);
  const familyQuery = extractFamilyQuery(m.name, m.baseModel);

  const downloads: DownloadLinkItem[] = [
    {
      label: 'Repositório principal (Hugging Face)',
      subtitle: m.huggingFaceUrl.replace(/^https?:\/\//, ''),
      url: m.huggingFaceUrl,
      kind: 'huggingface'
    }
  ];

  if (m.quantizedUrl) {
    downloads.push({
      label: 'Quantizações / Coleção relacionada',
      subtitle: m.quantizedUrl.replace(/^https?:\/\//, ''),
      url: m.quantizedUrl,
      kind: 'quant'
    });
  }

  downloads.push({
    label: `Buscar toda a família "${familyQuery}" no HF`,
    subtitle: 'GGUF, EXL3, Safetensors, FP8 e variantes',
    url: `https://huggingface.co/models?search=${encodeURIComponent(familyQuery)}`,
    kind: 'family'
  });

  if (m.ollamaUrl) {
    downloads.push({
      label: 'Página no Ollama',
      subtitle: m.ollamaUrl.replace(/^https?:\/\//, ''),
      url: m.ollamaUrl,
      kind: 'ollama'
    });
  } else if (m.compatibleEngines.some((e) => e.toLowerCase().includes('ollama'))) {
    downloads.push({
      label: `Buscar "${familyQuery}" no Ollama`,
      subtitle: 'Tags oficiais e comunitárias',
      url: `https://ollama.com/search?q=${encodeURIComponent(familyQuery)}`,
      kind: 'ollama'
    });
  }

  if (m.id.startsWith('bonsai-')) {
    downloads.push({
      label: 'Fork llama.cpp da PrismML (GitHub)',
      subtitle: 'Necessário para kernels 1-bit / PQ2_0 / Hadamard',
      url: 'https://github.com/PrismML-Eng/llama.cpp',
      kind: 'github'
    });
    downloads.push({
      label: 'Organização oficial PrismML',
      subtitle: 'Todos os tamanhos (1.7B, 4B, 8B, 27B) e MLX',
      url: 'https://huggingface.co/prism-ml',
      kind: 'official'
    });
  }

  if (m.id.startsWith('falcon-edge-')) {
    downloads.push({
      label: 'Coleção oficial Falcon-Edge (TII)',
      subtitle: '1B, 3B, Base, Instruct, prequantized e bfloat16',
      url: 'https://huggingface.co/collections/tiiuae/falcon-edge-series',
      kind: 'official'
    });
  }

  const commands: Array<{ title: string; command: string }> = [];
  if (m.ollamaCommand) {
    commands.push({ title: 'Executar via Ollama', command: m.ollamaCommand });
  }
  if (m.llamaCppHint) {
    commands.push({ title: 'Executar / Baixar via llama.cpp', command: m.llamaCppHint });
  }
  if (m.huggingFaceUrl.includes('huggingface.co/')) {
    const repoPath = m.huggingFaceUrl.split('huggingface.co/')[1]?.split('?')[0];
    if (repoPath && repoPath.split('/').length === 2 && !repoPath.startsWith('models') && !repoPath.startsWith('collections')) {
      commands.push({
        title: 'Download via Hugging Face CLI',
        command: `huggingface-cli download ${repoPath} --local-dir ./models/${m.id}`
      });
    }
  }

  const features = [
    { label: 'Linguagem natural', active: m.capabilities.naturalLanguage },
    { label: 'PT-BR / Multilíngue', active: m.capabilities.multilingualPtBr },
    { label: 'Visão computacional', active: m.capabilities.vision },
    { label: 'Geração de imagem', active: Boolean(m.capabilities.imageGen) },
    { label: 'Geração de vídeo', active: Boolean(m.capabilities.videoGen) },
    { label: 'Áudio / TTS / Diálogo', active: Boolean(m.capabilities.audioGen) },
    { label: 'Raciocínio / Thinking', active: m.capabilities.reasoning },
    { label: 'Código / Programação', active: m.capabilities.coding },
    { label: 'Tool / Function Calling', active: m.capabilities.toolCalling },
    { label: 'Contexto longo', active: m.capabilities.longContext },
    { label: 'Arquitetura MoE (VRAM+RAM)', active: m.isMoE },
    { label: 'Requer mmproj (visão/áudio)', active: Boolean(m.mmprojRequired) }
  ];

  const caveat =
    m.id.startsWith('falcon-edge-')
      ? 'Nota de transparência: os checkpoints oficiais Falcon-Edge (TII) trazem guardrails básicos. Não há variante abliterated 1.58-bit amplamente consolidada; para remoção de recusa use abliteração local na revisão bfloat16/prequantized ou consulte a entrada Falcon3-Abliterated.'
      : m.id.startsWith('bonsai-8b') || m.id.startsWith('bonsai-4b') || m.id.startsWith('bonsai-1.7b')
      ? 'Nota técnica: modelos Bonsai 1-bit/ternários oficiais da PrismML exigem o fork PrismML-Eng/llama.cpp ou MLX 1-bit/2-bit. Versões comunitárias abliterated já existem principalmente para o Bonsai 27B.'
      : 'Nota: modelos sem recusa removem travas comportamentais para uso legítimo local (pesquisa, escrita criativa, segurança defensiva autorizada e privacidade offline). A responsabilidade pelo uso ético e legal permanece com o operador.';

  return {
    id: m.id,
    source: 'uncensored',
    name: m.name,
    subtitle: `${m.publisher} · ${m.category} · ${m.releaseDate}`,
    publisher: m.publisher,
    baseModel: m.baseModel,
    releaseDate: m.releaseDate,
    category: m.category,
    modalityLabel: m.modalityLabel,
    kind,
    license: m.license,
    architecture: m.architecture,
    parametersLabel: m.parameters,
    activeParametersLabel: m.activeParameters,
    contextWindow: m.contextWindow,
    removalMethodLabel: m.removalMethodLabel,
    description: m.description,
    specs: [
      { label: 'Modelo base', value: m.baseModel },
      { label: 'Parâmetros', value: m.activeParameters ? `${m.parameters} (${m.activeParameters})` : m.parameters },
      { label: 'Arquitetura', value: m.architecture },
      { label: 'Modalidade', value: m.modalityLabel },
      { label: 'Janela de contexto', value: m.contextWindow },
      { label: 'Método / Alinhamento', value: m.removalMethodLabel },
      { label: 'Licença', value: m.license },
      { label: 'Lançamento', value: m.releaseDate }
    ],
    features,
    bestFor: m.bestFor,
    compatibleEngines: m.compatibleEngines,
    memorySummary: {
      weightsLow: m.vramQ4,
      weightsMid: m.vramQ8OrFp8,
      weightsHigh: m.vramBf16,
      kvCacheNote:
        kind === 'image' || kind === 'video' || kind === 'audio'
          ? 'Em modelos de mídia, resolução, duração, VAE e encoders definem o pico extra de VRAM.'
          : 'Considere de +0.5 GB a +8 GB extras dependendo do tamanho de contexto e se o KV cache está em q8_0/FP8 ou FP16.',
      overheadNote: 'Reserve ~1–2.5 GB para sistema operacional, drivers CUDA/ROCm/Metal e interface web/gráfica.',
      hybridLabel: m.vramRamHybrid.label,
      hybridNotes: m.vramRamHybrid.notes,
      rows: buildMemoryRows(kind, totalB, activeB, m.vramQ4, m.vramQ8OrFp8, m.vramBf16)
    },
    hardwareTiers: buildHardwareTiers(kind, totalB, activeB, m.minVramGb, m.contextWindow, m.isMoE),
    scenarios: buildScenarios(kind, m.capabilities, true, m.category, totalB),
    stacks: buildStacks(kind, m.compatibleEngines, true, m.capabilities.toolCalling, kind === 'ternary'),
    downloads,
    commands,
    systemPromptTip: m.systemPromptTip,
    mmprojRequired: m.mmprojRequired,
    caveat
  };
}

export function buildCatalogLLMModelProfile(m: LLMModel): ModelDetailProfile {
  const isCloud = m.type === 'closed';
  const archLower = (m.architecture || '').toLowerCase();
  const focusLower = (m.focus || '').toLowerCase();
  const specsLower = (m.specialties || []).join(' ').toLowerCase();
  const isMoE = archLower.includes('moe') || m.size.toLowerCase().includes('moe');
  const isTernary =
    archLower.includes('ternary') ||
    archLower.includes('1-bit') ||
    archLower.includes('1.58-bit') ||
    archLower.includes('bitnet');
  const kind: ModelKind = isCloud ? 'cloud' : isTernary ? 'ternary' : isMoE ? 'moe' : 'dense';

  const totalB = isCloud ? 0 : parseParamScaleB(`${m.size} ${m.parameters}`);
  const activeB = isCloud ? 0 : parseActiveParamB(totalB, `${m.size} ${m.parameters}`, isMoE);
  const engines = m.optimalRunner
    .split(',')
    .map((e) => e.trim())
    .filter(Boolean);

  const hasVision = specsLower.includes('vision') || specsLower.includes('vlm') || focusLower.includes('multimodal') || focusLower.includes('visão');
  const hasReasoning = specsLower.includes('reason') || specsLower.includes('research') || focusLower.includes('raciocínio') || focusLower.includes('thinking');
  const hasCoding = specsLower.includes('cod') || specsLower.includes('swe') || focusLower.includes('código') || focusLower.includes('software');
  const hasTools = specsLower.includes('agent') || specsLower.includes('function') || focusLower.includes('agentes') || focusLower.includes('tool');
  const hasLongCtx = specsLower.includes('long') || m.contextWindow.includes('1M') || m.contextWindow.includes('256k') || m.contextWindow.includes('200k') || m.contextWindow.includes('128k') || m.contextWindow.includes('10M');
  const familyQuery = extractFamilyQuery(m.name);

  const downloads: DownloadLinkItem[] = [];
  if (m.huggingFaceUrl) {
    downloads.push({
      label: 'Repositório principal (Hugging Face)',
      subtitle: m.huggingFaceUrl.replace(/^https?:\/\//, ''),
      url: m.huggingFaceUrl,
      kind: 'huggingface'
    });
  }
  if (m.downloadUrl && m.downloadUrl !== m.huggingFaceUrl) {
    downloads.push({
      label: 'Download / Quantização recomendada',
      subtitle: m.downloadUrl.replace(/^https?:\/\//, ''),
      url: m.downloadUrl,
      kind: 'quant'
    });
  }
  if (!isCloud) {
    downloads.push({
      label: `Explorar família "${familyQuery}" no HF`,
      subtitle: 'GGUF, EXL3, AWQ, FP8 e versões abliterated da comunidade',
      url: `https://huggingface.co/models?search=${encodeURIComponent(familyQuery)}`,
      kind: 'family'
    });
    downloads.push({
      label: `Buscar "${familyQuery}" no Ollama`,
      subtitle: 'Tags oficiais e comunitárias',
      url: `https://ollama.com/search?q=${encodeURIComponent(familyQuery)}`,
      kind: 'ollama'
    });
  }
  if (m.officialUrl) {
    downloads.push({
      label: isCloud ? 'Portal / Console oficial da API' : 'Site / Documentação oficial',
      subtitle: m.officialUrl.replace(/^https?:\/\//, ''),
      url: m.officialUrl,
      kind: 'official'
    });
  }

  const commands: Array<{ title: string; command: string }> = [];
  if (m.ollamaCommand) {
    commands.push({ title: 'Executar via Ollama', command: m.ollamaCommand });
  }
  if (m.huggingFaceUrl && m.huggingFaceUrl.includes('huggingface.co/') && !isCloud) {
    const repoPath = m.huggingFaceUrl.split('huggingface.co/')[1]?.split('?')[0];
    if (repoPath && repoPath.split('/').length === 2 && !repoPath.startsWith('models') && !repoPath.startsWith('collections')) {
      commands.push({
        title: 'Download via Hugging Face CLI',
        command: `huggingface-cli download ${repoPath} --local-dir ./models/${m.id}`
      });
    }
  }

  const minVramEst = isCloud ? 0 : isTernary ? (totalB >= 20 ? 6 : 2) : Math.max(2, Math.round(Math.min(48, totalB * 0.6)));
  const q4Est = isCloud ? '0 GB (Nuvem)' : m.vramRequired;
  const q8Est = isCloud ? '0 GB (Nuvem)' : isTernary ? `~${(totalB * 0.5).toFixed(1)} GB (unpacked)` : `~${Math.max(1.5, Math.round(totalB * 1.1))} GB`;
  const bf16Est = isCloud ? '0 GB (Nuvem)' : `~${Math.max(3, Math.round(totalB * 2.1))} GB`;

  return {
    id: m.id,
    source: 'catalog',
    name: m.name,
    subtitle: `${m.creator} · ${isCloud ? 'API Cloud Proprietária' : 'Pesos Abertos / Local'} · ${m.releaseYear || '2025–2026'}`,
    publisher: m.creator,
    releaseDate: m.releaseYear || '2025–2026',
    category: isCloud ? 'API Cloud' : isTernary ? 'Compacto / Ternário' : isMoE ? 'MoE / Híbrido' : 'Modelo Denso',
    modalityLabel: hasVision ? 'Multimodal (Texto + Visão)' : 'Linguagem Natural / Texto',
    kind,
    license: m.license,
    architecture: m.architecture || 'Transformer Decoder',
    parametersLabel: m.parameters || m.size,
    contextWindow: m.contextWindow,
    description: m.focus,
    specs: [
      { label: 'Criador / Lab', value: m.creator },
      { label: 'Escala / Tamanho', value: m.size },
      { label: 'Parâmetros', value: m.parameters },
      { label: 'Quantizações', value: m.quantization },
      { label: 'Arquitetura', value: m.architecture || 'Transformer Decoder' },
      { label: 'Janela de contexto', value: m.contextWindow },
      { label: 'Licença', value: m.license },
      { label: 'Lançamento', value: m.releaseYear || '2025–2026' }
    ],
    features: [
      { label: 'Linguagem natural', active: true },
      { label: 'Visão / Multimodal', active: hasVision },
      { label: 'Raciocínio / Thinking', active: hasReasoning },
      { label: 'Código / Programação', active: hasCoding },
      { label: 'Tool Calling / Agentes', active: hasTools },
      { label: 'Contexto longo', active: hasLongCtx },
      { label: 'Arquitetura MoE (VRAM+RAM)', active: isMoE },
      { label: 'Execução local offline', active: !isCloud }
    ],
    bestFor: m.specialties && m.specialties.length > 0 ? m.specialties : ['Uso geral', 'Produtividade'],
    compatibleEngines: engines,
    memorySummary: {
      weightsLow: q4Est,
      weightsMid: q8Est,
      weightsHigh: bf16Est,
      kvCacheNote: isCloud
        ? 'Gerenciado integralmente pela infraestrutura do provedor.'
        : 'Em execuções locais, adicione +0.5 a +8 GB para KV Cache conforme o contexto escolhido.',
      overheadNote: isCloud
        ? 'Sem consumo local de VRAM.'
        : 'Reserve ~1–2.5 GB para sistema operacional, drivers GPU e runtime.',
      hybridLabel: isCloud
        ? 'Execução em nuvem (não requer VRAM local)'
        : isMoE
        ? 'Excelente em modo híbrido VRAM + RAM'
        : isTernary
        ? 'Ultra-compacto (roda em CPU ou GPU pequena)'
        : totalB <= 32
        ? 'Cabe em GPU dedicada (ou offload parcial)'
        : 'Recomendado VRAM + RAM ou multi-GPU',
      hybridNotes: isCloud
        ? 'Acesse via HTTPS com streaming e caching de prompt.'
        : isMoE
        ? 'Mantenha atenção e KV Cache na GPU enquanto especialistas ficam em RAM via llama.cpp (--cpu-moe) ou KTransformers.'
        : 'Use GGUF (Q4_K_M / IQ4) no llama.cpp/Ollama ou EXL3 no TabbyAPI para encaixar em menos VRAM.',
      rows: buildMemoryRows(kind, totalB, activeB, q4Est, q8Est, bf16Est)
    },
    hardwareTiers: buildHardwareTiers(kind, totalB, activeB, minVramEst, m.contextWindow, isMoE),
    scenarios: buildScenarios(
      kind,
      {
        naturalLanguage: true,
        vision: hasVision,
        reasoning: hasReasoning,
        coding: hasCoding,
        toolCalling: hasTools,
        longContext: hasLongCtx
      },
      false,
      m.specialties?.join(' ') || '',
      totalB
    ),
    stacks: buildStacks(kind, engines, false, hasTools, isTernary),
    downloads,
    commands
  };
}
