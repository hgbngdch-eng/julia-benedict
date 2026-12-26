import React, { useState } from 'react';
import { Shield, Key, Database, RefreshCw, Terminal, CheckCircle2, Clipboard, ChevronDown, Check, Server, Eye, Zap } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface PracticeSection {
  id: string;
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
    title: 'Gerenciamento de Secrets & Variáveis .env',
    subtitle: 'Diretrizes cruciais de segurança para impedir o vazamento de tokens OAuth e chaves de API.',
    icon: <Shield className="w-5 h-5 text-emerald-500" />,
    content: [
      'Nunca exponha chaves privadas, client secrets do OAuth ou tokens de acesso no frontend.',
      'Sempre crie rotas de backend (ex: /api/upload) para servir de proxy para suas requisições para o Google Drive ou Dropbox.',
      'Declare todas as variáveis no arquivo `.env.example` para documentar os requisitos da infraestrutura, mantendo o arquivo `.env` real listado no `.gitignore`.',
      'Para chaves altamente sensíveis, utilize segredos de ambiente em sua plataforma de hospedagem ou no cofre de senhas do seu servidor de produção.'
    ],
    codeBlock: {
      title: 'Estrutura Padrão do Arquivo .env',
      lang: 'env',
      code: `# Configurações de Banco de Dados
DATABASE_URL="postgresql://postgres:sua_senha@localhost:5432/db_nome?schema=public"

# Integrações de Terceiros (Apenas no Backend)
GOOGLE_CLIENT_ID="seu-client-id.apps.googleusercontent.com"
GOOGLE_CLIENT_SECRET="GOCSPX-seu-client-secret-secreto"
GOOGLE_REDIRECT_URI="https://seu-dominio.com/api/auth/callback/google"

# Chaves Internas
JWT_SECRET="uma-hash-aleatoria-e-extremamente-segura-gerada-pelo-crypto"
NODE_ENV="production"
PORT=3000`
    }
  },
  {
    id: 'storage',
    title: 'Padrão de Metadados de Armazenamento',
    subtitle: 'Como usar Google Drive ou Dropbox de forma inteligente como seu backend de arquivos.',
    icon: <Database className="w-5 h-5 text-emerald-500" />,
    content: [
      'Evite realizar buscas diretas na API do Drive para renderizar listagens; as cotas de requisição da API expiram rapidamente.',
      'Armazene metadados críticos dos arquivos (como o Drive ID, nome original, tamanho, tipo MIME, usuário criador e data) no banco de dados principal (PostgreSQL/SQLite).',
      'Gere URLs temporárias públicas (ex: assinadas com validade de 15 minutos) em vez de manter todos os arquivos com permissão aberta irrestrita no Drive.',
      'Sempre utilize filas assíncronas para uploads pesados para evitar timeouts de requests HTTP no gateway da sua aplicação.'
    ],
    codeBlock: {
      title: 'Tabela Padrão de Arquivos (SQL/Prisma)',
      lang: 'prisma',
      code: `model FileMetadata {
  id            String   @id @default(uuid())
  originalName  String
  mimeType      String
  fileSize      Int
  driveFileId   String   @unique // ID retornado pela API do Google Drive
  provider      String   // "google_drive" ou "dropbox"
  downloadUrl   String?  // URL de cache ou temporária assinada
  userId        String
  createdAt     DateTime @default(now())
  updatedAt     DateTime @updatedAt

  @@index([userId])
}`
    }
  },
  {
    id: 'backups',
    title: 'Backups Automatizados com Cron Jobs',
    subtitle: 'Mantenha os metadados e os bancos de dados do seu homelab 100% protegidos contra falhas.',
    icon: <RefreshCw className="w-5 h-5 text-emerald-500" />,
    content: [
      'Configure um script de shell executado diariamente de forma silenciosa via cron tab no Linux do seu servidor.',
      'Faça dumps compactados do banco de dados utilizando ferramentas nativas (ex: pg_dump para PostgreSQL).',
      'Salve o backup localmente e, em seguida, utilize um utilitário (ex: rclone ou rsync) para sincronizar o dump em um bucket de nuvem secundário ou em seu próprio Drive institucional.',
      'Mantenha uma política de retenção rotativa de backups (ex: apagar dumps mais velhos que 14 dias para economizar recursos).'
    ],
    codeBlock: {
      title: 'Script de Backup Automático do PostgreSQL (cron-backup.sh)',
      lang: 'bash',
      code: `#!/bin/bash
# Configurações
DB_NAME="db_nome"
DB_USER="postgres"
BACKUP_DIR="/opt/backups"
DATE=$(date +%Y-%m-%d_%H%M%S)
FILE_NAME="$BACKUP_DIR/backup_$DATE.sql.gz"

# Garante o diretório de backup
mkdir -p "$BACKUP_DIR"

# Executa o dump compactado do Postgres
pg_dump -U "$DB_USER" -h "localhost" "$DB_NAME" | gzip > "$FILE_NAME"

# Sincroniza para o Google Drive via Rclone
rclone copy "$FILE_NAME" meu-drive:BackupsDatabase/

# Remove arquivos locais com mais de 7 dias para evitar disco cheio
find "$BACKUP_DIR" -type f -name "*.sql.gz" -mtime +7 -delete`
    }
  },
  {
    id: 'monitoring',
    title: 'Monitoramento de Processos & Resiliência',
    subtitle: 'Garantindo que sua aplicação recupere-se de forma 100% automática após erros fatais.',
    icon: <Server className="w-5 h-5 text-emerald-500" />,
    content: [
      'Em produção, utilize sempre um gerenciador de processos (como PM2 ou Systemd) para subir sua aplicação em background.',
      'Sempre configure políticas de reinicialização automática (ex: --restart-delay ou docker restart: unless-stopped).',
      'Exponha uma rota de Healthcheck (/api/health) na sua aplicação para ser consumida por monitores externos (como Uptime Kuma).',
      'Configure limites máximos de RAM para o processo Node antes que ocorra vazamento de memória severo.'
    ],
    codeBlock: {
      title: 'Configuração Avançada do PM2 (ecosystem.config.js)',
      lang: 'javascript',
      code: `module.exports = {
  apps: [{
    name: "erp-homelab",
    script: "./dist/server.cjs",
    instances: "max",       // Modo cluster para escalar em CPUs de VPS
    exec_mode: "cluster",
    autorestart: true,     // Reinicia automaticamente se cair
    watch: false,          // Desativar watch em produção
    max_memory_restart: '1G', // Reinicia se passar de 1GB RAM
    env_production: {
      NODE_ENV: "production",
      PORT: 3000
    }
  }]
}`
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
    <div className="w-full space-y-12">
      {/* Intro Header */}
      <div className="bg-emerald-500/5 border border-emerald-500/10 p-6 rounded-2xl space-y-3">
        <div className="flex items-center gap-2 text-emerald-500 font-bold text-sm uppercase tracking-widest">
          <Key className="w-4 h-4" /> Diretrizes de Segurança & Padrões do Projeto
        </div>
        <p className="text-zinc-400 text-sm leading-relaxed max-w-4xl">
          Navegue pelas melhores práticas corporativas para garantir segurança estrita de credenciais, backups resilientes, gerenciamento inteligente de APIs de armazenamento de arquivos (Google Drive/Dropbox) e monitoramento de processos de nível enterprise para seu Homelab.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Navigation Sidebar */}
        <div className="lg:col-span-4 space-y-3">
          <div className="text-[10px] font-black uppercase tracking-widest text-zinc-500 px-4">
            Guias de Padrões
          </div>
          <div className="space-y-1 bg-zinc-950/40 p-2 border border-zinc-850 rounded-2xl">
            {PRACTICES.map((sec) => (
              <button
                key={sec.id}
                onClick={() => setActiveSection(sec.id)}
                className={`w-full flex items-center justify-between text-left p-4 rounded-xl text-sm font-bold transition-all relative ${
                  activeSection === sec.id
                    ? 'bg-zinc-900 text-emerald-400 border border-zinc-800'
                    : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900/40 border border-transparent'
                }`}
              >
                <div className="flex items-center gap-3">
                  {sec.icon}
                  <div>
                    <div className="truncate leading-tight font-black">{sec.title}</div>
                    <div className="text-[10px] text-zinc-500 truncate max-w-[200px] font-medium">{sec.subtitle}</div>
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
              className="bg-zinc-950 border border-zinc-800 rounded-2xl p-8 space-y-8"
            >
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-emerald-500 font-bold text-[10px] uppercase tracking-widest">
                  <Zap className="w-3.5 h-3.5" /> Checklist de Padrão
                </div>
                <h3 className="text-2xl font-black text-zinc-100">{currentSection.title}</h3>
                <p className="text-zinc-400 text-sm">{currentSection.subtitle}</p>
              </div>

              {/* Standard List */}
              <div className="space-y-4 bg-zinc-900/30 p-6 rounded-xl border border-zinc-850">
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
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-black uppercase tracking-widest text-zinc-500">
                      {currentSection.codeBlock.title}
                    </span>
                    <button
                      onClick={() => handleCopy(currentSection.codeBlock!.code, currentSection.codeBlock!.title)}
                      className="flex items-center gap-2 px-3 py-1.5 bg-zinc-900 hover:bg-zinc-850 border border-zinc-800 rounded-lg text-zinc-400 hover:text-zinc-100 text-[10px] font-black uppercase tracking-wider transition-all"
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
                    <pre className="p-5 overflow-x-auto text-emerald-400 leading-relaxed max-h-[300px] no-scrollbar">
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
