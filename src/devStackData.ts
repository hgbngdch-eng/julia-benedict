export interface DevStackMetric {
  label: string;
  value: number; // 0-100
}

export interface HardwarePerformance {
  low: string; // e.g. "200ms latency, 10 concurrent"
  mid: string;
  high: string;
}

export type DevStackDomain = 'dev' | 'ai';

export interface DevStack {
  id: string;
  stackDomain?: DevStackDomain;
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
  docsUrl?: string;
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
  },
  {
    id: 'laravel-vue',
    category: 'Enterprise',
    name: 'Laravel + Vue.js (Inertia.js)',
    technologies: 'Laravel (PHP), Vue.js (Composition API), Inertia.js, Tailwind, PostgreSQL/MySQL',
    advantages: 'Extrema velocidade de desenvolvimento, sem necessidade de construir APIs separadas, autenticação robusta nativa',
    applicabilities: 'SaaS de alta conversão, painéis e portais corporativos, ERPs modulares com auth e filas complexas.',
    examples: 'Plataforma de assinaturas com cobranças recorrentes Stripe, painel administrativo integrado (Filament PHP) e upload direto de faturas de clientes no Dropbox.',
    installation: '1. Criar projeto: `composer create-project laravel/laravel my-saas`.\n2. Instalar Breeze para Auth e Inertia: `composer require laravel/breeze --dev`.\n3. Executar o instalador do scaffolding: `php artisan breeze:install vue --inertia`.\n4. Compilar assets e rodar migrações: `npm install && npm run dev` e `php artisan migrate`.',
    management: 'Fila e background jobs: Usar supervisor para manter o comando `php artisan queue:work` rodando em background. Cache: Redis integrado. Backup: Pacote laravel-backup para automatizar dumps.',
    terminalInfo: 'SSH: `ssh deploy@vps-ip`. Logs: `tail -f storage/logs/laravel.log`. CLI interativa: `php artisan thinker`. Porta padrão do servidor web local: 8000.',
    difficulty: 'Fácil',
    metrics: [
      { label: 'Produtividade', value: 98 },
      { label: 'Segurança', value: 92 },
      { label: 'Ecossistema', value: 95 }
    ],
    commands: [
      { title: 'Novo Projeto', cmd: 'composer create-project laravel/laravel' },
      { title: 'Instalar Breeze', cmd: 'composer require laravel/breeze --dev' },
      { title: 'Rodar Filas', cmd: 'php artisan queue:work' }
    ],
    performance: {
      low: '120ms latência, 150 req/s',
      mid: '35ms latência, 1200 req/s (Octane)',
      high: '8ms latência, 4500 req/s (Octane + Swoole)'
    },
    githubUrl: 'https://github.com/laravel/laravel',
    downloadUrl: 'https://laravel.com/docs/'
  },
  {
    id: 'rails-hotwire',
    category: 'Enterprise',
    name: 'Ruby on Rails + Hotwire',
    technologies: 'Ruby on Rails, Hotwire (Turbo/Stimulus), PostgreSQL, Redis',
    advantages: 'Baterias inclusas, SPA feel com HTML puro via websockets, tempo de entrega baixíssimo',
    applicabilities: 'SaaS Bootstrapped, Plataformas Colaborativas em tempo real, MVPs ágeis.',
    examples: 'Dashboard de suporte ao cliente colaborativo em tempo real, onde as atualizações chegam instantaneamente via Turbo Streams (WebSockets) sem precisar compilar ou gerenciar React.',
    installation: '1. Instalação: `gem install rails`.\n2. Criar app: `rails new my_app -d postgresql --css tailwind`.\n3. Inicializar DB: `rails db:create && rails db:migrate`.\n4. Rodar servidor local: `bin/rails server`.',
    management: 'Segundo plano: Sidekiq integrado com Redis para disparo de e-mails e uploads. Deployment: Kamal (Docker via SSH configurado de forma nativa).',
    terminalInfo: 'SSH: `ssh rails@vps`. Rails Console: `bin/rails console` para interagir com o DB. Logs: `tail -f log/development.log`.',
    difficulty: 'Fácil',
    metrics: [
      { label: 'Velocidade Delivery', value: 100 },
      { label: 'Simplicidade', value: 95 },
      { label: 'Comunidade', value: 92 }
    ],
    commands: [
      { title: 'Criar App', cmd: 'rails new app_name -d postgresql --css tailwind' },
      { title: 'Criar Entidade', cmd: 'rails generate scaffold Post title:string' },
      { title: 'Rodar Migrations', cmd: 'rails db:migrate' }
    ],
    performance: {
      low: '140ms latência, 50 req/s',
      mid: '40ms latência, 600 req/s',
      high: '15ms latência, 2000 req/s'
    },
    githubUrl: 'https://github.com/rails/rails',
    downloadUrl: 'https://rubyonrails.org/'
  },
  {
    id: 'springboot-angular',
    category: 'Enterprise',
    name: 'Spring Boot + Angular',
    technologies: 'Java, Spring Boot, Angular, Spring Security, Hibernate/JPA, PostgreSQL',
    advantages: 'Padrão corporativo imbatível, segurança extrema, tipagem estática robusta, excelente para grandes equipes',
    applicabilities: 'Sistemas bancários e fintechs, ERPs governamentais, sistemas transacionais complexos de alto tráfego.',
    examples: 'Plataforma de gestão integrada para redes de varejo nacional, controlando estoque distribuído e faturamento unificado com alto compliance de segurança e auditoria rigorosa.',
    installation: '1. Backend: Crie o bootstrap no Spring Initializr com dependências JPA, Web, Security.\n2. Frontend: `npm install -g @angular/cli` e `ng new my-frontend`.\n3. DB Setup: `docker run --name spring-pg -e POSTGRES_PASSWORD=senha -p 5432:5432 -d postgres`.\n4. Run Backend: `./mvnw spring-boot:run`.',
    management: 'Build final: Compilar backend para arquivo `.jar` executável único. Deploy: Container Docker com JRE. Monitoramento: Spring Boot Actuator + Prometheus.',
    terminalInfo: 'SSH: `ssh admin@corporate-server`. Logs: `tail -f /var/log/springboot/app.log`. Processos Java: `jps` ou `ps -ef | grep java`.',
    difficulty: 'Difícil',
    metrics: [
      { label: 'Segurança', value: 100 },
      { label: 'Robustez', value: 100 },
      { label: 'Escalabilidade', value: 95 }
    ],
    commands: [
      { title: 'Rodar Spring Boot', cmd: './mvnw spring-boot:run' },
      { title: 'Build Maven Jar', cmd: './mvnw clean package' },
      { title: 'Build Angular Prod', cmd: 'ng build --configuration production' }
    ],
    performance: {
      low: '350ms latência, 120 req/s (JVM Fria)',
      mid: '60ms latência, 2000 req/s (JVM Quente)',
      high: '10ms latência, 15000 req/s (Clustered)'
    },
    githubUrl: 'https://github.com/spring-projects/spring-boot',
    downloadUrl: 'https://spring.io/projects/spring-boot'
  },
  {
    id: 'phoenix-liveview',
    category: 'Enterprise',
    name: 'Elixir Phoenix + LiveView',
    technologies: 'Elixir, Phoenix Framework, Phoenix LiveView, PostgreSQL, Redis',
    advantages: 'Concorrência em tempo real espetacular de forma nativa (Erlang VM), baixíssimo uso de CPU por WebSocket ativo',
    applicabilities: 'Sistemas de chat corporativos, Jogos online multiplayer, Dashboards de controle IoT, Ferramentas colaborativas.',
    examples: 'Plataforma de rastreamento de furgões que plota trajetórias GPS em tempo real de 10.000 veículos ao mesmo tempo, com latência zero e consumo irrisório de RAM.',
    installation: '1. Instalar Phoenix: `mix archive.install hex phx_new`.\n2. Criar app: `mix phx.new my_app --database postgres`.\n3. Inicializar DB: `mix ecto.setup`.\n4. Iniciar Servidor interativo: `iex -S mix phx.server`.',
    management: 'Release de produção: Utilizar `mix release` para criar um binário nativo auto-contido que não requer ferramentas de compilação ou do próprio Elixir no servidor de destino.',
    terminalInfo: 'SSH: `ssh phoenix@vps`. Console Elixir ativo: `iex --name console@localhost --cookie meu_cookie`. Logs: `journalctl -u phoenix -f`.',
    difficulty: 'Difícil',
    metrics: [
      { label: 'Concorrência Web', value: 100 },
      { label: 'Tempo Real', value: 100 },
      { label: 'DX', value: 90 }
    ],
    commands: [
      { title: 'Instalar Phoenix CLI', cmd: 'mix archive.install hex phx_new' },
      { title: 'Novo Projeto', cmd: 'mix phx.new realtime_app' },
      { title: 'Rodar App', cmd: 'mix phx.server' }
    ],
    performance: {
      low: '10ms latência, 1500 req/s',
      mid: '3ms latência, 9000 req/s',
      high: '0.8ms latência, 50000+ req/s'
    },
    githubUrl: 'https://github.com/phoenixframework/phoenix',
    downloadUrl: 'https://phoenixframework.org/'
  },
  {
    id: 'rust-axum',
    category: 'Enterprise',
    name: 'Rust Axum + React',
    technologies: 'Rust, Axum, SQLx, PostgreSQL, React, Tailwind CSS',
    advantages: 'Segurança de memória absoluta em tempo de compilação, latência sub-milissegundo, consumo mínimo (<15MB RAM)',
    applicabilities: 'Microserviços críticos, Processamento pesado de dados, Gateways de segurança de alto tráfego.',
    examples: 'Serviço de autenticação e validação de tokens JWT descentralizado que processa 100.000 validações por segundo em um único container de 128MB de RAM.',
    installation: '1. Criar projeto: `cargo init backend`.\n2. Adicionar dependências no Cargo.toml: `axum`, `tokio`, `sqlx`, `serde`.\n3. Criar frontend: `npm create vite@latest frontend -- --template react-ts`.\n4. Compilar em modo release para máxima velocidade: `cargo build --release`.',
    management: 'Monitoramento: Prometheus metrics nativas. Deploy: Docker multi-stage gerando imagem minimalista contendo apenas o binário estático compilado.',
    terminalInfo: 'SSH: `ssh rust@vps`. Verificação de binário: `ls -lh target/release/backend`. Diagnóstico de memória: `htop` mostrando consumo irrisório de RAM.',
    difficulty: 'Difícil',
    metrics: [
      { label: 'Performance Pura', value: 100 },
      { label: 'Segurança de Tipos', value: 100 },
      { label: 'Consumo de RAM', value: 100 }
    ],
    commands: [
      { title: 'Iniciar Backend', cmd: 'cargo init backend' },
      { title: 'Build Release', cmd: 'cargo build --release' },
      { title: 'Rodar Servidor', cmd: 'cargo run' }
    ],
    performance: {
      low: '4ms latência, 3000 req/s',
      mid: '1ms latência, 20000 req/s',
      high: '0.3ms latência, 90000+ req/s'
    },
    githubUrl: 'https://github.com/tokio-rs/axum',
    downloadUrl: 'https://github.com/tokio-rs/axum'
  },
  {
    id: 'aspnet-react',
    category: 'Enterprise',
    name: 'ASP.NET Core + React',
    technologies: 'C# / ASP.NET Core Web API, Entity Framework Core, PostgreSQL, React',
    advantages: 'Sistemas extremamente ágeis (um dos backends compados mais rápidos), ferramentas empresariais perfeitas, ORM maduro',
    applicabilities: 'ERPs financeiros multi-tenant, sistemas de logística, portais médicos, integradores de pagamentos.',
    examples: 'Plataforma SaaS financeira multi-tenant com faturamento automatizado de cartões de crédito e conciliação bancária massiva em tempo real com relatórios em formato PDF e Excel salvos no Drive.',
    installation: '1. Instalar SDK .NET 8.0.\n2. Criar API: `dotnet new webapi -o MyApi`.\n3. Criar Frontend: `dotnet new react -o MyFrontend`.\n4. Instalar EF Core e rodar migrações: `dotnet tool install --global dotnet-ef` e `dotnet ef database update`.',
    management: 'Publishing: `dotnet publish -c Release` gera um diretório otimizado. Produção: Executar sob proxy reverso Nginx/Kestrel com suporte a Docker.',
    terminalInfo: 'SSH: `ssh dotnet@vps`. Update de banco: `dotnet ef database update`. Logs de sistema: `journalctl -u dotnet-api -f`.',
    difficulty: 'Médio',
    metrics: [
      { label: 'Performance de API', value: 95 },
      { label: 'ORM DX', value: 94 },
      { label: 'Estruturação', value: 92 }
    ],
    commands: [
      { title: 'Criar WebAPI', cmd: 'dotnet new webapi -o MyApi' },
      { title: 'Add EF Core', cmd: 'dotnet add package Microsoft.EntityFrameworkCore' },
      { title: 'Rodar API', cmd: 'dotnet run' }
    ],
    performance: {
      low: '220ms latência, 200 req/s',
      mid: '35ms latência, 3000 req/s',
      high: '6ms latência, 15000+ req/s'
    },
    githubUrl: 'https://github.com/dotnet/aspnetcore',
    downloadUrl: 'https://dotnet.microsoft.com/download'
  },
  {
    id: 'django-htmx',
    category: 'Python',
    name: 'Django + HTMX + Tailwind',
    technologies: 'Python, Django ORM, HTMX, Tailwind CSS, PostgreSQL/SQLite',
    advantages: 'Zero complexidade de SPAs JavaScript compilados, interações ultra dinâmicas em HTML puro e limpo, segurança nativa',
    applicabilities: 'SaaS Bootstrapped, Dashboards de controle interno de Homelab, Blogs dinâmicos de alta velocidade.',
    examples: 'Ferramenta de controle de hábitos e logs de atividades semanais com atualizações instantâneas de progresso na tela via requisições HTMX rápidas, sem frontend JS separado.',
    installation: '1. Instalar pacotes: `pip install django django-tailwind django-htmx`.\n2. Criar projeto: `django-admin startproject core .`.\n3. Adicionar scripts HTMX via arquivo estático local ou CDN em seu layout base.\n4. Rodar servidor local: `python manage.py runserver`.',
    management: 'Produção: Gunicorn + Nginx. Atualização em tempo real: O HTMX substitui fragmentos específicos do DOM retornados diretamente em HTML limpo pelo Django.',
    terminalInfo: 'SSH: `ssh django@host`. CLI do banco de dados: `python manage.py shell`. Visualização de logs: `tail -f var/log/django.log`.',
    difficulty: 'Fácil',
    metrics: [
      { label: 'Velocidade Entrega', value: 100 },
      { label: 'Simplicidade', value: 98 },
      { label: 'Praticidade', value: 98 }
    ],
    commands: [
      { title: 'Novo Projeto', cmd: 'django-admin startproject core' },
      { title: 'Instalar Tailwind', cmd: 'pip install django-tailwind' },
      { title: 'Rodar Django', cmd: 'python manage.py runserver' }
    ],
    performance: {
      low: '280ms latência, 50 req/s',
      mid: '85ms latência, 450 req/s',
      high: '20ms latência, 1800 req/s'
    },
    githubUrl: 'https://github.com/bigskysoftware/htmx',
    downloadUrl: 'https://htmx.org/'
  },
  {
    id: 'sveltekit-supabase',
    category: 'Modern Web',
    name: 'SvelteKit + Supabase',
    technologies: 'SvelteKit, Tailwind CSS, Supabase (PostgreSQL, Auth, RLS, Storage)',
    advantages: 'Zero servidores complexos para manter, banco de dados PostgreSQL exposto de forma segura via APIs, autenticação integrada',
    applicabilities: 'Indie Hackers, MVPs de altíssimo nível, painéis de monitoramento, portfólios dinâmicos.',
    examples: 'Aplicativo de votação de ideias de novos produtos com login Google Auth, atualização em tempo real do ranking e upload seguro de prints para o Supabase Storage.',
    installation: '1. SvelteKit: `npm create svelte@latest my-app`.\n2. Instalar client Supabase: `npm install @supabase/supabase-js`.\n3. Inicializar variáveis de ambiente no `.env` do SvelteKit com URL e Anon Key.\n4. Configurar regras RLS no Postgres do Supabase para garantir segurança de dados.',
    management: 'Gerenciamento: Crie tabelas e regras Row Level Security (RLS) diretamente no painel visual do Supabase. Deploy: Vercel para o SvelteKit frontend.',
    terminalInfo: 'CLI Local: `supabase init && supabase start` (instancia de Postgres e Auth locais via Docker). Deploy simplificado: `npm run build`.',
    difficulty: 'Fácil',
    metrics: [
      { label: 'Custo Operacional', value: 100 },
      { label: 'Setup Inicial', value: 100 },
      { label: 'Velocidade Web', value: 95 }
    ],
    commands: [
      { title: 'Instalar Client', cmd: 'npm install @supabase/supabase-js' },
      { title: 'Iniciar CLI', cmd: 'supabase init' },
      { title: 'Iniciar Supabase', cmd: 'supabase start' }
    ],
    performance: {
      low: '160ms latência, 120 req/s',
      mid: '40ms latência, 1500 req/s',
      high: '8ms latência, 8000 req/s'
    },
    githubUrl: 'https://github.com/supabase/supabase',
    downloadUrl: 'https://supabase.com/'
  },
  // 5. Stacks Modernas de Alta Performance & Edge (2025-2026)
  {
    id: 'bun-elysia-drizzle',
    stackDomain: 'dev',
    category: 'Edge & Serverless',
    name: 'Bun + ElysiaJS + Drizzle + PostgreSQL',
    technologies: 'Bun Runtime, ElysiaJS, Drizzle ORM, TypeBox/Eden Treaty, PostgreSQL',
    advantages: 'Cold start quase zero, até 10x mais requisições/s que Express, tipagem End-to-End sem geração de código',
    applicabilities: 'APIs de ultra baixa latência, Backends BFF para SaaS, Microserviços WebSockets em tempo real.',
    examples: 'API financeira B2B com validação estrita em TypeBox e cliente frontend React consumindo tipos automáticos via Eden Treaty sem precisar de Swagger manual.',
    installation: '1. Instalar Bun: `curl -fsSL https://bun.sh/install | bash`.\n2. Criar Elysia: `bun create elysia my-api`.\n3. Drizzle + PG: `bun add drizzle-orm postgres && bun add -d drizzle-kit`.\n4. Rodar: `bun run dev`.',
    management: 'Migrations: `bunx drizzle-kit push`. Compilação para binário executável único: `bun build --compile src/index.ts --outfile server`.',
    terminalInfo: 'SSH: `ssh app@vps`. Monitorar memória: `ps aux | grep bun`. Studio visual do banco: `bunx drizzle-kit studio`.',
    difficulty: 'Fácil',
    metrics: [
      { label: 'Throughput API', value: 99 },
      { label: 'Type-Safety E2E', value: 98 },
      { label: 'DX', value: 96 }
    ],
    commands: [
      { title: 'Criar Projeto Elysia', cmd: 'bun create elysia app' },
      { title: 'Push Schema Drizzle', cmd: 'bunx drizzle-kit push' },
      { title: 'Compilar Binário Único', cmd: 'bun build --compile src/index.ts --outfile api' }
    ],
    performance: {
      low: '15ms latência, 2.500 req/s',
      mid: '3ms latência, 18.000 req/s',
      high: '0.8ms latência, 65.000+ req/s'
    },
    githubUrl: 'https://github.com/elysiajs/elysia',
    downloadUrl: 'https://bun.sh/',
    docsUrl: 'https://elysiajs.com/at-glance.html'
  },
  {
    id: 'hono-edge-d1',
    stackDomain: 'dev',
    category: 'Edge & Serverless',
    name: 'Hono + Drizzle + Cloudflare D1 / Turso',
    technologies: 'Hono Web Framework, Drizzle ORM, Cloudflare Workers / Bun / Deno, LibSQL (Turso)',
    advantages: 'Roda em qualquer runtime JS (Workers, Bun, Node, Deno), bundle minúsculo (<14KB), RPC tipado nativo',
    applicabilities: 'APIs distribuídas globalmente na Edge, Gateways de autenticação, SaaS multi-região de baixíssimo custo.',
    examples: 'Sistema de encurtamento de links e analytics em tempo real distribuído em 300+ PoPs globais com latência < 20ms e banco SQLite replicado na borda via Turso.',
    installation: '1. Scaffold: `npm create hono@latest my-edge-app`.\n2. Escolher template (`cloudflare-workers` ou `bun`).\n3. DB Edge: `npm i drizzle-orm @libsql/client`.\n4. Dev local: `npm run dev`.',
    management: 'Deploy: `npx wrangler deploy` ou container Docker com Bun/Node. Hono RPC exporta `AppType` diretamente para o frontend com `hc<AppType>()`.',
    terminalInfo: 'Logs Edge ao vivo: `npx wrangler tail`. Shell Turso: `turso db shell meu-banco`.',
    difficulty: 'Fácil',
    metrics: [
      { label: 'Portabilidade Runtime', value: 100 },
      { label: 'Tamanho do Bundle', value: 100 },
      { label: 'Latência Global', value: 98 }
    ],
    commands: [
      { title: 'Novo App Hono', cmd: 'npm create hono@latest' },
      { title: 'Deploy Cloudflare', cmd: 'npx wrangler deploy' }
    ],
    performance: {
      low: '12ms Edge, 5.000 req/s',
      mid: '5ms Edge, 25.000 req/s',
      high: '1.5ms Edge, 100.000+ req/s'
    },
    githubUrl: 'https://github.com/honojs/hono',
    downloadUrl: 'https://github.com/honojs/hono/releases',
    docsUrl: 'https://hono.dev/docs/'
  },
  {
    id: 'astro-islands-turso',
    stackDomain: 'dev',
    category: 'Modern Web',
    name: 'Astro 5 Islands + React/Svelte + Turso',
    technologies: 'Astro 5, Server Islands, Tailwind CSS, Turso (LibSQL) ou PostgreSQL',
    advantages: 'Zero JavaScript enviado por padrão, Lighthouse 100/100 garantido, mistura componentes React/Svelte/Vue na mesma página',
    applicabilities: 'Portais de conteúdo de altíssimo tráfego, E-commerces headless, Documentações, SaaS com marketing + app híbrido.',
    examples: 'Marketplace de produtos digitais com páginas estáticas cacheadas no CDN e apenas o carrinho/checkout hidratado dinamicamente com Server Islands.',
    installation: '1. Criar projeto: `npm create astro@latest`.\n2. Adicionar Tailwind & React: `npx astro add tailwind react node`.\n3. Rodar dev: `npm run dev`.',
    management: 'Content Collections com validação Zod em build time. Deploy SSR via `@astrojs/node` em Docker ou estático em Nginx/Caddy.',
    terminalInfo: 'Build produção: `npm run build`. Preview: `npm run preview`. Servidor Node SSR: `HOST=0.0.0.0 PORT=4321 node ./dist/server/entry.mjs`.',
    difficulty: 'Fácil',
    metrics: [
      { label: 'Core Web Vitals / SEO', value: 100 },
      { label: 'Velocidade Carregamento', value: 100 },
      { label: 'Flexibilidade UI', value: 94 }
    ],
    commands: [
      { title: 'Criar Astro App', cmd: 'npm create astro@latest' },
      { title: 'Adicionar Integrações', cmd: 'npx astro add tailwind react' }
    ],
    performance: {
      low: '25ms TTFB, 400 req/s',
      mid: '8ms TTFB, 3.000 req/s',
      high: '2ms TTFB, 15.000+ req/s'
    },
    githubUrl: 'https://github.com/withastro/astro',
    downloadUrl: 'https://github.com/withastro/astro/releases',
    docsUrl: 'https://docs.astro.build/'
  },
  {
    id: 'go-templ-htmx-sqlite',
    stackDomain: 'dev',
    category: 'Enterprise',
    name: 'Go + Templ + HTMX + SQLite (WAL)',
    technologies: 'Go, Templ (HTML tipado), HTMX, Alpine.js, SQLite WAL + Litestream',
    advantages: 'Stack completa compilada em um único binário de ~15MB sem node_modules, zero build de frontend complexo, backup contínuo S3',
    applicabilities: 'SaaS bootstrappeds enxutos, Dashboards de infraestrutura, Sistemas internos críticos com altíssima estabilidade.',
    examples: 'Sistema completo de faturamento e CRM rodando em uma VPS de 1 vCPU / 1GB RAM suportando milhares de usuários com SQLite replicado em tempo real via Litestream.',
    installation: '1. Instalar Templ: `go install github.com/a-h/templ/cmd/templ@latest`.\n2. Criar módulo Go e templates `.templ`.\n3. Gerar Go code: `templ generate && go run .`.',
    management: 'Backup em tempo real: `litestream replicate app.db s3://meu-bucket/db`. Deploy: copiar único binário via SCP e reiniciar serviço systemd.',
    terminalInfo: 'Watch dev: `templ generate --watch --proxy="http://localhost:8080"`. SQLite WAL check: `sqlite3 app.db "PRAGMA journal_mode;"`.',
    difficulty: 'Médio',
    metrics: [
      { label: 'Eficiência RAM/CPU', value: 100 },
      { label: 'Simplicidade Deploy', value: 100 },
      { label: 'Performance', value: 98 }
    ],
    commands: [
      { title: 'Instalar Templ', cmd: 'go install github.com/a-h/templ/cmd/templ@latest' },
      { title: 'Gerar Templates', cmd: 'templ generate' }
    ],
    performance: {
      low: '8ms latência, 1.500 req/s (1GB VPS)',
      mid: '2ms latência, 12.000 req/s',
      high: '0.5ms latência, 45.000+ req/s'
    },
    githubUrl: 'https://github.com/a-h/templ',
    downloadUrl: 'https://github.com/a-h/templ/releases',
    docsUrl: 'https://templ.guide/'
  },
  {
    id: 't3-trpc-fullstack',
    stackDomain: 'dev',
    category: 'JavaScript/TypeScript',
    name: 'T3 Stack (Next.js + tRPC + Drizzle + Auth.js)',
    technologies: 'Next.js, tRPC, Drizzle ORM / Prisma, Auth.js, Zod, Tailwind CSS',
    advantages: 'Autocomplete e refatoração instantânea entre backend e frontend via tRPC, contratos Zod unificados e ecossistema maduro',
    applicabilities: 'SaaS B2B colaborativos, Aplicações complexas em TypeScript onde velocidade + segurança de tipos são prioridade.',
    examples: 'Plataforma multi-tenant de gestão de projetos com permissões granulares, validação Zod compartilhada e queries reativas via TanStack Query.',
    installation: '1. Scaffold oficial: `npm create t3-app@latest`.\n2. Selecionar Next.js App Router, tRPC, Drizzle, Tailwind e NextAuth.\n3. Configurar `.env` e rodar `npm run db:push && npm run dev`.',
    management: 'CI/CD com checagem estrita `tsc --noEmit` garantindo que nenhuma mudança de API quebre o frontend antes do deploy.',
    terminalInfo: 'Drizzle Studio: `npm run db:studio`. Typecheck: `npx tsc --noEmit`.',
    difficulty: 'Médio',
    metrics: [
      { label: 'Produtividade TS', value: 99 },
      { label: 'Segurança de Contratos', value: 100 },
      { label: 'Escalabilidade Time', value: 95 }
    ],
    commands: [
      { title: 'Bootstrap T3', cmd: 'npm create t3-app@latest' },
      { title: 'Sincronizar Banco', cmd: 'npm run db:push' }
    ],
    performance: {
      low: '350ms TTFB, 70 req/s',
      mid: '100ms TTFB, 700 req/s',
      high: '30ms TTFB, 3.000+ req/s'
    },
    githubUrl: 'https://github.com/t3-oss/create-t3-app',
    downloadUrl: 'https://github.com/t3-oss/create-t3-app/releases',
    docsUrl: 'https://create.t3.gg/'
  },
  {
    id: 'nuxt-nitro-fullstack',
    stackDomain: 'dev',
    category: 'Modern Web',
    name: 'Nuxt 3/4 + Nitro + Drizzle',
    technologies: 'Vue 3, Nuxt, Nitro Server Engine, Drizzle ORM, NuxtHub / Docker',
    advantages: 'Auto-imports mágicos, server engine Nitro ultra portátil (Node/Bun/Cloudflare), DX de referência no ecossistema Vue',
    applicabilities: 'Portais SaaS, Aplicações corporativas em Vue, Dashboards analíticos com SSR híbrido (SWR/ISR).',
    examples: 'Portal imobiliário com renderização híbrida (páginas de imóveis em cache SWR e painel do corretor em CSR reativo).',
    installation: '1. Criar app: `npx nuxi@latest init my-nuxt-app`.\n2. Instalar módulos UI/DB: `npx nuxi module add @nuxt/ui`.\n3. Dev: `npm run dev`.',
    management: 'Build gera pasta `.output` autocontida via Nitro: `node .output/server/index.mjs` sem precisar de `node_modules` em produção.',
    terminalInfo: 'Build: `npm run build`. Start prod: `node .output/server/index.mjs`.',
    difficulty: 'Fácil',
    metrics: [
      { label: 'DX Vue', value: 99 },
      { label: 'Portabilidade Nitro', value: 96 },
      { label: 'SEO & SSR', value: 95 }
    ],
    commands: [
      { title: 'Novo Nuxt App', cmd: 'npx nuxi@latest init my-app' },
      { title: 'Build Produção', cmd: 'npm run build' }
    ],
    performance: {
      low: '280ms TTFB, 90 req/s',
      mid: '75ms TTFB, 950 req/s',
      high: '18ms TTFB, 4.500+ req/s'
    },
    githubUrl: 'https://github.com/nuxt/nuxt',
    downloadUrl: 'https://github.com/nuxt/nuxt/releases',
    docsUrl: 'https://nuxt.com/docs'
  },
  {
    id: 'expo-react-native-supabase',
    stackDomain: 'dev',
    category: 'Mobile',
    name: 'Expo (React Native) + Supabase / PowerSync',
    technologies: 'React Native, Expo Router, NativeWind, Supabase / SQLite Offline Sync',
    advantages: 'Um único código TS para iOS, Android e Web, atualizações OTA instantâneas (EAS Update) e sincronização offline-first',
    applicabilities: 'Apps Mobile de campo offline-first, Redes sociais mobile, Fintechs e Apps de produtividade.',
    examples: 'Aplicativo de inspeção técnica de campo que funciona 100% sem internet com SQLite local e sincroniza fotos/laudos ao reconectar.',
    installation: '1. Criar app: `npx create-expo-app@latest`.\n2. Rodar simulador/Expo Go: `npx expo start`.\n3. Build nativo nuvem ou local: `npx eas build --local`.',
    management: 'OTA updates sem esperar revisão da loja para patches JS via EAS Update ou servidor self-hosted de updates.',
    terminalInfo: 'Diagnóstico: `npx expo-doctor`. Build Android APK local: `npx eas build -p android --profile preview --local`.',
    difficulty: 'Médio',
    metrics: [
      { label: 'Time-to-Market Mobile', value: 97 },
      { label: 'Ecossistema JS/TS', value: 98 },
      { label: 'OTA & Offline', value: 95 }
    ],
    commands: [
      { title: 'Novo App Expo', cmd: 'npx create-expo-app@latest' },
      { title: 'Iniciar Metro', cmd: 'npx expo start' }
    ],
    performance: {
      low: '60 FPS (Android Entry)',
      mid: '60–120 FPS (Mid-range)',
      high: '120 FPS Native Hermes'
    },
    githubUrl: 'https://github.com/expo/expo',
    downloadUrl: 'https://github.com/expo/expo/releases',
    docsUrl: 'https://docs.expo.dev/'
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
    downloadUrl: 'https://tauri.app/v1/guides/getting-started/setup',
    docsUrl: 'https://v2.tauri.app/start/'
  }
];

// =========================================================================
// PILHAS TECNOLÓGICAS VOLTADAS PARA DESENVOLVIMENTO EM IA / COM IA (2026)
// =========================================================================
export const AI_DEV_STACKS: DevStack[] = [
  {
    id: 'vercel-ai-pgvector',
    stackDomain: 'ai',
    category: 'Apps com IA',
    name: 'Next.js + Vercel AI SDK + PgVector',
    technologies: 'Next.js App Router, Vercel AI SDK v4+, PostgreSQL + pgvector, Drizzle ORM',
    advantages: 'Streaming de texto e Generative UI nativos, tool-calling tipado com Zod e banco relacional + vetorial unificado no Postgres',
    applicabilities: 'SaaS AI-Native, Copilots embarcados em produtos web, Chatbots corporativos com UI interativa e RAG transacional.',
    examples: 'Copilot financeiro que responde em streaming, renderiza gráficos React interativos on-the-fly e consulta embeddings + saldos SQL na mesma transação Postgres.',
    installation: '1. App: `npx create-next-app@latest ai-app`.\n2. AI SDK: `npm i ai @ai-sdk/openai @ai-sdk/react zod`.\n3. Banco Vetorial: `docker run -d -p 5432:5432 pgvector/pgvector:pg17`.\n4. Aponte para OpenAI, Gemini ou Ollama local via `createOpenAI({ baseURL })`.',
    management: 'Use `streamText` e `streamObject` no backend com validação Zod. Indexação HNSW no pgvector para buscas < 10ms em milhões de chunks.',
    terminalInfo: 'Habilitar extensão no Postgres: `CREATE EXTENSION IF NOT EXISTS vector;`. Criar índice HNSW: `CREATE INDEX ON docs USING hnsw (embedding vector_cosine_ops);`.',
    difficulty: 'Fácil',
    metrics: [
      { label: 'Velocidade Produto IA', value: 99 },
      { label: 'Streaming & UI', value: 100 },
      { label: 'Simplicidade Ops', value: 94 }
    ],
    commands: [
      { title: 'Instalar Vercel AI SDK', cmd: 'npm i ai @ai-sdk/openai zod' },
      { title: 'Subir Postgres + PgVector', cmd: 'docker run -d -p 5432:5432 -e POSTGRES_PASSWORD=pass pgvector/pgvector:pg17' }
    ],
    performance: {
      low: '80ms overhead API (conecta LLM externo/local)',
      mid: '25ms overhead + 12ms pgvector HNSW',
      high: '8ms overhead + 10.000+ streams concorrentes'
    },
    githubUrl: 'https://github.com/vercel/ai',
    downloadUrl: 'https://github.com/vercel/ai/releases',
    docsUrl: 'https://ai-sdk.dev/docs/introduction'
  },
  {
    id: 'fastapi-vllm-qdrant',
    stackDomain: 'ai',
    category: 'RAG & Vetores',
    name: 'FastAPI + vLLM + Qdrant + Redis',
    technologies: 'Python FastAPI, vLLM (PagedAttention), Qdrant (Rust Vector DB), BGE-Reranker, Redis',
    advantages: 'Vazão máxima em GPU via Continuous Batching, busca híbrida (densa + esparsa BM25) no Qdrant e reranking de alta precisão',
    applicabilities: 'Plataformas RAG corporativas de alta escala, Motores de busca semântica para milhões de documentos, Backends de IA privados.',
    examples: 'Sistema jurídico que indexa 5 milhões de acórdãos no Qdrant com filtros por comarca/ano, aplica reranker BGE e gera pareceres via vLLM em GPUs locais.',
    installation: '1. Qdrant: `docker run -p 6333:6333 qdrant/qdrant`.\n2. vLLM: `vllm serve Qwen/Qwen2.5-14B-Instruct --enable-prefix-caching`.\n3. API FastAPI: `pip install fastapi uvicorn qdrant-client openai`.\n4. Rodar backend assíncrono consumindo vLLM na porta 8000.',
    management: 'Monitore filas KV-Cache no vLLM via `/metrics` (Prometheus). Faça quantização escalar (int8) dos vetores no Qdrant para economizar até 75% de RAM.',
    terminalInfo: 'Health Qdrant: `curl localhost:6333/healthz`. Teste vLLM: `curl http://localhost:8000/v1/models`.',
    difficulty: 'Médio',
    metrics: [
      { label: 'Precisão RAG', value: 99 },
      { label: 'Throughput Inferência', value: 98 },
      { label: 'Escalabilidade', value: 97 }
    ],
    commands: [
      { title: 'Subir Qdrant Vector DB', cmd: 'docker run -d -p 6333:6333 -v ./qdrant_storage:/qdrant/storage qdrant/qdrant' },
      { title: 'Servir Modelo com vLLM', cmd: 'vllm serve Qwen/Qwen2.5-7B-Instruct --port 8000' }
    ],
    performance: {
      low: 'Requer GPU ≥ 8GB VRAM (ou API externa)',
      mid: '45–90 tok/s (RTX 4090 24GB + 14B Q4/FP8)',
      high: '300+ tok/s batch (H100 / Multi-GPU NVLink)'
    },
    githubUrl: 'https://github.com/vllm-project/vllm',
    downloadUrl: 'https://github.com/qdrant/qdrant/releases',
    docsUrl: 'https://docs.vllm.ai/'
  },
  {
    id: 'local-rag-ollama-stack',
    stackDomain: 'ai',
    category: 'Inferência & Serving',
    name: 'Ollama / llama.cpp + Open WebUI + SearXNG',
    technologies: 'Ollama ou llama.cpp server, Open WebUI / AnythingLLM, Chroma/Qdrant, SearXNG',
    advantages: '100% offline/air-gapped, privacidade absoluta sem telemetria externa, instalação em minutos via Docker Compose',
    applicabilities: 'Homelabs de IA privada, Escritórios de advocacia/saúde com dados sensíveis, Assistente pessoal com busca web anônima.',
    examples: 'Servidor local com RTX 3090 rodando Llama/Qwen + embeddings Nomic locais, lendo contratos PDF confidenciais e pesquisando na web via SearXNG sem enviar prompts à nuvem.',
    installation: '1. Instalar Ollama: `curl -fsSL https://ollama.com/install.sh | sh`.\n2. Baixar modelos: `ollama pull qwen2.5:14b && ollama pull nomic-embed-text`.\n3. Subir Open WebUI: `docker run -d -p 3000:8080 --gpus all -v open-webui:/app/backend/data ghcr.io/open-webui/open-webui:main`.',
    management: 'Configure `OLLAMA_FLASH_ATTENTION=1` e `OLLAMA_KV_CACHE_TYPE=q8_0` para dobrar o contexto suportado na mesma VRAM.',
    terminalInfo: 'Ver VRAM ocupada: `nvidia-smi` e `ollama ps`. Logs llama.cpp: `journalctl -u ollama -f`.',
    difficulty: 'Fácil',
    metrics: [
      { label: 'Privacidade / Air-Gap', value: 100 },
      { label: 'Facilidade Setup', value: 99 },
      { label: 'Custo Zero API', value: 100 }
    ],
    commands: [
      { title: 'Baixar LLM + Embed', cmd: 'ollama pull qwen2.5:14b && ollama pull nomic-embed-text' },
      { title: 'Subir Open WebUI', cmd: 'docker run -d -p 3000:8080 --add-host=host.docker.internal:host-gateway ghcr.io/open-webui/open-webui:main' }
    ],
    performance: {
      low: '8–15 tok/s (CPU / 16GB RAM - 7B Q4)',
      mid: '45–75 tok/s (12–24GB VRAM - 14B/32B Q4)',
      high: '110+ tok/s (Dual RTX 3090/4090 ou Mac M3/M4 Max)'
    },
    githubUrl: 'https://github.com/ollama/ollama',
    downloadUrl: 'https://ollama.com/download',
    docsUrl: 'https://docs.openwebui.com/'
  },
  {
    id: 'langgraph-mcp-postgres',
    stackDomain: 'ai',
    category: 'Agentes & MCP',
    name: 'LangGraph + MCP + PostgreSQL Checkpointer',
    technologies: 'LangGraph (Python/TS), Model Context Protocol (MCP), LangGraph PostgresSaver, FastAPI',
    advantages: 'Grafos cíclicos com memória persistente, Human-in-the-Loop (pausar e aprovar ações), ferramentas plugáveis via padrão MCP',
    applicabilities: 'Agentes autônomos de longa duração, Fluxos multi-agente corporativos, Automação de processos com aprovação humana.',
    examples: 'Agente de triagem de incidentes DevOps que lê logs via MCP, propõe correção, pausa aguardando clique de aprovação no Slack e executa o rollback com auditoria completa.',
    installation: '1. Pacotes: `pip install langgraph langchain-mcp-adapters langgraph-checkpoint-postgres`.\n2. Configurar servidores MCP (GitHub, Postgres, Filesystem).\n3. Conectar PostgresSaver para persistir `thread_id` entre reinicializações.',
    management: 'Inspecione o grafo passo a passo no LangGraph Studio e faça "time-travel" para re-executar nós que falharam.',
    terminalInfo: 'Subir CLI Studio: `langgraph dev`. Inspecionar checkpoints SQL: `SELECT thread_id, checkpoint_id FROM checkpoints;`.',
    difficulty: 'Médio',
    metrics: [
      { label: 'Controle de Estado', value: 100 },
      { label: 'Interoperabilidade MCP', value: 98 },
      { label: 'Confiabilidade Produção', value: 96 }
    ],
    commands: [
      { title: 'Instalar LangGraph + MCP', cmd: 'pip install langgraph langchain-mcp-adapters' },
      { title: 'Iniciar LangGraph Dev', cmd: 'langgraph dev' }
    ],
    performance: {
      low: '20ms overhead por nó do grafo',
      mid: '10ms overhead + persistência Postgres',
      high: 'Escala horizontalmente com workers stateless'
    },
    githubUrl: 'https://github.com/langchain-ai/langgraph',
    downloadUrl: 'https://github.com/langchain-ai/langgraph/releases',
    docsUrl: 'https://langchain-ai.github.io/langgraph/'
  },
  {
    id: 'pydantic-ai-logfire',
    stackDomain: 'ai',
    category: 'Agentes & MCP',
    name: 'Pydantic AI + FastAPI + MCP + OpenTelemetry',
    technologies: 'Pydantic AI, FastAPI, Pydantic Logfire / Langfuse, MCP Python SDK',
    advantages: 'Tipagem estrita garantida na saída estruturada do LLM, injeção de dependências limpa e auto-correção de schemas inválidos',
    applicabilities: 'Backends Python enterprise que exigem saídas JSON 100% confiáveis, Extração de dados estruturados, Agentes determinísticos.',
    examples: 'Pipeline de extração de notas fiscais que obriga o modelo a retornar exatamente o schema Pydantic tipado, validando CNPJ e valores com retry automático.',
    installation: '1. Instalar: `pip install pydantic-ai fastapi uvicorn logfire`.\n2. Definir `Agent(model, output_type=MinhaClassePydantic)`.\n3. Conectar ferramentas com `@agent.tool` ou `MCPServerStdio`.',
    management: 'Exportação nativa OTLP para Grafana Tempo, Jaeger, Langfuse ou Pydantic Logfire com visualização de tokens e latência por tool.',
    terminalInfo: 'Testes determinísticos sem gastar API: usar `TestModel` do próprio `pydantic_ai.models.test` no Pytest.',
    difficulty: 'Fácil',
    metrics: [
      { label: 'Confiabilidade Schema', value: 100 },
      { label: 'DX Python', value: 99 },
      { label: 'Observabilidade', value: 96 }
    ],
    commands: [
      { title: 'Instalar Pydantic AI', cmd: 'pip install "pydantic-ai[examples]"' },
      { title: 'Rodar Testes Unitários', cmd: 'pytest tests/' }
    ],
    performance: {
      low: '5ms validação Pydantic v2 (Rust core)',
      mid: '2ms validação + streaming assíncrono',
      high: '10.000+ validações/s com asyncio'
    },
    githubUrl: 'https://github.com/pydantic/pydantic-ai',
    downloadUrl: 'https://github.com/pydantic/pydantic-ai/releases',
    docsUrl: 'https://ai.pydantic.dev/'
  },
  {
    id: 'mastra-ts-agents',
    stackDomain: 'ai',
    category: 'Agentes & MCP',
    name: 'Mastra + TypeScript + LibSQL / PgVector',
    technologies: 'Mastra Framework, TypeScript, Vercel AI SDK, LibSQL/PgVector, MCP',
    advantages: 'Framework agêntico completo em TypeScript com Workflows duráveis, Memória semântica, RAG e Playground visual local integrado',
    applicabilities: 'Times JS/TS construindo workflows de IA, Aplicações Next.js/Node que precisam de agentes sem migrar para Python.',
    examples: 'Plataforma de onboarding de clientes onde workflows Mastra pesquisam dados da empresa, consultam RAG interno e enviam resumo estruturado.',
    installation: '1. Bootstrap: `npx create-mastra@latest`.\n2. Definir agentes e tools em `src/mastra/`.\n3. Subir playground local: `npm run dev`.',
    management: 'Inclui suíte de Evals integrada para medir alucinação, fidelidade e relevância a cada commit.',
    terminalInfo: 'Playground local em `http://localhost:4111` com traços de execução em tempo real.',
    difficulty: 'Fácil',
    metrics: [
      { label: 'Ecossistema TypeScript', value: 98 },
      { label: 'Workflows + Evals', value: 95 },
      { label: 'Velocidade Entrega', value: 96 }
    ],
    commands: [
      { title: 'Criar Projeto Mastra', cmd: 'npx create-mastra@latest' },
      { title: 'Abrir Playground', cmd: 'npm run dev' }
    ],
    performance: {
      low: '30ms startup Node/Bun',
      mid: '10ms overhead por passo de workflow',
      high: 'Deploy serverless ou container Node/Bun'
    },
    githubUrl: 'https://github.com/mastra-ai/mastra',
    downloadUrl: 'https://github.com/mastra-ai/mastra/releases',
    docsUrl: 'https://mastra.ai/docs'
  },
  {
    id: 'unsloth-axolotl-finetune',
    stackDomain: 'ai',
    category: 'Fine-Tuning & Treino',
    name: 'Unsloth + Axolotl + llama.cpp (GGUF)',
    technologies: 'Unsloth, Axolotl, Hugging Face TRL (SFT/DPO/GRPO), PyTorch, llama.cpp',
    advantages: 'Treino LoRA/QLoRA 2x–5x mais rápido usando até 70% menos VRAM em GPUs domésticas, com exportação em 1 clique para GGUF/Ollama',
    applicabilities: 'Especialização de modelos open-weights em domínios específicos (jurídico, médico, código interno), RL/GRPO para raciocínio.',
    examples: 'Fine-tuning do Qwen 2.5 14B em uma única RTX 4090 (24GB) com 50k pares pergunta-resposta técnicos e exportação direta para Q4_K_M rodando no Ollama.',
    installation: '1. Ambiente: `pip install unsloth` (ou Docker oficial Axolotl).\n2. Preparar dataset JSONL/ShareGPT.\n3. Treinar com `SFTTrainer` ou `GRPOTrainer`.\n4. Exportar: `model.save_pretrained_gguf("modelo", tokenizer, quantization_method="q4_k_m")`.',
    management: 'Use gradient checkpointing `"unsloth"` para caber contextos longos em 12–24GB VRAM. Monitore loss e grad_norm via Weights & Biases ou TensorBoard local.',
    terminalInfo: 'Converter/quantizar manual: `./llama-quantize model-f16.gguf model-q4_k_m.gguf Q4_K_M`. Monitorar GPU: `watch -n 1 nvidia-smi`.',
    difficulty: 'Médio',
    metrics: [
      { label: 'Economia de VRAM', value: 99 },
      { label: 'Velocidade Treino', value: 98 },
      { label: 'Qualidade Domínio', value: 97 }
    ],
    commands: [
      { title: 'Instalar Unsloth', cmd: 'pip install unsloth' },
      { title: 'Treinar com Axolotl', cmd: 'accelerate launch -m axolotl.cli.train config.yml' }
    ],
    performance: {
      low: '8GB–12GB VRAM: Fine-tune 3B–8B QLoRA',
      mid: '24GB VRAM (RTX 3090/4090): 14B–32B QLoRA',
      high: '80GB+ (A100/H100 / Multi-GPU): 70B Full/LoRA'
    },
    githubUrl: 'https://github.com/unslothai/unsloth',
    downloadUrl: 'https://github.com/axolotl-ai-cloud/axolotl/releases',
    docsUrl: 'https://docs.unsloth.ai/'
  },
  {
    id: 'haystack-hybrid-rag',
    stackDomain: 'ai',
    category: 'RAG & Vetores',
    name: 'Haystack + Qdrant/OpenSearch + Ragas',
    technologies: 'deepset Haystack 2.x, Qdrant / OpenSearch, Docling / Unstructured, Ragas Evals',
    advantages: 'Arquitetura explícita de pipelines RAG com parsing avançado de PDFs/tabelas (Docling), busca híbrida e avaliação contínua no CI',
    applicabilities: 'Motores de busca empresarial, Portais de documentação técnica, Sistemas de Q&A auditáveis com citação de fontes.',
    examples: 'Base de conhecimento industrial de engenharia que extrai tabelas complexas de manuais PDF via Docling e garante >92% de fidelidade medida pelo Ragas.',
    installation: '1. Instalar: `pip install haystack-ai qdrant-haystack docling ragas`.\n2. Construir pipeline de indexação (`DocumentSplitter`, `Embedder`, `DocumentWriter`).\n3. Construir pipeline de query (`HybridRetriever` + `TransformersCrossEncoderReranker`).',
    management: 'Pipelines são serializáveis em YAML, facilitando versionamento Git e deploy como API REST via Hayhooks.',
    terminalInfo: 'Servir pipeline YAML via API: `hayhooks run --pipelines-dir ./pipelines`.',
    difficulty: 'Médio',
    metrics: [
      { label: 'Modularidade Pipeline', value: 98 },
      { label: 'Qualidade Parsing PDF', value: 96 },
      { label: 'Avaliação Contínua', value: 95 }
    ],
    commands: [
      { title: 'Instalar Haystack + Docling', cmd: 'pip install haystack-ai qdrant-haystack docling' },
      { title: 'Subir API Hayhooks', cmd: 'hayhooks run' }
    ],
    performance: {
      low: 'Ingestão CPU + Embeddings locais/API',
      mid: '500 páginas PDF/min com GPU para Docling/Embed',
      high: 'Milhões de chunks com shards OpenSearch/Qdrant'
    },
    githubUrl: 'https://github.com/deepset-ai/haystack',
    downloadUrl: 'https://github.com/deepset-ai/haystack/releases',
    docsUrl: 'https://docs.haystack.deepset.ai/'
  },
  {
    id: 'litellm-langfuse-llmops',
    stackDomain: 'ai',
    category: 'LLMOps & Voz/Mídia',
    name: 'LiteLLM Proxy + Langfuse + Presidio Guardrails',
    technologies: 'LiteLLM Gateway, Langfuse (Self-Hosted), ClickHouse, Postgres, Microsoft Presidio',
    advantages: 'Gateway único OpenAI-compatible para 100+ LLMs (locais e nuvem), fallback automático, rate limiting por equipe, mascaramento PII e tracing completo',
    applicabilities: 'Governança de IA corporativa, Controle de orçamento e cotas multi-usuário, Auditoria e evals de prompts em produção.',
    examples: 'Empresa centraliza acesso de 200 devs ao Ollama interno, vLLM e APIs externas via LiteLLM com mascaramento de CPF/chaves e dashboards de custo no Langfuse.',
    installation: '1. Langfuse: `git clone https://github.com/langfuse/langfuse.git && docker compose up -d`.\n2. LiteLLM: `pip install "litellm[proxy]"`.\n3. Configurar `config.yaml` com fallbacks e callback `success_callback: ["langfuse"]`.',
    management: 'Use Redis como cache semântico no LiteLLM para responder prompts repetidos em < 5ms a custo zero.',
    terminalInfo: 'Rodar gateway: `litellm --config config.yaml --port 4000`. Ver saúde: `curl localhost:4000/health`.',
    difficulty: 'Médio',
    metrics: [
      { label: 'Governança & Segurança', value: 100 },
      { label: 'Observabilidade LLMOps', value: 100 },
      { label: 'Resiliência Multi-Model', value: 98 }
    ],
    commands: [
      { title: 'Subir Langfuse Stack', cmd: 'docker compose up -d' },
      { title: 'Iniciar LiteLLM Proxy', cmd: 'litellm --config config.yaml --port 4000' }
    ],
    performance: {
      low: '4GB RAM (LiteLLM + Postgres)',
      mid: '8–16GB RAM (Langfuse v3 + ClickHouse + Redis)',
      high: 'Cluster HA gerenciando dezenas de milhões de reqs/mês'
    },
    githubUrl: 'https://github.com/BerriAI/litellm',
    downloadUrl: 'https://github.com/langfuse/langfuse/releases',
    docsUrl: 'https://docs.litellm.ai/'
  },
  {
    id: 'ray-sglang-k8s-serving',
    stackDomain: 'ai',
    category: 'Inferência & Serving',
    name: 'SGLang / vLLM + Ray Serve + Kubernetes',
    technologies: 'SGLang (RadixAttention) ou vLLM, Ray Serve, KubeRay, Prometheus/Grafana',
    advantages: 'Cache compartilhado de prefixos (RadixAttention) reduz latência em até 5x para agentes multi-turn e JSON estruturado ultra-rápido',
    applicabilities: 'Clusters de inferência GPU distribuídos (modelos 70B–405B), Plataformas multi-tenant de IA, Serving de alto volume.',
    examples: 'Cluster com 4x L40S/A100 servindo Qwen 72B com Tensor Parallelism = 4 e autoscaling dinâmico conforme a fila de tokens.',
    installation: '1. SGLang: `pip install "sglang[all]"`.\n2. Launch single node multi-GPU: `python -m sglang.launch_server --model-path Qwen/Qwen2.5-72B-Instruct --tp 4`.\n3. Em cluster, orquestre réplicas via KubeRay + Ray Serve LLM.',
    management: 'Use Tensor Parallelism (`--tp`) intra-node via NVLink/PCIe e autoscaling baseado em métricas KV-cache usage.',
    terminalInfo: 'Dashboard Ray: `http://localhost:8265`. Métricas GPU: `dcgm-exporter` + Grafana.',
    difficulty: 'Difícil',
    metrics: [
      { label: 'Vazão Multi-GPU', value: 100 },
      { label: 'Prefix Cache Speedup', value: 99 },
      { label: 'Alta Disponibilidade', value: 97 }
    ],
    commands: [
      { title: 'Subir Servidor SGLang', cmd: 'python -m sglang.launch_server --model-path Qwen/Qwen2.5-7B-Instruct --port 30000' },
      { title: 'Status Cluster Ray', cmd: 'ray status' }
    ],
    performance: {
      low: 'Não recomendado para GPU < 16GB',
      mid: '1x A100/4090: 80–140 tok/s com RadixAttention',
      high: 'Multi-Node H100/B200: 1.000+ tok/s agregados'
    },
    githubUrl: 'https://github.com/sgl-project/sglang',
    downloadUrl: 'https://github.com/sgl-project/sglang/releases',
    docsUrl: 'https://docs.sglang.ai/'
  },
  {
    id: 'livekit-voice-agents',
    stackDomain: 'ai',
    category: 'LLMOps & Voz/Mídia',
    name: 'LiveKit Agents + Whisper + Kokoro TTS',
    technologies: 'LiveKit WebRTC Server, LiveKit Agents (Python/Node), Faster-Whisper (STT), Kokoro/Piper (TTS), Silero VAD',
    advantages: 'Conversa por voz em tempo real (< 450ms ponta a ponta) com detecção de interrupção (barge-in) via WebRTC self-hosted',
    applicabilities: 'Atendimento telefônico/SIP com IA, Tutores de idiomas por voz, Assistentes hands-free multimodais.',
    examples: 'Central de suporte por voz self-hosted que transcreve fala em tempo real com Whisper local, consulta CRM via MCP e responde com voz natural Kokoro TTS.',
    installation: '1. Server WebRTC: `docker run -p 7880:7880 livekit/livekit-server --dev`.\n2. Agent SDK: `pip install livekit-agents livekit-plugins-silero livekit-plugins-openai`.\n3. Rodar worker: `python agent.py dev`.',
    management: 'Use Silero VAD para cortar silêncio antes de enviar áudio ao STT, economizando até 60% de compute e evitando alucinações no Whisper.',
    terminalInfo: 'Playground WebRTC LiveKit CLI: `lk room list`. Teste microfone direto no Agents Playground.',
    difficulty: 'Médio',
    metrics: [
      { label: 'Latência Voz (WebRTC)', value: 98 },
      { label: 'Controle Interrupções', value: 97 },
      { label: 'Self-Hosted Ready', value: 96 }
    ],
    commands: [
      { title: 'Subir LiveKit Local', cmd: 'docker run --rm -p 7880:7880 livekit/livekit-server --dev' },
      { title: 'Iniciar Agente Voz', cmd: 'python agent.py dev' }
    ],
    performance: {
      low: '800ms latência usando APIs STT/TTS em nuvem',
      mid: '450ms latência (Whisper Small + Kokoro local em RTX 3060)',
      high: '< 300ms latência (GPU dedicada + WebRTC Edge)'
    },
    githubUrl: 'https://github.com/livekit/agents',
    downloadUrl: 'https://github.com/livekit/livekit/releases',
    docsUrl: 'https://docs.livekit.io/agents/'
  },
  {
    id: 'comfyui-headless-api',
    stackDomain: 'ai',
    category: 'LLMOps & Voz/Mídia',
    name: 'ComfyUI Headless + FastAPI + Redis/MinIO',
    technologies: 'ComfyUI (API mode), FastAPI, Redis/BullMQ, MinIO (S3 local), Flux / Wan2.1',
    advantages: 'Transforma workflows visuais de geração de imagem, vídeo e áudio em microsserviços assíncronos reprodutíveis por JSON',
    applicabilities: 'Estúdios criativos SaaS, Geração automatizada de criativos de e-commerce, Pipelines de vídeo/visão computacional.',
    examples: 'API interna de marketing onde o time envia foto do produto e um workflow ComfyUI + Flux remove fundo, cria cenário fotorrealista e salva no MinIO.',
    installation: '1. Clonar ComfyUI e baixar pesos Flux/Wan2.1 em `models/`.\n2. Iniciar headless: `python main.py --listen 0.0.0.0 --port 8188`.\n3. FastAPI envia JSON do workflow para `/prompt` e ouve progresso via WebSocket `/ws`.',
    management: 'Use fila Redis para serializar jobs por GPU (evita OOM paralelo) e limpe cache VRAM com `--lowvram` ou `--novram` quando necessário.',
    terminalInfo: 'Fila atual: `curl localhost:8188/queue`. GPU monitor: `nvtop`.',
    difficulty: 'Médio',
    metrics: [
      { label: 'Controle Visual Workflows', value: 100 },
      { label: 'Qualidade Imagem/Vídeo', value: 99 },
      { label: 'Reprodutibilidade JSON', value: 97 }
    ],
    commands: [
      { title: 'Iniciar ComfyUI API', cmd: 'python main.py --listen 0.0.0.0 --port 8188' },
      { title: 'Subir Storage MinIO', cmd: 'docker run -p 9000:9000 -p 9001:9001 quay.io/minio/minio server /data --console-address ":9001"' }
    ],
    performance: {
      low: '8GB VRAM: SDXL / Flux Schnell FP8 (10–20s/img)',
      mid: '16–24GB VRAM: Flux Dev + ControlNet (4–8s/img)',
      high: '48–80GB VRAM: Vídeo Wan2.1 + batch paralelo'
    },
    githubUrl: 'https://github.com/comfyanonymous/ComfyUI',
    downloadUrl: 'https://github.com/comfyanonymous/ComfyUI/releases',
    docsUrl: 'https://docs.comfy.org/'
  }
];

export const ALL_DEV_STACKS: DevStack[] = [
  ...DEV_STACKS.map(s => ({ ...s, stackDomain: (s.stackDomain || 'dev') as DevStackDomain })),
  ...MODERN_ALTERNATIVES.map(s => ({ ...s, stackDomain: (s.stackDomain || 'dev') as DevStackDomain })),
  ...AI_DEV_STACKS
];

export interface Recommendation {
  type: string;
  stack: string;
  stackId?: string;
  example: string;
  metrics: { label: string; value: string }[];
}

export const RECOMMENDATIONS: Recommendation[] = [
  {
    type: 'Startup / MVP Web Rápido',
    stack: 'Next.js Full-Stack (App Router + Tailwind + Prisma)',
    stackId: 'nextjs-fullstack',
    example: 'Lançamento de SaaS de agendamento ou catálogo B2B em poucas semanas com SSR, Server Actions, auth e painel administrativo integrado.',
    metrics: [
      { label: 'Time-to-Market', value: '98/100' },
      { label: 'Custo Dev', value: 'Baixo' },
      { label: 'Escalabilidade', value: 'Alta' }
    ]
  },
  {
    type: 'SaaS B2B Type-Safe End-to-End',
    stack: 'T3 Stack (Next.js + tRPC + Drizzle + Zod)',
    stackId: 't3-trpc-fullstack',
    example: 'Plataforma multi-tenant de gestão com contratos Zod compartilhados e autocomplete imediato entre backend e frontend.',
    metrics: [
      { label: 'Type-Safety', value: '100% E2E' },
      { label: 'Produtividade TS', value: '99/100' },
      { label: 'Refatoração', value: 'Instantânea' }
    ]
  },
  {
    type: 'APIs Ultra-Rápidas & BFF TypeScript',
    stack: 'Bun + ElysiaJS + Drizzle + PostgreSQL',
    stackId: 'bun-elysia-drizzle',
    example: 'Backend financeiro ou gateway WebSocket com Eden Treaty tipado e compilação para binário executável único.',
    metrics: [
      { label: 'Throughput', value: '65.000+ req/s' },
      { label: 'Latência', value: '< 3ms' },
      { label: 'Cold Start', value: 'Quase Zero' }
    ]
  },
  {
    type: 'Edge Global & Baixo Custo Multi-Região',
    stack: 'Hono + Drizzle + Cloudflare D1 / Turso',
    stackId: 'hono-edge-d1',
    example: 'Encurtador, auth gateway ou analytics distribuído em 300+ PoPs globais com SQLite replicado na borda e bundle < 14KB.',
    metrics: [
      { label: 'Bundle Size', value: '< 14 KB' },
      { label: 'Latência Edge', value: '1.5–12ms' },
      { label: 'Portabilidade', value: 'Workers/Bun/Node' }
    ]
  },
  {
    type: 'Portal SEO, Documentação & E-Commerce Headless',
    stack: 'Astro 5 Islands + React/Svelte + Turso',
    stackId: 'astro-islands-turso',
    example: 'Marketplace com páginas estáticas cacheadas no CDN (zero JS por padrão) e apenas carrinho/checkout hidratados via Server Islands.',
    metrics: [
      { label: 'Lighthouse / SEO', value: '100/100' },
      { label: 'TTFB', value: '2–8ms' },
      { label: 'Hidratação', value: 'Seletiva' }
    ]
  },
  {
    type: 'Indie Hacker / Setup Zero Servidor',
    stack: 'SvelteKit + Supabase (Auth, RLS & Storage)',
    stackId: 'sveltekit-supabase',
    example: 'Aplicativo colaborativo ou painel de votação com login pronto, Postgres protegido por Row Level Security e realtime nativo.',
    metrics: [
      { label: 'Setup Inicial', value: '100/100' },
      { label: 'Custo Ops', value: 'Mínimo' },
      { label: 'Bundle UI', value: 'Ultraleve' }
    ]
  },
  {
    type: 'SaaS Bootstrapped / Zero Complexidade SPA',
    stack: 'Laravel + Inertia.js (ou Rails + Hotwire / Django + HTMX)',
    stackId: 'laravel-vue',
    example: 'Plataforma de assinaturas, CRM ou painel de homelab entregue por time enxuto sem gerenciar APIs REST duplicadas.',
    metrics: [
      { label: 'Velocidade Entrega', value: '98–100/100' },
      { label: 'Auth & Filas', value: 'Nativas' },
      { label: 'Manutenção', value: 'Baixíssima' }
    ]
  },
  {
    type: 'Backend de Dados, Ciência & APIs Python',
    stack: 'FastAPI + React/Next.js + PostgreSQL',
    stackId: 'fastapi-react',
    example: 'Plataforma de análise assíncrona de arquivos e feeds com Swagger automático, Celery/Redis e streaming SSE para dashboard React.',
    metrics: [
      { label: 'Vazão Python', value: '8.000+ req/s' },
      { label: 'Docs API', value: 'OpenAPI Auto' },
      { label: 'Integração ML', value: 'Nativa' }
    ]
  },
  {
    type: 'App Mobile Offline-First & Mídia',
    stack: 'Expo (React Native) + PowerSync / Flutter',
    stackId: 'expo-react-native-supabase',
    example: 'App de inspeção em campo sem internet com SQLite local ou editor de vídeo social a 120 FPS com OTA updates.',
    metrics: [
      { label: 'FPS', value: '60–120 FPS' },
      { label: 'Offline Sync', value: 'SQLite Local' },
      { label: 'Codebase', value: 'iOS + Android' }
    ]
  },
  {
    type: 'Tempo Real Massivo, IoT & WebSockets',
    stack: 'Elixir Phoenix + LiveView (ou MERN)',
    stackId: 'phoenix-liveview',
    example: 'Rastreamento GPS simultâneo de 10.000+ dispositivos, chats corporativos e dashboards ao vivo com uso mínimo de RAM.',
    metrics: [
      { label: 'Concorrência WS', value: '50.000+ req/s' },
      { label: 'Latência', value: '< 3ms' },
      { label: 'Erlang VM', value: 'Fault-Tolerant' }
    ]
  },
  {
    type: 'Enterprise Corporativo, Fintech & Compliance',
    stack: 'Spring Boot + Angular / NestJS / ASP.NET Core',
    stackId: 'springboot-angular',
    example: 'Sistema bancário, ERP hospitalar ou varejo nacional exigindo auditoria rigorosa, DI estruturada e tipagem forte para grandes times.',
    metrics: [
      { label: 'Segurança', value: '100/100' },
      { label: 'Governança', value: 'Enterprise' },
      { label: 'Escala Cluster', value: '15.000+ req/s' }
    ]
  },
  {
    type: 'Homelab / VPS 1GB Enxuta & Binário Único',
    stack: 'Go + Templ + HTMX + SQLite WAL (Litestream) / Rust Axum',
    stackId: 'go-templ-htmx-sqlite',
    example: 'CRM ou painel interno rodando em binário de ~15MB sem node_modules, com replicação contínua do SQLite direto para S3/MinIO.',
    metrics: [
      { label: 'Consumo RAM', value: '< 30 MB' },
      { label: 'Deploy', value: 'Binário Único' },
      { label: 'Backup S3', value: 'Tempo Real' }
    ]
  },
  {
    type: 'App Desktop Nativo Seguro & Offline',
    stack: 'Tauri + Rust + React/Svelte',
    stackId: 'tauri-react',
    example: 'Cliente desktop de sincronização criptografada de pastas locais consumindo ~8MB de RAM vs centenas de MB do Electron.',
    metrics: [
      { label: 'RAM Desktop', value: '~5–10 MB' },
      { label: 'Startup', value: '0.1–0.5s' },
      { label: 'Acesso SO', value: 'Rust Seguro' }
    ]
  }
];

export const AI_RECOMMENDATIONS: Recommendation[] = [
  {
    type: 'RAG Privado 100% Local (Homelab / Empresa)',
    stack: 'Ollama / llama.cpp + Open WebUI + SearXNG',
    stackId: 'local-rag-ollama-stack',
    example: 'Portal interno para ler contratos PDF confidenciais e pesquisar via SearXNG em GPU local sem enviar um único byte à nuvem.',
    metrics: [
      { label: 'Privacidade', value: '100% Air-Gap' },
      { label: 'Custo API', value: 'Zero' },
      { label: 'Setup', value: '< 15 min' }
    ]
  },
  {
    type: 'Produto SaaS Web com Streaming & Generative UI',
    stack: 'Next.js + Vercel AI SDK + PgVector',
    stackId: 'vercel-ai-pgvector',
    example: 'Copilot financeiro em produção renderizando componentes React em streaming e consultando embeddings + SQL na mesma transação Postgres.',
    metrics: [
      { label: 'Time-to-Market', value: '99/100' },
      { label: 'Type-Safety', value: 'Total (Zod)' },
      { label: 'Busca HNSW', value: '< 12ms' }
    ]
  },
  {
    type: 'Agentes Autônomos Stateful & Human-in-the-Loop',
    stack: 'LangGraph + MCP + PostgreSQL Checkpointer',
    stackId: 'langgraph-mcp-postgres',
    example: 'Agente de operações multi-etapa que consulta sistemas via MCP, pausa aguardando aprovação humana e retoma do último checkpoint SQL.',
    metrics: [
      { label: 'Estado', value: 'Checkpoints SQL' },
      { label: 'Padrão Tools', value: 'MCP Universal' },
      { label: 'Auditoria', value: 'Time-Travel' }
    ]
  },
  {
    type: 'Backends Python Tipados & Extração JSON Confiável',
    stack: 'Pydantic AI + FastAPI + MCP + OpenTelemetry',
    stackId: 'pydantic-ai-logfire',
    example: 'Pipeline de extração de notas fiscais com validação estrita em Pydantic v2, retry automático de schema e tracing OTLP.',
    metrics: [
      { label: 'Schema JSON', value: '100% Validado' },
      { label: 'Validação Rust', value: '2–5ms' },
      { label: 'Observabilidade', value: 'OTel Nativo' }
    ]
  },
  {
    type: 'Workflows Agênticos Full-Stack em TypeScript',
    stack: 'Mastra + TypeScript + LibSQL / PgVector',
    stackId: 'mastra-ts-agents',
    example: 'Time Next.js/Node criando workflows duráveis, memória semântica, RAG e evals automatizados no Playground local sem migrar para Python.',
    metrics: [
      { label: 'Stack Unificada', value: '100% TS' },
      { label: 'Evals', value: 'Integrados' },
      { label: 'Playground', value: 'Local :4111' }
    ]
  },
  {
    type: 'RAG Corporativo em Escala & Parsing PDF Complexo',
    stack: 'FastAPI + vLLM + Qdrant (ou Haystack + Docling + Ragas)',
    stackId: 'fastapi-vllm-qdrant',
    example: 'Motor de busca jurídica/engenharia indexando milhões de chunks com busca híbrida BM25+vetorial, Cross-Encoder Reranker e métricas Ragas.',
    metrics: [
      { label: 'Precisão RAG', value: '99/100' },
      { label: 'Busca Híbrida', value: 'Densa + BM25' },
      { label: 'Escala', value: 'Milhões Docs' }
    ]
  },
  {
    type: 'Especialização de Modelos (Fine-Tuning QLoRA / GRPO)',
    stack: 'Unsloth + Axolotl + llama.cpp (GGUF)',
    stackId: 'unsloth-axolotl-finetune',
    example: 'Treinar Qwen 2.5 14B com dados internos em uma única RTX 4090 (24GB) economizando 70% de VRAM e exportando direto para GGUF.',
    metrics: [
      { label: 'Economia VRAM', value: '-70%' },
      { label: 'Velocidade', value: '2x–5x Faster' },
      { label: 'Export', value: 'GGUF 1-Clique' }
    ]
  },
  {
    type: 'Cluster Multi-GPU & Alto Volume de Tokens',
    stack: 'SGLang (RadixAttention) / vLLM + Ray Serve + K8s',
    stackId: 'ray-sglang-k8s-serving',
    example: 'Cluster multi-GPU servindo modelos 70B+ com Tensor Parallelism, reuso de KV-Cache para agentes multi-turn e autoscaling KubeRay.',
    metrics: [
      { label: 'Prefix Cache', value: 'Até 5x Speedup' },
      { label: 'Vazão Cluster', value: '1.000+ tok/s' },
      { label: 'Alta Disp.', value: 'KubeRay HA' }
    ]
  },
  {
    type: 'Governança Multi-LLM, Cache Semântico & Guardrails',
    stack: 'LiteLLM Proxy + Langfuse + Microsoft Presidio',
    stackId: 'litellm-langfuse-llmops',
    example: 'Gateway corporativo unificado para Ollama, vLLM e APIs externas com cotas por equipe, mascaramento PII de CPF/chaves e tracing de custos.',
    metrics: [
      { label: 'Fallbacks', value: '100+ LLMs' },
      { label: 'Segurança PII', value: 'Presidio' },
      { label: 'Tracing', value: 'Langfuse OTel' }
    ]
  },
  {
    type: 'Assistentes de Voz Tempo Real & Pipelines de Mídia',
    stack: 'LiveKit Agents + Whisper/Kokoro (ou ComfyUI Headless)',
    stackId: 'livekit-voice-agents',
    example: 'Atendimento WebRTC/SIP com interrupção natural (< 450ms) ou estúdio assíncrono Flux/Wan2.1 headless via fila Redis + MinIO.',
    metrics: [
      { label: 'Latência Voz', value: '< 300–450ms' },
      { label: 'Controle', value: 'VAD + Barge-in' },
      { label: 'Mídia API', value: 'JSON Queue' }
    ]
  }
];

export const IMPORTANT_TIPS = [
  'Sempre use um backend intermediário (não exponha tokens OAuth ou chaves privadas no frontend).',
  'Armazene refresh tokens com segurança (banco criptografado) e nunca comite `.env` no repositório.',
  'Combine bancos relacionais (PostgreSQL + Drizzle/Prisma) com storage S3/MinIO ou Drive para metadados rápidos.',
  'Para aplicações modernas de alta performance em TypeScript, avalie Bun + Elysia/Hono antes de adotar stacks legadas pesadas.',
  'Adote healthchecks (`/api/health`), migrations versionadas e backups automáticos antes do primeiro deploy.'
];

export const AI_IMPORTANT_TIPS = [
  'Comece com PgVector se você já usa PostgreSQL; só migre para Qdrant/Milvus dedicado quando passar de milhões de vetores ou precisar de busca híbrida pesada.',
  'Implemente o padrão MCP (Model Context Protocol) para suas ferramentas: você escreve a integração uma única vez e a reutiliza em agentes, IDEs e UIs.',
  'Nunca coloque um agente em produção sem tracing (Langfuse / OpenTelemetry) e limites estritos de iterações (max_steps) e orçamento.',
  'Para RAG em produção, busca vetorial pura raramente basta: combine busca lexical (BM25) + vetorial + Cross-Encoder Reranker (BGE-Reranker).',
  'Em inferência local (Ollama/llama.cpp/vLLM), habilite Flash Attention e KV-Cache Q8_0 para dobrar o contexto suportado sem estourar a VRAM.'
];
