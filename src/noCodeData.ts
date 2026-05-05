import { NoCodePlatform } from './types';

export const NO_CODE_PLATFORMS: NoCodePlatform[] = [
  {
    id: 'bubble',
    name: 'Bubble',
    url: 'https://bubble.io',
    category: 'Web',
    freeTier: 'Sim',
    description: 'A plataforma no-code mais poderosa para criar aplicações web complexas com lógica de backend personalizada.',
    applicabilities: 'SaaS complexos, Marketplaces, Redes Sociais, Dashboards de BI.',
    metrics: [
      { label: 'Curva de Aprendizado', value: 'Média/Alta' },
      { label: 'Escalabilidade', value: 'Alta' },
      { label: 'Customização', value: '99/100' }
    ],
    features: ['Banco de dados nativo', 'Workflows complexos', 'Plugins de IA', 'API Connector']
  },
  {
    id: 'flutterflow',
    name: 'FlutterFlow',
    url: 'https://flutterflow.io',
    category: 'Mobile',
    freeTier: 'Sim',
    description: 'Criação de apps mobile nativos (iOS/Android) e web usando o framework Flutter visualmente.',
    applicabilities: 'Apps mobile de alta performance, MVPs rápidos, Apps com geolocalização.',
    metrics: [
      { label: 'Performance', value: 'Nativa' },
      { label: 'Exportação de Código', value: 'Sim' },
      { label: 'Integração Firebase', value: 'Nativa' }
    ],
    features: ['IA Copilot para UI', 'Integração com Supabase', 'Push Notifications', 'Custom Widgets']
  },
  {
    id: 'relevance-ai',
    name: 'Relevance AI',
    url: 'https://relevanceai.com',
    category: 'AI-First',
    freeTier: 'Sim',
    description: 'Plataforma focada em agentes de IA e automação de fluxos de trabalho baseados em LLMs.',
    applicabilities: 'Agentes de atendimento, Automação de análise de dados, Processamento de documentos.',
    metrics: [
      { label: 'Foco em IA', value: '100/100' },
      { label: 'Facilidade de Uso', value: 'Alta' },
      { label: 'Integração API', value: 'Excelente' }
    ],
    features: ['Multi-agent workflows', 'Vector DB nativo', 'Conectores de dados', 'Custom LLM support']
  },
  {
    id: 'glide',
    name: 'Glide',
    url: 'https://glideapps.com',
    category: 'Web',
    freeTier: 'Sim',
    description: 'Transforma planilhas (Google Sheets, Excel) ou Airtable em apps web profissionais instantaneamente.',
    applicabilities: 'Apps internos, Inventários, CRM simples, Apps de eventos.',
    metrics: [
      { label: 'Velocidade de Criação', value: 'Ultra Rápida' },
      { label: 'Design', value: 'Padronizado' },
      { label: 'Facilidade', value: 'Muito Alta' }
    ],
    features: ['Glide AI (OCR, Text Gen)', 'Sync com Google Drive', 'Barcode Scanner', 'User Roles']
  },
  {
    id: 'softr',
    name: 'Softr',
    url: 'https://softr.io',
    category: 'Web',
    freeTier: 'Sim',
    description: 'Criação de portais de clientes e ferramentas internas usando Airtable ou Google Sheets como backend.',
    applicabilities: 'Portais de membros, Diretórios, Job Boards, Intranets.',
    metrics: [
      { label: 'SEO', value: 'Bom' },
      { label: 'Segurança de Dados', value: 'Alta' },
      { label: 'Time-to-Market', value: 'Dias' }
    ],
    features: ['Gerador de App por IA', 'Pagamentos Stripe', 'Membros/Auth', 'Templates prontos']
  },
  {
    id: 'make',
    name: 'Make.com',
    url: 'https://make.com',
    category: 'Automation',
    freeTier: 'Sim',
    description: 'Automação visual de fluxos de trabalho conectando milhares de apps sem escrever código.',
    applicabilities: 'Sincronização de dados, Automação de marketing, Webhooks, Processamento de arquivos.',
    metrics: [
      { label: 'Flexibilidade', value: 'Infinita' },
      { label: 'Custo-Benefício', value: 'Excelente' },
      { label: 'Conectores', value: '6000+' }
    ],
    features: ['Lógica condicional', 'Manipulação de JSON', 'Error handling', 'Agendamentos']
  },
  {
    id: 'stack-ai',
    name: 'Stack AI',
    url: 'https://stack-ai.com',
    category: 'AI-First',
    freeTier: 'Sim',
    description: 'Interface visual para construir e implantar aplicações de IA generativa em minutos.',
    applicabilities: 'Chatbots personalizados, RAG (Retrieval Augmented Generation), Extração de dados.',
    metrics: [
      { label: 'Velocidade RAG', value: 'Alta' },
      { label: 'Segurança Enterprise', value: 'Sim' },
      { label: 'Modelos Suportados', value: 'OpenAI, Anthropic, etc.' }
    ],
    features: ['No-code RAG', 'API Endpoints', 'Conectores de PDF/URL', 'Prompt Engineering visual']
  },
  {
    id: 'vapi',
    name: 'Vapi',
    url: 'https://vapi.ai',
    category: 'AI-First',
    freeTier: 'Limitado',
    description: 'Plataforma para criar assistentes de voz de IA com latência ultra-baixa para chamadas telefônicas ou web.',
    applicabilities: 'Atendimento telefônico automático, Assistentes pessoais de voz, Treinamento de vendas.',
    metrics: [
      { label: 'Latência', value: '< 500ms' },
      { label: 'Qualidade de Voz', value: 'Humana' },
      { label: 'Escalabilidade', value: 'Alta' }
    ],
    features: ['Integração com Twilio', 'Function Calling', 'Várias vozes (ElevenLabs)', 'Transcrição real-time']
  },
  {
    id: 'framer',
    name: 'Framer',
    url: 'https://framer.com',
    category: 'Web',
    freeTier: 'Sim',
    description: 'Ferramenta de design e publicação de sites com animações de alta fidelidade e gerador de sites por IA.',
    applicabilities: 'Landing pages premium, Portfólios, Sites institucionais, Blogs modernos.',
    metrics: [
      { label: 'Design Fidelity', value: 'Pixel Perfect' },
      { label: 'Animações', value: 'Top Tier' },
      { label: 'SEO', value: 'Excelente' }
    ],
    features: ['Framer AI (Text-to-Site)', 'CMS nativo', 'Efeitos de scroll', 'Importação do Figma']
  },
  {
    id: 'retool',
    name: 'Retool',
    url: 'https://retool.com',
    category: 'Database',
    freeTier: 'Sim',
    description: 'A maneira mais rápida de construir ferramentas internas, conectando-se a qualquer banco de dados ou API.',
    applicabilities: 'Admin panels, Dashboards de suporte, Ferramentas de operações, CRUDs internos.',
    metrics: [
      { label: 'Segurança', value: 'Enterprise Grade' },
      { label: 'Conectividade', value: 'SQL/NoSQL/REST' },
      { label: 'Velocidade Dev', value: '10x' }
    ],
    features: ['Retool AI (Vector DB)', 'Componentes Drag-and-drop', 'Controle de versão', 'SSO/SAML']
  },
  {
    id: 'lovable',
    name: 'Lovable',
    url: 'https://lovable.dev',
    category: 'Full-Stack',
    freeTier: 'Sim',
    description: 'Engenheiro de software de IA que constrói e implanta aplicativos full-stack completos a partir de linguagem natural.',
    applicabilities: 'MVPs complexos, Apps Full-stack, Dashboards interativos.',
    metrics: [
      { label: 'Autonomia IA', value: 'Altíssima' },
      { label: 'Qualidade Código', value: 'Excelente' },
      { label: 'Velocidade', value: 'Minutos' }
    ],
    features: ['Edição via chat', 'Deploy automático', 'Integração Supabase', 'Exportação de código']
  },
  {
    id: 'builder-io',
    name: 'Builder.io',
    url: 'https://builder.io',
    category: 'Web',
    freeTier: 'Sim',
    description: 'CMS visual com IA que permite criar e otimizar experiências digitais em qualquer stack tecnológica.',
    applicabilities: 'E-commerce, Sites corporativos, Otimização de conversão.',
    metrics: [
      { label: 'Integração', value: 'Qualquer Stack' },
      { label: 'Foco', value: 'Visual CMS' },
      { label: 'IA', value: 'Visual Copilot' }
    ],
    features: ['Figma to Code', 'Visual Copilot', 'A/B Testing', 'Headless CMS']
  },
  {
    id: 'google-ai-studio',
    name: 'Google AI Studio',
    url: 'https://aistudio.google.com',
    category: 'AI-First',
    freeTier: 'Sim',
    description: 'Ferramenta rápida para prototipagem com modelos Gemini. Ideal para testar prompts e criar APIs de IA.',
    applicabilities: 'Prototipagem de IA, Teste de Prompts, Integração Gemini.',
    metrics: [
      { label: 'Modelo', value: 'Gemini 1.5 Pro/Flash' },
      { label: 'Custo', value: 'Grátis (Tier Free)' },
      { label: 'Facilidade', value: 'Alta' }
    ],
    features: ['Context Window 2M', 'Multimodal', 'System Instructions', 'Code Generation']
  },
  {
    id: 'replit-agent',
    name: 'Replit Agent',
    url: 'https://replit.com',
    category: 'Full-Stack',
    freeTier: 'Limitado',
    description: 'Agente de IA que constrói aplicações inteiras, configura bancos de dados e faz o deploy automaticamente.',
    applicabilities: 'Apps Full-stack rápidos, Prototipagem, Ferramentas internas.',
    metrics: [
      { label: 'Automação', value: 'Total' },
      { label: 'Infraestrutura', value: 'Inclusa' },
      { label: 'Colaboração', value: 'Real-time' }
    ],
    features: ['Setup de DB automático', 'Deploy em 1 clique', 'Ghostwriter IA', 'Mobile App']
  },
  {
    id: 'onspace',
    name: 'Onspace',
    url: 'https://onspace.app',
    category: 'Database',
    freeTier: 'Sim',
    description: 'Plataforma no-code para criar aplicativos de negócios personalizados e bancos de dados relacionais.',
    applicabilities: 'Gestão de inventário, CRM, Operações logísticas.',
    metrics: [
      { label: 'Estrutura', value: 'Relacional' },
      { label: 'Mobile', value: 'Nativo' },
      { label: 'Offline', value: 'Suportado' }
    ],
    features: ['Relatórios dinâmicos', 'Automação de tarefas', 'Permissões granulares', 'White-label']
  },
  {
    id: 'anything-llm',
    name: 'AnythingLLM',
    url: 'https://useanything.com',
    category: 'Local-AI',
    freeTier: 'Open Source',
    description: 'Solução completa de RAG local que transforma qualquer documento em um chatbot inteligente e privado.',
    applicabilities: 'Base de conhecimento privada, Análise de documentos, Chatbot local.',
    metrics: [
      { label: 'Privacidade', value: '100% Local' },
      { label: 'Formatos', value: 'PDF, TXT, DOCX' },
      { label: 'Embeddings', value: 'Nativos' }
    ],
    features: ['Multi-user', 'Vector DB incluso', 'Suporte a Ollama/LM Studio', 'Workspaces isolados'],
    isLocal: true,
    repoUrl: 'https://github.com/Mintplex-Labs/anything-llm',
    installTips: 'Baixe o executável para Desktop ou use Docker: `docker pull mintplexlabs/anythingllm`.'
  },
  {
    id: 'dify',
    name: 'Dify',
    url: 'https://dify.ai',
    category: 'Local-AI',
    freeTier: 'Open Source',
    description: 'Plataforma de desenvolvimento de aplicações LLM que combina operações de IA com fluxos de trabalho visuais.',
    applicabilities: 'Agentes complexos, RAG Enterprise, Automação de IA.',
    metrics: [
      { label: 'Flexibilidade', value: 'Altíssima' },
      { label: 'Interface', value: 'Workflow Visual' },
      { label: 'Enterprise', value: 'Pronto' }
    ],
    features: ['LLMOps', 'Prompt IDE', 'RAG Pipeline', 'Agent Assistant'],
    isLocal: true,
    repoUrl: 'https://github.com/langgenius/dify',
    installTips: 'Clone o repo e use Docker Compose: `docker-compose up -d` na pasta docker.'
  },
  {
    id: 'flowise',
    name: 'Flowise',
    url: 'https://flowiseai.com',
    category: 'Local-AI',
    freeTier: 'Open Source',
    description: 'Interface drag & drop para construir fluxos personalizados de LangChain e agentes de IA.',
    applicabilities: 'Cadeias LangChain, Agentes autônomos, Chatbots de IA.',
    metrics: [
      { label: 'Customização', value: 'Total' },
      { label: 'Integração', value: 'LangChain' },
      { label: 'Leveza', value: 'Alta' }
    ],
    features: ['Visual Nodes', 'API Endpoints', 'Marketplace de templates', 'Suporte a múltiplos LLMs'],
    isLocal: true,
    repoUrl: 'https://github.com/FlowiseAI/Flowise',
    installTips: 'Instale via npm: `npm install -g flowise` e rode `npx flowise start`.'
  },
  {
    id: 'langflow',
    name: 'LangFlow',
    url: 'https://langflow.org',
    category: 'Local-AI',
    freeTier: 'Open Source',
    description: 'IDE visual para LangChain que permite prototipar e implantar fluxos de IA de forma rápida e intuitiva.',
    applicabilities: 'Prototipagem LangChain, Experimentos de IA, Fluxos de dados.',
    metrics: [
      { label: 'Visual', value: 'Node-based' },
      { label: 'Python', value: 'Nativo' },
      { label: 'Comunidade', value: 'Ativa' }
    ],
    features: ['Componentes customizados', 'Exportação JSON', 'Integração Python', 'Preview em tempo real'],
    isLocal: true,
    repoUrl: 'https://github.com/langflow-ai/langflow',
    installTips: 'Instale via pip: `pip install langflow` e rode `langflow run`.'
  },
  {
    id: 'dazl',
    name: 'Dazl',
    url: 'https://dazl.ai',
    category: 'AI-First',
    freeTier: 'Sim',
    description: 'Plataforma de criação de conteúdo e automação de marketing impulsionada por IA generativa.',
    applicabilities: 'Marketing digital, Criação de conteúdo, Automação de redes sociais.',
    metrics: [
      { label: 'IA', value: 'Generativa' },
      { label: 'Foco', value: 'Marketing' },
      { label: 'Velocidade', value: 'Alta' }
    ],
    features: ['Geração de imagens', 'Copywriting IA', 'Agendamento de posts', 'Analytics']
  },
  {
    id: 'mendo',
    name: 'Mendo',
    url: 'https://mendo.ai',
    category: 'Automation',
    freeTier: 'Sim',
    description: 'Plataforma de automação de processos inteligentes que utiliza IA para extrair dados e automatizar tarefas repetitivas.',
    applicabilities: 'Extração de dados, Automação de back-office, Processamento de faturas.',
    metrics: [
      { label: 'Precisão', value: '99%' },
      { label: 'Integração', value: 'ERP/CRM' },
      { label: 'ROI', value: 'Rápido' }
    ],
    features: ['OCR Inteligente', 'Workflows de aprovação', 'Conectores nativos', 'Dashboard de economia']
  },
  {
    id: 'open-webui',
    name: 'Open WebUI',
    url: 'https://openwebui.com',
    category: 'Local-AI',
    freeTier: 'Open Source',
    description: 'Interface de usuário amigável e extensível para interagir com LLMs locais (Ollama) e remotos.',
    applicabilities: 'Interface para LLMs, Chatbot privado, Gestão de modelos.',
    metrics: [
      { label: 'Interface', value: 'Web (Self-hosted)' },
      { label: 'Compatibilidade', value: 'Ollama, OpenAI' },
      { label: 'Extensões', value: 'Suportado' }
    ],
    features: ['RAG Nativo', 'Suporte Multimodal', 'Gestão de usuários', 'Web Search'],
    isLocal: true,
    repoUrl: 'https://github.com/open-webui/open-webui',
    installTips: 'Use Docker: `docker run -d -p 3000:8080 --add-host=host.docker.internal:host-gateway -v open-webui:/app/backend/data --name open-webui ghcr.io/open-webui/open-webui:main`.'
  },
  {
    id: 'n8n',
    name: 'n8n',
    url: 'https://n8n.io',
    category: 'Automation',
    freeTier: 'Open Source',
    description: 'Ferramenta de automação de fluxo de trabalho poderosa e auto-hospedável. Uma alternativa justa ao Zapier/Make.',
    applicabilities: 'Automação de processos, Integração de APIs complexas, Webhooks, ETL.',
    metrics: [
      { label: 'Nós', value: '400+' },
      { label: 'Auto-hospedagem', value: 'Sim' },
      { label: 'Privacidade', value: 'Total' }
    ],
    features: ['Node-based editor', 'JavaScript integration', 'Binary data support', 'Long-running workflows'],
    isLocal: true,
    repoUrl: 'https://github.com/n8n-io/n8n',
    installTips: 'Use Docker: `docker run -it --rm --name n8n -p 5678:5678 -v ~/.n8n:/home/node/.n8n n8nio/n8n`.'
  },
  {
    id: 'activepieces',
    name: 'Activepieces',
    url: 'https://activepieces.com',
    category: 'Automation',
    freeTier: 'Open Source',
    description: 'Alternativa open-source ao Zapier focada em facilidade de uso e integração perfeita com ferramentas modernas.',
    applicabilities: 'Automações de marketing, CRM Sync, Slack/Discord bots.',
    metrics: [
      { label: 'Interface', value: 'Amigável' },
      { label: 'Comunidade', value: 'Crescente' },
      { label: 'Leveza', value: 'Alta' }
    ],
    features: ['Agentes de IA inclusos', 'PaaS ou Self-host', 'Lógica simples', 'Templates prontos'],
    isLocal: true,
    repoUrl: 'https://github.com/activepieces/activepieces',
    installTips: 'Rode via script: `git clone https://github.com/activepieces/activepieces.git && cd activepieces && docker-compose up`.'
  }
];
