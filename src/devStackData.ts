export interface DevStackMetric {
  label: string;
  value: number; // 0-100
}

export interface HardwarePerformance {
  low: string; // e.g. "200ms latency, 10 concurrent"
  mid: string;
  high: string;
}

export interface DevStack {
  id: string;
  category: string;
  name: string;
  technologies: string;
  advantages: string;
  applicabilities: string;
  examples: string;
  installation: string;
  management: string;
  terminalInfo?: string; // SSH/FTP/Network info
  metrics: DevStackMetric[];
  commands: { title: string; cmd: string }[];
  performance: HardwarePerformance;
  difficulty: 'Fácil' | 'Médio' | 'Difícil';
  githubUrl?: string;
  downloadUrl?: string;
}

export const DEV_STACKS: DevStack[] = [
  // 1. Stacks JavaScript/TypeScript
  {
    id: 'nextjs-fullstack',
    category: 'JavaScript/TypeScript',
    name: 'Next.js Full-Stack',
    technologies: 'Next.js (App Router), TypeScript, Tailwind, Prisma/PostgreSQL',
    advantages: 'Código compartilhado, Server Actions, excelente performance (SSR/Edge), fácil integração via API routes',
    applicabilities: 'SaaS de alta conversão, Dashboards administrativos complexos, Portais de conteúdo com SEO dinâmico, Ferramentas de produtividade real-time.',
    examples: 'Plataforma de E-commerce B2B com catálogo dinâmico de 50k+ produtos, busca instantânea via Algolia, checkout resiliente com Stripe e painel de fornecedor para upload de notas fiscais diretamente no Google Drive/Dropbox para auditoria automática.',
    installation: '1. Ambiente: `curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash - && sudo apt-get install -y nodejs`. 2. Scaffold: `npx create-next-app@latest my-erp --typescript --tailwind --eslint`. 3. Dependências Core: `npm install @prisma/client lucide-react framer-motion`. 4. DB Setup: `docker run --name postgres-db -e POSTGRES_PASSWORD=senha -p 5432:5432 -d postgres`.',
    management: 'Monitoramento: Use `Vercel Analytics` ou `Sentry`. Deploy Self-Hosted: `npm run build && pm2 start npm --name "next-app" -- start`. Backup: Script cron para `pg_dump` e upload do dump para o Drive via CLI.',
    terminalInfo: 'Acesso SSH: `ssh user@vps-ip`. FTP/SFTP: Porta 22 (SFTP) recomendada via FileZilla. Comandos de rede: `netstat -tuln | grep 3000` para verificar porta do Next.js.',
    difficulty: 'Fácil',
    metrics: [
      { label: 'Produtividade', value: 95 },
      { label: 'Performance', value: 90 },
      { label: 'Escalabilidade', value: 85 }
    ],
    commands: [
      { title: 'Criar Projeto', cmd: 'npx create-next-app@latest' },
      { title: 'Instalar Prisma', cmd: 'npm install prisma --save-dev' },
      { title: 'Gerar Cliente', cmd: 'npx prisma generate' }
    ],
    performance: {
      low: '500ms TTFB, 50 req/s',
      mid: '150ms TTFB, 500 req/s',
      high: '40ms TTFB, 2000+ req/s'
    },
    githubUrl: 'https://github.com/vercel/next.js',
    downloadUrl: 'https://nextjs.org/docs/getting-started/installation'
  },
  {
    id: 'mern',
    category: 'JavaScript/TypeScript',
    name: 'MERN',
    technologies: 'MongoDB, Express, React, Node.js',
    advantages: 'Tudo em JS, rápida prototipagem, bom para real-time',
    applicabilities: 'Redes sociais de nicho, Sistemas de chat e colaboração, Aplicações com esquemas de dados flexíveis (NoSQL), MVPs de rápida iteração.',
    examples: 'Sistema de monitoramento de sensores IoT que recebe milhares de pequenos pacotes de dados por segundo, armazena no MongoDB sem esquema fixo e exibe gráficos em tempo real no React via WebSockets com persistência em nuvem.',
    installation: '1. MongoDB: `docker run -d -p 27017:27017 --name mongo-dev mongo`. 2. Server: `mkdir server && cd server && npm init -y && npm install express mongoose cors dotenv`. 3. Client: `npx create-react-app client`. 4. Conexão: `mongoose.connect(process.env.MONGO_URI)`.',
    management: 'Gestão de Dados: MongoDB Compass para visualização. Produção: `pm2 start server.js`. Logs: `pm2 logs`. Escalabilidade: Sharding no MongoDB para grandes volumes de dados.',
    terminalInfo: 'SSH: `ssh root@vps-ip`. FTP: SFTP porta 22. Verificação: `ps aux | grep node` para processos ativos. DB Access: `mongosh --host localhost --port 27017`.',
    difficulty: 'Fácil',
    metrics: [
      { label: 'Flexibilidade', value: 90 },
      { label: 'Comunidade', value: 100 },
      { label: 'Real-time', value: 85 }
    ],
    commands: [
      { title: 'Setup Express', cmd: 'npm install express mongoose' },
      { title: 'Start Dev', cmd: 'npm run dev' }
    ],
    performance: {
      low: '600ms latency, 30 req/s',
      mid: '200ms latency, 300 req/s',
      high: '60ms latency, 1500 req/s'
    },
    githubUrl: 'https://github.com/mongodb/node-mongodb-native',
    downloadUrl: 'https://www.mongodb.com/try/download/community'
  },
  {
    id: 'nestjs-react',
    category: 'JavaScript/TypeScript',
    name: 'NestJS + React/Next.js',
    technologies: 'NestJS (backend), React/Next.js (frontend)',
    advantages: 'Arquitetura enterprise (módulos, DI), TypeScript forte',
    applicabilities: 'Sistemas bancários e fintechs, ERPs modulares, Plataformas de E-learning com múltiplos módulos de curso, APIs robustas para grandes equipes.',
    examples: 'Sistema de gestão hospitalar (HIS) modular onde o NestJS processa agendamentos críticos e faturamento em microsserviços, enquanto o Next.js oferece uma interface de alta performance para médicos, com integração de laudos via Dropbox API.',
    installation: '1. CLI: `npm i -g @nestjs/cli`. 2. Backend: `nest new backend --package-manager npm`. 3. Frontend: `npx create-next-app frontend`. 4. Auth: `npm install @nestjs/passport passport passport-jwt`.',
    management: 'Documentação: Swagger em `/api`. Testes: `npm run test:e2e`. Produção: Docker multi-stage build. Observabilidade: Jaeger para tracing distribuído entre microsserviços.',
    terminalInfo: 'SSH: `ssh admin@server`. Monitoramento: `top` ou `htop` para CPU/RAM. Logs: `tail -f /var/log/nestjs/app.log`. Network: `lsof -i :3000`.',
    difficulty: 'Médio',
    metrics: [
      { label: 'Estrutura', value: 95 },
      { label: 'Segurança', value: 90 },
      { label: 'Manutenibilidade', value: 95 }
    ],
    commands: [
      { title: 'CLI Nest', cmd: 'npm i -g @nestjs/cli' },
      { title: 'Novo App', cmd: 'nest new project-name' }
    ],
    performance: {
      low: '450ms latency, 40 req/s',
      mid: '120ms latency, 600 req/s',
      high: '30ms latency, 3000 req/s'
    },
    githubUrl: 'https://github.com/nestjs/nest',
    downloadUrl: 'https://docs.nestjs.com/'
  },
  // 2. Stacks Python
  {
    id: 'fastapi-react',
    category: 'Python',
    name: 'FastAPI + React/Next.js',
    technologies: 'FastAPI (backend async), React/Next.js, PostgreSQL',
    advantages: 'Muito rápido, documentação automática (Swagger), ótimo com IA/ML',
    applicabilities: 'Sistemas de análise de dados massivos, Backends para modelos de IA/LLM, Microserviços de alta performance, Processamento assíncrono de arquivos.',
    examples: 'Ferramenta de análise de sentimentos em tempo real que processa feeds de redes sociais via modelos de IA assíncronos no FastAPI e entrega resultados para um dashboard React via SSE (Server-Sent Events) e WebSockets.',
    installation: '1. Venv: `python -m venv venv && source venv/bin/activate`. 2. Deps: `pip install fastapi uvicorn sqlalchemy pydantic`. 3. Frontend: `npx create-next-app web`. 4. Run: `uvicorn main:app --host 0.0.0.0 --port 8000 --reload`.',
    management: 'Produção: `gunicorn -w 4 -k uvicorn.workers.UvicornWorker main:app`. Validação: Pydantic para schemas. Background Tasks: `Celery` com `Redis` para processamento pesado de IA.',
    terminalInfo: 'SSH: `ssh dev@vps`. Python: `pip list` para verificar pacotes. Processos: `ps -ef | grep uvicorn`. Logs: `journalctl -u fastapi.service`.',
    difficulty: 'Fácil',
    metrics: [
      { label: 'Velocidade API', value: 98 },
      { label: 'DX (Developer Experience)', value: 95 },
      { label: 'Async Support', value: 100 }
    ],
    commands: [
      { title: 'Instalar FastAPI', cmd: 'pip install fastapi uvicorn' },
      { title: 'Rodar Server', cmd: 'uvicorn main:app --reload' }
    ],
    performance: {
      low: '300ms latency, 100 req/s',
      mid: '80ms latency, 1200 req/s',
      high: '15ms latency, 8000+ req/s'
    },
    githubUrl: 'https://github.com/tiangolo/fastapi',
    downloadUrl: 'https://fastapi.tiangolo.com/deployment/docker/'
  },
  {
    id: 'django-react',
    category: 'Python',
    name: 'Django + Next.js/React',
    technologies: 'Django (ou Django REST Framework), React',
    advantages: 'Admin panel pronto, segurança alta, ORM poderoso',
    applicabilities: 'Plataformas de E-commerce complexas, CMS customizados, Sistemas de gestão de conteúdo (ECM), Aplicações que exigem auditoria rigorosa.',
    examples: 'Plataforma de E-commerce de luxo com gestão de inventário complexa, auditoria de transações, painel administrativo robusto para curadores e frontend React otimizado para SEO e conversão.',
    installation: '1. Django: `pip install django djangorestframework django-cors-headers`. 2. Project: `django-admin startproject core .`. 3. App: `python manage.py startapp api`. 4. DB: `python manage.py migrate`.',
    management: 'Admin: `/admin` para gestão total. Estáticos: `python manage.py collectstatic`. Produção: `gunicorn core.wsgi`. Cache: `Redis` para otimização de queries ORM pesadas.',
    terminalInfo: 'SSH: `ssh user@host`. Django Shell: `python manage.py shell`. DB: `psql -U user -d dbname`. Logs: `tail -f logs/django.log`.',
    difficulty: 'Médio',
    metrics: [
      { label: 'Segurança', value: 98 },
      { label: 'Baterias Inclusas', value: 100 },
      { label: 'ORM', value: 95 }
    ],
    commands: [
      { title: 'Novo Projeto', cmd: 'django-admin startproject config .' },
      { title: 'Migrações', cmd: 'python manage.py migrate' }
    ],
    performance: {
      low: '800ms latency, 20 req/s',
      mid: '250ms latency, 200 req/s',
      high: '80ms latency, 1000 req/s'
    },
    githubUrl: 'https://github.com/django/django',
    downloadUrl: 'https://www.djangoproject.com/download/'
  },
  // 3. Stacks Mobile
  {
    id: 'flutter',
    category: 'Mobile',
    name: 'Flutter',
    technologies: 'Flutter + Dart, pacotes googleapis ou plugins',
    advantages: 'UI nativa performática, um código para Android/iOS/Web/Desktop',
    applicabilities: 'Apps de streaming de vídeo, Editores de imagem mobile, Apps de redes sociais com animações complexas, Aplicativos de controle de hardware IoT.',
    examples: 'Aplicativo de edição de vídeo social com filtros em tempo real, processamento local via Skia, upload em background resiliente para Google Drive e sincronização multi-dispositivo.',
    installation: '1. SDK: Download do Flutter SDK e extração. 2. Path: `export PATH="$PATH:`pwd`/flutter/bin"`. 3. Doctor: `flutter doctor`. 4. IDE: VS Code com extensões Dart e Flutter.',
    management: 'State: `Riverpod` ou `Bloc`. CI/CD: `Codemagic` para builds automáticos Android/iOS. Assets: Configuração no `pubspec.yaml`. Debug: `flutter DevTools` no navegador.',
    terminalInfo: 'Local: `flutter devices`. Build: `flutter build apk --release`. Logs: `flutter logs`. SSH (Remote Build): `ssh builder@mac-mini`.',
    difficulty: 'Médio',
    metrics: [
      { label: 'UI/UX', value: 95 },
      { label: 'Multi-plataforma', value: 100 },
      { label: 'Performance App', value: 90 }
    ],
    commands: [
      { title: 'Criar App', cmd: 'flutter create my_app' },
      { title: 'Rodar', cmd: 'flutter run' }
    ],
    performance: {
      low: '60 FPS (UI), 2s cold start',
      mid: '120 FPS (UI), 0.8s cold start',
      high: '120 FPS (UI), 0.3s cold start'
    },
    githubUrl: 'https://github.com/flutter/flutter',
    downloadUrl: 'https://docs.flutter.dev/get-started/install'
  },
  // 4. Stacks Enterprise
  {
    id: 'go-react',
    category: 'Enterprise',
    name: 'Go (Gin/Fiber) + React',
    technologies: 'Go + Gin ou Fiber, React',
    advantages: 'Alta concorrência, baixo consumo de memória',
    applicabilities: 'Gateways de API, Sistemas de processamento de logs, Servidores de chat massivo, Motores de busca customizados.',
    examples: 'Gateway de API de alta performance para processamento de pagamentos em tempo real, lidando com 50k+ requisições por segundo com latência sub-milissegundo e dashboard de monitoramento em React.',
    installation: '1. Go: `sudo apt install golang-go`. 2. Init: `go mod init github.com/user/project`. 3. Framework: `go get github.com/gin-gonic/gin`. 4. Build: `go build -o server main.go`.',
    management: 'Concorrência: Uso extensivo de Goroutines e Channels. Binary: Binário estático único. Produção: `systemd` para manter o serviço ativo. Profiling: `go tool pprof` para análise de performance.',
    terminalInfo: 'SSH: `ssh root@vps`. Build Check: `ls -lh server`. Network: `ss -tulpn | grep :8080`. Logs: `journalctl -u go-app -f`.',
    difficulty: 'Difícil',
    metrics: [
      { label: 'Concorrência', value: 100 },
      { label: 'Memória', value: 98 },
      { label: 'Velocidade Execução', value: 95 }
    ],
    commands: [
      { title: 'Init Mod', cmd: 'go mod init project' },
      { title: 'Instalar Gin', cmd: 'go get -u github.com/gin-gonic/gin' }
    ],
    performance: {
      low: '200ms latency, 200 req/s',
      mid: '40ms latency, 5000 req/s',
      high: '5ms latency, 25000+ req/s'
    },
    githubUrl: 'https://github.com/gin-gonic/gin',
    downloadUrl: 'https://go.dev/dl/'
  }
];

export const MODERN_ALTERNATIVES: DevStack[] = [
  {
    id: 'sveltekit-node',
    category: 'Modern Web',
    name: 'SvelteKit + Node.js',
    technologies: 'SvelteKit, TypeScript, Node.js, SQLite/PostgreSQL',
    advantages: 'Leve, ótima DX, performance excelente para web (menos JS no cliente)',
    applicabilities: 'Dashboards ultra-rápidos, Blogs dinâmicos, Apps de portfólio interativos.',
    examples: 'Gerenciador de portfólio para fotógrafos que carrega imagens do Drive instantaneamente com transições suaves nativas do Svelte, otimização de imagem on-the-fly e SEO perfeito.',
    installation: '1. Scaffold: `npm create svelte@latest my-app`. 2. Setup: Escolha Skeleton project + TypeScript. 3. Adapter: `npm i -D @sveltejs/adapter-node`. 4. Config: Atualize `svelte.config.js` para usar o adapter-node.',
    management: 'Build: `npm run build`. Deploy: `node build`. Gestão de Estado: Svelte Stores para dados globais. Estilização: Tailwind CSS integrado via `svelte-add`.',
    terminalInfo: 'SSH: `ssh svelte@vps`. Port: Default 3000. Logs: `tail -f /var/log/svelte-app.log`. Network: `curl -I localhost:3000`.',
    metrics: [
      { label: 'Bundle Size', value: 98 },
      { label: 'Performance', value: 95 },
      { label: 'DX', value: 92 }
    ],
    commands: [
      { title: 'Criar Projeto', cmd: 'npm create svelte@latest my-app' },
      { title: 'Dev Mode', cmd: 'npm run dev' }
    ],
    performance: {
      low: '400ms TTFB, 60 req/s',
      mid: '100ms TTFB, 800 req/s',
      high: '20ms TTFB, 4000+ req/s'
    },
    difficulty: 'Fácil',
    githubUrl: 'https://github.com/sveltejs/kit',
    downloadUrl: 'https://kit.svelte.dev/docs/introduction'
  },
  {
    id: 'remix-node',
    category: 'Modern Web',
    name: 'Remix + Node.js',
    technologies: 'Remix, React, TypeScript, Prisma',
    advantages: 'Foco em full-stack data loading, excelente tratamento de erros e formulários',
    applicabilities: 'Aplicações intensivas em dados, E-commerce, Sistemas de gestão com muitos formulários.',
    examples: 'Plataforma de inventário corporativo que sincroniza planilhas do Drive com um banco de dados local, tratando conflitos de rede de forma resiliente com Progressive Enhancement e Optimistic UI.',
    installation: '1. Scaffold: `npx create-remix@latest`. 2. Server: Escolha Remix App Server ou Express. 3. DB: `npm install prisma @prisma/client`. 4. Init: `npx prisma init`.',
    management: 'Data Loading: Loaders para GET, Actions para POST/PUT/DELETE. Error Boundaries: Tratamento de erros granular por rota. Deploy: Docker ou Vercel/Fly.io.',
    terminalInfo: 'SSH: `ssh remix@server`. Build: `npm run build`. Dev: `npm run dev`. Network: `lsof -i :3000`.',
    metrics: [
      { label: 'Resiliência', value: 95 },
      { label: 'Data Loading', value: 98 },
      { label: 'Performance', value: 90 }
    ],
    commands: [
      { title: 'Criar Projeto', cmd: 'npx create-remix@latest' },
      { title: 'Build', cmd: 'npm run build' }
    ],
    performance: {
      low: '550ms TTFB, 45 req/s',
      mid: '180ms TTFB, 450 req/s',
      high: '50ms TTFB, 1800 req/s'
    },
    difficulty: 'Médio',
    githubUrl: 'https://github.com/remix-run/remix',
    downloadUrl: 'https://remix.run/docs/en/main/start/quickstart'
  },
  {
    id: 'tauri-react',
    category: 'Desktop',
    name: 'Tauri + React/Svelte',
    technologies: 'Rust (backend), React/Svelte (frontend), Tauri SDK',
    advantages: 'Apps desktop extremamente leves, acesso nativo ao sistema de arquivos',
    applicabilities: 'Ferramentas de desktop, Clientes de sincronização de arquivos, Apps de produtividade offline-first.',
    examples: 'Cliente desktop ultra-leve que mapeia pastas locais e faz upload automático para Dropbox/Drive, com criptografia ponta-a-ponta em Rust e interface fluida em React.',
    installation: '1. Rust: `curl --proto "=https" --tlsv1.2 -sSf https://sh.rustup.rs | sh`. 2. App: `npx create-tauri-app`. 3. OS Deps: `sudo apt install libwebkit2gtk-4.0-dev build-essential curl wget libssl-dev libgtk-3-dev libayatana-appindicator3-dev librsvg2-dev`.',
    management: 'Backend: Rust para segurança e acesso ao sistema. Frontend: Qualquer framework web. Build: `npm run tauri build`. Permissões: Configuradas no `tauri.conf.json`.',
    terminalInfo: 'Local Dev: `npm run tauri dev`. Logs: `cargo run` no diretório `src-tauri`. SSH: Geralmente local, mas pode usar `ssh-agent` para git.',
    metrics: [
      { label: 'Memória (RAM)', value: 100 },
      { label: 'Segurança', value: 95 },
      { label: 'Performance Nativa', value: 92 }
    ],
    commands: [
      { title: 'Criar App', cmd: 'npx create-tauri-app' },
      { title: 'Dev Mode', cmd: 'npm run tauri dev' }
    ],
    performance: {
      low: '10MB RAM, 0.5s startup',
      mid: '8MB RAM, 0.2s startup',
      high: '5MB RAM, 0.1s startup'
    },
    difficulty: 'Difícil',
    githubUrl: 'https://github.com/tauri-apps/tauri',
    downloadUrl: 'https://tauri.app/v1/guides/getting-started/setup'
  }
];

export interface Recommendation {
  type: string;
  stack: string;
  example: string;
  metrics: { label: string; value: string }[];
}

export const RECOMMENDATIONS: Recommendation[] = [
  { 
    type: 'Startup / MVP Web rápido', 
    stack: 'Next.js + TypeScript + NestJS/FastAPI',
    example: 'Lançamento de um SaaS de agendamento em 2 semanas com integração total de arquivos, autenticação via Google e dashboard administrativo.',
    metrics: [
      { label: 'Time-to-Market', value: '98/100' },
      { label: 'Custo Dev', value: 'Baixo' },
      { label: 'Escalabilidade', value: 'Alta' }
    ]
  },
  { 
    type: 'App Mobile com foco em mídias', 
    stack: 'Flutter',
    example: 'App de edição de vídeo social com filtros em tempo real, upload em background resiliente e sincronização entre dispositivos.',
    metrics: [
      { label: 'FPS', value: '120' },
      { label: 'Consistência UI', value: '95/100' },
      { label: 'Nativo', value: 'Sim' }
    ]
  },
  { 
    type: 'Alta performance e muitos uploads simultâneos', 
    stack: 'Go ou FastAPI',
    example: 'Sistema de backup corporativo lidando com 10.000+ uploads simultâneos, compressão on-the-fly e deduplicação de dados.',
    metrics: [
      { label: 'Concorrência', value: 'Massiva' },
      { label: 'Latência', value: '< 5ms' },
      { label: 'Uso CPU', value: 'Otimizado' }
    ]
  }
];

export const IMPORTANT_TIPS = [
  'Sempre use um backend intermediário (não exponha tokens OAuth no frontend).',
  'Armazene refresh tokens com segurança (banco criptografado).',
  'Combine com um banco real (PostgreSQL + Prisma ou TypeORM) para guardar metadados dos arquivos (ID, usuário, URL temporária, permissões).',
  'Use bibliotecas oficiais: google-api-python-client / googleapis (JS), dropbox (Python/JS), etc.',
  'Considere soluções unificadas como Apideck ou Merge.dev se precisar integrar Drive + Dropbox + OneDrive + Box em uma única API.'
];
