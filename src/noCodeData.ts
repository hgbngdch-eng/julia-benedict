import { NoCodePlatform } from './types';

export const NO_CODE_PLATFORMS: NoCodePlatform[] = [
  {
    id: 'lovable',
    name: 'Lovable.dev',
    url: 'https://lovable.dev',
    category: 'Full-Stack',
    freeTier: 'Sim',
    description: 'Engenheiro de software de IA que constrói e implanta aplicativos web completos e responsivos a partir de linguagem natural, integrando front-end e back-end em segundos.',
    applicabilities: 'SaaS completos, MVPs complexos, Painéis administrativos e Aplicações Web interativas.',
    metrics: [
      { label: 'Autonomia da IA', value: 'Extrema (Código Limpo)' },
      { label: 'Velocidade de Dev', value: 'Segundos' },
      { label: 'Integração Supabase', value: 'Nativa em 1-clique' }
    ],
    features: ['Edição via chat iterativo', 'Deploy automático de produção', 'Banco de dados relacional e Auth', 'Exportação limpa de código Vite/React']
  },
  {
    id: 'bolt-new',
    name: 'Bolt.new',
    url: 'https://bolt.new',
    category: 'Full-Stack',
    freeTier: 'Sim',
    description: 'Ambiente de desenvolvimento web integrado na nuvem rodando WebContainers. Permite criar, rodar, debugar e publicar apps full-stack diretamente no navegador usando prompts.',
    applicabilities: 'Prototipagem em tempo real, Aplicações Vite/React/Next.js completas com servidor Node local.',
    metrics: [
      { label: 'Execução de Código', value: 'Nativa no Browser' },
      { label: 'Editor Integrado', value: 'Sim (VSCode-like)' },
      { label: 'Deploy de Produção', value: 'Netlify/Vercel' }
    ],
    features: ['Instalação automática de pacotes npm', 'Terminal interativo no navegador', 'Correção automática de erros via IA', 'Suporte a frameworks populares']
  },
  {
    id: 'v0-dev',
    name: 'v0.dev (Vercel)',
    url: 'https://v0.dev',
    category: 'Web',
    freeTier: 'Sim',
    description: 'Gerador de interfaces e componentes React alimentado por IA criado pela Vercel. Gera código Tailwind CSS e Shadcn UI de altíssima qualidade visual em segundos.',
    applicabilities: 'Criação de UI/UX moderna, mockups interativos, landing pages e componentes copiáveis diretamente para seu projeto.',
    metrics: [
      { label: 'Aparência Visual', value: 'Top Tier (Vercel Design)' },
      { label: 'Suporte Framework', value: 'React/Next.js/Tailwind' },
      { label: 'Copiabilidade', value: 'Npx commands direct' }
    ],
    features: ['Código limpo com Shadcn UI', 'Modo interativo de chat', 'Geração a partir de imagens ou esquemas', 'Histórico de versões completo']
  },
  {
    id: 'replit-agent',
    name: 'Replit Agent',
    url: 'https://replit.com',
    category: 'Full-Stack',
    freeTier: 'Limitado',
    description: 'Agente de codificação autônomo integrado na IDE Replit. Cria aplicações web completas, configura bancos de dados SQLite/Postgres e implanta em servidores virtuais com um clique.',
    applicabilities: 'Ferramentas internas de negócios, bots com scripts rodando em background, portais de dados e microsserviços.',
    metrics: [
      { label: 'Setup de Servidor', value: 'Totalmente Automatizado' },
      { label: 'Bancos de Dados', value: 'SQLite/Postgres automáticos' },
      { label: 'Hospedagem inclusa', value: 'Sim' }
    ],
    features: ['Hospedagem na infraestrutura Replit', 'Setup de pacotes e DB sem intervenção', 'Suporte a Python, Flask, Node.js e React', 'Editor colaborativo em tempo real']
  },
  {
    id: 'bubble',
    name: 'Bubble',
    url: 'https://bubble.io',
    category: 'Full-Stack',
    freeTier: 'Sim',
    description: 'A plataforma pioneira e mais poderosa do ecossistema no-code para criar aplicações web robustas com lógica de backend e estruturas de dados complexas totalmente visuais.',
    applicabilities: 'Marketplaces multilaterais, Redes sociais complexas, sistemas internos e SaaS de alta escala.',
    metrics: [
      { label: 'Customização Lógica', value: 'Infinita (Visual Workflows)' },
      { label: 'Banco de Dados', value: 'Nativo Relacional potente' },
      { label: 'Curva de Aprendizado', value: 'Alta' }
    ],
    features: ['Lógica condicional de backend', 'Conector de APIs REST universal', 'Plugins de comunidade gigantescos', 'Segurança de dados a nível de linha (Privacy Rules)']
  },
  {
    id: 'flutterflow',
    name: 'FlutterFlow',
    url: 'https://flutterflow.io',
    category: 'Mobile',
    freeTier: 'Sim',
    description: 'Plataforma líder para criação de aplicativos móveis nativos (iOS e Android) e web usando o framework Flutter através de uma interface visual avançada.',
    applicabilities: 'Aplicativos de entrega, redes sociais mobile, apps com geolocalização e uso de hardware do telefone.',
    metrics: [
      { label: 'Performance', value: 'Nativa (60 FPS)' },
      { label: 'Exportação de Código', value: 'Sim (Flutter puro)' },
      { label: 'Integração Firebase', value: 'Nativa e bidirecional' }
    ],
    features: ['IA Copilot para geração de telas', 'Integração nativa com Supabase e Firebase', 'Suporte a Push Notifications e Geolocalização', 'Criação de animações ricas e interativas']
  },
  {
    id: 'webflow',
    name: 'Webflow',
    url: 'https://webflow.com',
    category: 'Web',
    freeTier: 'Sim',
    description: 'O padrão da indústria para design e publicação de websites com controle absoluto sobre HTML, CSS e JavaScript de forma visual. Inclui um CMS ultra-potente para conteúdo dinâmico.',
    applicabilities: 'Sites corporativos premium, blogs de alto tráfego, landing pages otimizadas para SEO e e-commerces visuais.',
    metrics: [
      { label: 'Fidelidade de Design', value: 'Pixel Perfect total' },
      { label: 'SEO e Velocidade', value: 'Excelente (Lighthouse 95+)' },
      { label: 'Exportação de Código', value: 'Sim (HTML/CSS limpo)' }
    ],
    features: ['CMS Dinâmico e Relacional', 'Interações e animações complexas em 3D', 'Editor visual para clientes finais', 'Hospedagem global de alta velocidade (AWS/Cloudflare)']
  },
  {
    id: 'framer',
    name: 'Framer',
    url: 'https://framer.com',
    category: 'Web',
    freeTier: 'Sim',
    description: 'Ferramenta de design e publicação de websites de alta velocidade focada em efeitos visuais, transições e geração de seções inteligentes por inteligência artificial.',
    applicabilities: 'Portfólios de design, landing pages de marketing para startups, sites de produtos e blogs modernos.',
    metrics: [
      { label: 'Animações', value: 'Padrão Cinema/Premium' },
      { label: 'Tempo de Criação', value: 'Ultra Rápido' },
      { label: 'Importação Figma', value: 'Copiar e colar direto' }
    ],
    features: ['Framer AI (Conversão de texto em site)', 'Animações baseadas em Scroll incríveis', 'CMS simplificado nativo', 'Configurações de SEO integradas']
  },
  {
    id: 'weweb',
    name: 'WeWeb',
    url: 'https://weweb.io',
    category: 'Web',
    freeTier: 'Sim',
    description: 'Construtor de frontend de nível empresarial que permite criar interfaces web ricas e seguras conectadas a qualquer banco de dados ou backend externo (Xano, Supabase, APIs).',
    applicabilities: 'Portais de clientes, dashboards corporativos, painéis de controle administrativos e SaaS escaláveis.',
    metrics: [
      { label: 'Segurança de Dados', value: 'Excepcional (Sem expor dados)' },
      { label: 'Performance SPA', value: 'Altíssima (Vue/Nuxt-based)' },
      { label: 'Liberdade de Backend', value: 'Independente' }
    ],
    features: ['Conector nativo com Xano, Supabase, Airtable', 'Gerenciamento de estados complexos', 'Auth0, Firebase Auth e SAML nativos', 'Exportação de código em arquivo estático']
  },
  {
    id: 'xano',
    name: 'Xano',
    url: 'https://xano.com',
    category: 'Database',
    freeTier: 'Limitado',
    description: 'A solução líder para desenvolvimento de backends no-code escaláveis. Fornece um banco de dados PostgreSQL robusto, criador de APIs visual avançado e hospedagem segura.',
    applicabilities: 'APIs centrais para múltiplos aplicativos, processamento de dados massivos e automações de lógica corporativa complexas.',
    metrics: [
       { label: 'Banco de Dados', value: 'PostgreSQL Nativo potente' },
       { label: 'Segurança de Infra', value: 'Enterprise (HIPAA/SOC2)' },
       { label: 'Throughput', value: 'Milhares de req/s' }
    ],
    features: ['Criador de lógica visual para APIs', 'Manipulação detalhada de JSON e Arrays', 'Conexão nativa com provedores de IA', 'Multi-tenant e ambientes separados (Dev/Prod)']
  },
  {
    id: 'supabase-no-code',
    name: 'Supabase Console',
    url: 'https://supabase.com',
    category: 'Database',
    freeTier: 'Sim',
    description: 'Alternativa aberta ao Firebase que oferece gerenciador visual de banco de dados PostgreSQL, tabelas automáticas, autenticação fácil e geração de funções sem digitar código SQL.',
    applicabilities: 'Backend relacional robusto para aplicativos móveis ou web criados com FlutterFlow ou WeWeb.',
    metrics: [
      { label: 'Banco de Dados', value: 'PostgreSQL puro gerenciado' },
      { label: 'Open Source', value: '100% Sim' },
      { label: 'Velocidade de Sync', value: 'Real-time nativo' }
    ],
    features: ['Painel de administração visual de tabelas', 'Gerador de políticas de segurança (RLS)', 'Upload e CDN de arquivos', 'Suporte a triggers e funções com IA']
  },
  {
    id: 'airtable',
    name: 'Airtable',
    url: 'https://airtable.com',
    category: 'Database',
    freeTier: 'Sim',
    description: 'O rei dos bancos de dados visuais relacionais disfarçado de planilha. Permite organizar planilhas dinâmicas, conectar registros e automatizar fluxos internos em interfaces bonitas.',
    applicabilities: 'Gestão de projetos corporativos, CRM de vendas de equipes médias, calendários editoriais e catálogos de produtos de dados.',
    metrics: [
      { label: 'Facilidade', value: 'Altíssima (Amigável)' },
      { label: 'Automação interna', value: 'Muito fácil de configurar' },
      { label: 'Integração de Apps', value: 'Líder em conexões' }
    ],
    features: ['Criador de tabelas relacionais em grade', 'Interfaces customizadas para equipes', 'Integrações de API simplificadas', 'Automações condicionais sem código']
  },
  {
    id: 'retool',
    name: 'Retool',
    url: 'https://retool.com',
    category: 'Database',
    freeTier: 'Sim',
    description: 'A maneira mais rápida de construir ferramentas internas em grandes empresas, conectando de forma simples e segura qualquer banco de dados SQL/NoSQL ou API externa.',
    applicabilities: 'Painéis administrativos de suporte, ferramentas de fraude, CRM de operações internas e fluxos de aprovação.',
    metrics: [
      { label: 'Velocidade de Dev', value: '10x mais rápido' },
      { label: 'Segurança SSO', value: 'Completa e auditável' },
      { label: 'Conectividade', value: 'Praticamente universal' }
    ],
    features: ['Editor visual drag-and-drop de alta densidade', 'Suporte a JS/SQL dentro das queries', 'Retool AI para processamento de vetores', 'Controle de versionamento via Git']
  },
  {
    id: 'glide',
    name: 'Glide',
    url: 'https://glideapps.com',
    category: 'Web',
    freeTier: 'Sim',
    description: 'Transforma planilhas normais (Google Sheets, Excel) ou Airtable em aplicativos web profissionais e adaptáveis instantaneamente, sem nenhuma linha de código.',
    applicabilities: 'Sistemas internos de logística, acompanhamento de estoque de campo, relatórios de despesas e aplicativos de agendamento.',
    metrics: [
      { label: 'Tempo de MVP', value: 'Minutos (Instantâneo)' },
      { label: 'Usabilidade Mobile', value: 'Excelente' },
      { label: 'Facilidade de Uso', value: 'Extrema' }
    ],
    features: ['Glide AI integrado (OCR, resumos)', 'Sync automático com planilhas', 'Leitor de código de barras nativo', 'Segurança de login de usuário']
  },
  {
    id: 'softr',
    name: 'Softr',
    url: 'https://softr.io',
    category: 'Web',
    freeTier: 'Sim',
    description: 'Permite criar portais seguros para clientes, ferramentas de equipe e sistemas web dinâmicos usando Airtable ou Google Sheets como o banco de dados principal de forma descomplicada.',
    applicabilities: 'Intranets corporativas, portais para membros pagos, diretórios públicos de vagas e painéis de investidores.',
    metrics: [
      { label: 'Foco de Negócio', value: 'Portais & Diretórios' },
      { label: 'Segurança de Registros', value: 'Alta (Autenticação inclusa)' },
      { label: 'SEO amigável', value: 'Sim' }
    ],
    features: ['Autenticação nativa com permissões por perfil', 'Gateway de pagamento Stripe pré-configurado', 'Gerador de páginas e layouts com IA', 'Dezenas de blocos visuais de tabela e lista']
  },
  {
    id: 'make',
    name: 'Make.com',
    url: 'https://make.com',
    category: 'Automation',
    freeTier: 'Sim',
    description: 'O hub visual de automações mais flexível e poderoso do mercado. Conecte milhares de aplicativos diferentes através de fluxos de dados lógicos com roteamentos dinâmicos.',
    applicabilities: 'Sincronização de bancos de dados, envio automático de alertas e-mails, processamento de webhooks e automação de marketing.',
    metrics: [
      { label: 'Conectores nativos', value: '6000+ integrações' },
      { label: 'Flexibilidade de Dados', value: 'Manipulação avançada JSON' },
      { label: 'Capacidade técnica', value: 'Extrema' }
    ],
    features: ['Roteadores lógicos de dados (Routers)', 'Tratamento de erros estruturado (Error handlers)', 'Agendamento minucioso de fluxos', 'Parse de dados e chamadas HTTP customizadas']
  },
  {
    id: 'zapier',
    name: 'Zapier',
    url: 'https://zapier.com',
    category: 'Automation',
    freeTier: 'Sim',
    description: 'O pioneiro e mais famoso integrador de tarefas sem código do mundo. Focado em automações rápidas baseadas em gatilhos ("Se isso acontecer, faça aquilo").',
    applicabilities: 'Automações individuais de rotina, integração rápida de leads com CRMs e automação de marketing direto.',
    metrics: [
      { label: 'Facilidade de Uso', value: 'Muito simples e amigável' },
      { label: 'Ecosistema de Apps', value: 'O maior do mercado' },
      { label: 'Criação assistida', value: 'Zapier Copilot AI' }
    ],
    features: ['Interface de passo a passo guiada', 'Zapier Canvas para desenhar processos', 'Tabelas internas e interfaces nativas', 'Suporte a formatação automática de texto/datas']
  },
  {
    id: 'n8n-no-code',
    name: 'n8n.io',
    url: 'https://n8n.io',
    category: 'Automation',
    freeTier: 'Open Source',
    description: 'Incrível ferramenta de automação auto-hospedável de fluxo de trabalho. Oferece as vantagens do Zapier/Make com controle de dados local total e suporte nativo a código JS/Python.',
    applicabilities: 'Automações de TI corporativas, ETLs de dados, bots complexos e pipelines que envolvem processamento de arquivos pesados.',
    metrics: [
      { label: 'Hospedagem', value: 'Self-hosted (Nativa em Docker)' },
      { label: 'Flexibilidade', value: 'Infinita (Javascript nodes)' },
      { label: 'Custo de Execução', value: 'Zero (Open Source)' }
    ],
    features: ['Editor visual de nós em rede', 'Modo avançado com IA (Criação de nós assistida)', 'Manipulação avançada de arquivos e binários', 'Workflows de execução de longa duração']
  },
  {
    id: 'activepieces',
    name: 'Activepieces',
    url: 'https://activepieces.com',
    category: 'Automation',
    freeTier: 'Open Source',
    description: 'Alternativa open-source moderna ao Zapier focada em velocidade, integridade de código limpo e facilidade de criação de peças e automações comerciais completas.',
    applicabilities: 'Agentes automáticos no Slack, disparo de webhooks em CRMs e automações integradas na nuvem.',
    metrics: [
      { label: 'Visual Interface', value: 'Super Limpa e Moderna' },
      { label: 'Comunidade', value: 'Crescimento Exponencial' },
      { label: 'Adequação local', value: 'Excelente via Docker' }
    ],
    features: ['Agentes de IA e nós de LLM embarcados', 'Editor simples de lógica', 'Biblioteca de conectores moderna', 'Execuções de fluxo ultra velozes']
  },
  {
    id: 'buildship',
    name: 'BuildShip',
    url: 'https://buildship.com',
    category: 'Automation',
    freeTier: 'Sim',
    description: 'Plataforma visual de criação de backend para desenvolvedores no-code alimentada por IA. Crie APIs, cron jobs e microsserviços arrastando blocos lógicos assistidos por prompts de IA.',
    applicabilities: 'Backend ágil de microsserviços, fluxos de integração complexos com processamento de imagens/vídeos e roteamentos de IA.',
    metrics: [
      { label: 'Geração de Nós', value: 'Qualquer nó via Prompt de IA' },
      { label: 'Velocidade API', value: 'Nível Cloud Run (Fast)' },
      { label: 'Liberdade', value: 'Injeta código JS/TS se desejar' }
    ],
    features: ['Geração automática de nós com IA', 'Ambiente de testes em tempo real integrado', 'Integração de banco de dados e arquivos', 'Hospedagem serverless global automatizada']
  },
  {
    id: 'relevance-ai',
    name: 'Relevance AI',
    url: 'https://relevanceai.com',
    category: 'AI-First',
    freeTier: 'Sim',
    description: 'Plataforma avançada focada na criação, teste e implantação de Agentes Autônomos de IA e fluxos de trabalho baseados em LLMs e processamento de conhecimento corporativo (RAG).',
    applicabilities: 'Agentes de atendimento, análise automatizada de dados, agentes comerciais que enviam e-mails e executam pesquisas na web de forma independente.',
    metrics: [
      { label: 'Foco em Agentes', value: '100/100 (Multi-agentes)' },
      { label: 'Vector DB interno', value: 'Incluso de alta performance' },
      { label: 'Conexões de IA', value: 'Qualquer modelo do mercado' }
    ],
    features: ['Interface de criação de agentes visuais', 'Suporte a ferramentas (Tool calling) para agentes', 'Memória de longo prazo nativa', 'Monitoramento e auditoria de logs de pensamento da IA']
  },
  {
    id: 'stack-ai',
    name: 'Stack AI',
    url: 'https://stack-ai.com',
    category: 'AI-First',
    freeTier: 'Sim',
    description: 'Ferramenta empresarial no-code que permite desenhar, avaliar e implantar fluxos complexos de IA generativa (RAG) em minutos usando um editor de nós visual.',
    applicabilities: 'Sistemas de suporte inteligentes baseados em documentos corporativos, extração automática de dados de contratos e chatbots internos.',
    metrics: [
      { label: 'Montagem de RAG', value: 'Visual em poucos minutos' },
      { label: 'Certificação de dados', value: 'SOC2 / GDPR compliant' },
      { label: 'Modelos suportados', value: 'OpenAI, Claude, Llama, Gemini' }
    ],
    features: ['Leitor de arquivos inteligente (PDF, OCR, Docs)', 'Indexador vetorial automático', 'IDE de teste de prompts lateral', 'Publicação rápida como API REST']
  },
  {
    id: 'dify-no-code',
    name: 'Dify.ai',
    url: 'https://dify.ai',
    category: 'AI-First',
    freeTier: 'Open Source',
    description: 'Plataforma completa de desenvolvimento e operações de aplicações LLM (LLMOps) visual. Une criação de prompts, indexação RAG avançada e fluxos lógicos multiagentes em um único lugar.',
    applicabilities: 'Central de agentes corporativos, automatização de processos baseados em texto e assistentes pessoais privados.',
    metrics: [
      { label: 'Comunidade Github', value: 'Muito Ativa (40k+ Stars)' },
      { label: 'Controle de Custos', value: 'Sim, estatísticas de tokens' },
      { label: 'Auto-hospedagem', value: 'Excelente via Docker-Compose' }
    ],
    features: ['Criador de fluxos de chat e fluxos de dados complexos', 'Engine RAG embutido de altíssima qualidade', 'Estúdio de agentes autônomos', 'SDK de integração rápida em React/Vue/Mobile']
  },
  {
    id: 'flowise-no-code',
    name: 'FlowiseAI',
    url: 'https://flowiseai.com',
    category: 'AI-First',
    freeTier: 'Open Source',
    description: 'Interface visual drag & drop extremamente leve projetada para construir fluxos lógicos de LangChain, indexação de bancos de vetores e agentes automatizados.',
    applicabilities: 'Cadeias complexas de LLMs, chatbots para sites, automações com APIs de IA e testes rápidos de modelos locais.',
    metrics: [
      { label: 'Interface técnica', value: 'Node-based intuitivo' },
      { label: 'Peso de Infra', value: 'Ultra leve (Node.js)' },
      { label: 'Customização de nós', value: 'Totalmente flexível' }
    ],
    features: ['Nodes nativos para centenas de ferramentas de IA', 'Suporte total a Ollama e LLMs locais', 'Injeção rápida em sites como widget de chat', 'Modelos e templates comunitários inclusos']
  },
  {
    id: 'vapi',
    name: 'Vapi.ai',
    url: 'https://vapi.ai',
    category: 'AI-First',
    freeTier: 'Limitado',
    description: 'Plataforma inovadora para criação de assistentes de conversação de voz por inteligência artificial com latência ultra-baixa de nível humano, integrando APIs de telefone e web.',
    applicabilities: 'Atendimento telefônico automático inteligente, assistentes de agendamento por voz, suporte ao cliente receptivo e treinamento interativo de vendas.',
    metrics: [
      { label: 'Latência de Conversa', value: '< 500ms (Impressionante)' },
      { label: 'Qualidade da Voz', value: 'Vozes humanas hiper realistas' },
      { label: 'Integração telefônica', value: 'SIP / Twilio nativa' }
    ],
    features: ['Suporte a ElevenLabs, Play.ht e vozes personalizadas', 'Conexão nativa com fluxos de API para consultar dados em tempo real', 'Transcrição e análise automática de sentimentos pós-chamada', 'Configurações avançadas contra interrupções de fala']
  },
  {
    id: 'voiceflow',
    name: 'Voiceflow',
    url: 'https://voiceflow.com',
    category: 'AI-First',
    freeTier: 'Sim',
    description: 'Ferramenta de design e desenvolvimento colaborativo para construir assistentes virtuais de voz e texto com lógica conversacional refinada baseada em IA e fluxos estruturados.',
    applicabilities: 'Prototipagem de interfaces de voz para Alexa/Google Assistant, assistentes de atendimento multicanais em sites corporativos e agências.',
    metrics: [
      { label: 'Colaboração', value: 'Real-time (Estilo Figma)' },
      { label: 'Sistemas de Diálogo', value: 'Lógica visual de alta fidelidade' },
      { label: 'Foco comercial', value: 'Excelente para agências' }
    ],
    features: ['CMS conversacional para gerenciar intenções', 'Visualizador de logs de conversas detalhado', 'IA Generativa embutida para respostas de fallback', 'Templates profissionais para múltiplos setores corporativos']
  },
  {
    id: 'adalo',
    name: 'Adalo',
    url: 'https://adalo.com',
    category: 'Mobile',
    freeTier: 'Sim',
    description: 'Plataforma de criação rápida de aplicativos móveis nativos e web responsivos usando uma abordagem simples de arrastar e soltar focada em banco de dados e layout integrado.',
    applicabilities: 'Diretórios móveis simples, MVPs rápidos de e-commerce, apps de agendamento de serviços locais e apps comunitários.',
    metrics: [
      { label: 'Facilidade de Design', value: 'Muito alta (Arrastar componentes)' },
      { label: 'Publicação nas Lojas', value: 'Facilitada para Google e Apple' },
      { label: 'Escalabilidade lógica', value: 'Modesta' }
    ],
    features: ['Banco de dados simplificado interno', 'Publicação direta nas lojas (App Store e Google Play)', 'Integração com Stripe para pagamentos in-app', 'Gama de componentes prontos (Tabelas, botões, cards)']
  },
  {
    id: 'draftbit',
    name: 'Draftbit',
    url: 'https://draftbit.com',
    category: 'Mobile',
    freeTier: 'Sim',
    description: 'Plataforma visual de nível profissional para projetar, construir e testar aplicativos móveis nativos e web responsivos baseados no framework Expo e React Native de forma limpa.',
    applicabilities: 'Aplicativos corporativos de alta fidelidade, apps com excelente desempenho de transição e interfaces customizadas ricas.',
    metrics: [
      { label: 'Código Gerado', value: 'React Native / Expo limpo' },
      { label: 'Performance App', value: 'Excelente (Nativa)' },
      { label: 'Fidelidade de Código', value: 'Desenvolvedor Grade' }
    ],
    features: ['Exportação de código-fonte completo sem lock-in', 'Conexão com qualquer backend REST API', 'Configuração visual de estados locais do aplicativo', 'Sincronização com componentes customizados de código']
  },
  {
    id: 'google-ai-studio',
    name: 'Google AI Studio',
    url: 'https://aistudio.google.com',
    category: 'AI-First',
    freeTier: 'Sim',
    description: 'O playground web de desenvolvimento ágil de IA oficial do Google. Permite testar prompts estruturados, configurar comportamento do Gemini de forma visual e obter códigos prontos de API em segundos.',
    applicabilities: 'Testes rápidos de prompts, engenharia de contexto de IA, e prototipagem de APIs inteligentes com o Gemini 1.5 Pro e Flash.',
    metrics: [
      { label: 'Melhor Recurso', value: 'Janela de contexto de 2M tokens' },
      { label: 'Preço de entrada', value: 'Grátis (Free tier robusto)' },
      { label: 'Facilidade', value: 'Excepcional' }
    ],
    features: ['Configuração visual de instruções do sistema', 'Upload de múltiplos arquivos pesados (Vídeos, PDFs, Áudios)', 'Ajustes finos de temperatura e segurança da IA', 'Exportador de chamadas de API nativo em Python, Curl, Javascript e Go']
  }
];
