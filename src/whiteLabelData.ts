import { Platform, VideoLink } from './types';

export type WhiteLabelCategoryKey =
  | 'all'
  | 'cms'
  | 'crm'
  | 'bot'
  | 'api'
  | 'framework'
  | 'workflow'
  | 'livechat'
  | 'hostfrontend'
  | 'search'
  | 'backend'
  | 'database'
  | 'analytics';

export interface WhiteLabelMeta {
  category: WhiteLabelCategoryKey;
  subCategoryLabel: string;
  whiteLabelFeature: string;
  licenseType: string;
  multiTenancy: string;
  integrationStack: string;
}

export const WHITE_LABEL_CATEGORIES_CONFIG: {
  key: WhiteLabelCategoryKey;
  label: string;
  description: string;
}[] = [
  {
    key: 'all',
    label: 'Todos os White Labels',
    description: 'Catálogo unificado com 68 plataformas de código aberto e auto-hospedadas prontas para personalização de marca, agentes autônomos e revenda corporativa.',
  },
  {
    key: 'cms',
    label: 'CMS & Conteúdo',
    description: 'Headless CMS modernos, plataformas de publicação e gerenciadores de conteúdo desacoplados (Ghost, Strapi, Directus, Payload CMS, KeystoneJS, TypeCMS, Publii).',
  },
  {
    key: 'crm',
    label: 'CRM & Vendas',
    description: 'Sistemas de gestão de relacionamento com clientes, automação de pipelines de vendas e CRMs agentic-first (Twenty, Relaticle, Comp AI CRM, EspoCRM, SuiteCRM, Odoo, ERPNext, Vtiger, Monica).',
  },
  {
    key: 'bot',
    label: 'Bots & Agentes',
    description: 'Construtores visuais de chatbots, agentes de conversação com LLMs e pipelines de RAG e MCP (Typebot, Botpress, Flowise, Langflow, Dify, Voiceflow-OSS, CrewAI Studio).',
  },
  {
    key: 'api',
    label: 'APIs & Gateways',
    description: 'Gateways de API, mensageria de WhatsApp multi-instância e camadas GraphQL instantâneas (Evolution API, Whaticket, Venom Bot, Kong, Hasura, Baileys, WPPConnect).',
  },
  {
    key: 'framework',
    label: 'Frameworks Low-Code',
    description: 'Plataformas de desenvolvimento acelerado para construir portais internos e ferramentas empresariais (Appsmith, ToolJet, Budibase, Refine, ILLA Cloud, NocoBase).',
  },
  {
    key: 'workflow',
    label: 'Automatizadores de Fluxo',
    description: 'Orquestradores visuais de automação, fluxos baseados em eventos e pipelines de código aberto (n8n, Activepieces, Windmill, Node-RED, Huginn).',
  },
  {
    key: 'livechat',
    label: 'Chat Embeddável',
    description: 'Widgets de chat ao vivo embeddáveis para sites e caixas de entrada omnichannel (Chatwoot, Papercups, Chaskiq, Live Helper Chat, Rocket.Chat).',
  },
  {
    key: 'hostfrontend',
    label: 'Frontends para Hosts',
    description: 'Dashboards elegantes de homelab e painéis visuais para monitorar containers e serviços (Homarr, Homepage, Dashy, Flame, Glance).',
  },
  {
    key: 'search',
    label: 'Busca Ultra Rápida',
    description: 'Motores de busca instantâneos, tolerantes a erros ortográficos e agregadores de busca privada (Meilisearch, Typesense, SearXNG, Quickwit, ZincSearch).',
  },
  {
    key: 'backend',
    label: 'Backends (BaaS)',
    description: 'Plataformas completas de backend com banco, autenticação, storage e websockets alternativas ao Firebase (Supabase, PocketBase, Appwrite, Nhost, SurrealDB).',
  },
  {
    key: 'database',
    label: 'Bancos de Dados',
    description: 'Bancos in-memory ultrarrápidos, analíticos OLAP colunares, vetoriais e relacionais robustos (Dragonfly, ClickHouse, PostgreSQL+pgAdmin, Qdrant, Milvus).',
  },
  {
    key: 'analytics',
    label: 'Analytics & Marketing',
    description: 'Automação de campanhas de e-mail, analytics com privacidade e bancos no-code em formato de planilha (Mautic, Listmonk, Matomo, Plausible, Umami, Metabase, Baserow).',
  },
];

function ytSearch(query: string): string {
  return `https://www.youtube.com/results?search_query=${encodeURIComponent(query)}`;
}

function makeWlVideos(name: string, queryBase: string): VideoLink[] {
  return [
    {
      title: `Instalação e primeiros passos: ${name} (2026)`,
      url: ytSearch(`${queryBase} install self hosted setup tutorial 2026`),
      kind: 'tutorial',
      channel: 'YouTube · Guias 2026',
      year: '2026',
    },
    {
      title: `Personalização, branding e recursos: ${name}`,
      url: ytSearch(`${queryBase} white label customization features demo`),
      kind: 'deep-dive',
      channel: 'YouTube · Deep Dive',
      year: '2025/2026',
    },
    {
      title: `Comparativo: ${name} vs alternativas self-hosted`,
      url: ytSearch(`${queryBase} vs alternative comparison self host 2026`),
      kind: 'comparison',
      channel: 'YouTube · Comparativos',
      year: '2026',
    },
  ];
}

const RAW_WL_PLATFORMS: Platform[] = [
  // ==========================================
  // 1. CMS & CONTEÚDO (CSM / Headless CMS)
  // ==========================================
  {
    id: 'ghost',
    position: 1,
    name: 'Ghost',
    focus: 'Plataforma moderna de publicação, newsletters pagas e Headless CMS white label',
    brandCode: 'GHO',
    accentHex: '#f59e0b',
    visualCategory: 'desktop',
    imageCaption: 'Ghost — Publicação independente e CMS re-brandable',
    advantages: [
      { tag: 'Monetização Nativa', explanation: 'Sistema completo de assinaturas, membros e newsletters com Stripe integrado sem taxas adicionais.' },
      { tag: 'API Headless Rápida', explanation: 'Content API e Admin API ultrarrápidas para alimentar frontends Next.js, Astro ou mobile com cache nativo.' },
      { tag: 'White Label Total', explanation: 'Temas 100% customizáveis via Handlebars, portal de membros estilizável e e-mails enviados com seu próprio domínio.' }
    ],
    examples: 'Portais de Notícias, Newsletters por Assinatura, Blogs Corporativos White Label',
    detailedExamples: [
      { title: 'Portal de Conteúdo Corporativo', description: 'Empresas publicam artigos e comunicados com portal de membros exclusivo e newsletter semanal automática.' },
      { title: 'Publicação Multicanal Headless', description: 'Alimente aplicativos mobile e sites estáticos Next.js consumindo a Content API com alta velocidade.' }
    ],
    hardwareMin: '1 GB / 1 núcleo / 15 GB SSD',
    hardwareRec: '2 GB / 2 núcleos / 30 GB SSD',
    difficulty: 'Fácil',
    targetAudience: 'Criadores de conteúdo, agências e portais corporativos',
    subcategories: ['Headless CMS', 'Newsletters', 'Publishing'],
    repoUrl: 'https://github.com/TryGhost/Ghost',
    installCommand: 'docker run -d --name ghost -p 2368:2368 -e url=http://localhost:2368 ghost:5-alpine',
    commands: [
      { title: 'Iniciar Ghost', description: 'Sobe o container do Ghost na porta 2368', command: 'docker run -d --name ghost -p 2368:2368 ghost:5-alpine' },
      { title: 'Ver Logs', description: 'Monitora requisições e envios de e-mail', command: 'docker logs -f ghost' },
      { title: 'Reiniciar', description: 'Reinicia o serviço após alteração de tema', command: 'docker restart ghost' },
      { title: 'Ghost CLI Update', description: 'Atualiza instalação em bare-metal via Ghost-CLI', command: 'ghost update' }
    ],
    installationSteps: [
      { title: 'Instalar Docker', description: 'Certifique-se de ter Docker e Compose instalados.', command: 'curl -fsSL https://get.docker.com | sh' },
      { title: 'Configurar compose.yaml', description: 'Defina o banco MySQL 8 e a URL pública.', command: 'nano docker-compose.yml' },
      { title: 'Iniciar Stack', description: 'Levante o Ghost e acesse /ghost para criar o admin.', command: 'docker compose up -d' }
    ],
    supportedDistros: [{ name: 'Ubuntu 22.04 / 24.04', command: 'ghost install' }, { name: 'Debian 12', command: 'docker compose up -d' }],
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: true, cli: true },
    applicabilityMetrics: { enterpriseReady: 92, researchFocus: 30, personalUse: 90, edgeComputing: 40 }
  },
  {
    id: 'strapi',
    position: 2,
    name: 'Strapi',
    focus: 'O Headless CMS open-source mais popular em JavaScript para APIs REST e GraphQL',
    brandCode: 'STP',
    accentHex: '#4945ff',
    visualCategory: 'k8s',
    imageCaption: 'Strapi v5 — Painel administrativo rebrandable e APIs instantâneas',
    advantages: [
      { tag: 'Customização de Admin', explanation: 'Painel administrativo customizável com sua própria logo, cores de marca e favicon para entregar a clientes.' },
      { tag: 'APIs Auto-geradas', explanation: 'Gera automaticamente endpoints REST e schemas GraphQL a partir dos tipos de dados definidos no painel.' },
      { tag: 'Plugins & Extensões', explanation: 'Ecossistema aberto de plugins para upload S3, autenticação OAuth, SEO e internacionalização i18n.' }
    ],
    examples: 'Backends de Aplicativos Móveis, Portais E-commerce Headless, Sites Institucionais de Agências',
    detailedExamples: [
      { title: 'E-commerce Headless', description: 'Gestão de catálogo de produtos servindo frontends Next.js e Shopify via GraphQL com cache Redis.' },
      { title: 'Painel CMS de Agência', description: 'Agência entrega painel com a identidade do cliente final para gerenciar notícias, banners e equipe.' }
    ],
    hardwareMin: '2 GB / 2 núcleos / 20 GB SSD',
    hardwareRec: '4 GB / 4 núcleos / 40 GB SSD',
    difficulty: 'Fácil',
    targetAudience: 'Desenvolvedores frontend, agências e times de produto',
    subcategories: ['Headless CMS', 'Node.js', 'REST/GraphQL'],
    repoUrl: 'https://github.com/strapi/strapi',
    installCommand: 'npx create-strapi-app@latest meu-cms --quickstart',
    commands: [
      { title: 'Criar Projeto', description: 'Inicia assistente interativo do Strapi', command: 'npx create-strapi-app@latest my-project' },
      { title: 'Desenvolvimento', description: 'Roda servidor local com hot reload', command: 'npm run develop' },
      { title: 'Build Produção', description: 'Compila o painel administrativo', command: 'npm run build' },
      { title: 'Iniciar Produção', description: 'Sobe a API em modo produção', command: 'npm run start' }
    ],
    installationSteps: [
      { title: 'Node.js 18+', description: 'Verifique se Node.js LTS está instalado.', command: 'node -v' },
      { title: 'Criar App', description: 'Crie o projeto com suporte a Postgres.', command: 'npx create-strapi-app@latest app' },
      { title: 'Deploy Docker', description: 'Crie a imagem para deploy em produção.', command: 'docker build -t meu-strapi .' }
    ],
    supportedDistros: [{ name: 'Ubuntu / Debian', command: 'npx create-strapi-app@latest' }],
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: true, cli: true },
    applicabilityMetrics: { enterpriseReady: 95, researchFocus: 40, personalUse: 85, edgeComputing: 30 }
  },
  {
    id: 'directus',
    position: 3,
    name: 'Directus',
    focus: 'Camada de dados instantânea e Headless CMS em tempo real conectado diretamente ao seu SQL',
    brandCode: 'DIR',
    accentHex: '#6644ff',
    visualCategory: 'k8s',
    imageCaption: 'Directus — Camada de dados e API instantânea sobre PostgreSQL/MySQL',
    advantages: [
      { tag: 'SQL sem Migração', explanation: 'Conecta ao seu banco SQL existente sem criar tabelas proprietárias obrigatórias nem vendor lock-in.' },
      { tag: 'App Studio Rebrandable', explanation: 'Interface completa no-code/low-code que permite personalizar logos, cores e domínios por projeto.' },
      { tag: 'WebSockets & Flows', explanation: 'Subscrições GraphQL em tempo real e automações visuais de fluxo acionadas por eventos de banco.' }
    ],
    examples: 'Plataformas SaaS Customizadas, Painéis Operacionais de Logística, CMS para Portais de Governo',
    detailedExamples: [
      { title: 'Plataforma B2B White Label', description: 'Painel com logo e identidade visual do cliente permitindo que franqueados gerenciem estoques e pedidos.' },
      { title: 'API em Tempo Real para Apps', description: 'Directus conectado ao Postgres forneciendo autenticação JWT, permissões granulares e WebSockets.' }
    ],
    hardwareMin: '1.5 GB / 1 núcleo / 15 GB SSD',
    hardwareRec: '4 GB / 2 núcleos / 30 GB SSD',
    difficulty: 'Fácil',
    targetAudience: 'Engenheiros de dados, agências e desenvolvedores fullstack',
    subcategories: ['BaaS / CMS', 'SQL Wrapper', 'Realtime'],
    repoUrl: 'https://github.com/directus/directus',
    installCommand: 'npx directus bootstrap && npx directus start',
    commands: [
      { title: 'Iniciar Docker', description: 'Levanta Directus conectado a um Postgres', command: 'docker run -p 8055:8055 -e KEY=secret -e SECRET=secret directus/directus' },
      { title: 'Bootstrap DB', description: 'Inicializa schemas e usuário administrador', command: 'npx directus bootstrap' },
      { title: 'Migrações', description: 'Aplica migrações de esquema do Directus', command: 'npx directus database migrate:latest' }
    ],
    installationSteps: [
      { title: 'Configurar Postgres', description: 'Crie um banco de dados no PostgreSQL.', command: 'createdb directus_db' },
      { title: 'Subir Container', description: 'Inicie com variáveis de conexão SQL.', command: 'docker compose up -d' },
      { title: 'Configurar White Label', description: 'Acesse Configurações > Projeto para customizar logos e temas.' }
    ],
    supportedDistros: [{ name: 'Qualquer Linux com Docker', command: 'docker run -p 8055:8055 directus/directus' }],
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: true, cli: true },
    applicabilityMetrics: { enterpriseReady: 96, researchFocus: 45, personalUse: 88, edgeComputing: 35 }
  },
  {
    id: 'payload-cms',
    position: 4,
    name: 'Payload CMS',
    focus: 'Headless CMS TypeScript nativo de código primeiro com React Server Components e Next.js',
    brandCode: 'PAY',
    accentHex: '#000000',
    visualCategory: 'desktop',
    imageCaption: 'Payload v3 — CMS TypeScript integrado diretamente ao Next.js App Router',
    advantages: [
      { tag: 'Code-First TypeScript', explanation: 'Todas as coleções e campos são tipados em TypeScript com validações estáticas e sem painéis complexos.' },
      { tag: 'Next.js App Router', explanation: 'Roda na mesma instância do Next.js sem precisar de microsserviço ou servidor separado.' },
      { tag: 'Customização Visual Plena', explanation: 'Substitua qualquer componente do painel por código React próprio da sua marca.' }
    ],
    examples: 'Websites Corporativos Next.js, Plataformas SaaS com Blog Embutido, Aplicações Full-Stack',
    detailedExamples: [
      { title: 'Next.js Monorepo Integrado', description: 'Aplicação web Next.js onde o CMS e o frontend público compartilham a mesma base de código e deploy.' },
      { title: 'Painel com Marca Própria', description: 'Agência entrega para a marca do cliente um painel administrativo com login e paleta sob medida.' }
    ],
    hardwareMin: '1 GB / 1 núcleo / 10 GB SSD',
    hardwareRec: '2 GB / 2 núcleos / 20 GB SSD',
    difficulty: 'Médio',
    targetAudience: 'Desenvolvedores Next.js e TypeScript',
    subcategories: ['TypeScript CMS', 'Next.js Native', 'Headless'],
    repoUrl: 'https://github.com/payloadcms/payload',
    installCommand: 'npx create-payload-app@latest',
    commands: [
      { title: 'Criar Projeto', description: 'Inicia assistente oficial de criação', command: 'npx create-payload-app@latest' },
      { title: 'Dev Server', description: 'Roda Next.js com Payload integrado', command: 'npm run dev' },
      { title: 'Gerar Tipos', description: 'Gera tipos TypeScript a partir dos schemas', command: 'npm run generate:types' }
    ],
    installationSteps: [
      { title: 'Executar CLI', description: 'Crie o projeto com template vazio ou website.', command: 'npx create-payload-app@latest' },
      { title: 'Definir Banco', description: 'Selecione Postgres (Drizzle) ou MongoDB.', command: 'nano .env' },
      { title: 'Deploy Vercel/Docker', description: 'Faça deploy com uma única linha.', command: 'npm run build' }
    ],
    supportedDistros: [{ name: 'Ubuntu / Debian / Node 18+', command: 'npx create-payload-app@latest' }],
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: true, cli: true },
    applicabilityMetrics: { enterpriseReady: 94, researchFocus: 35, personalUse: 85, edgeComputing: 40 }
  },
  {
    id: 'keystonejs',
    position: 5,
    name: 'KeystoneJS',
    focus: 'Framework escalável de backend GraphQL e Headless CMS sobre Prisma e Node.js',
    brandCode: 'KEY',
    accentHex: '#16a34a',
    visualCategory: 'desktop',
    imageCaption: 'KeystoneJS — Headless CMS focado em schemas GraphQL customizáveis',
    advantages: [
      { tag: 'GraphQL de Primeira Linha', explanation: 'Gera automaticamente schema GraphQL tipado com filtros avançados, paginação e mutações CRUD.' },
      { tag: 'Alimentado por Prisma', explanation: 'Usa Prisma ORM por baixo dos panos com suporte total a PostgreSQL, MySQL e SQLite.' },
      { tag: 'Admin UI Extensível', explanation: 'Permite injetar componentes React customizados para branding e fluxos de negócios.' }
    ],
    examples: 'Plataformas de Cursos Online, Portais B2B com Autenticação de Clientes, Backends GraphQL',
    detailedExamples: [
      { title: 'Plataforma Educacional', description: 'Gestão de cursos, aulas e alunos com painel re-brandable para cada instituição de ensino.' },
      { title: 'Backend GraphQL Corporativo', description: 'API central unificada consumida por múltiplos frontends com controle de acesso granular.' }
    ],
    hardwareMin: '1.5 GB / 1 núcleo / 15 GB SSD',
    hardwareRec: '2 GB / 2 núcleos / 30 GB SSD',
    difficulty: 'Médio',
    targetAudience: 'Desenvolvedores Node.js e GraphQL',
    subcategories: ['GraphQL CMS', 'Prisma ORM', 'Headless'],
    repoUrl: 'https://github.com/keystonejs/keystone',
    installCommand: 'npm create keystone-app@latest',
    commands: [
      { title: 'Criar App', description: 'Inicia projeto com template básico', command: 'npm create keystone-app@latest' },
      { title: 'Dev Mode', description: 'Inicia servidor de desenvolvimento', command: 'npm run dev' },
      { title: 'Deploy', description: 'Gera build e roda migrações Prisma', command: 'npm run build && npm run start' }
    ],
    installationSteps: [
      { title: 'Instalar CLI', description: 'Crie a aplicação com o assistente.', command: 'npm create keystone-app@latest' },
      { title: 'Definir Schemas', description: 'Configure campos e relações no schema.ts.', command: 'nano schema.ts' },
      { title: 'Iniciar Servidor', description: 'Acesse o Admin UI e o GraphQL Playground.', command: 'npm run dev' }
    ],
    supportedDistros: [{ name: 'Ubuntu / Debian com Node.js', command: 'npm run dev' }],
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: true, cli: true },
    applicabilityMetrics: { enterpriseReady: 90, researchFocus: 40, personalUse: 80, edgeComputing: 30 }
  },

  // ==========================================
  // 2. CRM & VENDAS (Gestão de Clientes & Agentic)
  // ==========================================
  {
    id: 'twenty-crm',
    position: 6,
    name: 'Twenty CRM',
    focus: 'A moderna alternativa open-source ao Salesforce com arquitetura rebrandable e visual refinado',
    brandCode: 'TWN',
    accentHex: '#2563eb',
    visualCategory: 'desktop',
    imageCaption: 'Twenty — O novo padrão de CRM open-source e personalizável',
    advantages: [
      { tag: 'Interface Ultra Moderna', explanation: 'Visual limpo estilo Notion, atalhos de teclado rápidos e navegação fluida em tempo real.' },
      { tag: 'Extensibilidade Total', explanation: 'Campos personalizados, objetos customizados e automações de pipeline sem necessidade de código.' },
      { tag: 'Self-Hosted Soberano', explanation: 'Controle total da sua base de contatos e clientes com banco Postgres e deploy Docker.' }
    ],
    examples: 'Gestão de Contas Enterprise, Pipelines de Vendas B2B, CRM Customizado para Agências',
    detailedExamples: [
      { title: 'Pipeline Comercial de Agência', description: 'Acompanhamento de leads, deals e propostas com domínio próprio e logo da agência.' },
      { title: 'CRM Interno de Startup', description: 'Sincronização bidirecional de e-mails e contatos integrada com ferramentas de produto.' }
    ],
    hardwareMin: '2 GB / 2 núcleos / 20 GB SSD',
    hardwareRec: '4 GB / 4 núcleos / 40 GB SSD',
    difficulty: 'Fácil',
    targetAudience: 'Times de vendas, consultorias e empresas de serviços',
    subcategories: ['CRM', 'Salesforce Alt', 'Modern Sales'],
    repoUrl: 'https://github.com/twentyhq/twenty',
    installCommand: 'docker compose up -d',
    commands: [
      { title: 'Clonar Compose', description: 'Baixa o arquivo oficial de deploy do Twenty', command: 'curl -O https://raw.githubusercontent.com/twentyhq/twenty/main/packages/twenty-docker/docker-compose.yml' },
      { title: 'Iniciar Stack', description: 'Inicia Twenty Server, Worker e Postgres', command: 'docker compose up -d' },
      { title: 'Logs do Sistema', description: 'Acompanha logs de processamento e sync', command: 'docker compose logs -f' }
    ],
    installationSteps: [
      { title: 'Baixar Configuração', description: 'Obtenha o docker-compose.yml e .env oficial.', command: 'curl -O https://raw.githubusercontent.com/twentyhq/twenty/main/packages/twenty-docker/docker-compose.yml' },
      { title: 'Definir Segredos', description: 'Gere chaves seguras para tokens e banco.', command: 'nano .env' },
      { title: 'Acessar Web', description: 'Abra na porta 3000 para criar a conta inicial.', command: 'docker compose up -d' }
    ],
    supportedDistros: [{ name: 'Ubuntu / Debian com Docker', command: 'docker compose up -d' }],
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: true, cli: true },
    applicabilityMetrics: { enterpriseReady: 92, researchFocus: 25, personalUse: 85, edgeComputing: 20 }
  },
  {
    id: 'relaticle',
    position: 7,
    name: 'Relaticle (Agentic CRM)',
    focus: 'CRM open-source construído nativamente para agentes de IA lerem, atualizarem empresas, contatos e negociações via MCP (Model Context Protocol)',
    brandCode: 'REL',
    accentHex: '#10b981',
    visualCategory: 'os-ai',
    imageCaption: 'Relaticle — O CRM nativo para agentes de IA e integração MCP',
    advantages: [
      { tag: 'Nativo para MCP (Model Context Protocol)', explanation: 'Permite que Claude, ChatGPT e agentes autônomos leiam e escrevam leads, negócios e notas instantaneamente.' },
      { tag: 'Arquitetura Agentic-First', explanation: 'Projetado desde o início para operação autônoma por LLMs e assistentes de código.' },
      { tag: 'Stack Robusta Self-Hosted', explanation: 'Desenvolvido em Laravel e PostgreSQL com alta performance e facilidade de deploy.' }
    ],
    examples: 'CRM Autônomo para SDRs de IA, Sincronização Automática com Claude Desktop, Gestão Comercial Inteligente',
    detailedExamples: [
      { title: 'SDR de IA Autônomo', description: 'Agente de IA qualifica leads recebidos, atualiza etapas do pipeline e escreve resumos de reuniões direto no banco do Relaticle.' },
      { title: 'Integração MCP Claude Desktop', description: 'Conecte o Claude diretamente ao seu CRM local para consultar faturamento de contas e histórico por comando de voz.' }
    ],
    hardwareMin: '1 GB / 1 núcleo / 15 GB SSD',
    hardwareRec: '2 GB / 2 núcleos / 30 GB SSD',
    difficulty: 'Fácil',
    targetAudience: 'Desenvolvedores de IA, agências inovadoras e fundadores técnicos',
    subcategories: ['Agentic CRM', 'MCP Server', 'Laravel BaaS'],
    repoUrl: 'https://github.com/relaticle/relaticle',
    installCommand: 'git clone https://github.com/relaticle/relaticle.git && composer install',
    commands: [
      { title: 'Clonar Repositório', description: 'Baixa o projeto open-source Relaticle', command: 'git clone https://github.com/relaticle/relaticle.git' },
      { title: 'Instalar Dependências', description: 'Roda Composer e migrações do banco', command: 'composer install && php artisan migrate' },
      { title: 'Servidor Local', description: 'Inicia servidor PHP com Artisan', command: 'php artisan serve' }
    ],
    installationSteps: [
      { title: 'Clonar Projeto', description: 'Clone o repositório oficial do Relaticle.', command: 'git clone https://github.com/relaticle/relaticle.git' },
      { title: 'Configurar .env e Postgres', description: 'Ajuste credenciais do banco e chaves de IA.', command: 'cp .env.example .env && nano .env' },
      { title: 'Iniciar Servidor', description: 'Execute as migrações e inicie o servidor.', command: 'php artisan migrate && php artisan serve' }
    ],
    supportedDistros: [{ name: 'Ubuntu / Debian com PHP 8.2+ e Postgres', command: 'composer install' }],
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: true, cli: true },
    applicabilityMetrics: { enterpriseReady: 85, researchFocus: 75, personalUse: 90, edgeComputing: 30 }
  },
  {
    id: 'comp-ai-crm',
    position: 8,
    name: 'Comp AI CRM',
    focus: 'CRM agentic-first onde agentes de IA rodam em filas de trabalho próprias gerenciando follow-ups e notas automaticamente',
    brandCode: 'CMP',
    accentHex: '#8b5cf6',
    visualCategory: 'os-ai',
    imageCaption: 'Comp AI — CRM com tarefas autônomas executadas por agentes de IA',
    advantages: [
      { tag: 'Fila de Trabalho de IA', explanation: 'O agente de IA possui cronograma e autonomia para lembrar clientes, enviar propostas e atualizar status.' },
      { tag: 'Memória Persistente de Negócios', explanation: 'Armazena conversas e histórico estruturado para o agente tomar decisões comerciais embasadas.' },
      { tag: 'Self-Hosted Completo', explanation: 'Seus dados comerciais nunca saem da sua infraestrutura privada.' }
    ],
    examples: 'Automação Comercial de Prospecção, Acompanhamento de Leads 24/7, CRM com Assistente Ativo',
    detailedExamples: [
      { title: 'SDR Autônomo com Fila Ativa', description: 'Agente verifica quais leads não responderam em 3 dias e dispara follow-up personalizado automaticamente.' }
    ],
    hardwareMin: '2 GB / 2 núcleos / 20 GB SSD',
    hardwareRec: '4 GB / 4 núcleos / 40 GB SSD',
    difficulty: 'Médio',
    targetAudience: 'Startups, equipes de vendas e desenvolvedores de agentes',
    subcategories: ['Agentic CRM', 'Autonomous Follow-up', 'AI Workers'],
    repoUrl: 'https://github.com/trycompai/crm',
    installCommand: 'docker compose up -d',
    commands: [
      { title: 'Iniciar Docker', description: 'Sobe o Comp AI CRM e o banco de dados', command: 'docker compose up -d' },
      { title: 'Ver Logs de IA', description: 'Acompanha o ciclo de execução dos agentes', command: 'docker compose logs -f agent-worker' }
    ],
    installationSteps: [
      { title: 'Clonar Repositório', description: 'Baixe o projeto de código aberto.', command: 'git clone https://github.com/trycompai/crm.git' },
      { title: 'Configurar Chaves LLM', description: 'Insira sua chave da OpenAI ou Anthropic no arquivo .env.' },
      { title: 'Iniciar com Docker', description: 'Suba a stack completa.', command: 'docker compose up -d' }
    ],
    supportedDistros: [{ name: 'Qualquer Linux com Docker', command: 'docker compose up -d' }],
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: true, cli: true },
    applicabilityMetrics: { enterpriseReady: 82, researchFocus: 80, personalUse: 85, edgeComputing: 25 }
  },
  {
    id: 'espocrm',
    position: 9,
    name: 'EspoCRM',
    focus: 'CRM corporativo web com automação de processos, portal de clientes e layout re-brandable',
    brandCode: 'ESP',
    accentHex: '#0284c7',
    visualCategory: 'desktop',
    imageCaption: 'EspoCRM — Gestão de clientes com portal customizável e BPMN',
    advantages: [
      { tag: 'Portal do Cliente White Label', explanation: 'Permite criar portais dedicados com sua marca para clientes acompanharem chamados e contratos.' },
      { tag: 'BPM & Automações', explanation: 'Motor de fluxos de trabalho (BPMN) para disparar e-mails, tarefas e notificações em etapas do funil.' },
      { tag: 'Leve & Rápido', explanation: 'Construído em PHP e MySQL otimizados com baixo consumo de memória em servidores VPS.' }
    ],
    examples: 'Gestão de Contratos de TI, CRM Imobiliário, Atendimento e Suporte Pós-Venda',
    detailedExamples: [
      { title: 'Portal do Cliente para Suporte', description: 'Clientes externos abrem chamados, visualizam notas fiscais e documentos com identidade visual da empresa.' },
      { title: 'Automação de Funil Imobiliário', description: 'Distribuição automática de leads para corretores com agendamento de visitas e lembretes por SMS/e-mail.' }
    ],
    hardwareMin: '1 GB / 1 núcleo / 15 GB SSD',
    hardwareRec: '2 GB / 2 núcleos / 30 GB SSD',
    difficulty: 'Fácil',
    targetAudience: 'Pequenas e médias empresas, corretoras e prestadores de serviço',
    subcategories: ['Corporate CRM', 'Customer Portal', 'BPMN'],
    repoUrl: 'https://github.com/espocrm/espocrm',
    installCommand: 'docker run -d -p 8080:80 --name espocrm espocrm/espocrm',
    commands: [
      { title: 'Iniciar Container', description: 'Sobe EspoCRM conectado a um MySQL', command: 'docker run -d -p 8080:80 --name espocrm espocrm/espocrm' },
      { title: 'Executar Crontab', description: 'Roda agendador interno de tarefas e e-mails', command: 'docker exec espocrm php cron.php' },
      { title: 'Reconstruir Cache', description: 'Limpa cache do sistema após alterações de layout', command: 'docker exec espocrm php command.php clear-cache' }
    ],
    installationSteps: [
      { title: 'Configurar MySQL', description: 'Crie banco com suporte a utf8mb4.', command: 'mysql -e "CREATE DATABASE espocrm;"' },
      { title: 'Subir EspoCRM', description: 'Execute o container e siga o instalador web.', command: 'docker compose up -d' },
      { title: 'Customizar Branding', description: 'Vá em Administração > Tema e defina cores e logos.' }
    ],
    supportedDistros: [{ name: 'Ubuntu / Debian', command: 'apt install apache2 mariadb-server php' }],
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: true, cli: true },
    applicabilityMetrics: { enterpriseReady: 94, researchFocus: 20, personalUse: 80, edgeComputing: 25 }
  },
  {
    id: 'suitecrm',
    position: 10,
    name: 'SuiteCRM',
    focus: 'CRM empresarial maduro e altamente customizável com módulos avançados de vendas e pós-vendas',
    brandCode: 'SUI',
    accentHex: '#ea580c',
    visualCategory: 'desktop',
    imageCaption: 'SuiteCRM 8 — Plataforma madura de gestão comercial e enterprise CRM',
    advantages: [
      { tag: 'Módulos Empresariais', explanation: 'Gestão de cotações, faturas, contratos, leads, oportunidades e campanhas completas.' },
      { tag: 'Estúdio de Criação', explanation: 'Studio integrado para criar novos módulos, campos e relacionamentos sem digitar código.' },
      { tag: 'Totalmente Gratuito', explanation: 'Sem limite de usuários ou cobrança por assentos — ideal para consultorias e franquias.' }
    ],
    examples: 'Grandes Forças de Vendas, Call Centers Integrados, Gestão de Franquias',
    detailedExamples: [
      { title: 'Gestão de Franquias', description: 'Controle centralizado de vendas de múltiplas unidades com painéis gerenciais e relatórios consolidados.' },
      { title: 'Emissão de Orçamentos', description: 'Gere propostas comerciais em PDF personalizadas com tabela de preços e condições de pagamento.' }
    ],
    hardwareMin: '2 GB / 2 núcleos / 25 GB SSD',
    hardwareRec: '4 GB / 4 núcleos / 50 GB SSD',
    difficulty: 'Médio',
    targetAudience: 'Empresas consolidadas, cooperativas e indústrias',
    subcategories: ['Enterprise CRM', 'Sales Force', 'Workflow Studio'],
    repoUrl: 'https://github.com/salesagility/SuiteCRM',
    installCommand: 'docker compose up -d',
    commands: [
      { title: 'Iniciar Stack', description: 'Sobe SuiteCRM 8 com PHP 8.2 e MariaDB', command: 'docker compose up -d' },
      { title: 'Reparar & Reconstruir', description: 'Executa quick repair and rebuild do SuiteCRM', command: 'bin/console suitecrm:app:repair' },
      { title: 'Agendador de Tarefas', description: 'Verifica status das tarefas cron programadas', command: 'php -f cron.php' }
    ],
    installationSteps: [
      { title: 'Clonar Projeto', description: 'Obtenha os arquivos do SuiteCRM 8.', command: 'git clone https://github.com/salesagility/SuiteCRM.git' },
      { title: 'Instalar Dependências', description: 'Execute o Composer e Yarn.', command: 'composer install && yarn install' },
      { title: 'Instalador Web', description: 'Acesse o IP do servidor no navegador.' }
    ],
    supportedDistros: [{ name: 'Ubuntu 22.04 LTS', command: 'apt install php8.2-fpm mariadb-server' }],
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: true, cli: true },
    applicabilityMetrics: { enterpriseReady: 95, researchFocus: 25, personalUse: 70, edgeComputing: 20 }
  },
  {
    id: 'odoo-crm',
    position: 11,
    name: 'Odoo Community CRM',
    focus: 'O ecossistema open-source mais completo do mundo para CRM, vendas, estoque e faturamento',
    brandCode: 'ODO',
    accentHex: '#714b67',
    visualCategory: 'desktop',
    imageCaption: 'Odoo Community — CRM integrado com vendas, faturamento e inventário',
    advantages: [
      { tag: 'Módulos Integrados', explanation: 'Conecte o CRM diretamente a faturamento, contratos, inventário, e-commerce e helpdesk.' },
      { tag: 'Kanban Ágil', explanation: 'Visualização de funil em cartões dinâmicos com probabilidades ponderadas e ações programadas.' },
      { tag: 'White Label via Módulos', explanation: 'Módulos de de-branding disponíveis para remover todas as menções e logos do Odoo.' }
    ],
    examples: 'Empresas de Varejo e Distribuição, Consultorias de Gestão, Prestadores de Serviços B2B',
    detailedExamples: [
      { title: 'Ciclo Completo Lead-to-Cash', description: 'Do primeiro contato no CRM até a emissão de fatura e baixa no estoque em uma única plataforma.' },
      { title: 'Portal de Clientes Personalizado', description: 'Clientes acessam orçamentos pendentes, assinam digitalmente e pagam faturas online.' }
    ],
    hardwareMin: '2 GB / 2 núcleos / 20 GB SSD',
    hardwareRec: '4 GB / 4 núcleos / 50 GB SSD',
    difficulty: 'Médio',
    targetAudience: 'Empresas de todos os portes buscando ERP/CRM integrado',
    subcategories: ['All-in-One ERP/CRM', 'Sales Pipeline', 'Modular Business'],
    repoUrl: 'https://github.com/odoo/odoo',
    installCommand: 'docker run -d -p 8069:8069 --name odoo --link db:db -t odoo',
    commands: [
      { title: 'Subir Odoo', description: 'Inicia Odoo 17 conectado a um PostgreSQL', command: 'docker run -d -p 8069:8069 --name odoo -t odoo:17' },
      { title: 'Atualizar Módulo', description: 'Atualiza o módulo CRM via CLI', command: 'odoo-bin -u crm -d minha_base' },
      { title: 'Verificar Logs', description: 'Acompanha logs de requisições e transações', command: 'docker logs -f odoo' }
    ],
    installationSteps: [
      { title: 'Instalar PostgreSQL', description: 'Crie um banco de dados Postgres.', command: 'docker run -d -e POSTGRES_USER=odoo postgres:16' },
      { title: 'Subir Odoo', description: 'Execute o container do Odoo 17.', command: 'docker compose up -d' },
      { title: 'Instalar De-Branding', description: 'Adicione o módulo web_debranding na pasta addons.' }
    ],
    supportedDistros: [{ name: 'Ubuntu 22.04 / Debian 12', command: 'docker compose up -d' }],
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: true, cli: true },
    applicabilityMetrics: { enterpriseReady: 96, researchFocus: 30, personalUse: 75, edgeComputing: 20 }
  },
  {
    id: 'erpnext-crm',
    position: 12,
    name: 'ERPNext CRM',
    focus: 'Módulo de CRM e Vendas integrado ao ecossistema Frappe, 100% open-source e personalizável',
    brandCode: 'ERP',
    accentHex: '#0089ff',
    visualCategory: 'desktop',
    imageCaption: 'ERPNext — CRM completo e soberano baseado no Frappe Framework',
    advantages: [
      { tag: '100% Open Source Real', explanation: 'Sem versões enterprise pagas ocultas — todos os recursos estão disponíveis para self-hosting.' },
      { tag: 'Frappe Framework', explanation: 'Metaprogramação declarativa em Python que permite criar campos, formulários e workflows rapidamente.' },
      { tag: 'Comunicação Omnichannel', explanation: 'Integração de e-mail bidirecional, WhatsApp, newsletters e registro de chamadas.' }
    ],
    examples: 'Indústrias, Empresas de Engenharia, Agências com Gestão de Projetos e Vendas',
    detailedExamples: [
      { title: 'Vendas Complexas B2B', description: 'Envio de cotações com cálculo de impostos, aprovações de desconto multinível e conversão em pedido.' },
      { title: 'Helpdesk & Pós-Venda', description: 'SLA de atendimento de chamados vinculado ao cadastro de clientes e contratos de garantia.' }
    ],
    hardwareMin: '2 GB / 2 núcleos / 20 GB SSD',
    hardwareRec: '4 GB / 4 núcleos / 40 GB SSD',
    difficulty: 'Médio',
    targetAudience: 'Empresas de tecnologia, indústrias e distribuidoras',
    subcategories: ['Open Source ERP/CRM', 'Frappe Framework', 'B2B Sales'],
    repoUrl: 'https://github.com/frappe/erpnext',
    installCommand: 'docker compose up -d',
    commands: [
      { title: 'Iniciar Bench', description: 'Inicia ambiente de desenvolvimento Frappe', command: 'bench start' },
      { title: 'Novo Site', description: 'Cria novo tenant isolado no Frappe', command: 'bench new-site cliente.local' },
      { title: 'Instalar ERPNext', description: 'Instala o ERPNext no site criado', command: 'bench --site cliente.local install-app erpnext' },
      { title: 'Migrar Site', description: 'Executa migrações de banco no site', command: 'bench --site cliente.local migrate' }
    ],
    installationSteps: [
      { title: 'Instalar Bench', description: 'Instale a ferramenta oficial de gerenciamento.', command: 'pip install frappe-bench' },
      { title: 'Criar Ambiente', description: 'Inicialize o bench com Python 3 e MariaDB.', command: 'bench init frappe-bench' },
      { title: 'Deploy Docker', description: 'Use o repositório frappe_docker para produção.', command: 'docker compose up -d' }
    ],
    supportedDistros: [{ name: 'Ubuntu 22.04 LTS', command: 'bench init frappe-bench' }],
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: true, cli: true },
    applicabilityMetrics: { enterpriseReady: 95, researchFocus: 35, personalUse: 75, edgeComputing: 20 }
  },

  // ==========================================
  // 3. BOT & AGENTES CONVERSACIONAIS
  // ==========================================
  {
    id: 'typebot',
    position: 13,
    name: 'Typebot',
    focus: 'Construtor visual de chatbots conversacionais estilo formulário com white label total',
    brandCode: 'TYP',
    accentHex: '#0042da',
    visualCategory: 'os-ai',
    imageCaption: 'Typebot — Chatbots interativos estilo formulário e white label total',
    advantages: [
      { tag: 'Visual Builder Fluido', explanation: 'Crie fluxos de conversa complexos arrastando e soltando blocos, sem escrever código.' },
      { tag: 'Integrações Nativas', explanation: 'Conecte facilmente com Google Sheets, Webhooks, WhatsApp (Evolution/Z-API), OpenAI e CRMs.' },
      { tag: 'White Label Absoluto', explanation: 'Remova o badge do Typebot, use seus próprios domínios CNAME e estilize o CSS do chat.' }
    ],
    examples: 'Qualificação Automática de Leads, Triagem de Atendimento, Formulários Conversacionais de Alta Conversão',
    detailedExamples: [
      { title: 'Funil de Vendas Conversacional', description: 'Substitui formulários estáticos por chat dinâmico que converte até 3x mais e envia leads ao CRM.' },
      { title: 'Atendimento Automatizado WhatsApp', description: 'Typebot conectado via Evolution API respondendo clientes 24/7 com inteligência artificial.' }
    ],
    hardwareMin: '2 GB / 2 núcleos / 20 GB SSD',
    hardwareRec: '4 GB / 4 núcleos / 40 GB SSD',
    difficulty: 'Fácil',
    targetAudience: 'Agências de marketing, especialistas em automação e empresas de vendas',
    subcategories: ['Chatbots', 'Conversational Forms', 'No-Code'],
    repoUrl: 'https://github.com/baptisteArno/typebot.io',
    installCommand: 'docker compose up -d',
    commands: [
      { title: 'Iniciar Stack', description: 'Levanta todos os containers (Builder, Viewer e DB)', command: 'docker compose up -d' },
      { title: 'Ver Logs', description: 'Acompanha logs do builder e visualizador', command: 'docker compose logs -f' },
      { title: 'Atualizar', description: 'Puxa imagens atualizadas do Docker Hub', command: 'docker compose pull && docker compose up -d' },
      { title: 'Migrar Prisma', description: 'Aplica migrações manuais de banco', command: 'docker compose exec typebot-builder npx prisma migrate deploy' }
    ],
    installationSteps: [
      { title: 'Clonar Repositório', description: 'Baixe o repositório ou arquivo compose oficial.', command: 'git clone https://github.com/baptisteArno/typebot.io.git' },
      { title: 'Configurar .env', description: 'Defina segredos de criptografia, SMTP e S3.', command: 'cp .env.example .env && nano .env' },
      { title: 'Iniciar e Configurar DNS', description: 'Configure o proxy reverso para builder e viewer.', command: 'docker compose up -d' }
    ],
    supportedDistros: [{ name: 'Ubuntu / Debian com Docker', command: 'docker compose up -d' }],
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: true, cli: true },
    applicabilityMetrics: { enterpriseReady: 95, researchFocus: 30, personalUse: 90, edgeComputing: 20 }
  },
  {
    id: 'botpress',
    position: 14,
    name: 'Botpress',
    focus: 'Plataforma corporativa de agentes conversacionais com NLU híbrido e integração profunda com LLMs',
    brandCode: 'BOT',
    accentHex: '#10b981',
    visualCategory: 'os-ai',
    imageCaption: 'Botpress — Agentes conversacionais autônomos com fluxos visuais',
    advantages: [
      { tag: 'NLU Híbrido + LLMs', explanation: 'Combina entendimento de linguagem natural baseado em regras com geração dinâmica via GPT-4/Claude/Llama.' },
      { tag: 'Orquestração de Ações', explanation: 'Capaz de executar chamadas de API, consultar bases de conhecimento vetoriais e disparar eventos.' },
      { tag: 'Webchat Embutível Customizado', explanation: 'Widget de chat embeddável altamente estilizável para qualquer website.' }
    ],
    examples: 'Assistentes de Suporte Técnico N1, Agentes de Reservas e Agendamentos, Consultores de Produtos',
    detailedExamples: [
      { title: 'Assistente de Suporte Técnico', description: 'Agente que consulta manuais em PDF via RAG e guia o usuário em etapas passo a passo de resolução.' },
      { title: 'Agente de Vendas Consultivas', description: 'Atende clientes no e-commerce recomendando produtos com base nas preferências informadas no chat.' }
    ],
    hardwareMin: '4 GB / 2 núcleos / 25 GB SSD',
    hardwareRec: '8 GB / 4 núcleos / 50 GB SSD',
    difficulty: 'Médio',
    targetAudience: 'Desenvolvedores de IA, agências e departamentos de suporte',
    subcategories: ['Conversational AI', 'NLU', 'LLM Agents'],
    repoUrl: 'https://github.com/botpress/botpress',
    installCommand: 'docker run -d -p 3000:3000 botpress/server:v12_30_7',
    commands: [
      { title: 'Iniciar Botpress', description: 'Sobe o servidor Botpress com Docker', command: 'docker run -d -p 3000:3000 botpress/server' },
      { title: 'Monitorar Logs', description: 'Acompanha execuções de conversas e IA', command: 'docker logs -f botpress' }
    ],
    installationSteps: [
      { title: 'Subir Container', description: 'Execute a imagem oficial do Botpress.', command: 'docker run -d -p 3000:3000 botpress/server' },
      { title: 'Criar Agente', description: 'Acesse http://localhost:3000 e crie seu primeiro bot.' },
      { title: 'Embed no Site', description: 'Copie o script do webchat e cole no HTML do seu site.' }
    ],
    supportedDistros: [{ name: 'Qualquer Linux com Docker', command: 'docker run -d -p 3000:3000 botpress/server' }],
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: true, cli: true },
    applicabilityMetrics: { enterpriseReady: 92, researchFocus: 60, personalUse: 80, edgeComputing: 30 }
  },
  {
    id: 'flowise-ai',
    position: 15,
    name: 'Flowise',
    focus: 'Interface drag & drop open-source para construir fluxos LangChain, agentes e RAG com deploy de API',
    brandCode: 'FLW',
    accentHex: '#8b5cf6',
    visualCategory: 'os-ai',
    imageCaption: 'Flowise — Construtor visual de fluxos LangChain e agentes de IA',
    advantages: [
      { tag: 'No-Code LangChain', explanation: 'Construa pipelines complexos conectando modelos, memórias, vector stores e tools visualmente.' },
      { tag: 'API Instantânea & Chat Embed', explanation: 'Todo fluxo criado vira automaticamente uma API REST e um widget de chat popup para embutir em sites.' },
      { tag: 'White Label no Widget', explanation: 'Altere títulos, avatares, cores e mensagens iniciais do widget de chat embeddável.' }
    ],
    examples: 'RAG sobre Documentos Internos, Agentes de Atendimento ao Cliente, Assistentes Especializados em Código',
    detailedExamples: [
      { title: 'RAG Empresarial de Documentos', description: 'Conecta PDFs corporativos ao Qdrant e responde dúvidas de funcionários com citações diretas.' },
      { title: 'Widget de IA para Clientes de Agência', description: 'Agência entrega para cada cliente um widget de chat com sua logomarca integrado ao site institucional.' }
    ],
    hardwareMin: '2 GB / 2 núcleos / 20 GB SSD',
    hardwareRec: '4 GB / 4 núcleos / 30 GB SSD',
    difficulty: 'Fácil',
    targetAudience: 'Desenvolvedores de IA, agências e consultores no-code',
    subcategories: ['LangChain GUI', 'Visual RAG', 'AI Agents'],
    repoUrl: 'https://github.com/FlowiseAI/Flowise',
    installCommand: 'docker run -d -p 3000:3000 flowiseai/flowise',
    commands: [
      { title: 'Iniciar Flowise', description: 'Inicia Flowise via Docker', command: 'docker run -d -p 3000:3000 flowiseai/flowise' },
      { title: 'Instalar via NPM', description: 'Instalação global no Node.js', command: 'npm install -g flowise && npx flowise start' },
      { title: 'Ver Logs', description: 'Acompanha execução das chamadas de LLM', command: 'docker logs -f flowise' }
    ],
    installationSteps: [
      { title: 'Executar Container', description: 'Execute o Flowise mapeando volume para persistência.', command: 'docker run -d -p 3000:3000 -v flowise_data:/root/.flowise flowiseai/flowise' },
      { title: 'Configurar Credenciais', description: 'Insira suas chaves de API da OpenAI, Anthropic ou Ollama local.' },
      { title: 'Embutir Chat', description: 'Copie o código do widget embeddável e adicione ao seu site.' }
    ],
    supportedDistros: [{ name: 'Qualquer Linux com Docker', command: 'docker run -d -p 3000:3000 flowiseai/flowise' }],
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: true, cli: true },
    applicabilityMetrics: { enterpriseReady: 90, researchFocus: 75, personalUse: 90, edgeComputing: 35 }
  },
  {
    id: 'langflow-ai',
    position: 16,
    name: 'Langflow',
    focus: 'UI visual reativa em Python para orquestrar pipelines de IA, RAG multimodal e agentes multi-ferramenta',
    brandCode: 'LGF',
    accentHex: '#06b6d4',
    visualCategory: 'os-ai',
    imageCaption: 'Langflow — Canvas de orquestração de IA em Python',
    advantages: [
      { tag: 'Ecossistema Python Nativo', explanation: 'Roda código Python nativo permitindo importar qualquer biblioteca de machine learning e processamento.' },
      { tag: 'Componentes Customizados', explanation: 'Crie componentes visuais personalizados escrevendo classes Python diretamente no navegador.' },
      { tag: 'API & Playground', explanation: 'Testes interativos em tempo real e exportação do fluxo como endpoint REST acionável.' }
    ],
    examples: 'Pipelines Complexos de Engenharia de Prompt, Triagem de E-mails com LLMs, Análise de Dados Financeiros',
    detailedExamples: [
      { title: 'Analisador de Documentos Fiscais', description: 'Pipeline que extrai dados de faturas em PDF, valida consistência com Python e grava no banco de dados.' },
      { title: 'Agente Autônomo com Web Search', description: 'Agente capaz de pesquisar na web em tempo real, resumir novidades e enviar relatórios no Slack.' }
    ],
    hardwareMin: '2 GB / 2 núcleos / 20 GB SSD',
    hardwareRec: '4 GB / 4 núcleos / 40 GB SSD',
    difficulty: 'Fácil',
    targetAudience: 'Engenheiros de IA, cientistas de dados e desenvolvedores Python',
    subcategories: ['Python AI Canvas', 'RAG Pipelines', 'Custom Agents'],
    repoUrl: 'https://github.com/langflow-ai/langflow',
    installCommand: 'pip install langflow && langflow run',
    commands: [
      { title: 'Iniciar com Docker', description: 'Executa imagem oficial do Langflow', command: 'docker run -d -p 7860:7860 langflowai/langflow:latest' },
      { title: 'Instalar via Pip', description: 'Instalação nativa em ambiente Python', command: 'pip install langflow && langflow run --port 7860' },
      { title: 'Verificar Versão', description: 'Checa versão e atualizações instaladas', command: 'langflow --version' }
    ],
    installationSteps: [
      { title: 'Instalar Docker ou Python', description: 'Tenha Python 3.10+ ou Docker instalado.', command: 'python3 --version' },
      { title: 'Iniciar Langflow', description: 'Suba o container na porta 7860.', command: 'docker run -d -p 7860:7860 langflowai/langflow:latest' },
      { title: 'Criar Fluxo', description: 'Acesse http://localhost:7860 e monte seu pipeline visual.' }
    ],
    supportedDistros: [{ name: 'Ubuntu / Debian com Docker', command: 'docker run -d -p 7860:7860 langflowai/langflow:latest' }],
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: true, cli: true },
    applicabilityMetrics: { enterpriseReady: 91, researchFocus: 85, personalUse: 88, edgeComputing: 35 }
  },
  {
    id: 'dify-ai',
    position: 17,
    name: 'Dify',
    focus: 'Plataforma completa de desenvolvimento e publicação de aplicações de IA, agentes autônomos e RAG',
    brandCode: 'DIF',
    accentHex: '#155eef',
    visualCategory: 'os-ai',
    imageCaption: 'Dify.AI — Plataforma enterprise para operar agentes e RAG em escala',
    advantages: [
      { tag: 'Plataforma LLMOps Completa', explanation: 'Orquestração de prompts, avaliação de qualidade, RAG híbrido e observabilidade em um só lugar.' },
      { tag: 'Agentes com Ferramentas', explanation: 'Suporte completo a raciocínio ReAct e Function Calling com dezenas de ferramentas integradas.' },
      { tag: 'Web App & APIs Prontos', explanation: 'Gera com 1 clique aplicações web interativas prontas para clientes com suporte a branding.' }
    ],
    examples: 'Assistentes de Atendimento Corporativo, Ferramentas Internas com IA, Geradores de Conteúdo Especializado',
    detailedExamples: [
      { title: 'Assistente Jurídico Interno', description: 'Consulta petições e jurisprudência com RAG de alta precisão e redige minutas contratuais.' },
      { title: 'SaaS de IA White Label', description: 'Empresa publica ferramentas de IA para seus clientes usando a interface web personalizável do Dify.' }
    ],
    hardwareMin: '4 GB / 2 núcleos / 30 GB SSD',
    hardwareRec: '8 GB / 4 núcleos / 60 GB SSD',
    difficulty: 'Médio',
    targetAudience: 'Empresas, equipes de produto e desenvolvedores de soluções de IA',
    subcategories: ['LLMOps', 'Agentic AI', 'Enterprise RAG'],
    repoUrl: 'https://github.com/langgenius/dify',
    installCommand: 'cd docker && docker compose up -d',
    commands: [
      { title: 'Clonar Projeto', description: 'Baixa o repositório oficial do Dify', command: 'git clone https://github.com/langgenius/dify.git' },
      { title: 'Iniciar com Docker', description: 'Sobe todos os microsserviços (API, Web, Redis, Postgres)', command: 'cd dify/docker && docker compose up -d' },
      { title: 'Verificar Status', description: 'Lista containers em execução', command: 'docker compose ps' }
    ],
    installationSteps: [
      { title: 'Clonar Dify', description: 'Clone o repositório oficial.', command: 'git clone https://github.com/langgenius/dify.git' },
      { title: 'Configurar Ambiente', description: 'Copie o .env.example para .env e ajuste segredos.', command: 'cp .env.example .env' },
      { title: 'Subir Stack', description: 'Inicie os containers e acesse o painel web.', command: 'docker compose up -d' }
    ],
    supportedDistros: [{ name: 'Ubuntu 22.04 / Debian 12 com Docker', command: 'docker compose up -d' }],
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: true, cli: true },
    applicabilityMetrics: { enterpriseReady: 96, researchFocus: 70, personalUse: 85, edgeComputing: 25 }
  },

  // ==========================================
  // 4. APIS & MENSAGERIA (WhatsApp / Gateways)
  // ==========================================
  {
    id: 'evolution-api',
    position: 18,
    name: 'Evolution API',
    category: 'api',
    focus: 'Gateway API REST multi-instância e escalável para automação de WhatsApp com webhooks e Baileys',
    brandCode: 'EVO',
    accentHex: '#22c55e',
    visualCategory: 'k8s',
    imageCaption: 'Evolution API v2 — A principal API de integração de WhatsApp para desenvolvedores',
    advantages: [
      { tag: 'Multi-Instância Nativo', explanation: 'Gerencie centenas de conexões de WhatsApp simultâneas em um único cluster de servidores.' },
      { tag: 'Webhooks & WebSocket', explanation: 'Receba mensagens, atualizações de status, mídias e eventos em tempo real com alta confiabilidade.' },
      { tag: 'Integração Typebot & Chatwoot', explanation: 'Conexão nativa embutida com Typebot e Chatwoot sem precisar de middleware ou n8n.' }
    ],
    examples: 'Notificações Transacionais de E-commerce, Chatbots de WhatsApp, Disparos em Massa Controlados',
    detailedExamples: [
      { title: 'Notificações de Pedidos e PIX', description: 'Disparo automático de código PIX e rastreio de entrega direto no WhatsApp do comprador.' },
      { title: 'Central Multi-Empresa de WhatsApp', description: 'Agência conecta instâncias isoladas para dezenas de clientes corporativos com chaves de API individuais.' }
    ],
    hardwareMin: '1.5 GB / 1 núcleo / 15 GB SSD',
    hardwareRec: '4 GB / 2 núcleos / 30 GB SSD',
    difficulty: 'Fácil',
    targetAudience: 'Desenvolvedores de automação, agências e integradores de CRM',
    subcategories: ['WhatsApp API', 'REST Gateway', 'Baileys Multi-Device'],
    repoUrl: 'https://github.com/EvolutionAPI/evolution-api',
    installCommand: 'docker compose up -d',
    commands: [
      { title: 'Iniciar Evolution', description: 'Sobe o container oficial da Evolution API', command: 'docker run -d -p 8080:8080 -e SERVER_PORT=8080 atendai/evolution-api:v2.1.0' },
      { title: 'Verificar Saúde', description: 'Testa se o serviço está respondendo', command: 'curl http://localhost:8080' },
      { title: 'Acompanhar Logs', description: 'Visualiza conexões de QR Code e eventos', command: 'docker logs -f evolution_api' }
    ],
    installationSteps: [
      { title: 'Criar compose.yaml', description: 'Configure Postgres/Redis e variáveis de autenticação.', command: 'nano docker-compose.yml' },
      { title: 'Definir APIKEY', description: 'Defina a AUTHENTICATION_API_KEY no arquivo .env.', command: 'nano .env' },
      { title: 'Iniciar Serviço', description: 'Inicie os containers e acesse o painel Swagger.', command: 'docker compose up -d' }
    ],
    supportedDistros: [{ name: 'Ubuntu / Debian com Docker', command: 'docker compose up -d' }],
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: true, cli: true },
    applicabilityMetrics: { enterpriseReady: 95, researchFocus: 20, personalUse: 90, edgeComputing: 40 }
  },
  {
    id: 'whaticket',
    position: 19,
    name: 'Whaticket',
    category: 'api',
    focus: 'Sistema de multiatendimento de WhatsApp para equipes com múltiplos operadores, filas e tickets',
    brandCode: 'WHT',
    accentHex: '#16a34a',
    visualCategory: 'k8s',
    imageCaption: 'Whaticket — Central de atendimento multi-operador para WhatsApp',
    advantages: [
      { tag: 'Múltiplos Atendentes em 1 Número', explanation: 'Permite que dezenas de colaboradores atendam simultaneamente no mesmo número de WhatsApp.' },
      { tag: 'Filas & Departamentos', explanation: 'Direcione clientes para Comercial, Suporte ou Financeiro com triagem automática de mensagens.' },
      { tag: 'White Label Popular em SaaS', explanation: 'Arquitetura muito utilizada por agências para vender planos de atendimento sob marca própria.' }
    ],
    examples: 'Centrais de Atendimento ao Cliente, Clínicas e Consultórios Médicos, Equipes de Vendas',
    detailedExamples: [
      { title: 'Central de Suporte de Clínica', description: 'Pacientes selecionam agendamento ou financeiro no menu inicial e são direcionados a secretárias disponíveis.' },
      { title: 'Plataforma SaaS White Label', description: 'Agência revende o painel Whaticket com sua marca e logotipo para empresas locais da cidade.' }
    ],
    hardwareMin: '2 GB / 2 núcleos / 20 GB SSD',
    hardwareRec: '4 GB / 4 núcleos / 40 GB SSD',
    difficulty: 'Médio',
    targetAudience: 'Empresas de suporte, agências de marketing e pequenos negócios',
    subcategories: ['Multi-User WhatsApp', 'Helpdesk Tickets', 'Customer Service'],
    repoUrl: 'https://github.com/canove/whaticket',
    installCommand: 'docker compose up -d',
    commands: [
      { title: 'Subir Stack', description: 'Inicia Frontend, Backend e MariaDB', command: 'docker compose up -d' },
      { title: 'Logs Backend', description: 'Acompanha mensagens recebidas e disparos', command: 'docker logs -f whaticket_backend' }
    ],
    installationSteps: [
      { title: 'Configurar Banco', description: 'Instale MariaDB ou MySQL para persistência.', command: 'apt install mariadb-server' },
      { title: 'Configurar Backend & Front', description: 'Ajuste variáveis no backend/.env e frontend/.env.', command: 'nano .env' },
      { title: 'Compilar e Iniciar', description: 'Rode build das aplicações e inicie com PM2.', command: 'pm2 start server.js' }
    ],
    supportedDistros: [{ name: 'Ubuntu 20.04 / 22.04 LTS', command: 'npm install && npm run build' }],
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: true, cli: true },
    applicabilityMetrics: { enterpriseReady: 88, researchFocus: 15, personalUse: 85, edgeComputing: 20 }
  },
  {
    id: 'venom-bot',
    position: 20,
    name: 'Venom Bot',
    category: 'api',
    focus: 'Engine em JavaScript/TypeScript de alta performance para criação de automações avançadas de WhatsApp',
    brandCode: 'VNM',
    accentHex: '#14b8a6',
    visualCategory: 'k8s',
    imageCaption: 'Venom Bot — Biblioteca em Node.js para bots e automações de WhatsApp',
    advantages: [
      { tag: 'Controle Total via Código', explanation: 'Biblioteca programática para desenvolvedores construírem qualquer lógica de atendimento sob demanda.' },
      { tag: 'Suporte Multimídia Completo', explanation: 'Envie e receba áudios, imagens, documentos PDF, botões interativos e figurinhas com facilidade.' },
      { tag: 'Invisível e Embutível', explanation: 'Roda dentro do seu próprio backend Node.js sem intermediários ou dependências externas.' }
    ],
    examples: 'Robôs de Notificação Financeira, Automações de Agendamento, Bots Internos de Alerta',
    detailedExamples: [
      { title: 'Alerta de Servidores e Monitoramento', description: 'Bot que recebe webhooks do Zabbix/Grafana e alerta a equipe de infraestrutura no WhatsApp imediatamente.' },
      { title: 'Atendimento de Cardápio para Delivery', description: 'Recebe pedidos no WhatsApp, valida disponibilidade no banco e imprime comanda na cozinha.' }
    ],
    hardwareMin: '1 GB / 1 núcleo / 10 GB SSD',
    hardwareRec: '2 GB / 2 núcleos / 20 GB SSD',
    difficulty: 'Médio',
    targetAudience: 'Desenvolvedores Node.js e especialistas em backend',
    subcategories: ['Node.js SDK', 'Puppeteer/PageEngine', 'WhatsApp Bot'],
    repoUrl: 'https://github.com/orkestral/venom',
    installCommand: 'npm install @orkestral/venom',
    commands: [
      { title: 'Instalar Pacote', description: 'Adiciona Venom Bot ao projeto Node.js', command: 'npm install @orkestral/venom' },
      { title: 'Iniciar Script', description: 'Executa o script de inicialização do bot', command: 'node index.js' }
    ],
    installationSteps: [
      { title: 'Instalar Node.js', description: 'Tenha Node.js 18+ instalado.', command: 'node -v' },
      { title: 'Criar Projeto', description: 'Inicialize o npm e instale o venom.', command: 'npm init -y && npm install @orkestral/venom' },
      { title: 'Escanear QR Code', description: 'Execute o script e leia o QR Code no terminal.', command: 'node index.js' }
    ],
    supportedDistros: [{ name: 'Ubuntu / Debian com Node.js', command: 'npm install @orkestral/venom' }],
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: true, cli: true },
    applicabilityMetrics: { enterpriseReady: 85, researchFocus: 30, personalUse: 90, edgeComputing: 45 }
  },
  {
    id: 'kong-gateway',
    position: 21,
    name: 'Kong Gateway',
    category: 'api',
    focus: 'O API Gateway cloud-native mais performático do mercado para gerenciamento, segurança e governança de APIs',
    brandCode: 'KNG',
    accentHex: '#003459',
    visualCategory: 'k8s',
    imageCaption: 'Kong Gateway — Roteamento ultrarrápido, autenticação e rate limiting de APIs',
    advantages: [
      { tag: 'Performance Extrema', explanation: 'Construído em NGINX e Lua/OpenResty com latência na casa dos sub-milissegundos para milhões de requisições.' },
      { tag: 'Plugins de Segurança', explanation: 'Rate limiting, OAuth2, autenticação JWT, CORS, validação de schemas e transformação de payloads.' },
      { tag: 'Portal do Desenvolvedor', explanation: 'Documentação e catálogo de APIs com suporte a customização de marca e portal de desenvolvedor.' }
    ],
    examples: 'Bancos e Fintechs, Arquiteturas de Microsserviços, Gateways de API Corporativos',
    detailedExamples: [
      { title: 'Segurança Centralizada de Microsserviços', description: 'Kong recebe todas as requisições públicas, valida tokens JWT e faz rate limit antes de encaminhar aos serviços.' },
      { title: 'Portal de APIs para Parceiros', description: 'Empresa expõe suas APIs B2B para parceiros com documentação interativa e geração de credenciais.' }
    ],
    hardwareMin: '1 GB / 1 núcleo / 15 GB SSD',
    hardwareRec: '4 GB / 2 núcleos / 30 GB SSD',
    difficulty: 'Médio',
    targetAudience: 'Arquitetos de software, engenheiros de backend e times de DevOps',
    subcategories: ['API Gateway', 'Microservices', 'OpenResty'],
    repoUrl: 'https://github.com/Kong/kong',
    installCommand: 'docker run -d --name kong-gateway -p 8000:8000 -p 8443:8443 -p 8001:8001 kong:latest',
    commands: [
      { title: 'Iniciar Modo DB-Less', description: 'Roda Kong sem banco via arquivo kong.yml', command: 'docker run -d -p 8000:8000 -p 8001:8001 -e "KONG_DATABASE=off" kong:latest' },
      { title: 'Testar Admin API', description: 'Checa status do gateway na porta administrativa', command: 'curl -i http://localhost:8001/' },
      { title: 'Listar Rotas', description: 'Consulta rotas cadastradas no gateway', command: 'curl -i http://localhost:8001/routes' }
    ],
    installationSteps: [
      { title: 'Configurar Postgres', description: 'Opcional para modo com banco de dados.', command: 'docker run -d --name kong-database postgres:13' },
      { title: 'Executar Migrações', description: 'Inicialize as tabelas do Kong.', command: 'docker run --rm --link kong-database:kong-database kong:latest kong migrations bootstrap' },
      { title: 'Subir Gateway', description: 'Inicie o container principal do Kong.', command: 'docker compose up -d' }
    ],
    supportedDistros: [{ name: 'Ubuntu / Debian / RHEL', command: 'apt install kong' }],
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: true, cli: true },
    applicabilityMetrics: { enterpriseReady: 98, researchFocus: 40, personalUse: 75, edgeComputing: 50 }
  },
  {
    id: 'hasura-graphql',
    position: 22,
    name: 'Hasura GraphQL',
    category: 'api',
    focus: 'Geração instantânea de APIs GraphQL e REST em tempo real com controle de acesso granular sobre SQL',
    brandCode: 'HAS',
    accentHex: '#3970fd',
    visualCategory: 'k8s',
    imageCaption: 'Hasura GraphQL Engine — APIs instantâneas e seguras sobre PostgreSQL',
    advantages: [
      { tag: 'Instant GraphQL sobre Postgres', explanation: 'Conecte ao seu banco de dados e tenha em segundos uma API GraphQL completa com queries, mutations e subscriptions.' },
      { tag: 'Controle de Acesso Granular', explanation: 'Permissões por linha e coluna integradas com JWT/Webhook para segurança enterprise sem código extra.' },
      { tag: 'Subscrições em Tempo Real', explanation: 'WebSockets de alta performance para sincronizar dados em tempo real com frontends React/Vue.' }
    ],
    examples: 'Backends Rápidos para Apps Web e Mobile, Painéis em Tempo Real, Integração de Múltiplos Bancos',
    detailedExamples: [
      { title: 'API em Tempo Real para Delivery', description: 'Aplicativo de entregas acompanha movimentação do entregador no mapa usando subscrições GraphQL Hasura.' },
      { title: 'Camada de Dados Segura', description: 'Hasura garante que clientes só leiam seus próprios dados com base no claim do token JWT.' }
    ],
    hardwareMin: '1 GB / 1 núcleo / 10 GB SSD',
    hardwareRec: '2 GB / 2 núcleos / 20 GB SSD',
    difficulty: 'Fácil',
    targetAudience: 'Desenvolvedores frontend, fullstack e arquitetos de dados',
    subcategories: ['Instant GraphQL', 'PostgreSQL APIs', 'Role-Based Access'],
    repoUrl: 'https://github.com/hasura/graphql-engine',
    installCommand: 'docker run -d -p 8080:8080 hasura/graphql-engine:latest',
    commands: [
      { title: 'Iniciar Hasura', description: 'Inicia container oficial do Hasura', command: 'docker run -d -p 8080:8080 -e HASURA_GRAPHQL_DATABASE_URL=postgres://... hasura/graphql-engine' },
      { title: 'Abrir Console', description: 'Console web disponível em http://localhost:8080/console', command: 'hasura console' }
    ],
    installationSteps: [
      { title: 'Obter compose.yaml', description: 'Baixe o modelo oficial com Postgres.', command: 'curl https://raw.githubusercontent.com/hasura/graphql-engine/master/install-manifests/docker-compose/docker-compose.yaml -o docker-compose.yml' },
      { title: 'Definir Senha Admin', description: 'Configure HASURA_GRAPHQL_ADMIN_SECRET no arquivo.', command: 'nano docker-compose.yml' },
      { title: 'Iniciar Stack', description: 'Execute e acesse o console web.', command: 'docker compose up -d' }
    ],
    supportedDistros: [{ name: 'Qualquer Linux com Docker', command: 'docker compose up -d' }],
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: true, cli: true },
    applicabilityMetrics: { enterpriseReady: 96, researchFocus: 45, personalUse: 85, edgeComputing: 35 }
  },

  // ==========================================
  // 5. FRAMEWORKS LOW-CODE & PORTAIS
  // ==========================================
  {
    id: 'appsmith',
    position: 23,
    name: 'Appsmith',
    category: 'framework',
    focus: 'Plataforma líder open-source low-code para criar portais internos, painéis e ferramentas de negócios',
    brandCode: 'APP',
    accentHex: '#f97316',
    visualCategory: 'desktop',
    imageCaption: 'Appsmith — Portais internos, CRUDs e painéis operacionais low-code',
    advantages: [
      { tag: 'Drag & Drop de Widgets', explanation: 'Mais de 45 widgets prontos (tabelas, gráficos, formulários, modais, mapas) configuráveis visualmente.' },
      { tag: 'JavaScript em Todo Lugar', explanation: 'Escreva código JS moderno dentro de qualquer propriedade para transformar dados e chamar APIs.' },
      { tag: 'White Label Enterprise', explanation: 'Personalize domínio, logo de login, favicon e tema completo para criar portais de marca própria.' }
    ],
    examples: 'Painéis de Moderação de Conteúdo, Gestão de Reembolsos Internos, Telas de Operação Logística',
    detailedExamples: [
      { title: 'Painel de Operações Logísticas', description: 'Equipe de operações rastreia pedidos, edita status no Postgres e dispara e-mails via SendGrid.' },
      { title: 'Portal do Franqueado White Label', description: 'Franqueados acessam portal customizado com a logo da rede para consultar metas e fazer pedidos.' }
    ],
    hardwareMin: '4 GB / 2 núcleos / 20 GB SSD',
    hardwareRec: '8 GB / 4 núcleos / 40 GB SSD',
    difficulty: 'Fácil',
    targetAudience: 'Desenvolvedores internos, gerentes de TI e agências',
    subcategories: ['Low-Code Platform', 'Internal Tools', 'Admin Portals'],
    repoUrl: 'https://github.com/appsmithorg/appsmith',
    installCommand: 'docker run -d --name appsmith -p 80:80 -p 443:443 -v appsmith_data:/appsmith-data appsmith/appsmith-ce',
    commands: [
      { title: 'Iniciar Appsmith', description: 'Sobe imagem tudo-em-um do Appsmith', command: 'docker run -d --name appsmith -p 80:80 -v appsmith_data:/appsmith-data appsmith/appsmith-ce' },
      { title: 'Verificar Logs', description: 'Monitora inicialização do backend e MongoDB', command: 'docker logs -f appsmith' },
      { title: 'Reiniciar', description: 'Reinicia o container em produção', command: 'docker restart appsmith' }
    ],
    installationSteps: [
      { title: 'Executar Container', description: 'Inicie o container oficial com volume persistente.', command: 'docker run -d --name appsmith -p 80:80 -v appsmith_data:/appsmith-data appsmith/appsmith-ce' },
      { title: 'Criar Administrador', description: 'Abra o navegador no IP da máquina e crie o usuário master.' },
      { title: 'Conectar Dados', description: 'Adicione suas fontes de dados (Postgres, MySQL, REST, GraphQL).' }
    ],
    supportedDistros: [{ name: 'Ubuntu / Debian com Docker', command: 'docker compose up -d' }],
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: true, cli: true },
    applicabilityMetrics: { enterpriseReady: 95, researchFocus: 30, personalUse: 80, edgeComputing: 20 }
  },
  {
    id: 'tooljet',
    position: 24,
    name: 'ToolJet',
    category: 'framework',
    focus: 'Framework open-source moderno para construir ferramentas internas e portais com extensibilidade Node/Python',
    brandCode: 'TLJ',
    accentHex: '#4f46e5',
    visualCategory: 'desktop',
    imageCaption: 'ToolJet — Construção rápida de ferramentas internas com plugins e IA',
    advantages: [
      { tag: 'Conectores Extensos', explanation: 'Conexão nativa com PostgreSQL, MongoDB, Snowflake, Google Sheets, Stripe, AWS S3 e APIs REST.' },
      { tag: 'Suporte a Python e JS', explanation: 'Execute transformações de dados em Python ou JavaScript dentro do navegador.' },
      { tag: 'White Label Completo', explanation: 'Remoção de referências ao ToolJet, logo personalizado e cores corporativas.' }
    ],
    examples: 'Painéis de Suporte ao Cliente, Sistemas de Aprovação de Crédito, Cadastros Corporativos',
    detailedExamples: [
      { title: 'Sistema de Aprovação Financeira', description: 'Gestores aprovam solicitações de despesas com visualização de comprovantes anexados no S3.' },
      { title: 'Portal de Gestão de Parceiros', description: 'Parceiros comerciais acessam relatórios e enviam notas com interface estilizada com a marca da empresa.' }
    ],
    hardwareMin: '3 GB / 2 núcleos / 20 GB SSD',
    hardwareRec: '6 GB / 4 núcleos / 40 GB SSD',
    difficulty: 'Fácil',
    targetAudience: 'Times de engenharia e operações de TI',
    subcategories: ['Low-Code Builder', 'Business Tools', 'Extensible'],
    repoUrl: 'https://github.com/ToolJet/ToolJet',
    installCommand: 'docker compose up -d',
    commands: [
      { title: 'Iniciar Stack', description: 'Sobe ToolJet Server, Client e PostgreSQL', command: 'docker compose up -d' },
      { title: 'Criar Usuário', description: 'Cria usuário administrador via CLI', command: 'npm run --prefix server db:seed' }
    ],
    installationSteps: [
      { title: 'Clonar Repositório', description: 'Baixe o repositório oficial.', command: 'git clone https://github.com/ToolJet/ToolJet.git' },
      { title: 'Configurar .env', description: 'Ajuste segredos e URLs do servidor.', command: 'cp .env.example .env' },
      { title: 'Subir Containers', description: 'Execute o docker compose.', command: 'docker compose up -d' }
    ],
    supportedDistros: [{ name: 'Ubuntu / Debian com Docker', command: 'docker compose up -d' }],
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: true, cli: true },
    applicabilityMetrics: { enterpriseReady: 92, researchFocus: 30, personalUse: 80, edgeComputing: 20 }
  },
  {
    id: 'budibase',
    position: 25,
    name: 'Budibase',
    category: 'framework',
    focus: 'Plataforma all-in-one para criar portais internos, formulários e automações com banco de dados embutido',
    brandCode: 'BDB',
    accentHex: '#18181b',
    visualCategory: 'desktop',
    imageCaption: 'Budibase — Portais e formulários com banco embutido e automações',
    advantages: [
      { tag: 'Banco de Dados Embutido', explanation: 'Já vem com banco de dados próprio (CouchDB) ou conecta aos seus bancos SQL/NoSQL existentes.' },
      { tag: 'Geração de CRUDs em 1 Minuto', explanation: 'Gera automaticamente telas de listagem, criação, edição e exclusão a partir das tabelas.' },
      { tag: 'Automações Integradas', explanation: 'Motor de automação que dispara e-mails, webhooks e atualizações no banco sem ferramentas externas.' }
    ],
    examples: 'Sistemas de Inventário e Almoxarifado, Formulários de Onboarding de Funcionários, Portais de RH',
    detailedExamples: [
      { title: 'Controle de Almoxarifado e Ativos', description: 'Funcionários registram empréstimo de equipamentos com leitura de código de barras e assinatura.' },
      { title: 'Formulários Externos de Coleta', description: 'Formulários responsivos embeddáveis ou com link direto para captar dados de fornecedores.' }
    ],
    hardwareMin: '2 GB / 2 núcleos / 20 GB SSD',
    hardwareRec: '4 GB / 4 núcleos / 40 GB SSD',
    difficulty: 'Fácil',
    targetAudience: 'Pequenas empresas, agências e desenvolvedores que buscam agilidade',
    subcategories: ['All-in-One Builder', 'CRUD Generator', 'Built-in DB'],
    repoUrl: 'https://github.com/Budibase/budibase',
    installCommand: 'docker compose up -d',
    commands: [
      { title: 'Iniciar Budibase', description: 'Sobe todos os containers da stack Budibase', command: 'docker compose up -d' },
      { title: 'Ver Status', description: 'Checa status dos serviços', command: 'docker compose ps' }
    ],
    installationSteps: [
      { title: 'Baixar Compose', description: 'Obtenha o arquivo oficial de deploy.', command: 'curl -O https://raw.githubusercontent.com/Budibase/budibase/develop/hosting/docker-compose.yaml' },
      { title: 'Iniciar', description: 'Execute o docker compose na porta 10000.', command: 'docker compose up -d' },
      { title: 'Criar App', description: 'Acesse http://localhost:10000 para começar.' }
    ],
    supportedDistros: [{ name: 'Ubuntu / Debian com Docker', command: 'docker compose up -d' }],
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: true, cli: true },
    applicabilityMetrics: { enterpriseReady: 91, researchFocus: 25, personalUse: 85, edgeComputing: 25 }
  },
  {
    id: 'refine-framework',
    position: 26,
    name: 'Refine',
    category: 'framework',
    focus: 'Meta-framework React headless open-source para construir painéis administrativos e portais enterprise',
    brandCode: 'REF',
    accentHex: '#0ea5e9',
    visualCategory: 'desktop',
    imageCaption: 'Refine — O meta-framework React para criar painéis administrativos sob medida',
    advantages: [
      { tag: 'Headless por Natureza', explanation: 'Compatível com qualquer UI: Tailwind, Ant Design, Material UI, Mantine ou HTML puro.' },
      { tag: 'Roteamento & Autenticação', explanation: 'Gerenciamento automático de estado, filtros, paginação e permissões com React Query.' },
      { tag: '100% White Label de Código', explanation: 'Você tem controle total de cada pixel e linha de código — sem nenhuma dependência de marca externa.' }
    ],
    examples: 'SaaS B2B com Painel de Controle, Portais Financeiros Customizados, Sistemas ERP Modernos',
    detailedExamples: [
      { title: 'Painel SaaS B2B de Gestão', description: 'Painel de controle com Ant Design consumindo API NestJS com autenticação multi-tenant.' },
      { title: 'Dashboard Administrativo Next.js', description: 'Dashboard corporativo integrado ao Next.js com geração estática e SSR para máxima performance.' }
    ],
    hardwareMin: '1 GB / 1 núcleo / 10 GB SSD',
    hardwareRec: '2 GB / 2 núcleos / 20 GB SSD',
    difficulty: 'Médio',
    targetAudience: 'Desenvolvedores React e engenheiros frontend',
    subcategories: ['React Meta-Framework', 'Headless Admin', 'Enterprise UI'],
    repoUrl: 'https://github.com/refinedev/refine',
    installCommand: 'npm create refine-app@latest',
    commands: [
      { title: 'Criar Projeto', description: 'Inicia assistente interativo do Refine', command: 'npm create refine-app@latest meu-app' },
      { title: 'Iniciar Dev', description: 'Roda servidor de desenvolvimento Vite/Next.js', command: 'npm run dev' },
      { title: 'Build Produção', description: 'Gera pacote estático ou SSR otimizado', command: 'npm run build' }
    ],
    installationSteps: [
      { title: 'Executar CLI', description: 'Escolha seu framework (Vite, Next.js, Remix) e UI library.', command: 'npm create refine-app@latest' },
      { title: 'Conectar Provedor', description: 'Selecione REST, GraphQL, Supabase ou Strapi como data provider.' },
      { title: 'Desenvolver', description: 'Construa páginas tipadas com hooks de useTable e useForm.' }
    ],
    supportedDistros: [{ name: 'Qualquer sistema com Node.js', command: 'npm run dev' }],
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: true, cli: true },
    applicabilityMetrics: { enterpriseReady: 96, researchFocus: 40, personalUse: 85, edgeComputing: 45 }
  },
  {
    id: 'illa-cloud',
    position: 27,
    name: 'ILLA Cloud',
    category: 'framework',
    focus: 'Plataforma de desenvolvimento rápido com integração direta de IA, bancos de dados e automações',
    brandCode: 'ILL',
    accentHex: '#6366f1',
    visualCategory: 'desktop',
    imageCaption: 'ILLA Cloud — Construção ágil de ferramentas e fluxos com IA',
    advantages: [
      { tag: 'Componentes Reativos', explanation: 'Construção rápida com dezenas de componentes prontos para desktop e mobile.' },
      { tag: 'Agentes de IA Embutidos', explanation: 'Integração facilitada com modelos de linguagem para geração e processamento de texto.' },
      { tag: 'Self-Hosted Docker', explanation: 'Disponível para rodar na sua própria infraestrutura com controle total de dados.' }
    ],
    examples: 'Ferramentas Rápidas de Operação, Telas de Atendimento Interno, Dashboards de BI',
    detailedExamples: [
      { title: 'Central de Operação de TI', description: 'Monitora filas de mensagens e reinicia serviços através de chamadas a webhooks protegidos.' },
      { title: 'Assistente de Validação de Cadastros', description: 'Operador revisa dados cadastrais com auxílio de IA que resume divergências de documentos.' }
    ],
    hardwareMin: '2 GB / 2 núcleos / 20 GB SSD',
    hardwareRec: '4 GB / 4 núcleos / 30 GB SSD',
    difficulty: 'Fácil',
    targetAudience: 'Desenvolvedores e equipes de automação',
    subcategories: ['Low-Code AI', 'Rapid Builder', 'Data Connectors'],
    repoUrl: 'https://github.com/illacloud/illa-builder',
    installCommand: 'docker compose up -d',
    commands: [
      { title: 'Iniciar ILLA', description: 'Sobe ILLA Builder via Docker Compose', command: 'docker compose up -d' },
      { title: 'Verificar Logs', description: 'Acompanha logs dos containers', command: 'docker compose logs -f' }
    ],
    installationSteps: [
      { title: 'Clonar Repositório', description: 'Baixe o repositório oficial.', command: 'git clone https://github.com/illacloud/deploy-illa-manually.git' },
      { title: 'Subir Stack', description: 'Inicie os containers na porta 80.', command: 'docker compose up -d' },
      { title: 'Acessar Web', description: 'Abra no navegador e crie o usuário inicial.' }
    ],
    supportedDistros: [{ name: 'Ubuntu / Debian com Docker', command: 'docker compose up -d' }],
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: true, cli: true },
    applicabilityMetrics: { enterpriseReady: 90, researchFocus: 35, personalUse: 80, edgeComputing: 20 }
  },

  // ==========================================
  // 6. AUTOMATIZADORES DE FLUXO (Workflows / iPaaS)
  // ==========================================
  {
    id: 'n8n',
    position: 28,
    name: 'n8n',
    category: 'workflow',
    focus: 'O orquestrador visual de fluxos de trabalho e automações mais poderoso com suporte nativo a IA',
    brandCode: 'N8N',
    accentHex: '#ea580c',
    visualCategory: 'k8s',
    imageCaption: 'n8n — Automações visuais, pipelines de dados e agentes de IA integrados',
    advantages: [
      { tag: 'Mais de 400 Conectores', explanation: 'Integrações prontas para todos os principais CRMs, bancos de dados, mensageiros e serviços de nuvem.' },
      { tag: 'Nós de IA & LangChain', explanation: 'Crie agentes autônomos, chamadas de tools, RAG e raciocínio diretamente dentro dos seus fluxos.' },
      { tag: 'Código JS/Python Livre', explanation: 'Execute scripts JavaScript ou Python para manipular dados complexos com total flexibilidade.' }
    ],
    examples: 'Automações de Vendas e CRM, Sincronização Bidirecional de Dados, Pipelines de IA e Alertas',
    detailedExamples: [
      { title: 'Onboarding Automatizado de Clientes', description: 'Novo pagamento aprovado dispara criação de conta no banco, envio de WhatsApp e notificação no Slack.' },
      { title: 'Agente de IA de Suporte', description: 'Fluxo que recebe e-mails de clientes, classifica intenção com IA, consulta o CRM e gera rascunho de resposta.' }
    ],
    hardwareMin: '1.5 GB / 1 núcleo / 15 GB SSD',
    hardwareRec: '4 GB / 2 núcleos / 30 GB SSD',
    difficulty: 'Fácil',
    targetAudience: 'Especialistas em automação, agências e engenheiros de dados',
    subcategories: ['Workflow Automation', 'iPaaS', 'AI Workflows'],
    repoUrl: 'https://github.com/n8n-io/n8n',
    installCommand: 'docker run -d --name n8n -p 5678:5678 -v n8n_data:/home/node/.n8n docker.n8n.io/n8nio/n8n',
    commands: [
      { title: 'Iniciar n8n', description: 'Sobe o container com volume persistente', command: 'docker run -d --name n8n -p 5678:5678 -v n8n_data:/home/node/.n8n docker.n8n.io/n8nio/n8n' },
      { title: 'Logs de Execução', description: 'Acompanha logs dos fluxos executados', command: 'docker logs -f n8n' },
      { title: 'Atualizar Versão', description: 'Puxa a versão mais recente da imagem', command: 'docker pull docker.n8n.io/n8nio/n8n && docker restart n8n' }
    ],
    installationSteps: [
      { title: 'Configurar Docker', description: 'Tenha o Docker instalado no servidor.', command: 'curl -fsSL https://get.docker.com | sh' },
      { title: 'Configurar compose.yaml', description: 'Defina variáveis de webhook e domínio com SSL.', command: 'nano docker-compose.yml' },
      { title: 'Iniciar e Registrar', description: 'Acesse https://seu-dominio.com para criar o usuário owner.', command: 'docker compose up -d' }
    ],
    supportedDistros: [{ name: 'Ubuntu / Debian com Docker', command: 'docker run -d -p 5678:5678 docker.n8n.io/n8nio/n8n' }],
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: true, cli: true },
    applicabilityMetrics: { enterpriseReady: 97, researchFocus: 50, personalUse: 92, edgeComputing: 30 }
  },
  {
    id: 'activepieces',
    position: 29,
    name: 'Activepieces',
    category: 'workflow',
    focus: 'A alternativa moderna, rápida e 100% open-source ao Zapier e Make com visual simplificado',
    brandCode: 'ACT',
    accentHex: '#6366f1',
    visualCategory: 'k8s',
    imageCaption: 'Activepieces — Automação no-code intuitiva alternativa ao Zapier',
    advantages: [
      { tag: 'Interface Limpa & Intuitiva', explanation: 'Visual ultra moderno e fácil para usuários não técnicos montarem integrações em minutos.' },
      { tag: 'Peças Open Source em TypeScript', explanation: 'Todas as peças de integração são escritas em TypeScript com código aberto e fáceis de extender.' },
      { tag: 'White Label Nativo no Enterprise', explanation: 'Permite alterar logo, favicon, cores e domínio para revender automações a clientes.' }
    ],
    examples: 'Automações de Marketing Digital, Disparo de Webhooks, Sincronização de Planilhas e Bancos',
    detailedExamples: [
      { title: 'Captura de Leads e Notificação', description: 'Novo lead capturado no formulário é salvo no Google Sheets e enviado para grupo do WhatsApp.' },
      { title: 'SaaS de Automação para Agências', description: 'Agência entrega para clientes finais acesso a um portal de automações com sua própria marca.' }
    ],
    hardwareMin: '2 GB / 2 núcleos / 20 GB SSD',
    hardwareRec: '4 GB / 4 núcleos / 30 GB SSD',
    difficulty: 'Fácil',
    targetAudience: 'Agências de marketing, pequenas empresas e entusiastas no-code',
    subcategories: ['Zapier Alternative', 'No-Code iPaaS', 'Open Pieces'],
    repoUrl: 'https://github.com/activepieces/activepieces',
    installCommand: 'docker compose up -d',
    commands: [
      { title: 'Baixar Compose', description: 'Obtém arquivo de deploy do Activepieces', command: 'git clone https://github.com/activepieces/activepieces.git' },
      { title: 'Iniciar Stack', description: 'Inicia Frontend, Backend e PostgreSQL', command: 'cd activepieces && docker compose up -d' },
      { title: 'Verificar Logs', description: 'Acompanha logs de execução de fluxos', command: 'docker compose logs -f' }
    ],
    installationSteps: [
      { title: 'Clonar Projeto', description: 'Baixe o repositório oficial.', command: 'git clone https://github.com/activepieces/activepieces.git' },
      { title: 'Iniciar Containers', description: 'Suba o docker compose na porta 8080.', command: 'docker compose up -d' },
      { title: 'Acessar Interface', description: 'Abra http://localhost:8080 no navegador.' }
    ],
    supportedDistros: [{ name: 'Ubuntu / Debian com Docker', command: 'docker compose up -d' }],
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: true, cli: true },
    applicabilityMetrics: { enterpriseReady: 92, researchFocus: 25, personalUse: 90, edgeComputing: 25 }
  },
  {
    id: 'windmill',
    position: 30,
    name: 'Windmill',
    category: 'workflow',
    focus: 'Plataforma de alta performance para desenvolvedores criarem scripts, fluxos e UIs em Python, TS e SQL',
    brandCode: 'WND',
    accentHex: '#0ea5e9',
    visualCategory: 'k8s',
    imageCaption: 'Windmill — Workflows escaláveis em código com UIs auto-geradas',
    advantages: [
      { tag: 'Multi-Linguagem Nativo', explanation: 'Escreva scripts em Python, TypeScript/JavaScript, Go, Bash, Rust e SQL no mesmo fluxo.' },
      { tag: 'Performance Brutal', explanation: 'Engine em Rust capaz de processar dezenas de milhares de execuções por segundo com baixa latência.' },
      { tag: 'Geração Automática de UI', explanation: 'Transforme qualquer script em uma aplicação web com formulários gerados a partir dos parâmetros.' }
    ],
    examples: 'ETL de Dados Corporativos, Automações de DevOps e Infraestrutura, Plataformas Internas de Scripts',
    detailedExamples: [
      { title: 'Pipeline de Dados e Backups', description: 'Script Python que faz dump do banco, criptografa, envia para S3 e notifica equipe com relatório.' },
      { title: 'Painel de Suporte para Desenvolvedores', description: 'Scripts com interface gráfica para reiniciar containers, reprocessar filas e consultar logs.' }
    ],
    hardwareMin: '2 GB / 2 núcleos / 20 GB SSD',
    hardwareRec: '4 GB / 4 núcleos / 40 GB SSD',
    difficulty: 'Médio',
    targetAudience: 'Desenvolvedores backend, engenheiros de dados e times de DevOps',
    subcategories: ['Developer Workflows', 'Rust Engine', 'Code-First iPaaS'],
    repoUrl: 'https://github.com/windmill-labs/windmill',
    installCommand: 'docker compose up -d',
    commands: [
      { title: 'Baixar Compose', description: 'Obtém arquivo oficial de deploy', command: 'curl -O https://raw.githubusercontent.com/windmill-labs/windmill/main/docker-compose.yml' },
      { title: 'Subir Windmill', description: 'Inicia Server, Workers e Postgres', command: 'docker compose up -d' },
      { title: 'Verificar Workers', description: 'Checa status dos workers de execução', command: 'docker compose ps' }
    ],
    installationSteps: [
      { title: 'Obter Compose', description: 'Baixe o docker-compose.yml oficial.', command: 'curl -O https://raw.githubusercontent.com/windmill-labs/windmill/main/docker-compose.yml' },
      { title: 'Iniciar Stack', description: 'Execute o docker compose na porta 80.', command: 'docker compose up -d' },
      { title: 'Acessar Hub', description: 'Acesse e explore centenas de scripts comunitários prontos.' }
    ],
    supportedDistros: [{ name: 'Ubuntu / Debian com Docker', command: 'docker compose up -d' }],
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: true, cli: true },
    applicabilityMetrics: { enterpriseReady: 96, researchFocus: 60, personalUse: 85, edgeComputing: 35 }
  },
  {
    id: 'node-red',
    position: 31,
    name: 'Node-RED',
    category: 'workflow',
    focus: 'Programação baseada em fluxos orientada a eventos para IoT, APIs, integração de hardware e automação industrial',
    brandCode: 'NRD',
    accentHex: '#8f0000',
    visualCategory: 'k8s',
    imageCaption: 'Node-RED — Automação de eventos para hardware, IoT e APIs',
    advantages: [
      { tag: 'Baseado em Eventos', explanation: 'Ideal para processar fluxos de dados contínuos, sensores MQTT, WebSockets e automação predial.' },
      { tag: 'Dashboard Visual Integrado', explanation: 'Módulo node-red-dashboard para criar painéis de controle e monitoramento de tempo real.' },
      { tag: 'Leve & Portável', explanation: 'Roda perfeitamente desde uma Raspberry Pi até grandes servidores corporativos.' }
    ],
    examples: 'Automação Industrial (Indústria 4.0), Monitoramento de Sensores IoT, Roteamento de Mensagens MQTT',
    detailedExamples: [
      { title: 'Monitoramento de Temperatura de Datacenter', description: 'Lê sensores via MQTT, aciona refrigeração se passar do limite e dispara alerta no Telegram.' },
      { title: 'Painel de Controle de Fábrica', description: 'Dashboard com gráficos de pressão e produção consumindo dados de PLCs industriais.' }
    ],
    hardwareMin: '512 MB / 1 núcleo / 5 GB SSD',
    hardwareRec: '2 GB / 2 núcleos / 15 GB SSD',
    difficulty: 'Fácil',
    targetAudience: 'Engenheiros de IoT, entusiastas de hardware e técnicos industriais',
    subcategories: ['IoT Workflows', 'MQTT / Hardware', 'Visual Programming'],
    repoUrl: 'https://github.com/node-red/node-red',
    installCommand: 'docker run -d -p 1880:1880 --name nodered -v node_red_data:/data nodered/node-red',
    commands: [
      { title: 'Iniciar Node-RED', description: 'Executa imagem oficial com persistência de dados', command: 'docker run -d -p 1880:1880 -v node_red_data:/data nodered/node-red' },
      { title: 'Ver Logs', description: 'Acompanha mensagens e erros de nós', command: 'docker logs -f nodered' }
    ],
    installationSteps: [
      { title: 'Executar Container', description: 'Suba o container na porta 1880.', command: 'docker run -d -p 1880:1880 nodered/node-red' },
      { title: 'Acessar Editor', description: 'Abra http://localhost:1880 no navegador.' },
      { title: 'Instalar Nós', description: 'Use o Gerenciador de Paleta para instalar nós comunitários.' }
    ],
    supportedDistros: [{ name: 'Raspberry Pi OS / Ubuntu / Debian', command: 'docker run -d -p 1880:1880 nodered/node-red' }],
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: true, cli: true },
    applicabilityMetrics: { enterpriseReady: 90, researchFocus: 60, personalUse: 95, edgeComputing: 90 }
  },
  {
    id: 'huginn',
    position: 32,
    name: 'Huginn',
    category: 'workflow',
    focus: 'O agente autônomo open-source para monitorar a web, raspar dados e disparar ações automatizadas',
    brandCode: 'HUG',
    accentHex: '#059669',
    visualCategory: 'k8s',
    imageCaption: 'Huginn — Agentes autônomos para monitoramento da web e scraping',
    advantages: [
      { tag: 'Agentes Autônomos em Cadeia', explanation: 'Crie agentes que monitoram sites, filtram informações e passam eventos para outros agentes agirem.' },
      { tag: 'Web Scraping Nativo', explanation: 'Raspe sites sem API oficial e transforme dados HTML em feeds estruturados e alertas.' },
      { tag: 'Controle de Privacidade Total', explanation: 'Seus dados de navegação e credenciais nunca passam por servidores de terceiros.' }
    ],
    examples: 'Monitoramento de Preços de Concorrentes, Alertas de Publicações Governamentais, Automação Pessoal',
    detailedExamples: [
      { title: 'Monitor de Licitações e Editais', description: 'Agente raspa diários oficiais diariamente e alerta advogados quando palavras-chave são encontradas.' },
      { title: 'Rastreador de Ofertas', description: 'Compara preços de e-commerce e envia link direto de compra no Telegram quando atinge valor desejado.' }
    ],
    hardwareMin: '1.5 GB / 1 núcleo / 15 GB SSD',
    hardwareRec: '2 GB / 2 núcleos / 25 GB SSD',
    difficulty: 'Médio',
    targetAudience: 'Pesquisadores, analistas de inteligência de mercado e desenvolvedores',
    subcategories: ['Web Scraping', 'Autonomous Agents', 'Event Triggers'],
    repoUrl: 'https://github.com/huginn/huginn',
    installCommand: 'docker run -d -p 3000:3000 huginn/huginn',
    commands: [
      { title: 'Subir Huginn', description: 'Inicia container oficial do Huginn', command: 'docker run -d -p 3000:3000 -e SEED_USERNAME=admin huginn/huginn' },
      { title: 'Logs de Agentes', description: 'Acompanha execuções agendadas', command: 'docker logs -f huginn' }
    ],
    installationSteps: [
      { title: 'Executar Container', description: 'Suba a imagem oficial na porta 3000.', command: 'docker run -d -p 3000:3000 huginn/huginn' },
      { title: 'Acessar Web', description: 'Faça login com usuário padrão e crie seus agentes.' }
    ],
    supportedDistros: [{ name: 'Ubuntu / Debian com Docker', command: 'docker run -d -p 3000:3000 huginn/huginn' }],
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: true, cli: true },
    applicabilityMetrics: { enterpriseReady: 85, researchFocus: 75, personalUse: 90, edgeComputing: 30 }
  },

  // ==========================================
  // 7. CHAT INTEGRÁVEL & EMBEDDÁVEL
  // ==========================================
  {
    id: 'chatwoot',
    position: 33,
    name: 'Chatwoot',
    category: 'livechat',
    focus: 'Plataforma líder open-source de atendimento multicanal com widget de chat embeddável white label',
    brandCode: 'CWT',
    accentHex: '#1f93ff',
    visualCategory: 'k8s',
    imageCaption: 'Chatwoot — Atendimento ao cliente unificado com live chat embeddável',
    advantages: [
      { tag: 'Caixa de Entrada Unificada', explanation: 'Centralize mensagens do widget do site, WhatsApp, Telegram, Instagram, Facebook e E-mail em um só lugar.' },
      { tag: 'Widget Embeddável 100% White Label', explanation: 'Personalize cores, posição, textos de boas-vindas e remova completamente a marca do Chatwoot.' },
      { tag: 'Múltiplos Agentes & Bots', explanation: 'Distribua conversas entre equipes humanas e conecte bots como Dialogflow, Rasa ou Typebot.' }
    ],
    examples: 'Suporte ao Cliente de E-commerce, Central de Vendas Web, Atendimento Omnichannel para SaaS',
    detailedExamples: [
      { title: 'Live Chat de Suporte para E-commerce', description: 'Clientes tiram dúvidas em tempo real no widget da loja e são atendidos por atendentes ou bots.' },
      { title: 'Central Multicanal de Agência', description: 'Agência atende clientes de vários canais (site, WhatsApp e Instagram) em uma única tela organizada.' }
    ],
    hardwareMin: '4 GB / 2 núcleos / 25 GB SSD',
    hardwareRec: '8 GB / 4 núcleos / 50 GB SSD',
    difficulty: 'Fácil',
    targetAudience: 'Empresas de e-commerce, suporte técnico e agências de atendimento',
    subcategories: ['Live Chat Widget', 'Omnichannel Inbox', 'Customer Support'],
    repoUrl: 'https://github.com/chatwoot/chatwoot',
    installCommand: 'docker compose up -d',
    commands: [
      { title: 'Instalador Linux', description: 'Script oficial de instalação no Ubuntu', command: 'wget https://raw.githubusercontent.com/chatwoot/chatwoot/develop/deployment/setup_20.04.sh -O setup.sh && bash setup.sh' },
      { title: 'Subir com Docker', description: 'Inicia stack com PostgreSQL e Redis', command: 'docker compose up -d' },
      { title: 'Executar Migrações', description: 'Prepara banco de dados', command: 'docker compose exec rails bundle exec rails db:chatwoot_prepare' }
    ],
    installationSteps: [
      { title: 'Executar Script Oficial', description: 'Use o script de instalação direta ou Docker.', command: 'bash setup.sh' },
      { title: 'Criar Conta Super Admin', description: 'Acesse o IP do servidor e conclua o cadastro.' },
      { title: 'Criar Canal Webchat', description: 'Gere o script embeddável e adicione ao seu site.' }
    ],
    supportedDistros: [{ name: 'Ubuntu 20.04 / 22.04 LTS', command: 'bash setup.sh' }],
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: true, cli: true },
    applicabilityMetrics: { enterpriseReady: 96, researchFocus: 25, personalUse: 88, edgeComputing: 20 }
  },
  {
    id: 'papercups',
    position: 34,
    name: 'Papercups',
    category: 'livechat',
    focus: 'Widget de live chat open-source leve e personalizável para adicionar suporte em websites e apps',
    brandCode: 'PPC',
    accentHex: '#10b981',
    visualCategory: 'k8s',
    imageCaption: 'Papercups — Widget de live chat open-source leve e personalizável',
    advantages: [
      { tag: 'Widget React Leve', explanation: 'Componente React e script JavaScript ultraleve que não afeta o tempo de carregamento da página.' },
      { tag: 'Integração com Slack', explanation: 'Responda clientes diretamente do seu canal no Slack sem precisar abrir outro painel.' },
      { tag: 'Design Flexível', explanation: 'Ajuste cores, fontes, títulos e comportamentos de abertura do chat.' }
    ],
    examples: 'Chat de Suporte em Landing Pages, Suporte Integrado ao Slack para Startups, Live Chat em Apps Mobile',
    detailedExamples: [
      { title: 'Atendimento via Slack', description: 'Clientes conversam no widget do site e o time de fundadores responde diretamente de um canal no Slack.' },
      { title: 'Widget com Cores da Marca', description: 'Widget integrado com a paleta exata da landing page da empresa sem nenhuma logo de terceiros.' }
    ],
    hardwareMin: '1.5 GB / 1 núcleo / 15 GB SSD',
    hardwareRec: '2 GB / 2 núcleos / 25 GB SSD',
    difficulty: 'Fácil',
    targetAudience: 'Startups, desenvolvedores web e pequenas empresas',
    subcategories: ['Lightweight Live Chat', 'Slack Integration', 'React Widget'],
    repoUrl: 'https://github.com/papercups-io/papercups',
    installCommand: 'docker compose up -d',
    commands: [
      { title: 'Iniciar com Docker', description: 'Sobe o Papercups com Elixir e PostgreSQL', command: 'docker compose up -d' },
      { title: 'Verificar Logs', description: 'Acompanha mensagens em tempo real', command: 'docker compose logs -f' }
    ],
    installationSteps: [
      { title: 'Clonar Projeto', description: 'Obtenha o repositório oficial.', command: 'git clone https://github.com/papercups-io/papercups.git' },
      { title: 'Iniciar Stack', description: 'Suba os containers.', command: 'docker compose up -d' },
      { title: 'Copiar Script Embed', description: 'Gere a tag script e insira no cabeçalho do site.' }
    ],
    supportedDistros: [{ name: 'Ubuntu / Debian com Docker', command: 'docker compose up -d' }],
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: true, cli: true },
    applicabilityMetrics: { enterpriseReady: 88, researchFocus: 20, personalUse: 85, edgeComputing: 30 }
  },
  {
    id: 'chaskiq',
    position: 35,
    name: 'Chaskiq',
    category: 'livechat',
    focus: 'Plataforma de mensagens conversacionais e marketing com chat embeddável alternativo ao Intercom',
    brandCode: 'CHK',
    accentHex: '#6366f1',
    visualCategory: 'k8s',
    imageCaption: 'Chaskiq — Mensageria conversacional e marketing estilo Intercom',
    advantages: [
      { tag: 'Alternativa ao Intercom', explanation: 'Live chat, mensagens proativas, tours guiados no produto e campanhas por e-mail.' },
      { tag: 'App Store de Plugins', explanation: 'Conecte WhatsApp, Twitter, Slack, Zoom e ferramentas de CRM diretamente no chat.' },
      { tag: 'Customização de Marca', explanation: 'Estilize o widget e os e-mails transacionais com identidade própria da sua empresa.' }
    ],
    examples: 'Onboarding de Usuários SaaS, Campanhas Proativas no Produto, Suporte ao Cliente',
    detailedExamples: [
      { title: 'Engajamento em SaaS', description: 'Dispara mensagens automáticas quando usuários completam etapas do onboarding dentro do produto.' },
      { title: 'Central de Ajuda Integrada ao Chat', description: 'Clientes buscam artigos de suporte diretamente dentro da janela de chat antes de chamar um atendente.' }
    ],
    hardwareMin: '2 GB / 2 núcleos / 20 GB SSD',
    hardwareRec: '4 GB / 4 núcleos / 40 GB SSD',
    difficulty: 'Médio',
    targetAudience: 'Empresas de SaaS, plataformas online e times de produto',
    subcategories: ['Intercom Alternative', 'Product Messaging', 'Live Chat'],
    repoUrl: 'https://github.com/chaskiq/chaskiq',
    installCommand: 'docker compose up -d',
    commands: [
      { title: 'Subir Stack', description: 'Inicia Chaskiq com Rails e PostgreSQL', command: 'docker compose up -d' },
      { title: 'Criar App', description: 'Configura o banco e cria a primeira aplicação', command: 'docker compose run web rake db:setup' }
    ],
    installationSteps: [
      { title: 'Clonar Repositório', description: 'Baixe o repositório do Chaskiq.', command: 'git clone https://github.com/chaskiq/chaskiq.git' },
      { title: 'Configurar .env', description: 'Ajuste chaves de encriptação e SMTP.', command: 'cp .env.example .env' },
      { title: 'Iniciar e Embed', description: 'Suba o docker compose e cole o código no seu site.', command: 'docker compose up -d' }
    ],
    supportedDistros: [{ name: 'Ubuntu / Debian com Docker', command: 'docker compose up -d' }],
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: true, cli: true },
    applicabilityMetrics: { enterpriseReady: 91, researchFocus: 25, personalUse: 80, edgeComputing: 20 }
  },
  {
    id: 'livehelperchat',
    position: 36,
    name: 'Live Helper Chat',
    category: 'livechat',
    focus: 'Sistema maduro, robusto e altamente configurável de suporte ao vivo com widget web leve e seguro',
    brandCode: 'LHC',
    accentHex: '#2563eb',
    visualCategory: 'k8s',
    imageCaption: 'Live Helper Chat — Suporte web robusto com dezenas de extensões',
    advantages: [
      { tag: 'Super Leve & Estável', explanation: 'Mais de 10 anos de desenvolvimento contínuo em PHP com altíssima estabilidade e baixo consumo de RAM.' },
      { tag: 'Extensões & Plugins', explanation: 'Suporte a bots, compartilhamento de tela, transcrição de áudio e integração com Telegram/WhatsApp.' },
      { tag: 'Customização Visual Extrema', explanation: 'Dezenas de temas pré-configurados e controle total de CSS para o widget de chat.' }
    ],
    examples: 'Portais Governamentais, Centrais de Atendimento 24/7, Sites de Alta Demanda',
    detailedExamples: [
      { title: 'Central de Suporte Governamental', description: 'Atendimento a cidadãos com segurança de dados estrita em servidores públicos soberanos.' },
      { title: 'Chat de Vendas para E-commerce', description: 'Atendentes recebem notificações sonoras e desktop e acompanham o carrinho do cliente em tempo real.' }
    ],
    hardwareMin: '1 GB / 1 núcleo / 10 GB SSD',
    hardwareRec: '2 GB / 2 núcleos / 20 GB SSD',
    difficulty: 'Fácil',
    targetAudience: 'Departamentos de suporte, provedores de hospedagem e pequenas empresas',
    subcategories: ['Robust Live Chat', 'Screen Sharing', 'PHP Lightweight'],
    repoUrl: 'https://github.com/LiveHelperChat/livehelperchat',
    installCommand: 'docker run -d -p 8080:80 remdex/livehelperchat',
    commands: [
      { title: 'Iniciar Container', description: 'Sobe Live Helper Chat na porta 8080', command: 'docker run -d -p 8080:80 remdex/livehelperchat' },
      { title: 'Acessar Instalador', description: 'Acesse o instalador web no navegador', command: 'curl -I http://localhost:8080/index.php/site_admin' }
    ],
    installationSteps: [
      { title: 'Subir com Docker', description: 'Execute o container oficial.', command: 'docker run -d -p 8080:80 remdex/livehelperchat' },
      { title: 'Instalar Banco', description: 'Siga o assistente web para configurar o MySQL.', command: 'mysql -e "CREATE DATABASE lhc;"' },
      { title: 'Gerar Widget', description: 'Vá em Configurações > Código do Widget e copie a tag HTML.' }
    ],
    supportedDistros: [{ name: 'Qualquer Linux com PHP ou Docker', command: 'docker run -d -p 8080:80 remdex/livehelperchat' }],
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: true, cli: true },
    applicabilityMetrics: { enterpriseReady: 92, researchFocus: 20, personalUse: 85, edgeComputing: 35 }
  },
  {
    id: 'rocket-chat',
    position: 37,
    name: 'Rocket.Chat',
    category: 'livechat',
    focus: 'Plataforma líder de colaboração e atendimento com widget Omnichannel para websites e conformidade de segurança',
    brandCode: 'RCK',
    accentHex: '#f5455c',
    visualCategory: 'k8s',
    imageCaption: 'Rocket.Chat — Comunicação corporativa com canal Omnichannel live chat',
    advantages: [
      { tag: 'Live Chat Omnichannel', explanation: 'Widget embeddável completo que conversa com os mesmos canais internos da sua equipe.' },
      { tag: 'Segurança & Compliance', explanation: 'Criptografia ponta a ponta (E2EE), conformidade HIPAA, GDPR e auditoria completa de mensagens.' },
      { tag: 'White Label Corporativo', explanation: 'Customização de tema, telas de login, domínio corporativo e aplicativos mobile de marca própria.' }
    ],
    examples: 'Comunicação Interna de Empresas, Suporte Omnichannel ao Cliente, Ambientes de Alta Segurança',
    detailedExamples: [
      { title: 'Comunicação Interna + Suporte', description: 'A mesma plataforma usada pela equipe para conversar internamente atende os clientes que chamam no site.' },
      { title: 'Atendimento Médico em Saúde', description: 'Canal seguro em conformidade com normas de privacidade para atendimento e telemedicina.' }
    ],
    hardwareMin: '2 GB / 2 núcleos / 20 GB SSD',
    hardwareRec: '4 GB / 4 núcleos / 40 GB SSD',
    difficulty: 'Fácil',
    targetAudience: 'Empresas com foco em segurança, hospitais, bancos e agências',
    subcategories: ['Omnichannel Chat', 'Team Collaboration', 'E2EE Security'],
    repoUrl: 'https://github.com/RocketChat/Rocket.Chat',
    installCommand: 'docker compose up -d',
    commands: [
      { title: 'Subir com Docker', description: 'Inicia Rocket.Chat com MongoDB', command: 'docker compose up -d' },
      { title: 'Verificar Status', description: 'Checa status dos serviços', command: 'docker compose ps' }
    ],
    installationSteps: [
      { title: 'Obter Compose', description: 'Baixe o modelo oficial com MongoDB replicaset.', command: 'curl -L https://raw.githubusercontent.com/RocketChat/Docker.Official.ImageBuild/master/docker-compose.yml -o docker-compose.yml' },
      { title: 'Subir Stack', description: 'Inicie na porta 3000.', command: 'docker compose up -d' },
      { title: 'Configurar Livechat', description: 'Ative o recurso Omnichannel em Administração.' }
    ],
    supportedDistros: [{ name: 'Ubuntu / Debian com Docker', command: 'docker compose up -d' }],
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: true, cli: true },
    applicabilityMetrics: { enterpriseReady: 96, researchFocus: 40, personalUse: 85, edgeComputing: 25 }
  },

  // ==========================================
  // 8. FRONTENDS PARA HOSTS & DASHBOARDS
  // ==========================================
  {
    id: 'homarr-dash',
    position: 38,
    name: 'Homarr',
    category: 'hostfrontend',
    focus: 'Dashboard moderno, elegante e reativo para homelab com integração em tempo real de dezenas de serviços',
    brandCode: 'HMR',
    accentHex: '#f43f5e',
    visualCategory: 'desktop',
    imageCaption: 'Homarr — O dashboard moderno para servidores, Docker e homelab',
    advantages: [
      { tag: 'Integrações em Tempo Real', explanation: 'Widgets nativos para Plex, Jellyfin, Sonarr, Radarr, qBittorrent, Pi-hole e métricas de sistema.' },
      { tag: 'Controle de Docker Integrado', explanation: 'Inicie, pause e reinicie containers Docker diretamente a partir do painel.' },
      { tag: 'Visual Customizável', explanation: 'Grid de arrastar e soltar, papéis de parede personalizados, ícones de serviços e temas escuros.' }
    ],
    examples: 'Página Inicial de Servidor Doméstico, Painel de Monitoramento de Homelab, Central de Mídia',
    detailedExamples: [
      { title: 'Central de Homelab Familiar', description: 'Dashboard limpo onde a família acessa Jellyfin, Nextcloud e Home Assistant com 1 clique.' },
      { title: 'Monitor de Containers e Torrents', description: 'Acompanha velocidade de download, uso de CPU e memória do servidor sem precisar abrir terminal.' }
    ],
    hardwareMin: '512 MB / 1 núcleo / 10 GB SSD',
    hardwareRec: '1 GB / 2 núcleos / 20 GB SSD',
    difficulty: 'Fácil',
    targetAudience: 'Entusiastas de homelab, administradores de servidores e usuários self-hosted',
    subcategories: ['Homelab Dashboard', 'Docker Manager', 'Service Aggregator'],
    repoUrl: 'https://github.com/ajnart/homarr',
    installCommand: 'docker run -d --name homarr -p 7575:7575 -v /var/run/docker.sock:/var/run/docker.sock -v homarr_configs:/app/data/configs ghcr.io/ajnart/homarr:latest',
    commands: [
      { title: 'Subir Homarr', description: 'Inicia Homarr com acesso ao socket Docker', command: 'docker run -d --name homarr -p 7575:7575 -v /var/run/docker.sock:/var/run/docker.sock ghcr.io/ajnart/homarr:latest' },
      { title: 'Verificar Logs', description: 'Acompanha logs de inicialização', command: 'docker logs -f homarr' }
    ],
    installationSteps: [
      { title: 'Executar Container', description: 'Suba o container na porta 7575.', command: 'docker run -d -p 7575:7575 ghcr.io/ajnart/homarr:latest' },
      { title: 'Configurar Serviços', description: 'Acesse http://localhost:7575 e adicione seus serviços.' }
    ],
    supportedDistros: [{ name: 'Qualquer Linux com Docker', command: 'docker run -d -p 7575:7575 ghcr.io/ajnart/homarr:latest' }],
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: true, cli: true },
    applicabilityMetrics: { enterpriseReady: 75, researchFocus: 20, personalUse: 98, edgeComputing: 60 }
  },
  {
    id: 'homepage-dash',
    position: 39,
    name: 'Homepage',
    category: 'hostfrontend',
    focus: 'Dashboard moderno, estático e ultra veloz focado em performance e configuração declarativa via YAML',
    brandCode: 'HPG',
    accentHex: '#10b981',
    visualCategory: 'desktop',
    imageCaption: 'Homepage — Painel de serviços estático e ultrarrápido configurado em YAML',
    advantages: [
      { tag: 'Carregamento Instantâneo', explanation: 'Construído em Next.js com geração estática e consumo mínimo absoluto de recursos de hardware.' },
      { tag: 'Centenas de Widgets', explanation: 'Widgets nativos com estatísticas de CPU, tráfego de rede, AdGuard, Proxmox, TrueNAS e Kubernetes.' },
      { tag: 'Configuração via Código (YAML)', explanation: 'Ideal para GitOps — todo o dashboard é definido em arquivos YAML versionáveis.' }
    ],
    examples: 'Painel Central de Infraestrutura, Dashboard de Cluster Proxmox/Kubernetes, Startpage Pessoal',
    detailedExamples: [
      { title: 'Painel de Infraestrutura Proxmox', description: 'Exibe consumo de cada nó do cluster Proxmox, VMs ativas e links rápidos para os consoles.' },
      { title: 'Startpage de Navegador', description: 'Página inicial personalizada que abre instantaneamente com favoritos e status dos servidores.' }
    ],
    hardwareMin: '256 MB / 1 núcleo / 5 GB SSD',
    hardwareRec: '512 MB / 1 núcleo / 10 GB SSD',
    difficulty: 'Fácil',
    targetAudience: 'Administradores de sistemas, entusiastas de automação e usuários de Proxmox/K8s',
    subcategories: ['YAML Dashboard', 'Ultra Fast', 'Infrastructure Monitor'],
    repoUrl: 'https://github.com/gethomepage/homepage',
    installCommand: 'docker run -d --name homepage -p 3000:3000 -v homepage_config:/app/config ghcr.io/gethomepage/homepage:latest',
    commands: [
      { title: 'Iniciar Container', description: 'Sobe Homepage mapeando pasta de configs YAML', command: 'docker run -d --name homepage -p 3000:3000 -v $(pwd)/config:/app/config ghcr.io/gethomepage/homepage:latest' },
      { title: 'Verificar Logs', description: 'Checa validação dos arquivos YAML', command: 'docker logs -f homepage' }
    ],
    installationSteps: [
      { title: 'Criar Pasta de Configs', description: 'Crie a pasta e monte os arquivos YAML.', command: 'mkdir config' },
      { title: 'Subir Container', description: 'Inicie com Docker na porta 3000.', command: 'docker run -d -p 3000:3000 -v $(pwd)/config:/app/config ghcr.io/gethomepage/homepage:latest' }
    ],
    supportedDistros: [{ name: 'Qualquer Linux com Docker', command: 'docker run -d -p 3000:3000 ghcr.io/gethomepage/homepage:latest' }],
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: true, cli: true },
    applicabilityMetrics: { enterpriseReady: 85, researchFocus: 25, personalUse: 98, edgeComputing: 80 }
  },
  {
    id: 'dashy-dash',
    position: 40,
    name: 'Dashy',
    category: 'hostfrontend',
    focus: 'O painel de controle e startpage mais customizável para servidores domésticos com temas infinitos',
    brandCode: 'DSH',
    accentHex: '#8b5cf6',
    visualCategory: 'desktop',
    imageCaption: 'Dashy — Startpage altamente customizável com dezenas de temas e widgets',
    advantages: [
      { tag: 'Mais de 50 Temas Prontos', explanation: 'Paletas prontas (Cyberpunk, Matrix, Nord, Dracula, Material) e suporte a CSS personalizado.' },
      { tag: 'Verificação de Status (Ping)', explanation: 'Verifica automaticamente se seus serviços e sites estão online em tempo real.' },
      { tag: 'Autenticação & Multi-Usuário', explanation: 'Proteja seus links com Keycloak, Authelia ou autenticação simples com usuário e senha.' }
    ],
    examples: 'Painel Corporativo de Links Internos, Startpage de Homelab, Central de Monitoramento de Status',
    detailedExamples: [
      { title: 'Portal de Links para Colaboradores', description: 'Página inicial da empresa com atalhos para ERP, CRM, Webmail e Helpdesk organizados por setor.' },
      { title: 'Dashboard de Homelab com Status', description: 'Exibe cartões com luz verde/vermelha indicando a saúde de cada container e porta de serviço.' }
    ],
    hardwareMin: '512 MB / 1 núcleo / 5 GB SSD',
    hardwareRec: '1 GB / 2 núcleos / 10 GB SSD',
    difficulty: 'Fácil',
    targetAudience: 'Entusiastas de personalização, equipes de TI e usuários domésticos',
    subcategories: ['Highly Customizable', 'Theme Engine', 'Status Checker'],
    repoUrl: 'https://github.com/Lissy93/dashy',
    installCommand: 'docker run -d -p 8080:8080 --name dashy lissy93/dashy:latest',
    commands: [
      { title: 'Iniciar Dashy', description: 'Executa imagem oficial na porta 8080', command: 'docker run -d -p 8080:8080 --name dashy lissy93/dashy:latest' },
      { title: 'Reconstruir Configs', description: 'Aplica alterações feitas no conf.yml', command: 'docker exec -it dashy yarn build' }
    ],
    installationSteps: [
      { title: 'Subir Container', description: 'Inicie com Docker.', command: 'docker run -d -p 8080:8080 lissy93/dashy:latest' },
      { title: 'Acessar Web', description: 'Abra http://localhost:8080 e edite os itens visualmente ou no YAML.' }
    ],
    supportedDistros: [{ name: 'Qualquer Linux com Docker', command: 'docker run -d -p 8080:8080 lissy93/dashy:latest' }],
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: true, cli: true },
    applicabilityMetrics: { enterpriseReady: 80, researchFocus: 20, personalUse: 95, edgeComputing: 65 }
  },
  {
    id: 'flame-dash',
    position: 41,
    name: 'Flame',
    category: 'hostfrontend',
    focus: 'Startpage minimalista, elegante e rápida para servidores e homelabs com gestão simples de favoritos',
    brandCode: 'FLM',
    accentHex: '#f97316',
    visualCategory: 'desktop',
    imageCaption: 'Flame — Dashboard minimalista e limpo para aplicações de servidor',
    advantages: [
      { tag: 'Minimalismo Extremo', explanation: 'Interface limpa sem poluição visual focada em abrir seus apps com rapidez.' },
      { tag: 'Edição Gráfica Direta', explanation: 'Adicione links, ícones e categorias diretamente no navegador sem editar arquivos de texto.' },
      { tag: 'Integração Docker Automática', explanation: 'Detecta automaticamente novos containers através de labels do Docker.' }
    ],
    examples: 'Página Inicial Rápida de Navegador, Central Pessoal de Favoritos de Servidor',
    detailedExamples: [
      { title: 'Startpage de Navegação Diária', description: 'Acesso rápido com barra de busca integrada a múltiplos motores (Google, DuckDuckGo, SearXNG).' }
    ],
    hardwareMin: '256 MB / 1 núcleo / 5 GB SSD',
    hardwareRec: '512 MB / 1 núcleo / 10 GB SSD',
    difficulty: 'Fácil',
    targetAudience: 'Usuários minimalistas e administradores de homelab',
    subcategories: ['Minimal Startpage', 'Docker Labels', 'Fast Access'],
    repoUrl: 'https://github.com/pawelmalak/flame',
    installCommand: 'docker run -d -p 5005:5005 -v flame_data:/app/data pawelmalak/flame:latest',
    commands: [
      { title: 'Subir Flame', description: 'Inicia container oficial na porta 5005', command: 'docker run -d -p 5005:5005 -v flame_data:/app/data pawelmalak/flame:latest' }
    ],
    installationSteps: [
      { title: 'Executar Container', description: 'Suba o container mapeando pasta de dados.', command: 'docker run -d -p 5005:5005 -v flame_data:/app/data pawelmalak/flame:latest' },
      { title: 'Configurar no Navegador', description: 'Acesse http://localhost:5005 e cadastre seus links.' }
    ],
    supportedDistros: [{ name: 'Qualquer Linux com Docker', command: 'docker run -d -p 5005:5005 pawelmalak/flame:latest' }],
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: true, cli: true },
    applicabilityMetrics: { enterpriseReady: 70, researchFocus: 15, personalUse: 95, edgeComputing: 70 }
  },
  {
    id: 'glance-dash',
    position: 42,
    name: 'Glance',
    category: 'hostfrontend',
    focus: 'Dashboard unificado e leve que agrega feeds RSS, clima, servidores, métricas de ações e status de homelab',
    brandCode: 'GLC',
    accentHex: '#3b82f6',
    visualCategory: 'desktop',
    imageCaption: 'Glance — Feed unificado e dashboard pessoal em página única',
    advantages: [
      { tag: 'Feed Unificado Pessoal', explanation: 'Reúne em uma única tela: clima, feeds RSS do Reddit/YouTube/notícias, cotações e status de servidores.' },
      { tag: 'Super Leve em Go', explanation: 'Consome menos de 20 MB de RAM e carrega quase instantaneamente.' },
      { tag: 'Configuração em YAML Único', explanation: 'Fácil de manter, sincronizar e rodar em containers leves.' }
    ],
    examples: 'Painel Diário de Informações, Dashboard de Notícias e Servidores, Startpage Informativa',
    detailedExamples: [
      { title: 'Central de Informações Diárias', description: 'Abra o navegador e veja previsão do tempo, principais notícias de tecnologia e status do servidor.' }
    ],
    hardwareMin: '128 MB / 1 núcleo / 5 GB SSD',
    hardwareRec: '256 MB / 1 núcleo / 10 GB SSD',
    difficulty: 'Fácil',
    targetAudience: 'Entusiastas de produtividade, leitores de RSS e administradores de servidores',
    subcategories: ['RSS & News Aggregator', 'Ultra Lightweight Go', 'Single Page Dashboard'],
    repoUrl: 'https://github.com/glanceapp/glance',
    installCommand: 'docker run -d -p 8080:8080 -v $(pwd)/glance.yml:/app/glance.yml glanceapp/glance',
    commands: [
      { title: 'Iniciar Glance', description: 'Sobe o container do Glance', command: 'docker run -d -p 8080:8080 -v $(pwd)/glance.yml:/app/glance.yml glanceapp/glance' }
    ],
    installationSteps: [
      { title: 'Criar glance.yml', description: 'Defina os widgets desejados no YAML.', command: 'nano glance.yml' },
      { title: 'Subir Container', description: 'Inicie com Docker na porta 8080.', command: 'docker run -d -p 8080:8080 -v $(pwd)/glance.yml:/app/glance.yml glanceapp/glance' }
    ],
    supportedDistros: [{ name: 'Qualquer Linux com Docker', command: 'docker run -d -p 8080:8080 glanceapp/glance' }],
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: true, cli: true },
    applicabilityMetrics: { enterpriseReady: 75, researchFocus: 30, personalUse: 96, edgeComputing: 85 }
  },

  // ==========================================
  // 9. MOTORES DE BUSCA ULTRA RÁPIDOS
  // ==========================================
  {
    id: 'meilisearch',
    position: 43,
    name: 'Meilisearch',
    category: 'search',
    focus: 'O motor de busca instantâneo typo-tolerant mais rápido com respostas na casa dos milissegundos',
    brandCode: 'MLS',
    accentHex: '#ff4081',
    visualCategory: 'os-storage',
    imageCaption: 'Meilisearch — Motor de busca instantâneo tolerante a erros de digitação',
    advantages: [
      { tag: 'Busca em Tempo Real (<50ms)', explanation: 'Respostas enquanto o usuário digita (search-as-you-type) com latência imperceptível.' },
      { tag: 'Tolerância a Erros (Typo-Tolerance)', explanation: 'Encontra os resultados certos mesmo se o usuário digitar palavras com erros ortográficos.' },
      { tag: 'Nativo em Rust', explanation: 'Altíssima eficiência de CPU e memória com suporte nativo a busca híbrida (vetorial + texto).' }
    ],
    examples: 'Busca de Produtos em E-commerce, Pesquisa em Portais de Notícias, Busca Rápida em Aplicativos',
    detailedExamples: [
      { title: 'Busca Instantânea em E-commerce', description: 'Resultados e filtros de categoria atualizam em tempo real a cada letra digitada pelo consumidor.' },
      { title: 'Busca Híbrida Semântica', description: 'Combina busca por palavras-chave com busca vetorial de embeddings da OpenAI para máxima precisão.' }
    ],
    hardwareMin: '1 GB / 1 núcleo / 10 GB SSD',
    hardwareRec: '4 GB / 2 núcleos / 30 GB SSD',
    difficulty: 'Fácil',
    targetAudience: 'Desenvolvedores web, lojas virtuais e plataformas de conteúdo',
    subcategories: ['Instant Search Engine', 'Typo-Tolerance', 'Rust Engine'],
    repoUrl: 'https://github.com/meilisearch/meilisearch',
    installCommand: 'docker run -d -p 7700:7700 -v meili_data:/meili_data getmeili/meilisearch:v1.7',
    commands: [
      { title: 'Subir Meilisearch', description: 'Inicia com chave mestra protegida', command: 'docker run -d -p 7700:7700 -e MEILI_MASTER_KEY=supersecretkey getmeili/meilisearch:v1.7' },
      { title: 'Testar Saúde', description: 'Checa endpoint de health check', command: 'curl http://localhost:7700/health' },
      { title: 'Adicionar Documentos', description: 'Indexa documentos via REST API', command: 'curl -X POST "http://localhost:7700/indexes/produtos/documents" -H "Authorization: Bearer supersecretkey" -H "Content-Type: application/json" --data-binary @produtos.json' }
    ],
    installationSteps: [
      { title: 'Executar Container', description: 'Inicie com Docker definindo a chave mestra.', command: 'docker run -d -p 7700:7700 -e MEILI_MASTER_KEY=minhachave getmeili/meilisearch' },
      { title: 'Indexar Dados', description: 'Envie seus dados JSON via API ou SDK (Python, JS, PHP).' },
      { title: 'Integrar Frontend', description: 'Use o componente instant-meilisearch no React/Vue.' }
    ],
    supportedDistros: [{ name: 'Qualquer Linux com Docker', command: 'docker run -d -p 7700:7700 getmeili/meilisearch' }],
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: true, cli: true },
    applicabilityMetrics: { enterpriseReady: 96, researchFocus: 45, personalUse: 90, edgeComputing: 50 }
  },
  {
    id: 'typesense',
    position: 44,
    name: 'Typesense',
    category: 'search',
    focus: 'Motor de busca veloz em memória com busca facetada e suporte nativo a busca vetorial alternativa ao Algolia',
    brandCode: 'TYP',
    accentHex: '#dc2626',
    visualCategory: 'os-storage',
    imageCaption: 'Typesense — Alternativa open-source ao Algolia rápida e em memória',
    advantages: [
      { tag: 'Alternativa Open ao Algolia', explanation: 'Drop-in replacement com experiência de busca idêntica ao Algolia por uma fração do custo.' },
      { tag: 'Busca em Memória C++', explanation: 'Índices mantidos em RAM com persistência em disco para tempos de resposta inferiores a 10ms.' },
      { tag: 'Busca Vetorial Nativa', explanation: 'Armazene embeddings e faça busca por similaridade sem precisar de banco vetorial separado.' }
    ],
    examples: 'Marketplaces, Portais Imobiliários com Filtros Complexos, Aplicativos de Mídia',
    detailedExamples: [
      { title: 'Busca com Filtros Facetados', description: 'Consumidor filtra imóveis por faixa de preço, bairro e número de quartos com contagens instantâneas.' },
      { title: 'Busca Semântica de Artigos', description: 'Encontra conteúdos pelo significado mesmo quando palavras-chave exatas não são digitadas.' }
    ],
    hardwareMin: '1 GB / 1 núcleo / 10 GB SSD',
    hardwareRec: '4 GB / 2 núcleos / 30 GB SSD',
    difficulty: 'Fácil',
    targetAudience: 'Desenvolvedores de e-commerce, engenheiros de busca e startups',
    subcategories: ['Algolia Alternative', 'In-Memory Search', 'Vector Search'],
    repoUrl: 'https://github.com/typesense/typesense',
    installCommand: 'docker run -d -p 8108:8108 -v typesense_data:/data typesense/typesense:0.25.2 --data-dir /data --api-key=xyz',
    commands: [
      { title: 'Iniciar Typesense', description: 'Executa container com chave de API', command: 'docker run -d -p 8108:8108 -v typesense_data:/data typesense/typesense:0.25.2 --data-dir /data --api-key=minhachave' },
      { title: 'Verificar Saúde', description: 'Checa status do nó', command: 'curl http://localhost:8108/health' }
    ],
    installationSteps: [
      { title: 'Subir Container', description: 'Execute o container na porta 8108.', command: 'docker run -d -p 8108:8108 typesense/typesense:0.25.2' },
      { title: 'Criar Coleção', description: 'Defina o schema de campos e tipos via API.' },
      { title: 'Integrar Busca', description: 'Use o typesense-instantsearch-adapter no frontend.' }
    ],
    supportedDistros: [{ name: 'Qualquer Linux com Docker', command: 'docker run -d -p 8108:8108 typesense/typesense:0.25.2' }],
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: true, cli: true },
    applicabilityMetrics: { enterpriseReady: 95, researchFocus: 45, personalUse: 85, edgeComputing: 45 }
  },
  {
    id: 'searxng',
    position: 45,
    name: 'SearXNG',
    category: 'search',
    focus: 'Metamotor de busca anônimo agregador de múltiplos provedores sem rastreamento ou anúncios',
    brandCode: 'SRX',
    accentHex: '#0284c7',
    visualCategory: 'os-storage',
    imageCaption: 'SearXNG — O metamotor de busca privado e agregador de fontes',
    advantages: [
      { tag: 'Privacidade Absoluta', explanation: 'Não registra endereços IP, não usa cookies de rastreamento e bloqueia anúncios.' },
      { tag: 'Agregação de +70 Motores', explanation: 'Consulta Google, Bing, DuckDuckGo, Wikipedia, Reddit e GitHub simultaneamente.' },
      { tag: 'Customização de Temas', explanation: 'Personalize a interface com seu logo e instale como mecanismo de busca padrão na sua empresa.' }
    ],
    examples: 'Motor de Busca Corporativo Privado, Pesquisa de Inteligência e OSINT, Startpage de Busca Própria',
    detailedExamples: [
      { title: 'Buscador Interno para Escritório', description: 'Funcionários pesquisam na web com privacidade total e sem anúncios personalizados corporativos.' },
      { title: 'Pesquisa OSINT para Jornalistas', description: 'Busca em fontes globais simultâneas sem perfilamento de interesses pelo Google.' }
    ],
    hardwareMin: '512 MB / 1 núcleo / 10 GB SSD',
    hardwareRec: '1 GB / 2 núcleos / 20 GB SSD',
    difficulty: 'Fácil',
    targetAudience: 'Defensores de privacidade, jornalistas, pesquisadores e empresas',
    subcategories: ['Privacy Metasearch', 'No Tracking', 'Multi-Engine Aggregator'],
    repoUrl: 'https://github.com/searxng/searxng',
    installCommand: 'docker run -d -p 8080:8080 -v $(pwd)/searxng:/etc/searxng searxng/searxng',
    commands: [
      { title: 'Subir SearXNG', description: 'Inicia container na porta 8080', command: 'docker run -d -p 8080:8080 -e "SEARXNG_BASE_URL=https://busca.meudominio.com" searxng/searxng' }
    ],
    installationSteps: [
      { title: 'Executar Container', description: 'Suba o SearXNG com Docker.', command: 'docker run -d -p 8080:8080 searxng/searxng' },
      { title: 'Definir como Padrão', description: 'Adicione aos navegadores dos computadores da rede como mecanismo oficial.' }
    ],
    supportedDistros: [{ name: 'Qualquer Linux com Docker', command: 'docker run -d -p 8080:8080 searxng/searxng' }],
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: true, cli: true },
    applicabilityMetrics: { enterpriseReady: 90, researchFocus: 80, personalUse: 98, edgeComputing: 40 }
  },
  {
    id: 'quickwit',
    position: 46,
    name: 'Quickwit',
    category: 'search',
    focus: 'Motor de busca distribuído focado em logs e busca em massa sobre storage S3 alternativo leve ao Elasticsearch',
    brandCode: 'QKW',
    accentHex: '#f59e0b',
    visualCategory: 'os-storage',
    imageCaption: 'Quickwit — Busca massiva de logs em Rust com armazenamento direto em S3',
    advantages: [
      { tag: 'Armazenamento Direto em S3/MinIO', explanation: 'Não precisa de discos SSD caros em cluster: busca diretamente em buckets de storage de objetos.' },
      { tag: 'Compatível com Elasticsearch API', explanation: 'Conecte Grafana ou Jaeger diretamente no Quickwit usando os plugins padrão do Elasticsearch.' },
      { tag: 'Super Eficiente em Rust', explanation: 'Consome até 10x menos memória RAM que uma stack ELK tradicional.' }
    ],
    examples: 'Gestão Centralizada de Logs de Servidores, Rastreamento de Erros de Aplicação, Auditoria de Segurança',
    detailedExamples: [
      { title: 'Central de Logs de Datacenter', description: 'Recebe terabytes de logs diários de centenas de servidores e permite buscas com queries Lucene velozes.' }
    ],
    hardwareMin: '1 GB / 1 núcleo / 15 GB SSD',
    hardwareRec: '4 GB / 4 núcleos / 50 GB SSD',
    difficulty: 'Médio',
    targetAudience: 'Engenheiros de infraestrutura, SREs e times de segurança',
    subcategories: ['Log Search', 'S3 Native Search', 'Elasticsearch Alt'],
    repoUrl: 'https://github.com/quickwit-oss/quickwit',
    installCommand: 'docker run -d -p 7280:7280 quickwit/quickwit:latest run',
    commands: [
      { title: 'Iniciar Quickwit', description: 'Executa imagem oficial na porta 7280', command: 'docker run -d -p 7280:7280 quickwit/quickwit:latest run' }
    ],
    installationSteps: [
      { title: 'Subir Container', description: 'Inicie com Docker.', command: 'docker run -d -p 7280:7280 quickwit/quickwit:latest run' },
      { title: 'Criar Índice de Logs', description: 'Defina o schema de indexação com split em S3.' }
    ],
    supportedDistros: [{ name: 'Qualquer Linux com Docker', command: 'docker run -d -p 7280:7280 quickwit/quickwit:latest run' }],
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: true, cli: true },
    applicabilityMetrics: { enterpriseReady: 94, researchFocus: 45, personalUse: 75, edgeComputing: 35 }
  },
  {
    id: 'zincsearch',
    position: 47,
    name: 'ZincSearch',
    category: 'search',
    focus: 'Motor de busca e indexação leve alternativo ao Elasticsearch que consome apenas cerca de 100 MB de RAM',
    brandCode: 'ZNC',
    accentHex: '#14b8a6',
    visualCategory: 'os-storage',
    imageCaption: 'ZincSearch — Busca e indexação de texto ultraleve em Go',
    advantages: [
      { tag: 'Consumo Mínimo de RAM', explanation: 'Roda confortavelmente com menos de 100 MB de RAM, ideal para VPS pequenas e servidores econômicos.' },
      { tag: 'UI Web Integrada', explanation: 'Já vem com painel visual para consultar índices, fazer queries e visualizar logs sem precisar de Kibana.' },
      { tag: 'Arquivo Binário Único em Go', explanation: 'Fácil de instalar e operar sem máquinas virtuais Java ou configurações complexas.' }
    ],
    examples: 'Busca em Pequenas Aplicações, Agregação de Logs de Aplicação em VPS, Indexação de Documentos',
    detailedExamples: [
      { title: 'Busca de Artigos em Blog', description: 'Indexa conteúdo do CMS e entrega busca rápida consumindo quase nada do servidor.' }
    ],
    hardwareMin: '512 MB / 1 núcleo / 10 GB SSD',
    hardwareRec: '1 GB / 2 núcleos / 20 GB SSD',
    difficulty: 'Fácil',
    targetAudience: 'Desenvolvedores web, pequenas equipes de TI e donos de VPS',
    subcategories: ['Lightweight Elastic Alt', 'Go Engine', 'Built-in Web UI'],
    repoUrl: 'https://github.com/zincsearch/zincsearch',
    installCommand: 'docker run -d -p 4080:4080 -e ZINC_FIRST_ADMIN_USER=admin -e ZINC_FIRST_ADMIN_PASSWORD=secret public.ecr.aws/zincsearch/zincsearch:latest',
    commands: [
      { title: 'Subir ZincSearch', description: 'Inicia container com credenciais admin', command: 'docker run -d -p 4080:4080 -e ZINC_FIRST_ADMIN_USER=admin -e ZINC_FIRST_ADMIN_PASSWORD=secret public.ecr.aws/zincsearch/zincsearch:latest' }
    ],
    installationSteps: [
      { title: 'Executar Container', description: 'Suba o container oficial.', command: 'docker run -d -p 4080:4080 public.ecr.aws/zincsearch/zincsearch:latest' },
      { title: 'Acessar Web UI', description: 'Abra http://localhost:4080 para pesquisar.' }
    ],
    supportedDistros: [{ name: 'Qualquer Linux com Docker', command: 'docker run -d -p 4080:4080 public.ecr.aws/zincsearch/zincsearch:latest' }],
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: true, cli: true },
    applicabilityMetrics: { enterpriseReady: 85, researchFocus: 35, personalUse: 90, edgeComputing: 60 }
  },

  // ==========================================
  // 10. BACKENDS (BaaS)
  // ==========================================
  {
    id: 'supabase',
    position: 48,
    name: 'Supabase',
    category: 'backend',
    focus: 'A alternativa open-source completa ao Firebase com PostgreSQL dedicado, Auth, Realtime e Storage',
    brandCode: 'SUP',
    accentHex: '#3ecf8e',
    visualCategory: 'k8s',
    imageCaption: 'Supabase — Plataforma BaaS corporativa sobre PostgreSQL real',
    advantages: [
      { tag: 'PostgreSQL Real sem Restrições', explanation: 'Acesso total a extensões SQL como pgvector, PostGIS, triggers, RLS (Row Level Security) e PL/pgSQL.' },
      { tag: 'Autenticação & RBAC Completo', explanation: 'Suporte nativo a login social (Google, Apple, GitHub), magic links, SAML SSO e tokens JWT seguros.' },
      { tag: 'Realtime & Storage Integrados', explanation: 'WebSockets em tempo real para sincronizar bancos e serviço de upload de arquivos com CDN.' }
    ],
    examples: 'Backends de Aplicações Web e Mobile Modernas, Plataformas SaaS Multi-Tenant, Projetos com IA e pgvector',
    detailedExamples: [
      { title: 'Backend de Startup SaaS', description: 'Autenticação de usuários, banco relacional com Row Level Security e pagamentos integrados.' },
      { title: 'Busca Semântica com pgvector', description: 'Armazena vetores de embeddings no próprio Postgres e faz buscas de similaridade junto com consultas relacionais.' }
    ],
    hardwareMin: '4 GB / 2 núcleos / 30 GB SSD',
    hardwareRec: '8 GB / 4 núcleos / 60 GB SSD',
    difficulty: 'Fácil',
    targetAudience: 'Desenvolvedores fullstack, engenheiros de dados e startups',
    subcategories: ['BaaS / Firebase Alt', 'PostgreSQL Suite', 'Realtime / Auth'],
    repoUrl: 'https://github.com/supabase/supabase',
    installCommand: 'docker compose up -d',
    commands: [
      { title: 'Clonar Docker', description: 'Baixa a pasta de deploy oficial do Supabase', command: 'git clone --depth 1 https://github.com/supabase/supabase && cd supabase/docker' },
      { title: 'Iniciar Stack', description: 'Sobe todos os microsserviços (Studio, Kong, Auth, PostgREST, DB)', command: 'cp .env.example .env && docker compose up -d' },
      { title: 'Acessar Studio', description: 'Painel web disponível em http://localhost:8000', command: 'docker compose ps' }
    ],
    installationSteps: [
      { title: 'Clonar Pasta Docker', description: 'Clone o repositório oficial do Supabase.', command: 'git clone --depth 1 https://github.com/supabase/supabase' },
      { title: 'Gerar Segredos', description: 'Edite o .env com JWT_SECRET e senhas do Postgres.', command: 'cd supabase/docker && cp .env.example .env' },
      { title: 'Subir Serviços', description: 'Inicie a stack e acesse o Supabase Studio.', command: 'docker compose up -d' }
    ],
    supportedDistros: [{ name: 'Ubuntu / Debian com Docker', command: 'docker compose up -d' }],
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: true, cli: true },
    applicabilityMetrics: { enterpriseReady: 98, researchFocus: 55, personalUse: 92, edgeComputing: 30 }
  },
  {
    id: 'pocketbase',
    position: 49,
    name: 'PocketBase',
    category: 'backend',
    focus: 'Backend open-source em arquivo binário único escrito em Go com SQLite embarcado, Auth, Realtime e Admin UI',
    brandCode: 'PKB',
    accentHex: '#b8cc00',
    visualCategory: 'desktop',
    imageCaption: 'PocketBase — Backend completo em um único executável leve em Go',
    advantages: [
      { tag: 'Executável Único (<50MB)', explanation: 'Sem dependências externas, sem containers pesados: baixe o binário e execute em qualquer servidor.' },
      { tag: 'SQLite com WAL Ultra Veloz', explanation: 'Performance surpreendente de milhares de requisições por segundo com banco embarcado em disco.' },
      { tag: 'Admin UI Completo & SDKs', explanation: 'Interface web nativa para gerenciar coleções, regras de acesso e SDKs oficiais para JS e Dart/Flutter.' }
    ],
    examples: 'Aplicativos Mobile Flutter/React Native, Ferramentas Internas Ágeis, MVPs de Startups',
    detailedExamples: [
      { title: 'Backend de Aplicativo Mobile Flutter', description: 'Autenticação de usuários, upload de fotos de perfil e chat em tempo real com subscrições nativas.' },
      { title: 'Micro-SaaS em VPS Barata', description: 'Roda com estabilidade em VPS de R$ 20/mês consumindo apenas 30 MB de memória RAM.' }
    ],
    hardwareMin: '512 MB / 1 núcleo / 10 GB SSD',
    hardwareRec: '1 GB / 1 núcleo / 20 GB SSD',
    difficulty: 'Fácil',
    targetAudience: 'Desenvolvedores mobile, programadores solo e criadores de MVPs',
    subcategories: ['Single-File BaaS', 'SQLite Embedded', 'Go Engine'],
    repoUrl: 'https://github.com/pocketbase/pocketbase',
    installCommand: './pocketbase serve --http="0.0.0.0:8090"',
    commands: [
      { title: 'Executar Binário', description: 'Inicia o PocketBase na porta 8090', command: './pocketbase serve --http="0.0.0.0:8090"' },
      { title: 'Criar Super Admin', description: 'Cadastra usuário master via linha de comando', command: './pocketbase superuser upsert admin@empresa.com SenhaForte123' },
      { title: 'Subir com Docker', description: 'Executa via container oficial', command: 'docker run -d -p 8090:8090 -v pb_data:/pb_data ghcr.io/muchobien/pocketbase:latest' }
    ],
    installationSteps: [
      { title: 'Baixar Binário', description: 'Baixe o zip da versão para sua arquitetura (Linux x64/arm64).', command: 'wget https://github.com/pocketbase/pocketbase/releases/latest/download/pocketbase_linux_amd64.zip' },
      { title: 'Descompactar', description: 'Extraia o arquivo executável.', command: 'unzip pocketbase_linux_amd64.zip' },
      { title: 'Iniciar Servidor', description: 'Execute o comando serve e abra o Admin UI.', command: './pocketbase serve' }
    ],
    supportedDistros: [{ name: 'Qualquer distribuição Linux / Raspberry Pi / Alpine', command: './pocketbase serve' }],
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: true, cli: true },
    applicabilityMetrics: { enterpriseReady: 85, researchFocus: 30, personalUse: 98, edgeComputing: 90 }
  },
  {
    id: 'appwrite',
    position: 50,
    name: 'Appwrite',
    category: 'backend',
    focus: 'Plataforma BaaS completa e segura para desenvolvedores web, mobile e Flutter com funções serverless',
    brandCode: 'APW',
    accentHex: '#fd366e',
    visualCategory: 'k8s',
    imageCaption: 'Appwrite — Suíte BaaS completa com Auth, DB, Storage e Funções Serverless',
    advantages: [
      { tag: 'Suíte de Recursos Completa', explanation: 'Bancos de dados NoSQL/relacional, autenticação com mais de 30 provedores, armazenamento de arquivos e funções.' },
      { tag: 'Funções Serverless Multi-Linguagem', explanation: 'Execute funções na nuvem escritas em Node.js, Python, PHP, Ruby, Dart, Go e Rust.' },
      { tag: 'Painel Moderno e Intuitivo', explanation: 'Interface elegante para gerenciar múltiplos projetos, equipes de desenvolvedores e métricas de uso.' }
    ],
    examples: 'Jogos Mobile, Aplicativos Flutter e React Native, Aplicações Web com Autenticação e Arquivos',
    detailedExamples: [
      { title: 'Jogo Mobile com Autenticação e Placar', description: 'Gerencia contas de jogadores com login Apple/Google e sincroniza pontuações no banco de dados.' },
      { title: 'Plataforma de Fotos e Mídia', description: 'Upload de imagens com redimensionamento automático na borda e controle de permissões.' }
    ],
    hardwareMin: '2 GB / 2 núcleos / 25 GB SSD',
    hardwareRec: '4 GB / 4 núcleos / 50 GB SSD',
    difficulty: 'Fácil',
    targetAudience: 'Desenvolvedores mobile, equipes frontend e agências digitais',
    subcategories: ['BaaS Suite', 'Cloud Functions', 'Flutter Native'],
    repoUrl: 'https://github.com/appwrite/appwrite',
    installCommand: 'docker run -it --rm --volume /var/run/docker.sock:/var/run/docker.sock --volume "$(pwd)"/appwrite:/usr/src/code/appwrite:rw --entrypoint="install" appwrite/appwrite:latest',
    commands: [
      { title: 'Instalador Interativo', description: 'Executa assistente de instalação oficial', command: 'docker run -it --rm -v /var/run/docker.sock:/var/run/docker.sock -v "$(pwd)"/appwrite:/usr/src/code/appwrite:rw --entrypoint="install" appwrite/appwrite:latest' },
      { title: 'Verificar Serviços', description: 'Checa status dos microsserviços do Appwrite', command: 'docker compose ps' }
    ],
    installationSteps: [
      { title: 'Executar Comando Oficial', description: 'Rode o script instalador em uma única linha.', command: 'docker run -it --rm -v /var/run/docker.sock:/var/run/docker.sock -v "$(pwd)"/appwrite:/usr/src/code/appwrite:rw --entrypoint="install" appwrite/appwrite:latest' },
      { title: 'Definir Portas e Domínio', description: 'Informe o domínio público da aplicação.' },
      { title: 'Criar Console Master', description: 'Acesse o console web e crie seu primeiro projeto.' }
    ],
    supportedDistros: [{ name: 'Ubuntu / Debian com Docker', command: 'docker compose up -d' }],
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: true, cli: true },
    applicabilityMetrics: { enterpriseReady: 94, researchFocus: 35, personalUse: 92, edgeComputing: 35 }
  },
  {
    id: 'nhost',
    position: 51,
    name: 'Nhost',
    category: 'backend',
    focus: 'Suíte backend open-source alimentada por Hasura GraphQL, PostgreSQL, Auth, Storage e Serverless Functions',
    brandCode: 'NHS',
    accentHex: '#0052cc',
    visualCategory: 'k8s',
    imageCaption: 'Nhost — A stack completa GraphQL + Postgres alternativa ao Firebase',
    advantages: [
      { tag: 'Hasura GraphQL Nativo', explanation: 'Toda a potência do Hasura GraphQL sobre PostgreSQL já empacotada com autenticação e storage.' },
      { tag: 'Autenticação Pronta', explanation: 'Módulo Nhost Auth com suporte a e-mail/senha, OAuth2, autenticação sem senha e MFA.' },
      { tag: 'Funções Node.js na Borda', explanation: 'Escreva funções serverless em TypeScript com deploy automático para lógica de backend customizada.' }
    ],
    examples: 'Backends GraphQL de Alta Escala, Aplicações React/Vue Modernas, SaaS com Dados Relacionais',
    detailedExamples: [
      { title: 'Plataforma SaaS B2B com GraphQL', description: 'Frontend React consome dados relacionais em tempo real com permissões automáticas por usuário.' }
    ],
    hardwareMin: '2 GB / 2 núcleos / 20 GB SSD',
    hardwareRec: '4 GB / 4 núcleos / 40 GB SSD',
    difficulty: 'Médio',
    targetAudience: 'Desenvolvedores GraphQL e arquitetos fullstack',
    subcategories: ['GraphQL BaaS', 'Hasura Powered', 'Fullstack Stack'],
    repoUrl: 'https://github.com/nhost/nhost',
    installCommand: 'nhost dev',
    commands: [
      { title: 'Instalar CLI', description: 'Instala ferramenta de linha de comando oficial', command: 'npm install -g nhost' },
      { title: 'Iniciar Ambiente', description: 'Sobe ambiente de desenvolvimento com Docker', command: 'nhost dev' }
    ],
    installationSteps: [
      { title: 'Instalar Nhost CLI', description: 'Instale o pacote global.', command: 'npm install -g nhost' },
      { title: 'Inicializar Projeto', description: 'Crie o projeto local.', command: 'nhost init' },
      { title: 'Iniciar Stack', description: 'Rode a stack localmente.', command: 'nhost dev' }
    ],
    supportedDistros: [{ name: 'Ubuntu / Debian com Docker', command: 'nhost dev' }],
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: true, cli: true },
    applicabilityMetrics: { enterpriseReady: 92, researchFocus: 40, personalUse: 85, edgeComputing: 30 }
  },
  {
    id: 'surrealdb',
    position: 52,
    name: 'SurrealDB',
    category: 'backend',
    focus: 'O banco de dados multi-modelo (documento, grafo, relacional) em Rust com APIs REST/WebSocket e permissões',
    brandCode: 'SRL',
    accentHex: '#ff00a0',
    visualCategory: 'os-storage',
    imageCaption: 'SurrealDB — Banco multi-modelo com APIs diretas e motor em Rust',
    advantages: [
      { tag: 'Multi-Modelo Unificado', explanation: 'Use como banco de documentos (JSON), banco de grafos (relações sem JOINs lentos) ou relacional.' },
      { tag: 'Conexão Direta do Frontend', explanation: 'Permite que aplicações web e mobile se conectem diretamente com segurança via regras de acesso (SurrealQL).' },
      { tag: 'Live Queries em Tempo Real', explanation: 'WebSockets nativos para receber eventos de alteração de dados no frontend sem middlewares.' }
    ],
    examples: 'Aplicações Sociais com Conexões de Grafos, Backends Modernos sem ORM, Jogos Online',
    detailedExamples: [
      { title: 'Rede Social com Grafos de Amizade', description: 'Consultas de amigos em comum e recomendações de conteúdo com queries de grafo ultrarrápidas.' }
    ],
    hardwareMin: '1 GB / 1 núcleo / 15 GB SSD',
    hardwareRec: '2 GB / 2 núcleos / 30 GB SSD',
    difficulty: 'Fácil',
    targetAudience: 'Desenvolvedores fullstack, arquitetos de dados e criadores de jogos',
    subcategories: ['Multi-Model DB', 'Graph & Document', 'Direct Frontend Access'],
    repoUrl: 'https://github.com/surrealdb/surrealdb',
    installCommand: 'docker run --rm --name surrealdb -p 8000:8000 surrealdb/surrealdb:latest start',
    commands: [
      { title: 'Iniciar SurrealDB', description: 'Executa servidor com autenticação habilitada', command: 'docker run -d --name surrealdb -p 8000:8000 surrealdb/surrealdb:latest start --user root --pass root file:/mydata/database.db' },
      { title: 'Acessar CLI SQL', description: 'Abre terminal interativo SurrealQL', command: 'surreal sql --endpoint http://localhost:8000 --user root --pass root' }
    ],
    installationSteps: [
      { title: 'Instalar Binário ou Docker', description: 'Suba o container oficial ou instale o script.', command: 'curl -sSf https://install.surrealdb.com | sh' },
      { title: 'Iniciar Servidor', description: 'Execute o comando start na porta 8000.', command: 'surreal start' }
    ],
    supportedDistros: [{ name: 'Qualquer Linux / Mac / Windows', command: 'surreal start' }],
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: true, cli: true },
    applicabilityMetrics: { enterpriseReady: 90, researchFocus: 65, personalUse: 90, edgeComputing: 60 }
  },

  // ==========================================
  // 11. BANCOS DE DADOS & STORAGE AVANÇADO
  // ==========================================
  {
    id: 'dragonfly-db',
    position: 53,
    name: 'Dragonfly',
    category: 'database',
    focus: 'Armazenamento in-memory moderno 25x mais rápido que Redis/Memcached totalmente compatível com suas APIs',
    brandCode: 'DFL',
    accentHex: '#ec4899',
    visualCategory: 'os-storage',
    imageCaption: 'Dragonfly — In-memory datastore 25x mais rápido que o Redis tradicional',
    advantages: [
      { tag: '25x Mais Throughput que Redis', explanation: 'Arquitetura multi-threaded moderna que aproveita todos os núcleos da CPU para milhões de operações/s.' },
      { tag: 'Compatibilidade 100% com Redis API', explanation: 'Substituição imediata sem alterar nenhuma linha de código nas suas aplicações existentes.' },
      { tag: 'Eficiência de Memória Superior', explanation: 'Armazena até 3x mais dados na mesma quantidade de memória RAM graças a algoritmos de hashing avançados.' }
    ],
    examples: 'Cache de Alta Escala para E-commerce, Filas de Mensagens Pesadas, Armazenamento de Sessões',
    detailedExamples: [
      { title: 'Substituição de Cluster Redis', description: 'Um único nó de Dragonfly substitui um cluster complexo de Redis com menor latência e custo reduzido.' },
      { title: 'Cache de Catálogo de Varejo', description: 'Armazena milhões de produtos em memória com respostas em micro-segundos durante a Black Friday.' }
    ],
    hardwareMin: '1 GB / 2 núcleos / 10 GB SSD',
    hardwareRec: '8 GB / 4 núcleos / 30 GB SSD',
    difficulty: 'Fácil',
    targetAudience: 'Engenheiros de infraestrutura, arquitetos de cache e desenvolvedores backend',
    subcategories: ['Redis Drop-in', 'Ultra Fast In-Memory', 'Multi-Threaded'],
    repoUrl: 'https://github.com/dragonflydb/dragonfly',
    installCommand: 'docker run -d -p 6379:6379 docker.dragonflydb.io/dragonflydb/dragonfly',
    commands: [
      { title: 'Iniciar Dragonfly', description: 'Executa na porta padrão do Redis (6379)', command: 'docker run -d --name dragonfly -p 6379:6379 docker.dragonflydb.io/dragonflydb/dragonfly' },
      { title: 'Testar com Redis-CLI', description: 'Verifica resposta PING', command: 'redis-cli ping' }
    ],
    installationSteps: [
      { title: 'Subir Container', description: 'Inicie com Docker.', command: 'docker run -d -p 6379:6379 docker.dragonflydb.io/dragonflydb/dragonfly' },
      { title: 'Apontar Aplicações', description: 'Configure o host do Redis na sua aplicação para o IP do Dragonfly.' }
    ],
    supportedDistros: [{ name: 'Qualquer Linux com Docker', command: 'docker run -d -p 6379:6379 docker.dragonflydb.io/dragonflydb/dragonfly' }],
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: true, cli: true },
    applicabilityMetrics: { enterpriseReady: 97, researchFocus: 40, personalUse: 85, edgeComputing: 40 }
  },
  {
    id: 'clickhouse-db',
    position: 54,
    name: 'ClickHouse',
    category: 'database',
    focus: 'O banco de dados colunar analítico em tempo real mais rápido do mundo para OLAP e big data',
    brandCode: 'CKH',
    accentHex: '#f59e0b',
    visualCategory: 'os-storage',
    imageCaption: 'ClickHouse — Banco colunar analítico com processamento de bilhões de linhas/s',
    advantages: [
      { tag: 'Velocidade Analítica Absurda', explanation: 'Processa bilhões de linhas por segundo em consultas SQL analíticas (agregações, filtros e relatórios).' },
      { tag: 'Compressão de Dados Superior', explanation: 'Economiza até 90% de espaço em disco em relação a bancos relacionais comuns.' },
      { tag: 'SQL Padrão da Indústria', explanation: 'Escreva consultas familiares com centenas de funções analíticas prontas para uso.' }
    ],
    examples: 'Analytics de Tráfego Web (Plausible/Umami), Análise Financeira de Transações, Logs de Infraestrutura',
    detailedExamples: [
      { title: 'Motor de Web Analytics', description: 'Calcula páginas vistas, funis de conversão e retenção de usuários sobre bilhões de eventos sem travar.' },
      { title: 'Auditoria e Monitoramento de Fraudes', description: 'Analisa padrões em milhões de compras de cartão de crédito em tempo real para detectar fraudes.' }
    ],
    hardwareMin: '2 GB / 2 núcleos / 20 GB SSD',
    hardwareRec: '8 GB / 4 núcleos / 100 GB SSD',
    difficulty: 'Médio',
    targetAudience: 'Engenheiros de dados, analistas de BI e arquitetos de big data',
    subcategories: ['Columnar OLAP', 'Real-Time Analytics', 'Big Data SQL'],
    repoUrl: 'https://github.com/ClickHouse/ClickHouse',
    installCommand: 'curl https://clickhouse.com/ | sh && ./clickhouse server',
    commands: [
      { title: 'Iniciar com Docker', description: 'Sobe servidor ClickHouse na porta 8123 (HTTP) e 9000 (Native)', command: 'docker run -d -p 8123:8123 -p 9000:9000 clickhouse/clickhouse-server' },
      { title: 'Acessar Cliente CLI', description: 'Abre console interativo', command: 'docker exec -it clickhouse-server clickhouse-client' }
    ],
    installationSteps: [
      { title: 'Instalar Script Rápido', description: 'Baixe o binário oficial otimizado.', command: 'curl https://clickhouse.com/ | sh' },
      { title: 'Iniciar Servidor', description: 'Execute o servidor.', command: './clickhouse server' }
    ],
    supportedDistros: [{ name: 'Ubuntu / Debian / RHEL / Docker', command: 'curl https://clickhouse.com/ | sh' }],
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: true, cli: true },
    applicabilityMetrics: { enterpriseReady: 98, researchFocus: 60, personalUse: 75, edgeComputing: 20 }
  },
  {
    id: 'postgres-pgadmin',
    position: 55,
    name: 'PostgreSQL + pgAdmin',
    category: 'database',
    focus: 'O banco de dados relacional e objeto padrão ouro da indústria empacotado com UI web de administração',
    brandCode: 'PGA',
    accentHex: '#336791',
    visualCategory: 'os-storage',
    imageCaption: 'PostgreSQL + pgAdmin 4 — A base de dados relacional mais respeitada do mundo',
    advantages: [
      { tag: 'Confiabilidade ACID Absoluta', explanation: 'Mais de 35 anos de excelência com suporte a transações complexas, integridade e extensões.' },
      { tag: 'pgAdmin 4 Web Integrado', explanation: 'Gerencie tabelas, schemas, índices, backups e execute queries SQL direto pelo navegador.' },
      { tag: 'Rico Ecossistema de Extensões', explanation: 'Suporte a pgvector (IA), PostGIS (geolocalização), TimescaleDB (séries temporais) e Citus.' }
    ],
    examples: 'Bancos de Dados Centrais de Empresas, Sistemas Financeiros e ERPs, Armazenamento de Vetores de IA',
    detailedExamples: [
      { title: 'Base de Dados de Sistema Bancário', description: 'Execução de transações financeiras com isolamento estrito e integridade referencial.' },
      { title: 'Banco de Dados para Startups', description: 'Armazena usuários, planos, pagamentos e vetores de IA na mesma base unificada.' }
    ],
    hardwareMin: '1 GB / 1 núcleo / 15 GB SSD',
    hardwareRec: '4 GB / 2 núcleos / 50 GB SSD',
    difficulty: 'Fácil',
    targetAudience: 'Desenvolvedores de todos os níveis, DBAs e administradores de sistemas',
    subcategories: ['Relational Database', 'SQL Standard', 'Database Management'],
    repoUrl: 'https://github.com/postgres/postgres',
    installCommand: 'docker compose up -d',
    commands: [
      { title: 'Subir Stack', description: 'Inicia PostgreSQL 16 e pgAdmin 4', command: 'docker run -d --name postgres -p 5432:5432 -e POSTGRES_PASSWORD=secret postgres:16-alpine' },
      { title: 'Acessar psql', description: 'Abre terminal de comandos SQL', command: 'docker exec -it postgres psql -U postgres' }
    ],
    installationSteps: [
      { title: 'Subir Container Postgres', description: 'Inicie com Docker.', command: 'docker run -d -p 5432:5432 -e POSTGRES_PASSWORD=secret postgres:16-alpine' },
      { title: 'Subir pgAdmin', description: 'Inicie o pgAdmin na porta 5050.', command: 'docker run -d -p 5050:80 -e PGADMIN_DEFAULT_EMAIL=admin@admin.com -e PGADMIN_DEFAULT_PASSWORD=secret dpage/pgadmin4' }
    ],
    supportedDistros: [{ name: 'Ubuntu / Debian / Alpine', command: 'apt install postgresql' }],
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: true, cli: true },
    applicabilityMetrics: { enterpriseReady: 99, researchFocus: 50, personalUse: 95, edgeComputing: 40 }
  },
  {
    id: 'qdrant-db',
    position: 56,
    name: 'Qdrant',
    category: 'database',
    focus: 'O banco de dados vetorial de alta performance em Rust com filtragem avançada de payload para IA e RAG',
    brandCode: 'QDR',
    accentHex: '#dc2626',
    visualCategory: 'os-storage',
    imageCaption: 'Qdrant — Banco de dados vetorial em Rust para buscas de IA e embeddings',
    advantages: [
      { tag: 'Busca Vetorial Ultrarrápida em Rust', explanation: 'Algoritmo HNSW com SIMD e multi-threading para buscas de similaridade de embeddings em sub-milissegundos.' },
      { tag: 'Filtragem Rica por Payload', explanation: 'Permite filtrar vetores por propriedades JSON (ex: autor, data, categoria) durante a própria busca vetorial.' },
      { tag: 'Interface Web Integrada', explanation: 'Dashboard visual para inspecionar coleções, pontos vetoriais e testar buscas no navegador.' }
    ],
    examples: 'Sistemas de RAG com LLMs, Motores de Recomendação de Vídeos/Músicas, Busca por Imagem',
    detailedExamples: [
      { title: 'RAG de Documentação Técnica', description: 'Armazena embeddings de milhares de páginas de manuais e retorna os trechos mais relevantes para o prompt do LLM.' },
      { title: 'Sistema de Recomendação de Produtos', description: 'Calcula similaridade semântica entre preferências do usuário e o catálogo em milissegundos.' }
    ],
    hardwareMin: '2 GB / 2 núcleos / 20 GB SSD',
    hardwareRec: '4 GB / 4 núcleos / 40 GB SSD',
    difficulty: 'Fácil',
    targetAudience: 'Engenheiros de IA, desenvolvedores de RAG e cientistas de dados',
    subcategories: ['Vector Database', 'Rust Engine', 'AI & RAG Storage'],
    repoUrl: 'https://github.com/qdrant/qdrant',
    installCommand: 'docker run -d -p 6333:6333 -p 6334:6334 -v qdrant_storage:/qdrant/storage qdrant/qdrant',
    commands: [
      { title: 'Iniciar Qdrant', description: 'Sobe o container com REST (6333) e gRPC (6334)', command: 'docker run -d -p 6333:6333 -p 6334:6334 -v qdrant_storage:/qdrant/storage qdrant/qdrant' },
      { title: 'Verificar Saúde', description: 'Testa resposta do cluster', command: 'curl http://localhost:6333/healthz' },
      { title: 'Acessar Web Dashboard', description: 'Testa endpoint do dashboard web', command: 'curl -I http://localhost:6333/dashboard' }
    ],
    installationSteps: [
      { title: 'Subir Container', description: 'Inicie com Docker mapeando volume de persistência.', command: 'docker run -d -p 6333:6333 qdrant/qdrant' },
      { title: 'Conectar SDK', description: 'Use o SDK oficial em Python (pip install qdrant-client) ou JavaScript.' }
    ],
    supportedDistros: [{ name: 'Qualquer Linux com Docker', command: 'docker run -d -p 6333:6333 qdrant/qdrant' }],
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: true, cli: true },
    applicabilityMetrics: { enterpriseReady: 96, researchFocus: 90, personalUse: 85, edgeComputing: 45 }
  },
  {
    id: 'milvus-db',
    position: 57,
    name: 'Milvus',
    category: 'database',
    focus: 'O banco de dados vetorial distribuído mais escalável do mundo para buscas de similaridade de bilhões de vetores',
    brandCode: 'MLV',
    accentHex: '#0ea5e9',
    visualCategory: 'os-storage',
    imageCaption: 'Milvus — Banco vetorial distribuído para escala de bilhões de embeddings',
    advantages: [
      { tag: 'Escalabilidade de Bilhões de Vetores', explanation: 'Arquitetura desacoplada de computação e armazenamento projetada para lidar com massas gigantescas de embeddings.' },
      { tag: 'Múltiplos Tipos de Índices', explanation: 'Suporte a IVF_FLAT, HNSW, SCaNN, DiskANN e busca híbrida de alta precisão.' },
      { tag: 'Milvus Lite em Python', explanation: 'Permite rodar localmente no Python para testes ou em cluster Kubernetes para produção extrema.' }
    ],
    examples: 'Grandes Plataformas de Reconhecimento Facial, Catálogos Globais de E-commerce, Sistemas Corporativos de IA',
    detailedExamples: [
      { title: 'Reconhecimento de Imagens em Massa', description: 'Busca instantânea de produtos similares a partir de fotos enviadas pelo usuário em catálogo com milhões de itens.' }
    ],
    hardwareMin: '4 GB / 2 núcleos / 30 GB SSD',
    hardwareRec: '8 GB / 4 núcleos / 60 GB SSD',
    difficulty: 'Médio',
    targetAudience: 'Engenheiros de machine learning, cientistas de dados e empresas de grande porte',
    subcategories: ['Distributed Vector DB', 'Billion-Scale', 'AI Similarity'],
    repoUrl: 'https://github.com/milvus-io/milvus',
    installCommand: 'docker compose up -d',
    commands: [
      { title: 'Baixar Compose Standalone', description: 'Obtém arquivo de deploy simplificado do Milvus', command: 'wget https://github.com/milvus-io/milvus/releases/download/v2.3.4/milvus-standalone-docker-compose.yml -O docker-compose.yml' },
      { title: 'Iniciar Stack', description: 'Sobe Milvus Standalone, MinIO e etcd', command: 'docker compose up -d' },
      { title: 'Verificar Status', description: 'Checa status dos containers', command: 'docker compose ps' }
    ],
    installationSteps: [
      { title: 'Baixar docker-compose.yml', description: 'Obtenha a configuração oficial.', command: 'wget https://github.com/milvus-io/milvus/releases/latest/download/milvus-standalone-docker-compose.yml -O docker-compose.yml' },
      { title: 'Subir Containers', description: 'Inicie com Docker Compose na porta 19530.', command: 'docker compose up -d' }
    ],
    supportedDistros: [{ name: 'Ubuntu / Debian com Docker', command: 'docker compose up -d' }],
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: true, cli: true },
    applicabilityMetrics: { enterpriseReady: 98, researchFocus: 85, personalUse: 75, edgeComputing: 20 }
  },

  // ==========================================
  // 12. MARKETING, ANALYTICS & NO-CODE DATA
  // ==========================================
  {
    id: 'mautic',
    position: 58,
    name: 'Mautic',
    category: 'analytics',
    focus: 'A maior plataforma open-source de automação de marketing digital, campanhas de e-mail e lead scoring',
    brandCode: 'MAU',
    accentHex: '#4f5d95',
    visualCategory: 'desktop',
    imageCaption: 'Mautic — Automação completa de marketing digital e nutrição de leads',
    advantages: [
      { tag: 'Construtor Visual de Campanhas', explanation: 'Crie fluxos de nutrição com árvores de decisão baseadas em cliques, visitas a páginas e compras.' },
      { tag: 'Lead Scoring & Rastreamento', explanation: 'Atribua pontuações aos contatos à medida que interagem com seus sites e materiais.' },
      { tag: 'White Label Total para Agências', explanation: 'Envie campanhas por servidores SMTP próprios sem pagar por lead cadastrado.' }
    ],
    examples: 'Campanhas de Nutrição de Leads B2B, Réguas de Comunicação Pós-Venda, Gestão de Base de Contatos',
    detailedExamples: [
      { title: 'Régua de E-mails para SaaS', description: 'Dispara dicas de uso nos dias 1, 3 e 7 após o cadastro do usuário para aumentar a retenção.' },
      { title: 'Pontuação de Oportunidades', description: 'Notifica os vendedores no CRM assim que o lead atinge 50 pontos de interesse.' }
    ],
    hardwareMin: '2 GB / 2 núcleos / 20 GB SSD',
    hardwareRec: '4 GB / 4 núcleos / 40 GB SSD',
    difficulty: 'Médio',
    targetAudience: 'Agências de marketing, especialistas em tráfego e gestores de CRM',
    subcategories: ['Marketing Automation', 'Lead Scoring', 'Email Campaigns'],
    repoUrl: 'https://github.com/mautic/mautic',
    installCommand: 'docker compose up -d',
    commands: [
      { title: 'Subir com Docker', description: 'Inicia container oficial do Mautic', command: 'docker run -d --name mautic -p 8080:80 mautic/mautic:v5' },
      { title: 'Executar Cron de Campanhas', description: 'Processa disparos agendados', command: 'docker exec mautic php bin/console mautic:campaigns:trigger' }
    ],
    installationSteps: [
      { title: 'Instalar MySQL', description: 'Crie um banco de dados para o Mautic.', command: 'mysql -e "CREATE DATABASE mautic;"' },
      { title: 'Subir Mautic', description: 'Inicie com Docker ou Composer.', command: 'docker compose up -d' },
      { title: 'Configurar Crontabs', description: 'Configure tarefas agendadas para envio contínuo.' }
    ],
    supportedDistros: [{ name: 'Ubuntu 22.04 LTS com PHP 8.1', command: 'docker compose up -d' }],
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: true, cli: true },
    applicabilityMetrics: { enterpriseReady: 94, researchFocus: 25, personalUse: 80, edgeComputing: 20 }
  },
  {
    id: 'listmonk',
    position: 59,
    name: 'Listmonk',
    category: 'analytics',
    focus: 'Gerenciador ultrarrápido de newsletters e e-mails em massa em Go com banco PostgreSQL',
    brandCode: 'LSM',
    accentHex: '#059669',
    visualCategory: 'desktop',
    imageCaption: 'Listmonk — Envio de newsletters e e-mails em massa em Go e Postgres',
    advantages: [
      { tag: 'Velocidade Impressionante em Go', explanation: 'Capaz de disparar dezenas de milhares de e-mails por minuto com consumo ínfimo de CPU.' },
      { tag: 'Editor Visual & Markdown', explanation: 'Crie newsletters ricas usando editor visual, Markdown ou templates HTML completos.' },
      { tag: 'Total Soberania & White Label', explanation: 'Sem planos mensais por número de inscritos: conecte seu Amazon SES ou SMTP próprio.' }
    ],
    examples: 'Envio de Newsletters Semanais, Avisos de Sistema em Massa, Campanhas Transacionais',
    detailedExamples: [
      { title: 'Newsletter Semanal de 500k Inscritos', description: 'Dispara meio milhão de e-mails em minutos via Amazon SES por uma fração do preço do Mailchimp.' }
    ],
    hardwareMin: '512 MB / 1 núcleo / 10 GB SSD',
    hardwareRec: '1 GB / 2 núcleos / 20 GB SSD',
    difficulty: 'Fácil',
    targetAudience: 'Criadores de conteúdo, startups e portais de mídia',
    subcategories: ['Newsletter Manager', 'Bulk Email', 'High Speed Go'],
    repoUrl: 'https://github.com/knadh/listmonk',
    installCommand: 'docker compose up -d',
    commands: [
      { title: 'Instalar Configuração', description: 'Gera template de configuração', command: 'docker run --rm listmonk/listmonk:latest ./listmonk --new-config > config.toml' },
      { title: 'Instalar Banco', description: 'Executa migrações no PostgreSQL', command: 'docker run --rm -v $(pwd)/config.toml:/listmonk/config.toml listmonk/listmonk:latest ./listmonk --install' },
      { title: 'Subir Serviço', description: 'Inicia o Listmonk na porta 9000', command: 'docker compose up -d' }
    ],
    installationSteps: [
      { title: 'Obter Compose', description: 'Baixe o modelo oficial com PostgreSQL.', command: 'curl -Lo docker-compose.yml https://raw.githubusercontent.com/knadh/listmonk/master/docker-compose.yml' },
      { title: 'Instalar Tabelas', description: 'Execute o comando de instalação.', command: 'docker compose run --rm app ./listmonk --install' },
      { title: 'Subir e Usar', description: 'Abra http://localhost:9000 no navegador.', command: 'docker compose up -d' }
    ],
    supportedDistros: [{ name: 'Ubuntu / Debian com Docker', command: 'docker compose up -d' }],
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: true, cli: true },
    applicabilityMetrics: { enterpriseReady: 92, researchFocus: 25, personalUse: 95, edgeComputing: 40 }
  },
  {
    id: 'matomo',
    position: 60,
    name: 'Matomo',
    category: 'analytics',
    focus: 'A principal alternativa ética e completa ao Google Analytics com 100% de propriedade de dados e conformidade GDPR',
    brandCode: 'MAT',
    accentHex: '#3152a0',
    visualCategory: 'desktop',
    imageCaption: 'Matomo Analytics — A plataforma de analytics completa que você controla',
    advantages: [
      { tag: 'Conformidade GDPR/LGPD Total', explanation: 'Dados de navegação armazenados no seu próprio servidor sem compartilhamento com gigantes de tecnologia.' },
      { tag: 'Mapas de Calor & Gravação de Sessão', explanation: 'Recursos avançados de Heatmaps, gravação de cliques e funis de metas inclusos.' },
      { tag: 'White Label para Agências', explanation: 'Substitua logos, cores e entregue relatórios analíticos profissionais para seus clientes.' }
    ],
    examples: 'Portais Governamentais, Lojas Virtuais com Foco em Privacidade, Bancos e Fintechs',
    detailedExamples: [
      { title: 'Relatórios de Analytics para Clientes de Agência', description: 'Agência disponibiliza acesso a relatórios com logo da marca e domínio analytics.empresa.com.' }
    ],
    hardwareMin: '2 GB / 2 núcleos / 20 GB SSD',
    hardwareRec: '4 GB / 4 núcleos / 50 GB SSD',
    difficulty: 'Fácil',
    targetAudience: 'Agências, governos, consultorias e empresas que valorizam privacidade',
    subcategories: ['Privacy Web Analytics', 'Google Analytics Alt', 'Heatmaps & Funnels'],
    repoUrl: 'https://github.com/matomo-org/matomo',
    installCommand: 'docker run -d -p 8080:80 --name matomo matomo:latest',
    commands: [
      { title: 'Subir Matomo', description: 'Inicia container do Matomo conectado a MySQL', command: 'docker run -d -p 8080:80 --name matomo matomo:latest' }
    ],
    installationSteps: [
      { title: 'Configurar MariaDB', description: 'Crie o banco para o Matomo.', command: 'mysql -e "CREATE DATABASE matomo;"' },
      { title: 'Subir Container', description: 'Inicie com Docker Compose.', command: 'docker compose up -d' },
      { title: 'Inserir Código', description: 'Cole a tag de rastreamento no seu site.' }
    ],
    supportedDistros: [{ name: 'Ubuntu / Debian com PHP ou Docker', command: 'docker compose up -d' }],
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: true, cli: true },
    applicabilityMetrics: { enterpriseReady: 96, researchFocus: 40, personalUse: 85, edgeComputing: 20 }
  },
  {
    id: 'plausible',
    position: 61,
    name: 'Plausible',
    category: 'analytics',
    focus: 'Analytics web ultraleve (< 1KB), sem cookies e com dashboard moderno, simples e compartilhável',
    brandCode: 'PLS',
    accentHex: '#6366f1',
    visualCategory: 'desktop',
    imageCaption: 'Plausible Analytics — Visual limpo em página única sem cookies ou bloqueios',
    advantages: [
      { tag: 'Script com Menos de 1 KB', explanation: 'Até 45x mais leve que o script do Google Analytics: carrega rápido e não afeta o SEO.' },
      { tag: 'Sem Cookies (Zero Banners de Consentimento)', explanation: 'Não rastreia dados pessoais: dispensa avisos chatos de cookies (GDPR/LGPD compliant).' },
      { tag: 'Dashboards Compartilháveis', explanation: 'Crie links públicos ou protegidos por senha para clientes visualizarem métricas com simplicidade.' }
    ],
    examples: 'Blogs, Landing Pages de Lançamento, Sites Institucionais, Aplicações Web',
    detailedExamples: [
      { title: 'Dashboard Compartilhado com Cliente', description: 'Cliente acompanha acessos e origens de tráfego em um link limpo e direto sem complicações.' }
    ],
    hardwareMin: '2 GB / 2 núcleos / 20 GB SSD',
    hardwareRec: '4 GB / 4 núcleos / 30 GB SSD',
    difficulty: 'Fácil',
    targetAudience: 'Designers, criadores de conteúdo, donos de websites e agências',
    subcategories: ['Lightweight Analytics', 'Cookie-Free', 'Simple Dashboard'],
    repoUrl: 'https://github.com/plausible/analytics',
    installCommand: 'docker compose up -d',
    commands: [
      { title: 'Clonar Repositório', description: 'Baixa configuração oficial com ClickHouse', command: 'git clone https://github.com/plausible/hosting && cd hosting' },
      { title: 'Subir Stack', description: 'Inicia Plausible, ClickHouse e Postgres', command: 'docker compose up -d' }
    ],
    installationSteps: [
      { title: 'Clonar Hosting', description: 'Clone o repositório de hospedagem.', command: 'git clone https://github.com/plausible/hosting' },
      { title: 'Configurar plausible-conf.env', description: 'Defina a SECRET_KEY_BASE.', command: 'nano plausible-conf.env' },
      { title: 'Subir Serviços', description: 'Inicie com Docker na porta 8000.', command: 'docker compose up -d' }
    ],
    supportedDistros: [{ name: 'Ubuntu / Debian com Docker', command: 'docker compose up -d' }],
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: true, cli: true },
    applicabilityMetrics: { enterpriseReady: 93, researchFocus: 30, personalUse: 95, edgeComputing: 30 }
  },
  {
    id: 'umami',
    position: 62,
    name: 'Umami',
    category: 'analytics',
    focus: 'Analytics alternativo moderno ao Google Analytics com visual refinado, métricas em tempo real e banco Postgres',
    brandCode: 'UMM',
    accentHex: '#000000',
    visualCategory: 'desktop',
    imageCaption: 'Umami — Analytics visual moderno e focado em privacidade em Node.js',
    advantages: [
      { tag: 'Interface Refinada & Rápida', explanation: 'Construído em Next.js com interface intuitiva em página única que exibe páginas, países e dispositivos.' },
      { tag: 'Banco PostgreSQL ou MySQL', explanation: 'Não requer ClickHouse pesado: roda diretamente sobre seu banco de dados relacional existente.' },
      { tag: 'Múltiplos Sites e Usuários', explanation: 'Cadastre dezenas de sites em uma única instância com relatórios isolados.' }
    ],
    examples: 'Desenvolvedores com Múltiplos Projetos, Portfólios, Plataformas SaaS',
    detailedExamples: [
      { title: 'Monitor de Portfólio de Sites', description: 'Desenvolvedor monitora o tráfego de 15 projetos e sites de clientes em uma única tela fluida.' }
    ],
    hardwareMin: '1 GB / 1 núcleo / 15 GB SSD',
    hardwareRec: '2 GB / 2 núcleos / 25 GB SSD',
    difficulty: 'Fácil',
    targetAudience: 'Desenvolvedores web, designers e administradores de sites',
    subcategories: ['Privacy Analytics', 'Node.js / Next.js', 'Postgres/MySQL'],
    repoUrl: 'https://github.com/umami-software/umami',
    installCommand: 'docker run -d -p 3000:3000 --name umami ghcr.io/umami-software/umami:postgresql-latest',
    commands: [
      { title: 'Subir Umami', description: 'Inicia container oficial com PostgreSQL', command: 'docker run -d -p 3000:3000 -e DATABASE_URL=postgresql://... ghcr.io/umami-software/umami:postgresql-latest' },
      { title: 'Acessar Painel', description: 'Testa resposta HTTP da porta web', command: 'curl -I http://localhost:3000' }
    ],
    installationSteps: [
      { title: 'Configurar Postgres', description: 'Crie um banco de dados para o Umami.', command: 'createdb umami' },
      { title: 'Subir Container', description: 'Execute o container informando a URL do banco.', command: 'docker compose up -d' },
      { title: 'Cadastrar Site', description: 'Adicione seu domínio e copie a tag script.' }
    ],
    supportedDistros: [{ name: 'Qualquer Linux com Docker ou Node.js', command: 'docker compose up -d' }],
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: true, cli: true },
    applicabilityMetrics: { enterpriseReady: 92, researchFocus: 30, personalUse: 96, edgeComputing: 40 }
  },
  {
    id: 'metabase',
    position: 63,
    name: 'Metabase',
    category: 'analytics',
    focus: 'A ferramenta de Business Intelligence e visualização de dados mais amigável do mundo com perguntas visuais',
    brandCode: 'MTB',
    accentHex: '#509ee3',
    visualCategory: 'desktop',
    imageCaption: 'Metabase — BI e dashboards interativos fáceis de compartilhar',
    advantages: [
      { tag: 'Consultas sem Escrever SQL', explanation: 'Qualquer membro da equipe monta gráficos e relatórios usando a interface visual de perguntas.' },
      { tag: 'Dashboards Interativos Embutíveis', explanation: 'Embedde dashboards interativos dentro do seu próprio software SaaS via iframe seguro com token.' },
      { tag: 'Alertas e Relatórios Automáticos', explanation: 'Envie resumos diários de métricas de vendas e gráficos por e-mail ou Slack.' }
    ],
    examples: 'Dashboards Executivos de Vendas, Relatórios de Métricas de Negócio, Dashboards de BI para Clientes',
    detailedExamples: [
      { title: 'Métricas de Vendas para Diretoria', description: 'Gráficos interativos com faturamento diário, ticket médio e produtos mais vendidos conectados ao Postgres.' },
      { title: 'Relatórios de BI no SaaS', description: 'Empresa embutiu o dashboard do Metabase no seu sistema para que clientes acompanhem o uso da plataforma.' }
    ],
    hardwareMin: '2 GB / 2 núcleos / 20 GB SSD',
    hardwareRec: '4 GB / 4 núcleos / 40 GB SSD',
    difficulty: 'Fácil',
    targetAudience: 'Analistas de negócios, gerentes de produto e fundadores de empresas',
    subcategories: ['Business Intelligence', 'Data Visualization', 'Embedded Dashboards'],
    repoUrl: 'https://github.com/metabase/metabase',
    installCommand: 'docker run -d -p 3000:3000 --name metabase metabase/metabase',
    commands: [
      { title: 'Iniciar Metabase', description: 'Executa imagem oficial na porta 3000', command: 'docker run -d -p 3000:3000 --name metabase metabase/metabase' },
      { title: 'Logs de Inicialização', description: 'Acompanha inicialização da JVM e Jetty', command: 'docker logs -f metabase' }
    ],
    installationSteps: [
      { title: 'Executar Container', description: 'Suba o container com Docker.', command: 'docker run -d -p 3000:3000 metabase/metabase' },
      { title: 'Conectar Banco', description: 'Conecte ao seu Postgres, MySQL ou SQL Server.', command: 'http://localhost:3000' }
    ],
    supportedDistros: [{ name: 'Qualquer Linux com Docker ou Java', command: 'docker run -d -p 3000:3000 metabase/metabase' }],
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: true, cli: true },
    applicabilityMetrics: { enterpriseReady: 96, researchFocus: 45, personalUse: 85, edgeComputing: 20 }
  },
  {
    id: 'baserow',
    position: 64,
    name: 'Baserow',
    category: 'analytics',
    focus: 'O banco de dados relacional no-code em formato de planilha visual aberto e alternativo ao Airtable',
    brandCode: 'BAS',
    accentHex: '#22c55e',
    visualCategory: 'desktop',
    imageCaption: 'Baserow — Planilha colaborativa com poder de banco de dados relacional',
    advantages: [
      { tag: 'Visual Familiar de Planilha', explanation: 'Interface em grade fácil de usar com relações entre tabelas, fórmulas, filtros e visualizações Kanban.' },
      { tag: 'API REST Auto-Gerada', explanation: 'Toda tabela criada vira uma API REST documentada no Swagger para integrar com sites e apps.' },
      { tag: 'Base de Dados PostgreSQL Real', explanation: 'Sem limites artificiais de linhas: escala confortavelmente para milhões de registros.' }
    ],
    examples: 'Gestão de Processos Internos, Catálogos de Produtos, Planilhas Compartilhadas de Clientes',
    detailedExamples: [
      { title: 'CRM e Pipeline em Planilha', description: 'Equipe gerencia contatos e propostas com relações entre empresas e pessoas sem complexidade.' },
      { title: 'Base de Dados para No-Code', description: 'Baserow alimenta formulários e sites criados no Webflow ou Appsmith via API REST direta.' }
    ],
    hardwareMin: '2 GB / 2 núcleos / 20 GB SSD',
    hardwareRec: '4 GB / 4 núcleos / 40 GB SSD',
    difficulty: 'Fácil',
    targetAudience: 'Equipes de negócios, gerentes de projeto e desenvolvedores no-code',
    subcategories: ['No-Code Database', 'Airtable Alternative', 'Relational Sheets'],
    repoUrl: 'https://github.com/bram2w/baserow',
    installCommand: 'docker run -d --name baserow -p 80:80 -p 443:443 -v baserow_data:/baserow/data baserow/baserow:1.24.0',
    commands: [
      { title: 'Iniciar Baserow', description: 'Sobe imagem tudo-em-um na porta 80', command: 'docker run -d --name baserow -p 80:80 -v baserow_data:/baserow/data baserow/baserow:1.24.0' },
      { title: 'Verificar Logs', description: 'Acompanha logs de backend e Celery', command: 'docker logs -f baserow' }
    ],
    installationSteps: [
      { title: 'Executar Container', description: 'Suba o container com volume persistente.', command: 'docker run -d --name baserow -p 80:80 -v baserow_data:/baserow/data baserow/baserow:1.24.0' },
      { title: 'Criar Administrador', description: 'Acesse http://localhost para criar a conta master.' }
    ],
    supportedDistros: [{ name: 'Ubuntu / Debian com Docker', command: 'docker run -d -p 80:80 baserow/baserow:1.24.0' }],
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: true, cli: true },
    applicabilityMetrics: { enterpriseReady: 92, researchFocus: 30, personalUse: 90, edgeComputing: 25 }
  },

  // ==========================================
  // ADICIONAIS DE BUSCA PROFUNDA (White Label & Open Source)
  // ==========================================
  {
    id: 'wordpress-headless',
    position: 65,
    name: 'WordPress Headless',
    category: 'cms',
    focus: 'O CMS mais popular do mundo configurado como API REST/GraphQL headless para rebrand total de frontends em React/Next.js.',
    brandCode: 'WPH',
    accentHex: '#21759b',
    visualCategory: 'desktop',
    imageCaption: 'WordPress Headless — Painel de administração clássico desacoplado para arquiteturas modernas',
    advantages: [
      { tag: 'Ecossistema Gigantesco de Plugins', explanation: 'Milhares de plugins de SEO, e-commerce (WooCommerce) e segurança prontos para uso corporativo.' },
      { tag: 'API GraphQL & REST Nativas', explanation: 'WPGraphQL entrega dados instantâneos para frontends customizados com marca própria.' },
      { tag: 'Familiaridade de Gestão', explanation: 'Clientes corporativos já conhecem a interface de edição de posts e páginas do WordPress.' }
    ],
    examples: 'Portais de Notícias, E-commerces WooCommerce com Frontend Customizado, Sites Institucionais',
    detailedExamples: [
      { title: 'Portal de Conteúdo Corporativo', description: 'Agência entrega painel WP para o cliente gerenciar notícias e consome via Next.js com domínio próprio.' }
    ],
    hardwareMin: '512 MB / 1 núcleo / 10 GB SSD',
    hardwareRec: '2 GB / 2 núcleos / 20 GB SSD',
    difficulty: 'Fácil',
    targetAudience: 'Agências de marketing, editores de conteúdo e desenvolvedores web',
    subcategories: ['Headless CMS', 'WordPress', 'GraphQL'],
    repoUrl: 'https://github.com/WordPress/WordPress',
    downloadUrl: 'https://wordpress.org/download/',
    applicabilityMetrics: { enterpriseReady: 95, researchFocus: 30, personalUse: 100, edgeComputing: 40 },
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: true, upload: true, cli: true }
  },
  {
    id: 'vtiger-crm',
    position: 66,
    name: 'Vtiger CRM Open Source',
    category: 'crm',
    focus: 'CRM open source robusto para gestão de força de vendas, suporte ao cliente, campanhas de e-mail e automação comercial.',
    brandCode: 'VTG',
    accentHex: '#f97316',
    visualCategory: 'desktop',
    imageCaption: 'Vtiger CRM — Solução completa de automação de vendas e atendimento self-hosted',
    advantages: [
      { tag: 'Módulos Integrados de Vendas e Suporte', explanation: 'Gerencie leads, cotações, inventário, faturamento e tickets de suporte em um único sistema.' },
      { tag: 'White Label Completo', explanation: 'Remova logotipos da Vtiger, adicione a marca da sua empresa e personalize URLs e relatórios.' },
      { tag: 'Automação de Processos Comerciais', explanation: 'Crie fluxos de aprovação de desconto e distribuição automática de leads para vendedores.' }
    ],
    examples: 'Gestão Comercial B2B, Helpdesk Corporativo, Pipeline de Vendas',
    detailedExamples: [
      { title: 'CRM Comercial para Concessionárias', description: 'Empresa controla o ciclo de vendas de veículos e pós-venda integrado com WhatsApp.' }
    ],
    hardwareMin: '2 GB / 2 núcleos / 20 GB SSD',
    hardwareRec: '4 GB / 4 núcleos / 50 GB SSD',
    difficulty: 'Médio',
    targetAudience: 'Gerentes comerciais, equipes de suporte e integradores',
    subcategories: ['Open Source CRM', 'Sales Pipeline', 'Helpdesk'],
    repoUrl: 'https://github.com/vtiger/vtigercrm',
    downloadUrl: 'https://www.vtiger.com/open-source-crm/',
    applicabilityMetrics: { enterpriseReady: 88, researchFocus: 25, personalUse: 70, edgeComputing: 20 },
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: true, upload: true, cli: true }
  },
  {
    id: 'rasa-open',
    position: 67,
    name: 'Rasa Open Source',
    category: 'bot',
    focus: 'Framework avançado de inteligência artificial conversacional open source para construção de assistentes virtuais baseados em NLU proprietário.',
    brandCode: 'RSA',
    accentHex: '#6366f1',
    visualCategory: 'k8s',
    imageCaption: 'Rasa OSS — IA conversacional avançada com controle total de dados e privacidade',
    advantages: [
      { tag: 'Privacidade e Controle Absoluto', explanation: 'Seus dados de conversas nunca saem do seu servidor próprio (on-premise / air-gapped).' },
      { tag: 'Diálogos Baseados em Histórias (Stories)', explanation: 'Treine o bot com conversas reais para lidar com contextos complexos e ramificados.' },
      { tag: 'Conectores Nativos', explanation: 'Integração pronta com Slack, Telegram, WhatsApp, Facebook Messenger e APIs customizadas.' }
    ],
    examples: 'Assistentes Bancários de Atendimento, Bots de RH, Chatbots de E-commerce com IA',
    detailedExamples: [
      { title: 'Assistente Virtual de Banco', description: 'Instituição financeira hospeda Rasa em infraestrutura própria para cumprir normas rígidas de LGPD/GDPR.' }
    ],
    hardwareMin: '4 GB / 2 núcleos / 30 GB SSD',
    hardwareRec: '8 GB / 4 núcleos / 60 GB SSD',
    difficulty: 'Difícil',
    targetAudience: 'Cientistas de dados, engenheiros de IA e desenvolvedores de bots',
    subcategories: ['Conversational AI', 'NLU Framework', 'Private Bots'],
    repoUrl: 'https://github.com/RasaHQ/rasa',
    downloadUrl: 'https://rasa.com/docs/rasa/',
    applicabilityMetrics: { enterpriseReady: 92, researchFocus: 95, personalUse: 60, edgeComputing: 35 },
    deployMethods: { dragNDrop: false, autoDeploy: false, ftp: false, upload: false, cli: true }
  },
  {
    id: 'apisix',
    position: 68,
    name: 'Apache APISIX',
    category: 'api',
    focus: 'API Gateway dinâmico, ultrarrápido e baseado em microsserviços com suporte a balanceamento de carga, autenticação e plugins em Lua/Wasm.',
    brandCode: 'AP6',
    accentHex: '#eab308',
    visualCategory: 'k8s',
    imageCaption: 'Apache APISIX — Gateway de API distribuído de alta performance',
    advantages: [
      { tag: 'Performance Extrema em Etcd', explanation: 'Roteamento dinâmico em tempo real com latência na faixa de sub-milissegundos.' },
      { tag: 'Plugins Ricos de Segurança', explanation: 'Rate limiting, JWT, OAuth2, IP restriction e criptografia SSL gerenciada via painel.' },
      { tag: 'Multi-Tenant e White Label', explanation: 'Gerencie rotas e domínios de dezenas de clientes em um único cluster de gateway.' }
    ],
    examples: 'Roteamento de Microsserviços, Proteção de APIs SaaS, Rate Limiting Corporativo',
    detailedExamples: [
      { title: 'Gateway Central de APIs', description: 'Empresa centraliza todas as requisições de microaplicações clientes através do APISIX.' }
    ],
    hardwareMin: '1 GB / 1 núcleo / 15 GB SSD',
    hardwareRec: '4 GB / 2 núcleos / 30 GB SSD',
    difficulty: 'Médio-Difícil',
    targetAudience: 'Arquitetos de software, engenheiros de DevOps e administradores de redes',
    subcategories: ['API Gateway', 'Microservices', 'High Performance'],
    repoUrl: 'https://github.com/apache/apisix',
    downloadUrl: 'https://apisix.apache.org/',
    applicabilityMetrics: { enterpriseReady: 98, researchFocus: 40, personalUse: 50, edgeComputing: 80 },
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: true, cli: true }
  },
  {
    id: 'lowdefy',
    position: 69,
    name: 'Lowdefy',
    category: 'framework',
    focus: 'Framework open-source de desenvolvimento low-code baseado em arquivos YAML para construir aplicações web, painéis e ferramentas internas.',
    brandCode: 'LDY',
    accentHex: '#06b6d4',
    visualCategory: 'k8s',
    imageCaption: 'Lowdefy — Crie aplicações web completas usando apenas configurações YAML',
    advantages: [
      { tag: 'Configuração Declarativa em YAML', explanation: 'Escreva lógicas complexas e layouts de telas sem precisar de milhares de linhas de código React.' },
      { tag: 'Conexões Prontas com Bancos', explanation: 'Conecte Postgres, MongoDB, Redis, APIs REST e AWS S3 nativamente.' },
      { tag: 'Auto-Hospedagem e White Label', explanation: 'Deploy instantâneo via Docker com sua própria marca e esquema de cores corporativo.' }
    ],
    examples: 'Ferramentas de Backoffice, Dashboards Operacionais, Formulários de Cadastro',
    detailedExamples: [
      { title: 'Painel de Operações Logísticas', description: 'Desenvolvedor criou painel completo de rastreio de cargas em 2 dias usando blocos declarativos.' }
    ],
    hardwareMin: '1 GB / 1 núcleo / 10 GB SSD',
    hardwareRec: '2 GB / 2 núcleos / 20 GB SSD',
    difficulty: 'Fácil',
    targetAudience: 'Desenvolvedores full-stack e engenheiros de dados',
    subcategories: ['Low-Code', 'YAML Framework', 'Internal Tools'],
    repoUrl: 'https://github.com/lowdefy/lowdefy',
    downloadUrl: 'https://lowdefy.com/',
    applicabilityMetrics: { enterpriseReady: 85, researchFocus: 30, personalUse: 85, edgeComputing: 40 },
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: true, cli: true }
  },
  {
    id: 'temporal-io',
    position: 70,
    name: 'Temporal',
    category: 'workflow',
    focus: 'Plataforma de orquestração de código aberto que garante execução resiliente, durável e distribuída de fluxos de trabalho assíncronos.',
    brandCode: 'TMP',
    accentHex: '#3b82f6',
    visualCategory: 'k8s',
    imageCaption: 'Temporal — Orquestrador de fluxos de trabalho distribuídos à prova de falhas',
    advantages: [
      { tag: 'Garantia de Execução (Durability)', explanation: 'Se o servidor cair no meio de um fluxo de pagamento, o Temporal retoma exatamente do último passo.' },
      { tag: 'Código Limpo sem Boilerplate de Filas', explanation: 'Escreva fluxos complexos em TypeScript, Go, Python ou Java como se fossem funções normais.' },
      { tag: 'Visibilidade Total via Web UI', explanation: 'Painel integrado para inspecionar o estado de cada execução de fluxo em tempo real.' }
    ],
    examples: 'Sistemas de Pagamento, Processamento de Faturas, Workflows de Onboarding',
    detailedExamples: [
      { title: 'Orquestração de Transações Financeiras', description: 'Fintech garante que transferências bancárias multi-etapas nunca fiquem em estado inconsistente.' }
    ],
    hardwareMin: '2 GB / 2 núcleos / 20 GB SSD',
    hardwareRec: '4 GB / 4 núcleos / 50 GB SSD',
    difficulty: 'Difícil',
    targetAudience: 'Engenheiros de backend, arquitetos de sistemas distribuídos',
    subcategories: ['Workflow Engine', 'Distributed Systems', 'Reliability'],
    repoUrl: 'https://github.com/temporalio/temporal',
    downloadUrl: 'https://temporal.io/',
    applicabilityMetrics: { enterpriseReady: 99, researchFocus: 60, personalUse: 40, edgeComputing: 30 },
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: true, cli: true }
  },
  {
    id: 'tiledesk',
    position: 71,
    name: 'Tiledesk',
    category: 'livechat',
    focus: 'Plataforma open source de atendimento ao cliente omnichannel com chatbots IA integrados baseados em ChatGPT para suporte automatizado.',
    brandCode: 'TLS',
    accentHex: '#10b981',
    visualCategory: 'desktop',
    imageCaption: 'Tiledesk — Chat ao vivo e chatbots com IA para atendimento corporativo',
    advantages: [
      { tag: 'Widgets Customizáveis White Label', explanation: 'Incorpore o chat de atendimento no seu site com as cores e logotipos da sua agência.' },
      { tag: 'Chatbots com OpenAI Nativos', explanation: 'Conecte GPT-4 para responder automaticamente dúvidas frequentes baseadas na sua base de conhecimento.' },
      { tag: 'Omnichannel Real', explanation: 'Atenda clientes vindos do WhatsApp, Widget Web, Telegram e Facebook em um painel único.' }
    ],
    examples: 'Suporte de E-commerce, Atendimento de Agências, Helpdesk Inteligente',
    detailedExamples: [
      { title: 'Atendimento Automatizado para Lojas', description: 'Loja virtual usa Tiledesk com IA para responder status de pedidos 24h por dia.' }
    ],
    hardwareMin: '1.5 GB / 1 núcleo / 15 GB SSD',
    hardwareRec: '4 GB / 2 núcleos / 30 GB SSD',
    difficulty: 'Fácil',
    targetAudience: 'Equipes de suporte, agências digitais e empreendedores',
    subcategories: ['Live Chat', 'AI Chatbots', 'Omnichannel'],
    repoUrl: 'https://github.com/Tiledesk/tiledesk-server',
    downloadUrl: 'https://tiledesk.com/',
    applicabilityMetrics: { enterpriseReady: 88, researchFocus: 40, personalUse: 85, edgeComputing: 35 },
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: true, cli: true }
  },
  {
    id: 'organizr',
    position: 72,
    name: 'Organizr',
    category: 'hostfrontend',
    focus: 'Painel unificado em estilo HTPC/Homarr para centralizar o acesso a todos os seus serviços web, containers Docker e aplicações self-hosted.',
    brandCode: 'ORG',
    accentHex: '#60a5fa',
    visualCategory: 'desktop',
    imageCaption: 'Organizr — Centralize o acesso a todos os seus servidores e aplicativos em um só lugar',
    advantages: [
      { tag: 'Autenticação Centralizada', explanation: 'Proteja seus serviços internos com login unificado, LDAP e controle de acesso por usuário.' },
      { tag: 'Tabs e Iframes Embutidos', explanation: 'Abra Grafana, Portainer ou qBittorrent direto em abas dentro do painel do Organizr.' },
      { tag: 'Personalização Visual', explanation: 'Temas escuros, customização de ícones e links rápidos para toda a equipe.' }
    ],
    examples: 'Painel de Servidores de Agência, Portal Interno de Ferramentas, Homelab Dashboard',
    detailedExamples: [
      { title: 'Portal de Acesso para Equipe', description: 'Administrador centralizou o acesso ao Proxmox, Portainer e Grafana em uma única URL segura.' }
    ],
    hardwareMin: '512 MB / 1 núcleo / 5 GB SSD',
    hardwareRec: '1 GB / 1 núcleo / 10 GB SSD',
    difficulty: 'Muito fácil',
    targetAudience: 'Administradores de sistemas, DevOps e entusiastas',
    subcategories: ['Dashboard', 'Service Portal', 'Homelab'],
    repoUrl: 'https://github.com/causefx/Organizr',
    downloadUrl: 'https://organizr.app/',
    applicabilityMetrics: { enterpriseReady: 80, researchFocus: 20, personalUse: 98, edgeComputing: 60 },
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: true, cli: true }
  },
  {
    id: 'elasticsearch-oss',
    position: 73,
    name: 'OpenSearch / Elasticsearch OSS',
    category: 'search',
    focus: 'Motor de busca e análise de logs distribuído, altamente escalável e voltado para busca textual avançada e observabilidade.',
    brandCode: 'OSE',
    accentHex: '#f59e0b',
    visualCategory: 'k8s',
    imageCaption: 'OpenSearch — Busca distribuída e análise de dados em tempo real',
    advantages: [
      { tag: 'Busca Textual com Relevância Avançada', explanation: 'Fuzzy search, sinônimos, autocomplete e análise linguística em milhões de documentos.' },
      { tag: 'Dashboards de Visualização', explanation: 'OpenSearch Dashboards integrado para criar gráficos de logs e métricas.' },
      { tag: 'Escalabilidade Horizontal', explanation: 'Distribua o índice entre vários nós em cluster com replicação automática.' }
    ],
    examples: 'Busca em E-commerce, Indexação de Documentos Jurídicos, Central de Logs',
    detailedExamples: [
      { title: 'Busca de Produtos em Marketplace', description: 'Plataforma de e-commerce indexa 500 mil produtos com filtros instantâneos por atributo.' }
    ],
    hardwareMin: '2 GB / 2 núcleos / 20 GB SSD',
    hardwareRec: '8 GB / 4 núcleos / 100 GB SSD',
    difficulty: 'Difícil',
    targetAudience: 'Engenheiros de dados, desenvolvedores backend e arquitetos',
    subcategories: ['Search Engine', 'Distributed Logs', 'Analytics'],
    repoUrl: 'https://github.com/opensearch-project/OpenSearch',
    downloadUrl: 'https://opensearch.org/',
    applicabilityMetrics: { enterpriseReady: 98, researchFocus: 70, personalUse: 40, edgeComputing: 20 },
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: true, cli: true }
  },
  {
    id: 'chromadb',
    position: 74,
    name: 'Chroma Vector DB',
    category: 'database',
    focus: 'Banco de dados vetorial de código aberto feito para facilitar a construção de aplicações de IA baseadas em RAG e embeddings.',
    brandCode: 'CHR',
    accentHex: '#ec4899',
    visualCategory: 'k8s',
    imageCaption: 'Chroma — Banco de dados vetorial leve e rápido para LLMs e RAG',
    advantages: [
      { tag: 'Integração Nativa com LangChain e LlamaIndex', explanation: 'Conecte modelos de embedding da OpenAI ou HuggingFace em poucas linhas de Python.' },
      { tag: 'Modo In-Memory ou Persistente', explanation: 'Execute de forma leve em testes locais ou escale em servidores de produção dedicados.' },
      { tag: 'Busca por Similaridade de Cosseno', explanation: 'Recupere os trechos de documentos mais relevantes para injetar no contexto da LLM.' }
    ],
    examples: 'Sistemas de Q&A sobre Manuais, Chatbots com RAG, Busca Semântica',
    detailedExamples: [
      { title: 'Base de Conhecimento Jurídico RAG', description: 'Escritório indexou milhares de acórdãos para consulta semântica instantânea por IA.' }
    ],
    hardwareMin: '1 GB / 1 núcleo / 10 GB SSD',
    hardwareRec: '4 GB / 2 núcleos / 30 GB SSD',
    difficulty: 'Fácil',
    targetAudience: 'Cientistas de dados, engenheiros de IA e desenvolvedores Python',
    subcategories: ['Vector Database', 'RAG Storage', 'AI Database'],
    repoUrl: 'https://github.com/chroma-core/chroma',
    downloadUrl: 'https://trychroma.com/',
    applicabilityMetrics: { enterpriseReady: 85, researchFocus: 95, personalUse: 90, edgeComputing: 50 },
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: true, cli: true }
  },
  {
    id: 'posthog-oss',
    position: 75,
    name: 'PostHog OSS',
    category: 'analytics',
    focus: 'Plataforma all-in-one open source de product analytics, session replay, feature flags e testes A/B auto-hospedada.',
    brandCode: 'PHG',
    accentHex: '#f43f5e',
    visualCategory: 'k8s',
    imageCaption: 'PostHog — Product analytics, gravações de sessão e feature flags em uma única ferramenta',
    advantages: [
      { tag: 'Gravação de Sessões (Session Replay)', explanation: 'Assista a vídeos exatos de como os usuários navegam pelo seu aplicativo SaaS.' },
      { tag: 'Feature Flags Seguras', explanation: 'Ligue ou desligue funcionalidades em produção para usuários específicos sem precisar de deploy.' },
      { tag: 'Controle Total de Dados', explanation: 'Hospede todo o histórico de eventos e dados de comportamento dos seus clientes na sua própria nuvem.' }
    ],
    examples: 'Análise de Comportamento em SaaS, Testes A/B, Funis de Conversão',
    detailedExamples: [
      { title: 'Auditoria de Uso em Aplicativo', description: 'Startup analisa gargalos de onboarding gravando sessões de usuários anônimos.' }
    ],
    hardwareMin: '4 GB / 2 núcleos / 40 GB SSD',
    hardwareRec: '8 GB / 4 núcleos / 100 GB SSD',
    difficulty: 'Médio-Difícil',
    targetAudience: 'Gerentes de produto, analistas de dados e engenheiros',
    subcategories: ['Product Analytics', 'Session Replay', 'Feature Flags'],
    repoUrl: 'https://github.com/PostHog/posthog',
    downloadUrl: 'https://posthog.com/',
    applicabilityMetrics: { enterpriseReady: 95, researchFocus: 50, personalUse: 70, edgeComputing: 25 },
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: true, cli: true }
  }
];

export const WHITE_LABEL_META: Record<string, WhiteLabelMeta> = {};

for (const item of RAW_WL_PLATFORMS) {
  let cat: WhiteLabelCategoryKey = 'cms';
  if (['ghost', 'strapi', 'directus', 'payload-cms', 'keystonejs', 'wordpress-headless', 'grav-cms'].includes(item.id)) cat = 'cms';
  else if (['twenty-crm', 'relaticle', 'comp-ai-crm', 'espocrm', 'suitecrm', 'odoo-crm', 'erpnext-crm', 'vtiger-crm', 'oro-crm'].includes(item.id)) cat = 'crm';
  else if (['typebot', 'botpress', 'flowise-ai', 'langflow-ai', 'dify-ai', 'rasa-open', 'coze-self'].includes(item.id)) cat = 'bot';
  else if (['evolution-api', 'whaticket', 'venom-bot', 'kong-gateway', 'hasura-graphql', 'apisix', 'tyk-gateway'].includes(item.id)) cat = 'api';
  else if (['appsmith', 'tooljet', 'budibase', 'refine-framework', 'illa-cloud', 'lowdefy'].includes(item.id)) cat = 'framework';
  else if (['n8n', 'activepieces', 'windmill', 'node-red', 'huginn', 'temporal-io', 'prefect-io'].includes(item.id)) cat = 'workflow';
  else if (['chatwoot', 'papercups', 'chaskiq', 'livehelperchat', 'rocket-chat', 'tiledesk', 'matrix-element'].includes(item.id)) cat = 'livechat';
  else if (['homarr-dash', 'homepage-dash', 'dashy-dash', 'flame-dash', 'glance-dash', 'organizr', 'heimdall-dash'].includes(item.id)) cat = 'hostfrontend';
  else if (['meilisearch', 'typesense', 'searxng', 'quickwit', 'zincsearch', 'elasticsearch-oss'].includes(item.id)) cat = 'search';
  else if (['supabase', 'pocketbase', 'appwrite', 'nhost', 'surrealdb', 'directus-baas', 'pocketbase-pro'].includes(item.id)) cat = 'backend';
  else if (['dragonfly-db', 'clickhouse-db', 'postgres-pgadmin', 'qdrant-db', 'milvus-db', 'chromadb', 'weaviate-db'].includes(item.id)) cat = 'database';
  else if (['mautic', 'listmonk', 'matomo', 'plausible', 'umami', 'metabase', 'baserow', 'posthog-oss', 'pirsch-analytics'].includes(item.id)) cat = 'analytics';

  const adv = item.advantages?.[2];
  const advExp = typeof adv === 'object' && adv !== null && 'explanation' in adv ? (adv as any).explanation : 'Customização completa de marca e domínio próprio.';

  WHITE_LABEL_META[item.id] = {
    category: cat,
    subCategoryLabel: item.subcategories?.[0] || 'White Label',
    whiteLabelFeature: advExp,
    licenseType: 'Open Source / MIT / Apache 2.0 / AGPL',
    multiTenancy: 'Suporte a multi-workspace ou multi-instância',
    integrationStack: 'Docker, API REST, Webhooks e banco relacional'
  };
}

export const WHITE_LABEL_PLATFORMS: Platform[] = RAW_WL_PLATFORMS.map((p, idx) => ({
  ...p,
  position: idx + 1,
  videos: makeWlVideos(p.name, p.name)
}));
