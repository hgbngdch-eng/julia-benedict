import React, { useState } from 'react';
import {
  Shield,
  Key,
  Database,
  RefreshCw,
  CheckCircle2,
  Clipboard,
  Check,
  Server,
  Zap,
  Lock,
  Container,
  Cpu,
  Bot,
  Activity,
  GitBranch
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface PracticeSection {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  icon: React.ReactNode;
  content: string[];
  codeBlock?: {
    title: string;
    lang: string;
    code: string;
  };
}

const PRACTICES: PracticeSection[] = [
  {
    id: 'secrets',
    badge: 'Segurança Core',
    title: 'Gerenciamento de Secrets & Variáveis .env',
    subtitle: 'Impeça o vazamento de tokens OAuth, chaves de banco e segredos de IA no frontend ou Git.',
    icon: <Shield className="w-5 h-5 text-emerald-500" />,
    content: [
      'Nunca exponha chaves privadas, client secrets ou tokens de API no código cliente (Vite/Next public env vars).',
      'Sempre crie rotas proxy de backend (ex: /api/storage ou /api/llm) para assinar requisições e validar permissões do usuário.',
      'Mantenha apenas variáveis template sem valores reais no `.env.example` e bloqueie `.env*` no `.gitignore` e `.dockerignore`.',
      'Em produção, prefira cofres dedicados (Infisical self-hosted, Vaultwarden, Docker Secrets ou SOPS/age criptografado no Git).'
    ],
    codeBlock: {
      title: 'Template Seguro .env.example',
      lang: 'env',
      code: `# Banco de Dados & Cache
DATABASE_URL="postgresql://app_user:SENHA_FORTE@postgres:5432/app_db?sslmode=disable"
REDIS_URL="redis://:SENHA_REDIS@redis:6379/0"

# Provedor LLM Local ou Gateway Interno (Apenas Backend)
LLM_BASE_URL="http://ollama:11434/v1"
LANGFUSE_HOST="http://langfuse:3000"

# Storage S3 / MinIO Compatível
S3_ENDPOINT="http://minio:9000"
S3_BUCKET="app-uploads"

# Segurança de Sessão
JWT_SECRET="gere-com-openssl-rand-hex-32"
NODE_ENV="production"`
    }
  },
  {
    id: 'zerotrust',
    badge: 'Rede & TLS',
    title: 'Zero-Trust, Reverse Proxy (Caddy/Traefik) & Tailscale',
    subtitle: 'Exponha serviços com HTTPS automático e mantenha painéis administrativos inacessíveis da internet pública.',
    icon: <Lock className="w-5 h-5 text-emerald-500" />,
    content: [
      'Nunca exponha portas de banco de dados (5432, 6379, 6333), Docker socket ou Ollama/llama.cpp (11434/8080) diretamente em `0.0.0.0` na internet pública.',
      'Use Caddy ou Traefik na borda para HTTPS automático (Let’s Encrypt), compressão zstd/gzip e headers de segurança (HSTS, X-Frame-Options).',
      'Para painéis de administração (Proxmox, Portainer, SSH, Open WebUI pessoal), exija conexão via rede mesh WireGuard/Tailscale/NetBird.',
      'Desative login por senha no SSH (`PasswordAuthentication no`), use apenas chaves Ed25519 e aplique Fail2ban ou CrowdSec.'
    ],
    codeBlock: {
      title: 'Caddyfile com TLS Automático & Security Headers',
      lang: 'caddyfile',
      code: `app.seudominio.com {
    encode zstd gzip

    header {
        Strict-Transport-Security "max-age=31536000; includeSubDomains; preload"
        X-Content-Type-Options "nosniff"
        Referrer-Policy "strict-origin-when-cross-origin"
        -Server
    }

    reverse_proxy app-backend:3000
}

# Painel interno acessível apenas via IP da Tailnet / VPN
admin.local.ts.net {
    reverse_proxy portainer:9000
}`
    }
  },
  {
    id: 'containers',
    badge: 'Containers',
    title: 'Hardening Docker, Rootless & Redes Isoladas',
    subtitle: 'Minimize a superfície de ataque caso um container ou dependência NPM/PyPI seja comprometida.',
    icon: <Container className="w-5 h-5 text-emerald-500" />,
    content: [
      'Execute containers com usuário não-root (`USER 1000:1000`), `read_only: true` e `cap_drop: [ALL]` sempre que possível.',
      'Ative `security_opt: ["no-new-privileges:true"]` para impedir escalonamento de privilégios dentro do container.',
      'Separe redes Docker: `frontend-net` (proxy + app) e `backend-net` com `internal: true` (app + postgres + redis + vector DB sem saída para a internet).',
      'Fixe digests ou versões específicas de imagens e evite montar `/var/run/docker.sock` diretamente em apps expostos (use docker-socket-proxy read-only).'
    ],
    codeBlock: {
      title: 'Docker Compose com Hardening & Rede Interna',
      lang: 'yaml',
      code: `services:
  api:
    image: minha-api:1.4.2
    restart: unless-stopped
    user: "1000:1000"
    read_only: true
    tmpfs: ["/tmp"]
    cap_drop: ["ALL"]
    security_opt:
      - no-new-privileges:true
    networks: [edge, internal_db]
    healthcheck:
      test: ["CMD", "curl", "-f", "http://localhost:3000/api/health"]
      interval: 30s
      timeout: 5s
      retries: 3

  postgres:
    image: pgvector/pgvector:pg17
    networks: [internal_db]

networks:
  edge:
  internal_db:
    internal: true`
    }
  },
  {
    id: 'llm-serving',
    badge: 'Infra IA',
    title: 'Serving Seguro de LLMs, VRAM & Quantização',
    subtitle: 'Extraia máxima velocidade e contexto estável em GPUs locais sem causar OOM ou vazamento de endpoints.',
    icon: <Cpu className="w-5 h-5 text-emerald-500" />,
    content: [
      'Regra de dimensionamento VRAM (Q4_K_M): ~0.65GB por bilhão de parâmetros + 2GB a 6GB para KV-Cache em contextos de 8k–32k tokens.',
      'Habilite Flash Attention e KV-Cache quantizado (`Q8_0` ou `FP8`) para reduzir em até 50% o consumo de memória de contexto longo.',
      'Para múltiplos usuários simultâneos, troque motores single-stream por vLLM ou SGLang (PagedAttention / RadixAttention + Prefix Caching).',
      'Proteja seu endpoint de inferência atrás de um gateway (LiteLLM Proxy ou Nginx com rate limit e autenticação por chave virtual).'
    ],
    codeBlock: {
      title: 'Variáveis Otimizadas Ollama & Docker GPU Reservation',
      lang: 'yaml',
      code: `services:
  ollama:
    image: ollama/ollama:latest
    ports:
      - "127.0.0.1:11434:11434" # Bind estrito em localhost/VPN
    environment:
      - OLLAMA_FLASH_ATTENTION=1
      - OLLAMA_KV_CACHE_TYPE=q8_0
      - OLLAMA_MAX_LOADED_MODELS=2
      - OLLAMA_NUM_PARALLEL=4
      - OLLAMA_KEEP_ALIVE=15m
    deploy:
      resources:
        reservations:
          devices:
            - driver: nvidia
              count: 1
              capabilities: [gpu]`
    }
  },
  {
    id: 'agent-mcp',
    badge: 'Agentes IA',
    title: 'Sandboxing de Agentes & Segurança MCP',
    subtitle: 'Evite loops infinitos, execução arbitrária no host e ataques de Prompt Injection via ferramentas.',
    icon: <Bot className="w-5 h-5 text-emerald-500" />,
    content: [
      'Execute qualquer agente com capacidade de rodar código ou shell (OpenHands, OpenCode, Code Interpreter) dentro de containers/MicroVMs isoladas sem acesso às chaves do host.',
      'Aplique o princípio do menor privilégio em servidores MCP: credenciais de banco somente leitura (`SELECT`) para agentes analíticos e diretórios restritos.',
      'Implemente Human-in-the-Loop (aprovação obrigatória) antes de ações destrutivas (DELETE, envio de e-mails externos, transações ou git push).',
      'Defina sempre `max_iterations` (ex: 12 passos), timeout global por tarefa e teto de tokens/custo por execução.'
    ],
    codeBlock: {
      title: 'Política de Guardrail para Loop Agêntico (TypeScript)',
      lang: 'typescript',
      code: `export const AGENT_SAFETY_POLICY = {
  maxSteps: 12,
  maxExecutionMs: 90_000,
  requireApprovalTools: ['sql_write', 'shell_exec', 'send_email', 'git_push'],
  sandboxMode: 'docker-ephemeral',
  networkEgressAllowlist: ['api.github.com', 'internal-rag:8000'],
  piiMasking: true, // Mascarar CPF, tokens e senhas antes de logar
} as const;`
    }
  },
  {
    id: 'storage',
    badge: 'Dados & RAG',
    title: 'Storage S3/MinIO, Metadados & Busca Vetorial',
    subtitle: 'Arquitetura limpa combinando armazenamento de objetos, banco relacional e embeddings híbridos.',
    icon: <Database className="w-5 h-5 text-emerald-500" />,
    content: [
      'Armazene arquivos binários (PDFs, imagens, backups) em S3/MinIO/R2 e guarde apenas metadados, permissões e embeddings no PostgreSQL (`pgvector`).',
      'Use Presigned URLs temporárias (validade 5–15 min) para upload/download direto do cliente ao storage sem sobrecarregar sua API Node/Python.',
      'Para RAG confiável, aplique busca híbrida (Semântica + Full-Text BM25) seguida de Cross-Encoder Reranking antes de montar o prompt final.',
      'Processe ingestão e OCR (Docling/Marker) sempre em filas assíncronas (BullMQ/Celery/Redis) para evitar timeouts HTTP.'
    ],
    codeBlock: {
      title: 'Schema Híbrido Relacional + Vetorial (PostgreSQL + pgvector)',
      lang: 'sql',
      code: `CREATE EXTENSION IF NOT EXISTS vector;

CREATE TABLE document_chunks (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL,
  file_key TEXT NOT NULL,           -- Chave no MinIO/S3
  content TEXT NOT NULL,
  tsv tsvector GENERATED ALWAYS AS (to_tsvector('portuguese', content)) STORED,
  embedding vector(1024) NOT NULL,  -- Ex: bge-m3 / nomic-embed
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE INDEX idx_chunks_hnsw ON document_chunks USING hnsw (embedding vector_cosine_ops);
CREATE INDEX idx_chunks_fts ON document_chunks USING gin (tsv);`
    }
  },
  {
    id: 'backups',
    badge: 'Resiliência',
    title: 'Backups 3-2-1-1-0, Restic & Snapshots ZFS/Btrfs',
    subtitle: 'Regra de ouro: 3 cópias, 2 mídias diferentes, 1 offsite, 1 imutável/offline e 0 erros no teste de restore.',
    icon: <RefreshCw className="w-5 h-5 text-emerald-500" />,
    content: [
      'Snapshots locais (ZFS/Btrfs) protegem contra erro humano em segundos, mas NÃO substituem backup externo contra falha elétrica ou ransomware.',
      'Use `restic` ou `borgbackup` para deduplicação + criptografia AES-256 antes de enviar para nuvem externa (Backblaze B2, S3 com Object Lock ou Drive via rclone).',
      'Faça dump consistente (`pg_dump --format=custom` ou `sqlite3 .backup`) antes de compactar arquivos do container em execução.',
      'Teste o restore trimestralmente em um container temporário — backup nunca testado é apenas esperança.'
    ],
    codeBlock: {
      title: 'Backup Criptografado Postgres + Volumes com Restic',
      lang: 'bash',
      code: `#!/usr/bin/env bash
set -euo pipefail

export RESTIC_REPOSITORY="s3:https://s3.us-west-004.backblazeb2.com/meu-bucket-homelab"
export RESTIC_PASSWORD_FILE="/root/.restic-pass"

# 1. Dump atômico do PostgreSQL
docker exec postgres pg_dump -U postgres -Fc app_db > /opt/backups/app_db.dump

# 2. Snapshot criptografado & deduplicado
restic backup /opt/backups/app_db.dump /opt/appdata --tag homelab-daily

# 3. Política de retenção GFS e checagem de integridade
restic forget --keep-daily 7 --keep-weekly 4 --keep-monthly 6 --prune
restic check --read-data-subset=5%`
    }
  },
  {
    id: 'observability',
    badge: 'Telemetry & LLMOps',
    title: 'Observabilidade Unificada (OTel, Grafana & Langfuse)',
    subtitle: 'Saiba exatamente latência, consumo de VRAM, custos por usuário e onde um agente falhou.',
    icon: <Activity className="w-5 h-5 text-emerald-500" />,
    content: [
      'Exponha `/api/health` verificando conectividade real com Banco e Redis, consumido por Uptime Kuma ou Gatus com alerta no Telegram/Discord.',
      'Emita logs estruturados em JSON (com `requestId`, `userId`, `durationMs`) evitando `console.log` solto e nunca logando tokens ou senhas.',
      'Para aplicações com IA, instrumente chamadas com OpenTelemetry / Langfuse para rastrear cada etapa de RAG, latência TTFT (Time-To-First-Token) e falhas de tool calling.',
      'Monitore temperatura e uso de VRAM das GPUs com `dcgm-exporter` + Prometheus + Grafana.'
    ],
    codeBlock: {
      title: 'Healthcheck Realista (Express / Node / Bun)',
      lang: 'typescript',
      code: `app.get('/api/health', async (req, res) => {
  try {
    await db.execute('SELECT 1');
    const pong = await redis.ping();
    res.status(200).json({
      status: 'healthy',
      db: 'connected',
      cache: pong,
      uptimeSec: Math.floor(process.uptime())
    });
  } catch (err) {
    res.status(503).json({ status: 'degraded' });
  }
});`
    }
  },
  {
    id: 'cicd',
    badge: 'Entrega',
    title: 'CI/CD Multi-Stage, Quality Gates & Rollback Rápido',
    subtitle: 'Deploy automatizado via Gitea Actions / GitHub Actions com imagens enxutas e zero downtime.',
    icon: <GitBranch className="w-5 h-5 text-emerald-500" />,
    content: [
      'Utilize Docker Multi-Stage Build (build em imagem completa -> runtime em `distroless`, `alpine` ou binário estático Go/Rust/Bun) reduzindo imagens de 1.2GB para 20–120MB.',
      'Rode `tsc --noEmit`, linter e varredura de vulnerabilidades (`trivy image`) no pipeline antes de publicar a tag.',
      'Versione imagens com SHA do commit (`app:git-a1b2c3d`) em vez de depender apenas de `:latest`, garantindo rollback em 5 segundos.',
      'Execute migrations de banco em padrão Expand-and-Contract para não quebrar instâncias antigas durante deploys rolling.'
    ],
    codeBlock: {
      title: 'Dockerfile Multi-Stage Enxuto & Seguro',
      lang: 'dockerfile',
      code: `FROM node:22-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build && npm prune --omit=dev

FROM node:22-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
RUN addgroup -S app && adduser -S app -G app
COPY --from=builder --chown=app:app /app/dist ./dist
COPY --from=builder --chown=app:app /app/node_modules ./node_modules
COPY --from=builder --chown=app:app /app/package.json ./
USER app
EXPOSE 3000
CMD ["node", "dist/server.js"]`
    }
  }
];

export const BestPractices: React.FC = () => {
  const [activeSection, setActiveSection] = useState<string>('secrets');
  const [copiedText, setCopiedText] = useState<string | null>(null);

  const handleCopy = (text: string, title: string) => {
    navigator.clipboard.writeText(text);
    setCopiedText(title);
    setTimeout(() => setCopiedText(null), 2000);
  };

  const currentSection = PRACTICES.find(p => p.id === activeSection) || PRACTICES[0];

  return (
    <div className="w-full space-y-10">
      {/* Intro Header */}
      <div className="bg-emerald-500/5 border border-emerald-500/10 p-6 md:p-8 rounded-3xl space-y-3">
        <div className="flex items-center justify-between flex-wrap gap-2">
          <div className="flex items-center gap-2 text-emerald-500 font-bold text-xs uppercase tracking-widest">
            <Key className="w-4 h-4" /> Padrões de Engenharia, Segurança & Produção ({PRACTICES.length} Guias)
          </div>
          <span className="text-[10px] font-mono text-zinc-500 bg-zinc-900 border border-zinc-800 px-3 py-1 rounded-lg">
            Self-Hosted • IA • DevSecOps
          </span>
        </div>
        <p className="text-zinc-400 text-sm leading-relaxed max-w-4xl">
          Diretrizes práticas e templates prontos para copiar: hardening de containers, Zero-Trust com Caddy/Tailscale, serving otimizado de LLMs, sandboxing de agentes MCP, backups 3-2-1 criptografados e observabilidade OpenTelemetry/Langfuse.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Navigation Sidebar */}
        <div className="lg:col-span-4 space-y-3">
          <div className="text-[10px] font-black uppercase tracking-widest text-zinc-500 px-2">
            Biblioteca de Padrões ({PRACTICES.length})
          </div>
          <div className="space-y-1.5 bg-zinc-950/60 p-2 border border-zinc-800 rounded-2xl">
            {PRACTICES.map((sec) => (
              <button
                key={sec.id}
                onClick={() => setActiveSection(sec.id)}
                className={`w-full flex items-center justify-between text-left p-3.5 rounded-xl text-sm font-bold transition-all relative ${
                  activeSection === sec.id
                    ? 'bg-zinc-900 text-emerald-400 border border-emerald-500/30 shadow-lg'
                    : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900/40 border border-transparent'
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="shrink-0">{sec.icon}</div>
                  <div className="min-w-0">
                    <div className="text-[9px] font-black uppercase tracking-widest text-zinc-500">{sec.badge}</div>
                    <div className="truncate leading-tight font-bold text-xs md:text-sm">{sec.title}</div>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Guideline Detail View */}
        <div className="lg:col-span-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSection.id}
              initial={{ opacity: 0, x: 15 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -15 }}
              transition={{ duration: 0.15 }}
              className="bg-zinc-950 border border-zinc-800 rounded-2xl p-6 md:p-8 space-y-8"
            >
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-emerald-500 font-bold text-[10px] uppercase tracking-widest">
                  <Zap className="w-3.5 h-3.5" /> {currentSection.badge} • Checklist de Produção
                </div>
                <h3 className="text-2xl font-black text-zinc-100">{currentSection.title}</h3>
                <p className="text-zinc-400 text-sm">{currentSection.subtitle}</p>
              </div>

              {/* Standard List */}
              <div className="space-y-4 bg-zinc-900/30 p-6 rounded-xl border border-zinc-800/80">
                {currentSection.content.map((point, idx) => (
                  <div key={idx} className="flex gap-3.5 items-start">
                    <div className="w-5 h-5 rounded-full bg-emerald-500/10 flex items-center justify-center shrink-0 mt-0.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                    </div>
                    <p className="text-zinc-300 text-xs md:text-sm leading-relaxed">{point}</p>
                  </div>
                ))}
              </div>

              {/* Accompanying Code Block */}
              {currentSection.codeBlock && (
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[10px] font-black uppercase tracking-widest text-zinc-400">
                      {currentSection.codeBlock.title}
                    </span>
                    <button
                      onClick={() => handleCopy(currentSection.codeBlock!.code, currentSection.codeBlock!.title)}
                      className="flex items-center gap-2 px-3 py-1.5 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 rounded-lg text-zinc-300 hover:text-zinc-100 text-[10px] font-black uppercase tracking-wider transition-all shrink-0"
                    >
                      {copiedText === currentSection.codeBlock.title ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-500" /> Copiado!
                        </>
                      ) : (
                        <>
                          <Clipboard className="w-3.5 h-3.5 text-zinc-500" /> Copiar Código
                        </>
                      )}
                    </button>
                  </div>

                  <div className="relative rounded-xl overflow-hidden border border-zinc-800 font-mono text-xs shadow-2xl bg-black">
                    <div className="px-4 py-2 border-b border-zinc-900 bg-zinc-950/80 text-[10px] font-black text-zinc-500 uppercase tracking-widest flex items-center justify-between">
                      <span>Linguagem: {currentSection.codeBlock.lang}</span>
                    </div>
                    <pre className="p-5 overflow-x-auto text-emerald-400 leading-relaxed max-h-[360px]">
                      <code>{currentSection.codeBlock.code}</code>
                    </pre>
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};
