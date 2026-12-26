import { Platform } from './types';

export const AGENT_PLATFORMS: Platform[] = [
  {
    id: 'crewai',
    position: 1,
    name: 'CrewAI',
    focus: 'Orquestração de agentes autônomos de IA baseados em papéis e cooperação estruturada',
    advantages: [
      { tag: 'Agentes Baseados em Papéis', explanation: 'Defina agentes com personas específicas, objetivos claros, backstories ricos e ferramentas dedicadas.' },
      { tag: 'Colaboração Autônoma', explanation: 'Agentes delegam tarefas uns aos outros e cooperam de forma sequencial, consensual ou hierárquica.' },
      { tag: 'Fácil Integração', explanation: 'Totalmente compatível com LangChain, LlamaIndex e praticamente qualquer LLM comercial ou local.' }
    ],
    examples: 'Equipes de Redação e SEO, Pesquisa de Mercado Automatizada, Pipelines de Suporte Técnico',
    detailedExamples: [
      {
        title: 'Redação de Conteúdo Comercial Cooperativa',
        description: 'Um agente pesquisador varre a web em busca de tendências, um agente redator escreve um rascunho com base nessas descobertas, e um agente revisor refina o texto final. Benefícios: Conteúdo otimizado em minutos, com zero intervenção humana.'
      }
    ],
    hardwareMin: 'Ambiente leve Python 3.10+ / Execução baseada em chamadas de API',
    hardwareRec: '2 núcleos CPU / 4 GB RAM para gerenciamento de fluxo local',
    difficulty: 'Fácil',
    targetAudience: 'Desenvolvedores Python, Gerentes de Produto e Engenheiros de Prompt',
    subcategories: ['Multi-Agent', 'Orchestration', 'Role-Playing', 'Autonomy'],
    repoUrl: 'https://github.com/crewAIInc/crewAI',
    downloadUrl: 'https://github.com/crewAIInc/crewAI/releases',
    docsUrl: 'https://docs.crewai.com/',
    installCommand: 'pip install crewai',
    commands: [
      { title: 'Instalar Framework', description: 'Instala o pacote oficial do CrewAI', command: 'pip install crewai' },
      { title: 'Instalar Ferramentas', description: 'Instala a biblioteca de ferramentas prontas do CrewAI', command: 'pip install "crewai[tools]"' }
    ],
    installationSteps: [
      { title: 'Instalar Pacote', description: 'Crie um ambiente virtual e instale o pacote via pip.', command: 'pip install crewai "crewai[tools]"' },
      { title: 'Definir Agente', description: 'Escreva um script python declarando o Agent, sua Persona, Goal e Backstory.' },
      { title: 'Configurar Crew', description: 'Crie uma "Crew" agrupando os agentes e as tarefas sequenciais, depois chame crew.kickoff().' }
    ],
    supportedDistros: [
      { name: 'Multiplataforma Linux/macOS/Windows', command: 'pip install crewai' }
    ],
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: true, cli: true },
    metrics: {
      tokensPerSec: 'Variável dependendo da API ou LLM de backend conectado',
      vramUsage: 'Nulo (Framework lógico em CPU)',
      latency: 'Adiciona tempo conforme a quantidade de loops e reflexões entre agentes',
      efficiency: 'Alta legibilidade e facilidade de codificação',
      scores: { 'Facilidade': 9, 'Performance': 8, 'Versatilidade': 10 }
    },
    applicabilityMetrics: { enterpriseReady: 90, researchFocus: 70, personalUse: 100, edgeComputing: 50 },
    implementationGuide: 'Ideal para automatizar fluxos de trabalho humanos que exigem múltiplos especialistas cooperando (ex: pesquisa + redação + revisão).'
  },
  {
    id: 'phidata',
    position: 2,
    name: 'Agno (ex-Phidata)',
    focus: 'Construir assistentes de IA com memória de longo prazo, conhecimento e chamada de ferramentas nativa',
    advantages: [
      { tag: 'Memória e Conhecimento', explanation: 'Bancos de dados vetoriais e bancos SQL integrados nativamente para dar persistência e dados de contexto.' },
      { tag: 'Tool Calling Robusto', explanation: 'Transforme qualquer função Python em uma ferramenta que o agente pode chamar de forma totalmente autônoma.' },
      { tag: 'UI Pronta', explanation: 'Inclui um playground visual na web onde você pode testar e monitorar seus agentes instantaneamente.' }
    ],
    examples: 'Assistentes Financeiros com Busca na Web, Analistas de Bancos de Dados SQL, Robôs de Agendamento por E-mail',
    detailedExamples: [
      {
        title: 'Analista de Vendas e SQL Inteligente',
        description: 'Crie um assistente conectado ao seu banco de dados PostgreSQL comercial. Ele traduz perguntas em linguagem natural para queries SQL estruturadas, as executa, resume os dados e envia um relatório por e-mail para o diretor de vendas. Benefícios: Democratização do acesso a dados de negócios.'
      }
    ],
    hardwareMin: 'Python 3.8+ / Qualquer computador comum',
    hardwareRec: '2 núcleos CPU / 4 GB RAM para execução estável',
    difficulty: 'Médio',
    targetAudience: 'Desenvolvedores de Software, Cientistas de Dados e DevOps',
    subcategories: ['AI Assistant', 'Tool Calling', 'SQL Agent', 'RAG'],
    repoUrl: 'https://github.com/agno-agi/agno',
    downloadUrl: 'https://github.com/agno-agi/agno/releases',
    docsUrl: 'https://docs.agno.com/',
    installCommand: 'pip install -U agno',
    commands: [
      { title: 'Instalar Pacote', description: 'Instala o Phidata via pip', command: 'pip install phidata' },
      { title: 'Instalar Bibliotecas Extras', description: 'Instala suporte a DuckDuckGo e PostgreSQL', command: 'pip install duckduckgo-search pgvector' }
    ],
    installationSteps: [
      { title: 'Instalar', description: 'Execute o comando pip para instalar o framework principal.', command: 'pip install phidata' },
      { title: 'Criar Assistente', description: 'Importe `Assistant` do phidata e instancie com as ferramentas desejadas (ex: DuckDuckGo).' },
      { title: 'Rodar', description: 'Inicie seu script python e converse com o agente via terminal ou playground.', command: 'python assistant.py' }
    ],
    supportedDistros: [
      { name: 'Linux / macOS / Windows', command: 'pip install phidata' }
    ],
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: true, cli: true },
    metrics: {
      tokensPerSec: 'Variável dependendo da API conectada',
      vramUsage: 'Nulo (Usa APIs externas por padrão)',
      latency: 'Baixa latência lógica (< 30ms de overhead do framework)',
      efficiency: 'Líder em integração de banco de dados SQL',
      scores: { 'Facilidade': 8, 'Performance': 9, 'Versatilidade': 9 }
    },
    applicabilityMetrics: { enterpriseReady: 95, researchFocus: 50, personalUse: 90, edgeComputing: 60 },
    implementationGuide: 'Use Phidata quando precisar de assistentes robustos com chamadas a funções personalizadas e banco de dados de conhecimento de longo prazo.'
  },
  {
    id: 'langflow',
    position: 3,
    name: 'Langflow',
    focus: 'Editor de fluxo visual drag-and-drop para criar protótipos de agentes e fluxos de IA generativa em minutos',
    advantages: [
      { tag: 'Desenho Visual', explanation: 'Conecte nós lógicos de LLMs, embeddings, bancos vetoriais, agentes e ferramentas sem digitar código.' },
      { tag: 'Rápida Prototipagem', explanation: 'Excelente para testar prompts, layouts e combinações de modelos antes de escrever a aplicação final.' },
      { tag: 'API Pronta', explanation: 'Exponha seu fluxo visual como um endpoint REST unificado para chamadas de frontend instantâneas.' }
    ],
    examples: 'Chatbots com Documentação Interna, Agentes de Roteamento Inteligente, Pipelines de Validação de Dados',
    detailedExamples: [
      {
        title: 'Engine de Qualificação de Leads Automática',
        description: 'Desenhe um fluxo visual que recebe dados de um webhook de contato, os envia para o Gemini resumir, filtra os leads quentes e os insere automaticamente no CRM da empresa. Benefícios: Velocidade comercial extrema.'
      }
    ],
    hardwareMin: '4 GB RAM / CPU com Python 3.10+',
    hardwareRec: '8 GB RAM+ / Execução sob Docker recomendada para ambientes corporativos',
    difficulty: 'Fácil',
    targetAudience: 'Product Managers, Designers de IA, Desenvolvedores e Engenheiros de Prompt',
    subcategories: ['Visual Flow Builder', 'Prototyping', 'No-Code IDE', 'RAG'],
    repoUrl: 'https://github.com/langflow-ai/langflow',
    downloadUrl: 'https://github.com/langflow-ai/langflow/releases',
    docsUrl: 'https://docs.langflow.org/',
    installCommand: 'pip install langflow && langflow run',
    commands: [
      { title: 'Instalar Langflow', description: 'Instala via gerenciador de pacotes pip', command: 'pip install langflow' },
      { title: 'Iniciar Servidor', description: 'Roda a interface web na porta 7860', command: 'langflow run' }
    ],
    installationSteps: [
      { title: 'Instalar Pacote', description: 'Instale a biblioteca python langflow.', command: 'pip install langflow' },
      { title: 'Iniciar Interface', description: 'Inicie a aplicação local e acesse no navegador.', command: 'langflow run' },
      { title: 'Criar e Exportar', description: 'Arraste os componentes, clique em "Play" para testar, e copie o código da API gerada.' }
    ],
    supportedDistros: [
      { name: 'Qualquer sistema com Python ou via Docker', command: 'docker run -p 7860:7860 langflowai/langflow:latest' }
    ],
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: true, cli: true },
    metrics: {
      tokensPerSec: 'Determinada pelos LLMs do fluxo',
      vramUsage: 'Baixa para o editor (executa em CPU local)',
      latency: 'Pequena latência visual de renderização de nós',
      efficiency: 'Alta agilidade no design de arquiteturas de IA',
      scores: { 'Facilidade': 10, 'Performance': 8, 'Versatilidade': 9 }
    },
    applicabilityMetrics: { enterpriseReady: 85, researchFocus: 60, personalUse: 100, edgeComputing: 30 },
    implementationGuide: 'Perfeito para acelerar a fase de ideação de aplicações de IA e para quem prefere interfaces gráficas sobre codificação pura.'
  },
  {
    id: 'pydantic-ai',
    position: 4,
    name: 'PydanticAI (2026)',
    focus: 'Framework de agentes de IA focado em tipagem estática e validação estrita de dados',
    advantages: [
      { tag: 'Type-Safe Extremo', explanation: 'Criado pela equipe do Pydantic, garante que cada retorno do agente siga exatamente a tipagem especificada em código.' },
      { tag: 'Validação de Retornos', explanation: 'Se o modelo falhar na estrutura de resposta, o framework envia automaticamente mensagens de correção até o sucesso.' },
      { tag: 'Desenvolvedor Centrado', explanation: 'Sem abstrações mágicas ou complexidade desnecessária; apenas Python limpo e declarativo.' }
    ],
    examples: 'Geração Estruturada de APIs, Extração de Informações Médicas, Validação de Relatórios Contábeis',
    detailedExamples: [
      {
        title: 'Gerador Estruturado de Histórico de Pacientes',
        description: 'Receba textos confusos de anotações médicas e utilize PydanticAI com Gemini para gerar um JSON estruturado seguindo um esquema estrito de prontuário, garantindo conformidade total de dados. Benefícios: Redução de erros de digitação e consistência hospitalar.'
      }
    ],
    hardwareMin: 'Python 3.9+ / Qualquer computador comum',
    hardwareRec: 'Qualquer servidor padrão com suporte a Python moderno',
    difficulty: 'Médio',
    targetAudience: 'Desenvolvedores Python Sênior, Engenheiros de Software e Arquitetos de Dados',
    subcategories: ['Type-safe', 'Validation', 'Pydantic', 'Structured Output'],
    repoUrl: 'https://github.com/pydantic/pydantic-ai',
    downloadUrl: 'https://github.com/pydantic/pydantic-ai/releases',
    docsUrl: 'https://ai.pydantic.dev/',
    installCommand: 'pip install pydantic-ai',
    commands: [
      { title: 'Instalar Pacote', description: 'Instala o framework oficial', command: 'pip install pydantic-ai' }
    ],
    installationSteps: [
      { title: 'Instalar', description: 'Instale a biblioteca e dependências de modelagem.', command: 'pip install pydantic-ai' },
      { title: 'Definir Modelo Pydantic', description: 'Escreva a classe BaseModel especificando os campos obrigatórios e tipos.' },
      { title: 'Criar Agent', description: 'Instancie o Agent passando a classe como tipo de retorno desejado e execute.' }
    ],
    supportedDistros: [
      { name: 'Linux / macOS / Windows', command: 'pip install pydantic-ai' }
    ],
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: true, cli: true },
    metrics: {
      tokensPerSec: 'Depende das APIs de LLM externas',
      vramUsage: 'Nulo (Usa APIs na nuvem por padrão)',
      latency: 'Baixíssima latência (Validação síncrona em CPU local em < 1ms)',
      efficiency: 'Líder absoluto em segurança de tipos de dados',
      scores: { 'Facilidade': 7, 'Performance': 10, 'Versatilidade': 8 }
    },
    applicabilityMetrics: { enterpriseReady: 100, researchFocus: 40, personalUse: 70, edgeComputing: 80 },
    implementationGuide: 'A escolha obrigatória em 2026 para projetos corporativos em produção onde saídas inesperadas da IA podem causar falhas críticas em sistemas integrados.'
  },
  {
    id: 'chatdev',
    position: 5,
    name: 'ChatDev',
    focus: 'Simulação virtual de uma empresa de desenvolvimento de software onde agentes de IA assumem papéis corporativos',
    advantages: [
      { tag: 'Múltiplas Personas', explanation: 'Agentes atuam como CEO, CTO, Desenvolvedor, Designer e QA, debatendo cada fase da criação.' },
      { tag: 'Criação Completa', explanation: 'Gera arquivos de código, imagens, diagramas e manuais de usuário autônomamente a partir de uma ideia.' },
      { tag: 'Visualização Visual', explanation: 'Interface web inclusa para acompanhar as interações e a evolução da empresa em tempo real.' }
    ],
    examples: 'Prototipagem de Pequenos Softwares, Jogos Clássicos Completos, Scripts de Automação de Arquivos',
    detailedExamples: [
      {
        title: 'Criação de Aplicativo de Notas Autônomo',
        description: 'Diga ao ChatDev: "Crie um jogo da velha em Python com uma interface gráfica bonita". Os agentes se reúnem, escrevem os arquivos de código, criam os assets de áudio/imagem, testam e corrigem erros até entregarem uma pasta zipada pronta para execução. Benefícios: Criação instantânea de micro-protótipos de software.'
      }
    ],
    hardwareMin: '4 núcleos CPU / 8 GB RAM / Python 3.9+',
    hardwareRec: '8 núcleos CPU / 16 GB RAM / Acesso rápido a APIs GPT-4o ou Claude',
    difficulty: 'Médio',
    targetAudience: 'Entusiastas de Simulação de IA, Pesquisadores e Empreendedores',
    subcategories: ['Software House Simulation', 'Autonomous Agents', 'Software Engineering', 'Multi-Agent'],
    repoUrl: 'https://github.com/OpenBMB/ChatDev',
    downloadUrl: 'https://github.com/OpenBMB/ChatDev/releases',
    docsUrl: 'https://github.com/OpenBMB/ChatDev#readme',
    installCommand: 'git clone https://github.com/OpenBMB/ChatDev.git && pip install -r requirements.txt',
    commands: [
      { title: 'Clonar Repositório', description: 'Clona os arquivos oficiais da simulação', command: 'git clone https://github.com/OpenBMB/ChatDev.git' },
      { title: 'Iniciar Simulação', description: 'Inicia a construção de um aplicativo customizado', command: 'python run.py --task "Crie um editor de texto simples" --name "SimpleEditor"' }
    ],
    installationSteps: [
      { title: 'Clone', description: 'Clone o repositório oficial do GitHub.', command: 'git clone https://github.com/OpenBMB/ChatDev.git && cd ChatDev' },
      { title: 'Requirements', description: 'Instale as dependências python requeridas.', command: 'pip install -r requirements.txt' },
      { title: 'Executar', description: 'Forneça sua chave de API e dê uma tarefa para os agentes iniciarem o desenvolvimento.', command: 'python run.py --task "Jogo da Velha" --name "TicTacToe"' }
    ],
    supportedDistros: [
      { name: 'Linux / macOS / Windows', command: 'python run.py' }
    ],
    deployMethods: { dragNDrop: false, autoDeploy: false, ftp: false, upload: true, cli: true },
    metrics: {
      tokensPerSec: 'N/A (Executado em lotes de chamadas de API)',
      vramUsage: 'Nulo (Serviços em Nuvem)',
      latency: 'De 2 a 5 minutos por criação de projeto completo',
      efficiency: 'Alta automação conceitual',
      scores: { 'Facilidade': 6, 'Performance': 7, 'Versatilidade': 8 }
    },
    applicabilityMetrics: { enterpriseReady: 40, researchFocus: 100, personalUse: 90, edgeComputing: 10 },
    implementationGuide: 'Incrível ferramenta de pesquisa e prototipagem conceitual. Use para entender o futuro da engenharia de software descentralizada por IA.'
  },
  {
    id: 'langgraph',
    position: 6,
    name: 'LangGraph',
    focus: 'Orquestração de sistemas multiagente cíclicos e fluxos com estado resiliente',
    advantages: [
      { tag: 'Grafos Cíclicos', explanation: 'Diferente de frameworks puramente lineares, permite loops de feedback onde agentes avaliam e corrigem o código/texto de outros.' },
      { tag: 'Estado Persistente', explanation: 'Salva automaticamente o progresso do fluxo em bancos como PostgreSQL ou SQLite para pausar, editar e continuar (Human-in-the-loop).' },
      { tag: 'Alta Customização', explanation: 'Controle absoluto de nós, arestas condicionais e transição de estados.' }
    ],
    examples: 'Agentes Codificadores Autônomos, Bots de Suporte Complexos, Pipelines de RAG com Auto-Correção',
    detailedExamples: [
      {
        title: 'Gerador de Software com Feedback',
        description: 'Fluxo onde um agente gera código, outro roda testes e um terceiro corrige bugs encontrados, repetindo o loop até o sucesso. Benefícios: Redução drástica de falhas em código de produção.'
      }
    ],
    hardwareMin: 'Qualquer máquina com Python 3.9+ ou Node.js 18+',
    hardwareRec: '2 núcleos CPU / 4 GB RAM para o servidor de execução local',
    difficulty: 'Médio-Difícil',
    targetAudience: 'Desenvolvedores de Software e Arquitetos de Soluções de IA',
    subcategories: ['Multi-Agent', 'Stateful', 'Agentic Workflows', 'Orchestration'],
    repoUrl: 'https://github.com/langchain-ai/langgraph',
    downloadUrl: 'https://github.com/langchain-ai/langgraph/releases',
    docsUrl: 'https://langchain-ai.github.io/langgraph/',
    installCommand: 'pip install langgraph',
    commands: [
      { title: 'Instalar Python', description: 'Instalação da biblioteca base em Python', command: 'pip install langgraph' },
      { title: 'Instalar JS/TS', description: 'Instalação para projetos Node.js/TypeScript', command: 'npm install @langchain/langgraph' }
    ],
    installationSteps: [
      { title: 'Inicializar', description: 'Instale a biblioteca langgraph de sua preferência.', command: 'pip install langgraph langsmith' },
      { title: 'Definir Grafo', description: 'Escreva um script python contendo nós (funções que chamam LLMs) e arestas condicionais.' },
      { title: 'Executar e Monitorar', description: 'Conecte com LangSmith para debugar chamadas visuais passo a passo.' }
    ],
    supportedDistros: [
      { name: 'Plataforma Cruzada', command: 'Funciona em qualquer ambiente com Python ou Node.js.' }
    ],
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: true, cli: true },
    metrics: {
      tokensPerSec: 'Depende do provedor de LLM (API ou Local)',
      vramUsage: 'Nulo (Framework de Orquestração)',
      latency: 'Soma do tempo de cada nó do agente',
      efficiency: 'Excepcional para tomada de decisões',
      scores: { 'Facilidade': 6, 'Performance': 8, 'Versatilidade': 10 }
    },
    applicabilityMetrics: { enterpriseReady: 95, researchFocus: 60, personalUse: 80, edgeComputing: 90 },
    implementationGuide: 'Se você tentou criar agentes de IA complexos usando LangChain comum ou CrewAI e se frustrou com a falta de controle sobre as ramificações e feedbacks, LangGraph é a ferramenta exata que você precisa.'
  },
  {
    id: 'autogen',
    position: 7,
    name: 'Microsoft AutoGen',
    focus: 'Framework avançado para orquestração de sistemas de IA multiagente interativos',
    advantages: [
      { tag: 'Conversas Avançadas', explanation: 'Permite diálogos ricos e dinâmicos entre múltiplos agentes com controle de turnos flexível.' },
      { tag: 'Execução de Código Segura', explanation: 'Agentes podem gerar e testar código Python diretamente dentro de ambientes Docker isolados automaticamente.' },
      { tag: 'IA + Humanos', explanation: 'Suporte nativo para interrupção e entrada de comandos humanos em tempo real para tomada de decisões críticas.' }
    ],
    examples: 'Simulações de Processos de Negócio, Agentes Engenheiros de Qualidade, Analistas de Mercado Inteligentes',
    detailedExamples: [
      {
        title: 'Equipe de Desenvolvimento de Software Autônoma',
        description: 'Coloque três agentes (Product Manager, Dev e QA Tester) trabalhando em conjunto. O Dev cria o código, o QA gera os testes no Docker e o PM valida com o usuário. Benefícios: Automação completa de micro-tarefas complexas.'
      }
    ],
    hardwareMin: '4 núcleos CPU / 8 GB RAM / Docker instalado',
    hardwareRec: '8+ núcleos CPU / 16 GB RAM / Aceleração de Rede',
    difficulty: 'Difícil',
    targetAudience: 'Desenvolvedores e Engenheiros de Software de IA Avançados',
    subcategories: ['Multi-Agent', 'Code Execution', 'Microsoft AI', 'Docker integration'],
    repoUrl: 'https://github.com/microsoft/autogen',
    downloadUrl: 'https://github.com/microsoft/autogen/releases',
    docsUrl: 'https://microsoft.github.io/autogen/',
    installCommand: 'pip install pyautogen',
    commands: [
      { title: 'Instalar Biblioteca', description: 'Instala o pacote base em Python', command: 'pip install pyautogen' }
    ],
    installationSteps: [
      { title: 'Instalar Pacote', description: 'Instale a biblioteca pyautogen.', command: 'pip install pyautogen docker' },
      { title: 'Configurar Docker', description: 'Garanta que o Docker esteja rodando para permitir a execução de scripts criados pelos agentes.' },
      { title: 'Iniciar Script', description: 'Escreva um script python inicializando agentes e chame o método init_chat.' }
    ],
    supportedDistros: [
      { name: 'Qualquer sistema com Python 3.8+ e suporte a Docker', command: 'python main.py' }
    ],
    deployMethods: { dragNDrop: false, autoDeploy: false, ftp: false, upload: true, cli: true },
    metrics: {
      tokensPerSec: 'Altamente dependente do LLM de backend',
      vramUsage: 'Nulo (Rodado em CPU, gerencia os fluxos de trabalho)',
      latency: 'Consome tempo devido aos loops de interação entre agentes',
      efficiency: 'Alta autonomia',
      scores: { 'Facilidade': 4, 'Performance': 8, 'Versatilidade': 9 }
    },
    applicabilityMetrics: { enterpriseReady: 90, researchFocus: 90, personalUse: 60, edgeComputing: 40 },
    implementationGuide: 'Escolha o AutoGen da Microsoft quando precisar que agentes escrevam scripts reais, executem localmente de forma segura e debatam entre si para alcançar a melhor resposta.'
  },
  {
    id: 'autogpt',
    position: 8,
    name: 'AutoGPT',
    focus: 'Agente de IA autônomo que busca objetivos complexos sozinho',
    advantages: [
      { tag: 'Autonomia Total', explanation: 'Dê um objetivo e a IA planeja, pesquisa e executa as tarefas sem intervenção.' },
      { tag: 'Acesso à Web', explanation: 'Pode navegar na internet para buscar informações atualizadas.' },
      { tag: 'Memória de Longo Prazo', explanation: 'Usa bancos vetoriais para lembrar de passos anteriores e aprender com erros.' }
    ],
    examples: 'Pesquisa de Mercado Automatizada, Desenvolvimento de Código Autônomo, Gestão de Redes Sociais',
    detailedExamples: [
      { 
        title: 'Analista de Investimentos Autônomo', 
        description: 'Peça para a IA analisar o mercado de cripto e gerar um relatório diário com recomendações. Benefícios: Trabalho contínuo sem supervisão constante.' 
      }
    ],
    hardwareMin: '4 GB RAM / Python / Conexão Internet',
    hardwareRec: '8 GB RAM / Docker / API Key de alta performance',
    difficulty: 'Difícil',
    targetAudience: 'Entusiastas de IA e Desenvolvedores',
    subcategories: ['Autonomous Agents', 'Research', 'Automation'],
    repoUrl: 'https://github.com/Significant-Gravitas/AutoGPT',
    downloadUrl: 'https://github.com/Significant-Gravitas/AutoGPT/releases',
    docsUrl: 'https://docs.agpt.co/',
    installCommand: 'git clone https://github.com/Significant-Gravitas/AutoGPT.git && cd AutoGPT && ./run.sh',
    installationSteps: [
      { title: 'Clone', description: 'Clone o repositório.', command: 'git clone https://github.com/Significant-Gravitas/AutoGPT.git' },
      { title: 'Config', description: 'Configure o arquivo .env com suas chaves de API.' },
      { title: 'Run', description: 'Execute o script de inicialização.', command: './run.sh' }
    ],
    supportedDistros: [
      { name: 'Linux / macOS / Windows (WSL)', command: './run.sh' }
    ],
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: false, cli: true },
    metrics: {
      tokensPerSec: 'N/A',
      vramUsage: 'N/A',
      latency: 'Muito Alta (Loops de pensamento)',
      efficiency: 'Variável (Pode entrar em loops)',
      scores: { 'Facilidade': 5, 'Performance': 6, 'Versatilidade': 9 }
    },
    applicabilityMetrics: { enterpriseReady: 40, researchFocus: 80, personalUse: 70, edgeComputing: 10 },
    implementationGuide: 'Cuidado com o consumo de tokens. Use modelos potentes como GPT-4 para melhores resultados em tarefas complexas.'
  },
  {
    id: 'openhands',
    position: 9,
    name: 'OpenHands',
    focus: 'Agente de IA focado em engenharia de software autônoma',
    advantages: [
      { tag: 'Dev Autônomo', explanation: 'Pode escrever código, rodar testes e corrigir bugs sozinho em seu repositório.' },
      { tag: 'Sandbox Seguro', explanation: 'Executa comandos em um ambiente Docker isolado para sua segurança.' },
      { tag: 'Open Source', explanation: 'Alternativa aberta ao Devin, permitindo customização total.' }
    ],
    examples: 'Correção Automática de Bugs, Refatoração de Código, Criação de Testes Unitários',
    detailedExamples: [
      { 
        title: 'Migração de Versão de Biblioteca', 
        description: 'Peça para a IA atualizar todas as chamadas de uma API antiga para uma nova em todo o projeto. Benefícios: Economia de dias de trabalho manual.' 
      }
    ],
    hardwareMin: '16 GB RAM / Docker / CPU 8 núcleos',
    hardwareRec: '32 GB RAM / GPU potente para modelos locais / SSD NVMe',
    difficulty: 'Difícil',
    targetAudience: 'Desenvolvedores e Tech Leads',
    subcategories: ['Software Engineering', 'Autonomous Agents', 'DevTools'],
    repoUrl: 'https://github.com/All-Hands-AI/OpenHands',
    downloadUrl: 'https://github.com/All-Hands-AI/OpenHands/releases',
    docsUrl: 'https://docs.all-hands.dev/',
    installCommand: 'docker run -it --pull=always -e SANDBOX_USER_ID=$UID -v /var/run/docker.sock:/var/run/docker.sock -v ~/.openhands-state:/.openhands-state -p 3000:3000 ghcr.io/all-hands-ai/openhands:main',
    installationSteps: [
      { title: 'Docker Run', description: 'Inicie o container mapeando o socket do Docker.', command: 'docker run -p 3000:3000 ghcr.io/all-hands-ai/openhands:main' },
      { title: 'Workspace', description: 'Aponte para a pasta do seu projeto no navegador.' },
      { title: 'Task', description: 'Dê um comando como "Corrija o erro de CSS no componente Header".' }
    ],
    supportedDistros: [
      { name: 'Linux / macOS com Docker', command: 'docker run openhands' }
    ],
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: false, cli: true },
    metrics: {
      tokensPerSec: 'N/A',
      vramUsage: 'N/A',
      latency: 'Alta (Processamento de código)',
      efficiency: 'Alta para automação dev',
      scores: { 'Facilidade': 5, 'Performance': 8, 'Versatilidade': 9 }
    },
    applicabilityMetrics: { enterpriseReady: 60, researchFocus: 40, personalUse: 90, edgeComputing: 30 },
    implementationGuide: 'Requer modelos potentes (GPT-4o ou Claude 3.5 Sonnet) para ser realmente útil em tarefas de codificação.'
  },
  {
    id: 'mcp-protocol',
    position: 10,
    name: 'Model Context Protocol (MCP)',
    focus: 'Padrão aberto universal para conectar agentes e LLMs a bancos de dados, APIs, repositórios, navegadores e ferramentas locais',
    advantages: [
      { tag: 'Interoperabilidade Universal', explanation: 'Substitui integrações sob medida por um protocolo único descoberto automaticamente por qualquer cliente compatível (Claude Code, Goose, Cline, OpenHands, LangGraph).' },
      { tag: 'Ecossistema Massivo de Servers', explanation: 'Milhares de servidores MCP prontos para GitHub, PostgreSQL, Slack, Puppeteer, arquivos locais, Kubernetes e serviços cloud.' },
      { tag: 'Transporte Local & Remoto', explanation: 'Suporta comunicação via stdio (local e segura) ou Streamable HTTP para servidores remotos.' }
    ],
    examples: 'Dar acesso seguro a banco SQL, sistema de arquivos, terminal, navegador e APIs corporativas para qualquer agente',
    detailedExamples: [
      {
        title: 'Ferramentas Unificadas entre Múltiplos Agentes',
        description: 'Implemente um único servidor MCP para sua API interna ou banco PostgreSQL e consuma-o simultaneamente no Cline, Goose, OpenCode e agentes customizados.'
      }
    ],
    hardwareMin: 'Node.js 18+ ou Python 3.10+ (overhead mínimo)',
    hardwareRec: 'Execução local ou container Docker leve',
    difficulty: 'Fácil',
    targetAudience: 'Desenvolvedores de Agentes, DevOps e Arquitetos de IA',
    subcategories: ['Protocol', 'Tool Calling', 'MCP Servers', 'Standard'],
    repoUrl: 'https://github.com/modelcontextprotocol',
    downloadUrl: 'https://github.com/modelcontextprotocol/servers',
    docsUrl: 'https://modelcontextprotocol.io/introduction',
    installCommand: 'npx @modelcontextprotocol/inspector',
    commands: [
      { title: 'SDK TypeScript', description: 'Instala SDK oficial MCP para Node/TS', command: 'npm install @modelcontextprotocol/sdk' },
      { title: 'SDK Python', description: 'Instala SDK oficial MCP para Python', command: 'pip install mcp' }
    ],
    installationSteps: [
      { title: 'Escolher SDK', description: 'Instale o pacote oficial em Python (`mcp`) ou TypeScript (`@modelcontextprotocol/sdk`).' },
      { title: 'Testar com Inspector', description: 'Use o Inspector oficial para depurar tools, resources e prompts expostos.', command: 'npx @modelcontextprotocol/inspector' }
    ],
    supportedDistros: [
      { name: 'Multiplataforma (Linux / macOS / Windows)', command: 'pip install mcp' }
    ],
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: false, cli: true },
    metrics: {
      tokensPerSec: 'Determinado pelo agente/modelo conectado',
      vramUsage: 'Nulo (camada de protocolo)',
      latency: 'Mínima (< 5ms local via stdio)',
      efficiency: 'Padrão da indústria em 2026 para ferramentas de IA',
      scores: { 'Facilidade': 9, 'Performance': 10, 'Versatilidade': 10 }
    },
    applicabilityMetrics: { enterpriseReady: 100, researchFocus: 70, personalUse: 100, edgeComputing: 90 },
    implementationGuide: 'Comece qualquer arquitetura moderna de agentes padronizando suas ferramentas como servidores MCP reutilizáveis.'
  },
  {
    id: 'smolagents',
    position: 11,
    name: 'Smolagents (Hugging Face)',
    focus: 'Biblioteca minimalista da Hugging Face baseada em CodeAgents que executam ações diretamente em código Python',
    advantages: [
      { tag: 'CodeAgents Nativos', explanation: 'Em vez de JSONs verbosos, o agente escreve blocos Python claros e auditáveis, reduzindo chamadas de LLM e melhorando raciocínio composicional.' },
      { tag: 'Pegada Ultra-Leve', explanation: 'Núcleo extremamente enxuto e fácil de ler, depurar e estender sem abstrações pesadas.' },
      { tag: 'Agnóstico de Modelo', explanation: 'Conecta facilmente ao Hugging Face Hub, Ollama, LiteLLM, vLLM, OpenAI e Anthropic.' }
    ],
    examples: 'Agentes analíticos, automação de scripts locais, pesquisa com busca web e pipelines Python compactos',
    detailedExamples: [
      {
        title: 'Agente Analista com Modelos Locais',
        description: 'Execute um CodeAgent conectado a um modelo Qwen3.5 ou DeepSeek-R1 local via LiteLLM/Ollama para consultar dados, gerar gráficos e salvar relatórios.'
      }
    ],
    hardwareMin: 'Python 3.10+ / CPU comum',
    hardwareRec: '4 GB RAM + LLM via API ou Ollama local',
    difficulty: 'Fácil',
    targetAudience: 'Desenvolvedores Python, Pesquisadores e Entusiastas Open Source',
    subcategories: ['CodeAgent', 'Minimalist', 'Hugging Face', 'Tool Calling'],
    repoUrl: 'https://github.com/huggingface/smolagents',
    downloadUrl: 'https://github.com/huggingface/smolagents/releases',
    docsUrl: 'https://huggingface.co/docs/smolagents',
    installCommand: 'pip install smolagents',
    commands: [
      { title: 'Instalar com Toolkit', description: 'Instala biblioteca e ferramentas padrão', command: 'pip install "smolagents[toolkit]"' }
    ],
    installationSteps: [
      { title: 'Instalar Pacote', description: 'Instale via pip em ambiente virtual Python.', command: 'pip install smolagents' }
    ],
    supportedDistros: [
      { name: 'Multiplataforma Python', command: 'pip install smolagents' }
    ],
    deployMethods: { dragNDrop: false, autoDeploy: false, ftp: false, upload: true, cli: true },
    metrics: {
      tokensPerSec: 'Determinada pelo modelo conectado',
      vramUsage: 'Nulo (orquestração em CPU)',
      latency: 'Baixa (menos turnos que tool-calling JSON)',
      efficiency: 'Altíssima simplicidade e transparência',
      scores: { 'Facilidade': 9, 'Performance': 9, 'Versatilidade': 9 }
    },
    applicabilityMetrics: { enterpriseReady: 70, researchFocus: 95, personalUse: 100, edgeComputing: 85 },
    implementationGuide: 'Escolha Smolagents se quer máxima transparência, poucos lines de código e ótimo desempenho com modelos locais abertos.'
  },
  {
    id: 'browser-use',
    position: 12,
    name: 'Browser-Use',
    focus: 'Biblioteca open-source que conecta LLMs multimodais a navegadores reais para automação web autônoma',
    advantages: [
      { tag: 'Navegação Visual + DOM', explanation: 'Interpreta tanto elementos HTML/DOM quanto capturas de tela (VLMs) para clicar, preencher formulários e navegar fluxos dinâmicos.' },
      { tag: 'Base Playwright', explanation: 'Suporta sessões persistentes, abas múltiplas, cookies, autenticação e modo headless/visível.' },
      { tag: 'Compatível com Modelos Locais', explanation: 'Funciona com APIs comerciais e VLMs locais (Qwen3.5, Gemma 4, Mistral Small 3.1).' }
    ],
    examples: 'Testes E2E autônomos, coleta estruturada de dados dinâmicos, preenchimento automático de portais e pesquisa web',
    detailedExamples: [
      {
        title: 'Automação de Tarefas Web Repetitivas',
        description: 'Instrua o agente em linguagem natural para abrir um site, comparar preços/especificações em múltiplas páginas e exportar os resultados em JSON.'
      }
    ],
    hardwareMin: '8 GB RAM + Python 3.11+ + Chromium/Playwright',
    hardwareRec: '16 GB RAM + LLM multimodal rápido',
    difficulty: 'Médio',
    targetAudience: 'Engenheiros de QA, Automação e Desenvolvedores de Agentes',
    subcategories: ['Browser Automation', 'Vision Agent', 'Playwright', 'Web Scraping'],
    repoUrl: 'https://github.com/browser-use/browser-use',
    downloadUrl: 'https://github.com/browser-use/browser-use/releases',
    docsUrl: 'https://docs.browser-use.com/',
    installCommand: 'pip install browser-use && playwright install chromium',
    commands: [
      { title: 'Instalar Browser-Use', description: 'Instala pacote e navegador Chromium', command: 'pip install browser-use && playwright install chromium' }
    ],
    installationSteps: [
      { title: 'Instalar dependências', description: 'Execute pip install e baixe o Chromium do Playwright.', command: 'pip install browser-use && playwright install chromium' }
    ],
    supportedDistros: [
      { name: 'Linux / macOS / Windows (Python + Playwright)', command: 'pip install browser-use' }
    ],
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: false, cli: true },
    metrics: {
      tokensPerSec: 'Variável conforme VLM conectado',
      vramUsage: 'RAM moderada para Chromium (~1–2 GB)',
      latency: 'Moderada (renderização web + decisões LLM)',
      efficiency: 'Líder open-source em agentes de navegador',
      scores: { 'Facilidade': 8, 'Performance': 8, 'Versatilidade': 9 }
    },
    applicabilityMetrics: { enterpriseReady: 80, researchFocus: 75, personalUse: 95, edgeComputing: 30 },
    implementationGuide: 'Ideal para automatizar sistemas legados sem API e validar interfaces web com instruções em português natural.'
  },
  {
    id: 'goose-agent',
    position: 13,
    name: 'Goose (Block)',
    focus: 'Agente local extensível open-source para engenharia de software com suporte nativo a extensões MCP',
    advantages: [
      { tag: 'Terminal + App Desktop', explanation: 'Disponível tanto em CLI ágil quanto em aplicativo desktop moderno para Windows, macOS e Linux.' },
      { tag: 'MCP-First', explanation: 'Estende capacidades instantaneamente conectando servidores MCP (Git, bancos, navegadores, Jira, Figma, etc.).' },
      { tag: 'Totalmente Agnóstico', explanation: 'Funciona com Ollama, LM Studio, OpenRouter, Anthropic, OpenAI, Gemini e provedores customizados.' }
    ],
    examples: 'Correção de bugs locais, execução guiada de comandos shell, leitura de docs e automação de workflows de engenharia',
    detailedExamples: [
      {
        title: 'Assistente Dev Local com MCP',
        description: 'Conecte o Goose ao seu repositório local e servidores MCP para refatorar módulos, rodar testes e abrir pull requests sem sair da máquina.'
      }
    ],
    hardwareMin: '8 GB RAM + SO Desktop',
    hardwareRec: '16 GB RAM + LLM local rápido ou API',
    difficulty: 'Fácil',
    targetAudience: 'Desenvolvedores, DevOps e Engenheiros de Plataforma',
    subcategories: ['Coding Agent', 'MCP', 'CLI + Desktop', 'Local Dev'],
    repoUrl: 'https://github.com/block/goose',
    downloadUrl: 'https://github.com/block/goose/releases',
    docsUrl: 'https://block.github.io/goose/',
    installCommand: 'curl -fsSL https://github.com/block/goose/releases/download/stable/download_cli.sh | bash',
    commands: [
      { title: 'Configurar Goose', description: 'Assistente interativo de provedor e modelo', command: 'goose configure' },
      { title: 'Iniciar Sessão', description: 'Abre sessão agêntica no diretório atual', command: 'goose session' }
    ],
    installationSteps: [
      { title: 'Instalar CLI ou Desktop', description: 'Use o script oficial ou baixe o instalador em block.github.io/goose.' }
    ],
    supportedDistros: [
      { name: 'macOS / Linux / Windows', command: 'goose configure' }
    ],
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: false, cli: true },
    metrics: {
      tokensPerSec: 'Determinada pelo modelo conectado',
      vramUsage: 'Mínimo (binário nativo leve)',
      latency: 'Baixa',
      efficiency: 'Excelente equilíbrio entre poder e simplicidade',
      scores: { 'Facilidade': 9, 'Performance': 9, 'Versatilidade': 10 }
    },
    applicabilityMetrics: { enterpriseReady: 85, researchFocus: 50, personalUse: 100, edgeComputing: 75 },
    implementationGuide: 'Um dos melhores agentes open-source para uso diário de engenharia local com privacidade e extensibilidade via MCP.'
  },
  {
    id: 'cline',
    position: 14,
    name: 'Cline',
    focus: 'Extensão open-source para VS Code e JetBrains com agente de código autônomo supervisionado e suporte MCP',
    advantages: [
      { tag: 'Human-in-the-Loop Seguro', explanation: 'Solicita aprovação explícita antes de gravar diffs multi-arquivo ou executar comandos de terminal.' },
      { tag: 'Plan & Act Mode', explanation: 'Separa planejamento arquitetural da execução direta, reduzindo erros em refatorações grandes.' },
      { tag: 'BYOK + Modelos Locais', explanation: 'Compatível com OpenAI, Anthropic, Gemini, OpenRouter, Ollama, LM Studio e qualquer endpoint OpenAI-compatible.' }
    ],
    examples: 'Refatoração multi-arquivo na IDE, geração de testes, criação de features completas e uso de servidores MCP',
    detailedExamples: [
      {
        title: 'Refatoração Guiada no VS Code',
        description: 'Peça uma nova funcionalidade; o Cline inspeciona os arquivos relevantes, propõe um plano e aplica alterações revisáveis diff a diff.'
      }
    ],
    hardwareMin: 'VS Code ou JetBrains IDE / 8 GB RAM',
    hardwareRec: '16 GB RAM + LLM potente (API ou Qwen3.5/GLM local)',
    difficulty: 'Muito fácil',
    targetAudience: 'Desenvolvedores Full-Stack, Frontend e Backend',
    subcategories: ['IDE Agent', 'VS Code', 'MCP', 'Coding Agent'],
    repoUrl: 'https://github.com/cline/cline',
    downloadUrl: 'https://github.com/cline/cline/releases',
    docsUrl: 'https://docs.cline.bot/',
    installCommand: 'code --install-extension saoudrizwan.claude-dev',
    commands: [
      { title: 'Instalar Extensão', description: 'Instala diretamente no VS Code via CLI', command: 'code --install-extension saoudrizwan.claude-dev' }
    ],
    installationSteps: [
      { title: 'Instalar no Marketplace', description: 'Procure por Cline no VS Code/JetBrains e configure seu provedor ou endpoint local Ollama.' }
    ],
    supportedDistros: [
      { name: 'Windows / macOS / Linux (VS Code / JetBrains)', command: 'code --install-extension saoudrizwan.claude-dev' }
    ],
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: false, cli: false },
    metrics: {
      tokensPerSec: 'Determinada pelo provedor de LLM',
      vramUsage: 'Nulo na extensão',
      latency: 'Baixa',
      efficiency: 'Extensão open-source mais popular para coding agêntico',
      scores: { 'Facilidade': 10, 'Performance': 9, 'Versatilidade': 10 }
    },
    applicabilityMetrics: { enterpriseReady: 90, researchFocus: 45, personalUse: 100, edgeComputing: 70 },
    implementationGuide: 'Escolha Cline se prefere controle visual total de diffs, comandos e aprovação manual dentro da sua IDE.'
  },
  {
    id: 'aider',
    position: 15,
    name: 'Aider',
    focus: 'Agente de pair-programming no terminal nativamente integrado ao Git para edições multi-arquivo precisas',
    advantages: [
      { tag: 'Git-Native', explanation: 'Gera commits semânticos automáticos após cada alteração, permitindo reverter mudanças com um único comando.' },
      { tag: 'Repo Map Inteligente', explanation: 'Indexa a árvore AST do projeto para enviar apenas o contexto realmente relevante ao modelo.' },
      { tag: 'Suporte Universal', explanation: 'Funciona perfeitamente com Ollama local, LM Studio, DeepSeek, Claude, GPT e Gemini.' }
    ],
    examples: 'Edições rápidas via terminal, correção de bugs em repositórios grandes, refatoração com histórico Git limpo',
    detailedExamples: [
      {
        title: 'Pair Programming Local com Git',
        description: 'Execute `aider --model ollama/qwen3-coder` dentro do repositório para aplicar correções cirúrgicas com commits automáticos.'
      }
    ],
    hardwareMin: 'Python 3.10+ / Git',
    hardwareRec: '4 GB RAM + LLM rápido local ou API',
    difficulty: 'Fácil',
    targetAudience: 'Desenvolvedores CLI, Engenheiros Backend e Power Users Git',
    subcategories: ['Coding Agent', 'Git-Native', 'CLI', 'Local LLM'],
    repoUrl: 'https://github.com/Aider-AI/aider',
    downloadUrl: 'https://github.com/Aider-AI/aider/releases',
    docsUrl: 'https://aider.chat/docs/',
    installCommand: 'pip install aider-chat',
    commands: [
      { title: 'Iniciar com Ollama', description: 'Conecta Aider a um modelo local Ollama', command: 'aider --model ollama_chat/qwen3.5:27b' }
    ],
    installationSteps: [
      { title: 'Instalar via pip / pipx', description: 'Instale globalmente com pipx ou pip.', command: 'pip install aider-chat' }
    ],
    supportedDistros: [
      { name: 'Linux / macOS / Windows', command: 'pip install aider-chat' }
    ],
    deployMethods: { dragNDrop: false, autoDeploy: false, ftp: false, upload: false, cli: true },
    metrics: {
      tokensPerSec: 'Determinada pelo backend LLM',
      vramUsage: 'Nulo (CLI leve)',
      latency: 'Baixa',
      efficiency: 'Referência em precisão de diffs e economia de tokens',
      scores: { 'Facilidade': 9, 'Performance': 10, 'Versatilidade': 9 }
    },
    applicabilityMetrics: { enterpriseReady: 85, researchFocus: 50, personalUse: 100, edgeComputing: 85 },
    implementationGuide: 'A opção mais enxuta e produtiva para quem trabalha com Git e terminal e quer alto aproveitamento de contexto.'
  },
  {
    id: 'opencode',
    position: 16,
    name: 'OpenCode',
    focus: 'Agente open-source em TUI/terminal de alta velocidade com suporte a 75+ provedores de LLM e servidores MCP',
    advantages: [
      { tag: '75+ Provedores (BYOK)', explanation: 'Alterna rapidamente entre modelos locais (Ollama, llama.cpp, vLLM) e APIs cloud sem lock-in.' },
      { tag: 'TUI Moderna & LSP', explanation: 'Interface de terminal fluida com suporte a Language Server Protocol (LSP) para diagnósticos reais de código.' },
      { tag: '100% Open Source', explanation: 'Licença aberta, totalmente auditável e adaptável a ambientes corporativos ou offline.' }
    ],
    examples: 'Desenvolvimento ágil no terminal, revisão de código automatizada e uso offline em servidores remotos via SSH',
    detailedExamples: [
      {
        title: 'Fluxo de Código Remoto via SSH',
        description: 'Rode OpenCode diretamente em uma VM ou homelab conectado ao seu servidor local de inferência vLLM/SGLang.'
      }
    ],
    hardwareMin: 'Terminal moderno / 2 GB RAM',
    hardwareRec: '8 GB RAM + API ou servidor LLM local',
    difficulty: 'Fácil',
    targetAudience: 'Desenvolvedores CLI, SysAdmins e Entusiastas Open Source',
    subcategories: ['Coding Agent', 'TUI', 'LSP', 'Multi-Provider'],
    repoUrl: 'https://github.com/sst/opencode',
    downloadUrl: 'https://github.com/sst/opencode/releases',
    docsUrl: 'https://opencode.ai/docs',
    installCommand: 'curl -fsSL https://opencode.ai/install | bash',
    commands: [
      { title: 'Instalar via npm', description: 'Instalação alternativa via Node/Bun', command: 'npm install -g opencode-ai' },
      { title: 'Abrir no Projeto', description: 'Inicia a TUI no diretório atual', command: 'opencode' }
    ],
    installationSteps: [
      { title: 'Instalar CLI', description: 'Use o script oficial ou npm/brew em segundos.' }
    ],
    supportedDistros: [
      { name: 'Linux / macOS / Windows (WSL)', command: 'opencode' }
    ],
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: false, cli: true },
    metrics: {
      tokensPerSec: 'Determinada pelo provedor LLM',
      vramUsage: 'Nulo',
      latency: 'Muito baixa',
      efficiency: 'Excelente UX de terminal para coding agêntico',
      scores: { 'Facilidade': 9, 'Performance': 9, 'Versatilidade': 10 }
    },
    applicabilityMetrics: { enterpriseReady: 80, researchFocus: 50, personalUse: 100, edgeComputing: 90 },
    implementationGuide: 'Melhor alternativa open-source em TUI para quem quer produtividade de CLI sem ficar preso a um único fornecedor.'
  },
  {
    id: 'claude-code',
    position: 17,
    name: 'Claude Code',
    focus: 'Harness agêntico oficial de linha de comando da Anthropic para leitura, edição multi-arquivo, testes e automação Git',
    advantages: [
      { tag: 'Compreensão Profunda de Codebases', explanation: 'Navega repositórios grandes, executa testes, lê logs de erro e itera até resolver o problema.' },
      { tag: 'Suporte Nativo a MCP & Hooks', explanation: 'Integra servidores MCP, sub-agentes especializados, regras de projeto e hooks determinísticos.' },
      { tag: 'Integração CI/CD', explanation: 'Roda também em modo não-interativo para revisão de PRs e automações em pipelines.' }
    ],
    examples: 'Refatorações arquiteturais extensas, depuração complexa, criação de testes e revisão automatizada de PRs',
    detailedExamples: [
      {
        title: 'Resolução Ponta-a-Ponta de Issues',
        description: 'Execute o CLI no repositório com contexto do projeto para planejar, editar múltiplos arquivos, validar com testes e preparar o commit.'
      }
    ],
    hardwareMin: 'Node.js 18+ / Conexão à API Anthropic ou provedores compatíveis',
    hardwareRec: '8 GB RAM + Git',
    difficulty: 'Fácil',
    targetAudience: 'Engenheiros de Software e Tech Leads',
    subcategories: ['Coding Agent', 'CLI', 'MCP', 'Agentic Workflow'],
    repoUrl: 'https://github.com/anthropics/claude-code',
    downloadUrl: 'https://github.com/anthropics/claude-code/releases',
    docsUrl: 'https://docs.anthropic.com/en/docs/claude-code',
    installCommand: 'npm install -g @anthropic-ai/claude-code',
    commands: [
      { title: 'Instalar CLI', description: 'Instala globalmente via npm', command: 'npm install -g @anthropic-ai/claude-code' },
      { title: 'Iniciar Sessão', description: 'Executa no diretório do projeto', command: 'claude' }
    ],
    installationSteps: [
      { title: 'Instalar e autenticar', description: 'Instale via npm e siga o login ou configure suas credenciais.' }
    ],
    supportedDistros: [
      { name: 'macOS / Linux / Windows (WSL ou nativo)', command: 'claude' }
    ],
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: false, cli: true },
    metrics: {
      tokensPerSec: 'Servido pela nuvem Anthropic / Bedrock / Vertex',
      vramUsage: 'Nulo localmente',
      latency: 'Baixa',
      efficiency: 'Referência de mercado em engenharia agêntica CLI',
      scores: { 'Facilidade': 9, 'Performance': 10, 'Versatilidade': 9 }
    },
    applicabilityMetrics: { enterpriseReady: 95, researchFocus: 60, personalUse: 90, edgeComputing: 20 },
    implementationGuide: 'Excelente referência para tarefas complexas de engenharia de software; pode ser combinado com servidores MCP locais.'
  },
  {
    id: 'agent-zero',
    position: 18,
    name: 'Agent Zero',
    focus: 'Agente autônomo open-source que opera dentro de um ambiente Linux completo containerizado (terminal, código e navegador)',
    advantages: [
      { tag: 'Computador Próprio em Docker', explanation: 'Possui shell Linux isolado, editor, navegador e execução Python para resolver problemas reais sem risco ao host.' },
      { tag: 'Sub-Agentes Dinâmicos', explanation: 'Cria agentes subordinados sob demanda para dividir tarefas longas e complexas.' },
      { tag: 'Memória Persistente', explanation: 'Aprende soluções anteriores, armazena trechos úteis e evolui conforme é utilizado.' }
    ],
    examples: 'Automação de pesquisa e engenharia em sandbox, criação de scripts e servidores temporários, operação autônoma local',
    detailedExamples: [
      {
        title: 'Laboratório Autônomo Isolado',
        description: 'Suba o Agent Zero em Docker conectado ao seu LLM local (Ollama/vLLM) ou API para executar tarefas complexas de ponta a ponta com isolamento total.'
      }
    ],
    hardwareMin: '8 GB RAM / Docker instalado',
    hardwareRec: '16–32 GB RAM + LLM potente (API ou GPU 24 GB+)',
    difficulty: 'Médio',
    targetAudience: 'Entusiastas de Homelab, Pesquisadores e Automação Avançada',
    subcategories: ['Autonomous Agent', 'Docker Sandbox', 'Multi-Agent', 'Self-Hosted'],
    repoUrl: 'https://github.com/agent0ai/agent-zero',
    downloadUrl: 'https://github.com/agent0ai/agent-zero/releases',
    docsUrl: 'https://www.agent-zero.ai/',
    installCommand: 'docker run -p 50001:80 agent0ai/agent-zero',
    commands: [
      { title: 'Subir Container', description: 'Executa a interface web do Agent Zero na porta 50001', command: 'docker run -p 50001:80 agent0ai/agent-zero' }
    ],
    installationSteps: [
      { title: 'Executar via Docker', description: 'Inicie o container oficial e configure o provedor de LLM (Ollama ou API) pela interface web.' }
    ],
    supportedDistros: [
      { name: 'Linux / macOS / Windows com Docker', command: 'docker run -p 50001:80 agent0ai/agent-zero' }
    ],
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: false, cli: true },
    metrics: {
      tokensPerSec: 'Determinada pelo modelo conectado',
      vramUsage: 'RAM do container (~2–4 GB)',
      latency: 'Variável por complexidade da tarefa',
      efficiency: 'Altíssima autonomia em sandbox seguro',
      scores: { 'Facilidade': 7, 'Performance': 8, 'Versatilidade': 10 }
    },
    applicabilityMetrics: { enterpriseReady: 55, researchFocus: 90, personalUse: 95, edgeComputing: 20 },
    implementationGuide: 'Ideal para experimentar agentes verdadeiramente autônomos com terminal e browser isolados em container.'
  },
  {
    id: 'letta',
    position: 19,
    name: 'Letta (ex-MemGPT)',
    focus: 'Framework e servidor open-source focado em agentes com memória persistente de longo prazo e auto-edição de contexto',
    advantages: [
      { tag: 'Memória Virtual Hierárquica', explanation: 'Agentes editam dinamicamente blocos de memória (core, recall, archival) superando limites fixos de janela de contexto.' },
      { tag: 'Agentes Stateful em Produção', explanation: 'Estado, histórico e aprendizado sobrevivem a reinicializações via PostgreSQL/SQLite.' },
      { tag: 'API REST & ADE Visual', explanation: 'Acompanha Agent Development Environment para inspecionar e depurar a memória dos agentes ao vivo.' }
    ],
    examples: 'Assistentes pessoais contínuos, tutores adaptativos, agentes de suporte com histórico real de clientes',
    detailedExamples: [
      {
        title: 'Assistente Pessoal com Memória Infinita',
        description: 'Implante um servidor Letta local integrado ao Ollama para manter preferências, projetos e fatos lembrados por meses.'
      }
    ],
    hardwareMin: '4 GB RAM + Python/Docker',
    hardwareRec: '8–16 GB RAM + PostgreSQL (pgvector)',
    difficulty: 'Médio',
    targetAudience: 'Desenvolvedores de Agentes, Pesquisadores e Arquitetos Backend',
    subcategories: ['Long-Term Memory', 'Stateful Agents', 'Self-Hosted', 'MemGPT'],
    repoUrl: 'https://github.com/letta-ai/letta',
    downloadUrl: 'https://github.com/letta-ai/letta/releases',
    docsUrl: 'https://docs.letta.com/',
    installCommand: 'pip install letta',
    commands: [
      { title: 'Iniciar Servidor Letta', description: 'Sobe servidor local stateful', command: 'letta server' }
    ],
    installationSteps: [
      { title: 'Instalar via pip ou Docker', description: 'Suba o servidor local e conecte seu modelo preferido.' }
    ],
    supportedDistros: [
      { name: 'Linux / macOS / Docker', command: 'docker run -p 8283:8283 letta/letta:latest' }
    ],
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: false, cli: true },
    metrics: {
      tokensPerSec: 'Determinada pelo backend LLM',
      vramUsage: 'Nulo no framework (RAM ~1–2 GB)',
      latency: 'Baixa a moderada (chamadas de memória)',
      efficiency: 'Referência absoluta em memória persistente para agentes',
      scores: { 'Facilidade': 7, 'Performance': 9, 'Versatilidade': 9 }
    },
    applicabilityMetrics: { enterpriseReady: 90, researchFocus: 95, personalUse: 90, edgeComputing: 40 },
    implementationGuide: 'Escolha Letta sempre que o agente precisar aprender fatos contínuos e lembrar contexto entre semanas ou meses.'
  },
  {
    id: 'mastra',
    position: 20,
    name: 'Mastra',
    focus: 'Framework open-source em TypeScript moderno reunindo agentes, workflows, memória, RAG, avaliações e observabilidade',
    advantages: [
      { tag: 'TypeScript-First', explanation: 'Elimina a dependência de Python para equipes full-stack Next.js, Node.js, Remix e Bun.' },
      { tag: 'Workflows + Evals Integrados', explanation: 'Orquestração tipada com Zod, branching, retries, human-in-the-loop e playground local.' },
      { tag: 'Integração Vercel AI SDK', explanation: 'Reaproveita o ecossistema padrão de provedores JS/TS (OpenAI, Anthropic, Google, Ollama, etc.).' }
    ],
    examples: 'Agentes em apps SaaS Next.js/Node, pipelines RAG corporativos, automações tipadas em TypeScript',
    detailedExamples: [
      {
        title: 'Backend Agêntico Full-Stack TS',
        description: 'Adicione agentes com memória, ferramentas e avaliações automatizadas diretamente em sua aplicação TypeScript existente.'
      }
    ],
    hardwareMin: 'Node.js 20+ / 2 GB RAM',
    hardwareRec: '4–8 GB RAM + banco Postgres/LibSQL para memória',
    difficulty: 'Fácil',
    targetAudience: 'Desenvolvedores TypeScript / Node.js / Full-Stack',
    subcategories: ['TypeScript', 'Workflows', 'RAG', 'Observability'],
    repoUrl: 'https://github.com/mastra-ai/mastra',
    downloadUrl: 'https://github.com/mastra-ai/mastra/releases',
    docsUrl: 'https://mastra.ai/docs',
    installCommand: 'npm create mastra@latest',
    commands: [
      { title: 'Criar Projeto', description: 'Inicializa template Mastra com playground local', command: 'npm create mastra@latest' }
    ],
    installationSteps: [
      { title: 'Scaffolding', description: 'Execute `npm create mastra@latest` e inicie o servidor dev com interface visual integrada.' }
    ],
    supportedDistros: [
      { name: 'Multiplataforma (Node.js 20+)', command: 'npm create mastra@latest' }
    ],
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: true, cli: true },
    metrics: {
      tokensPerSec: 'Determinada pelo provedor LLM',
      vramUsage: 'Nulo',
      latency: 'Muito baixa (overhead Node/TS mínimo)',
      efficiency: 'Melhor framework completo de agentes para TypeScript',
      scores: { 'Facilidade': 9, 'Performance': 9, 'Versatilidade': 10 }
    },
    applicabilityMetrics: { enterpriseReady: 95, researchFocus: 50, personalUse: 90, edgeComputing: 75 },
    implementationGuide: 'A escolha natural se sua stack principal é React/Next.js/Node.js e você quer evitar manter um serviço Python separado.'
  },
  {
    id: 'openai-agents-sdk',
    position: 21,
    name: 'OpenAI Agents SDK',
    focus: 'SDK oficial leve e pronto para produção para orquestração de múltiplos agentes, handoffs, guardrails e tracing',
    advantages: [
      { tag: 'Handoffs Simples', explanation: 'Permite transferir o controle de conversa entre agentes especializados com pouquíssimas linhas.' },
      { tag: 'Guardrails & Tracing', explanation: 'Validação de entradas/saídas e rastreamento detalhado de cada passo e chamada de ferramenta.' },
      { tag: 'Endpoints Compatíveis', explanation: 'Funciona nativamente com OpenAI e também com qualquer API OpenAI-compatible (Ollama, vLLM, LiteLLM).' }
    ],
    examples: 'Atendimento multi-departamento com roteamento, pipelines de verificação com guardrails e agentes corporativos',
    detailedExamples: [
      {
        title: 'Triagem e Especialistas via Handoff',
        description: 'Um agente de triagem analisa a solicitação e transfere o contexto para agentes especializados em suporte, faturamento ou engenharia.'
      }
    ],
    hardwareMin: 'Python 3.9+ ou Node.js 18+',
    hardwareRec: '2–4 GB RAM',
    difficulty: 'Fácil',
    targetAudience: 'Desenvolvedores Python / TypeScript',
    subcategories: ['Multi-Agent', 'Handoffs', 'Guardrails', 'Tracing'],
    repoUrl: 'https://github.com/openai/openai-agents-python',
    downloadUrl: 'https://github.com/openai/openai-agents-python/releases',
    docsUrl: 'https://openai.github.io/openai-agents-python/',
    installCommand: 'pip install openai-agents',
    commands: [
      { title: 'Instalar SDK Python', description: 'Instala biblioteca oficial', command: 'pip install openai-agents' }
    ],
    installationSteps: [
      { title: 'Instalar pacote', description: 'Instale `openai-agents` via pip e configure seu provedor.' }
    ],
    supportedDistros: [
      { name: 'Multiplataforma Python / Node', command: 'pip install openai-agents' }
    ],
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: true, cli: true },
    metrics: {
      tokensPerSec: 'Determinada pelo endpoint conectado',
      vramUsage: 'Nulo',
      latency: 'Baixa',
      efficiency: 'Sucessor oficial e minimalista do Swarm',
      scores: { 'Facilidade': 9, 'Performance': 9, 'Versatilidade': 9 }
    },
    applicabilityMetrics: { enterpriseReady: 95, researchFocus: 55, personalUse: 85, edgeComputing: 75 },
    implementationGuide: 'Ótimo ponto de partida minimalista para padrões de handoff e guardrails sem complexidade de grafos pesados.'
  },
  {
    id: 'google-adk',
    position: 22,
    name: 'Google ADK (Agent Development Kit)',
    focus: 'Framework modular open-source do Google para construir, avaliar e implantar sistemas multi-agente em produção',
    advantages: [
      { tag: 'Orquestração Hierárquica', explanation: 'Agentes sequenciais, paralelos, em loop e delegação estruturada com estado compartilhado.' },
      { tag: 'Avaliação & UI Dev', explanation: 'Acompanha interface web local para depuração visual de eventos, memória e testes de regressão.' },
      { tag: 'Suporte Multi-Modelo & MCP', explanation: 'Otimizado para Gemini, mas compatível com LiteLLM, Ollama, vLLM e ferramentas MCP.' }
    ],
    examples: 'Sistemas corporativos multi-agente, pipelines multimodais em tempo real (áudio/vídeo) e agentes em Cloud Run',
    detailedExamples: [
      {
        title: 'Multi-Agente com Streaming Multimodal',
        description: 'Construa agentes que combinam ferramentas MCP, avaliação automatizada e deploy conteinerizado com observabilidade nativa.'
      }
    ],
    hardwareMin: 'Python 3.10+ / 2 GB RAM',
    hardwareRec: '4–8 GB RAM',
    difficulty: 'Médio',
    targetAudience: 'Desenvolvedores Enterprise, Arquitetos Cloud e Engenheiros de IA',
    subcategories: ['Multi-Agent', 'Evaluation', 'MCP', 'Multimodal'],
    repoUrl: 'https://github.com/google/adk-python',
    downloadUrl: 'https://github.com/google/adk-python/releases',
    docsUrl: 'https://google.github.io/adk-docs/',
    installCommand: 'pip install google-adk',
    commands: [
      { title: 'Instalar ADK', description: 'Instala SDK Python oficial', command: 'pip install google-adk' },
      { title: 'Iniciar Web UI', description: 'Abre interface local de debug', command: 'adk web' }
    ],
    installationSteps: [
      { title: 'Instalar e testar', description: 'Instale `google-adk` e execute `adk web` para testar seu agente no navegador.' }
    ],
    supportedDistros: [
      { name: 'Multiplataforma Python / Docker', command: 'pip install google-adk' }
    ],
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: true, cli: true },
    metrics: {
      tokensPerSec: 'Determinada pelo modelo conectado',
      vramUsage: 'Nulo',
      latency: 'Baixa',
      efficiency: 'Estrutura sólida para ciclo completo de build e eval',
      scores: { 'Facilidade': 8, 'Performance': 9, 'Versatilidade': 10 }
    },
    applicabilityMetrics: { enterpriseReady: 100, researchFocus: 70, personalUse: 85, edgeComputing: 55 },
    implementationGuide: 'Excelente escolha para sistemas multi-agente com streaming multimodal, avaliação estruturada e integração MCP.'
  },
  {
    id: 'strands-agents',
    position: 23,
    name: 'Strands Agents',
    focus: 'SDK open-source orientado ao modelo (model-driven) para construir agentes confiáveis com poucas linhas e suporte MCP',
    advantages: [
      { tag: 'Simplicidade Orientada ao Modelo', explanation: 'Aproveita a capacidade nativa de raciocínio dos LLMs modernos em vez de pipelines rígidos e verbosos.' },
      { tag: 'MCP & Multi-Provedor', explanation: 'Integra diretamente ferramentas MCP, Bedrock, Anthropic, OpenAI, LiteLLM e Ollama local.' },
      { tag: 'Escala de Protótipo a Produção', explanation: 'Observabilidade OpenTelemetry integrada e execução flexível em serverless ou containers.' }
    ],
    examples: 'Microsserviços agênticos, automação cloud/DevOps e assistentes internos conectados a MCP',
    detailedExamples: [
      {
        title: 'Agente Leve de Operações',
        description: 'Conecte ferramentas Python e servidores MCP em poucos blocos para diagnosticar incidentes e consultar métricas.'
      }
    ],
    hardwareMin: 'Python 3.10+',
    hardwareRec: '2–4 GB RAM',
    difficulty: 'Fácil',
    targetAudience: 'Engenheiros Cloud, DevOps e Desenvolvedores Python',
    subcategories: ['Model-Driven', 'MCP', 'OpenTelemetry', 'Production'],
    repoUrl: 'https://github.com/strands-agents/sdk-python',
    downloadUrl: 'https://github.com/strands-agents/sdk-python/releases',
    docsUrl: 'https://strandsagents.com/',
    installCommand: 'pip install strands-agents',
    commands: [
      { title: 'Instalar SDK', description: 'Instala núcleo do Strands Agents', command: 'pip install strands-agents strands-agents-tools' }
    ],
    installationSteps: [
      { title: 'Instalar pacotes', description: 'Instale via pip e aponte para seu provedor de LLM (Ollama, Bedrock, Anthropic ou OpenAI).' }
    ],
    supportedDistros: [
      { name: 'Multiplataforma Python / Docker', command: 'pip install strands-agents' }
    ],
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: true, cli: true },
    metrics: {
      tokensPerSec: 'Determinada pelo modelo conectado',
      vramUsage: 'Nulo',
      latency: 'Baixa',
      efficiency: 'Curva de aprendizado mínima com padrão enterprise',
      scores: { 'Facilidade': 9, 'Performance': 9, 'Versatilidade': 9 }
    },
    applicabilityMetrics: { enterpriseReady: 95, researchFocus: 50, personalUse: 85, edgeComputing: 75 },
    implementationGuide: 'Ideal quando você quer código mínimo com observabilidade e suporte nativo a MCP para produção.'
  },
  {
    id: 'n8n-ai-agents',
    position: 24,
    name: 'n8n AI Agents (Self-Hosted)',
    focus: 'Plataforma líder de automação visual self-hosted com nós nativos de Agentes IA, memória, MCP e Ollama local',
    advantages: [
      { tag: '400+ Integrações Prontas', explanation: 'Conecte agentes diretamente a WhatsApp, Telegram, Slack, Gmail, Postgres, GitHub, webhooks e APIs REST.' },
      { tag: '100% Self-Hosted', explanation: 'Rode em um container Docker no seu homelab mantendo credenciais e dados sob seu controle.' },
      { tag: 'Agentes + MCP Visual', explanation: 'Monte ferramentas personalizadas, roteadores multi-agente e gatilhos de tempo/evento visualmente.' }
    ],
    examples: 'Atendimento via WhatsApp/Telegram com RAG, automação de CRM/e-mail, triagem inteligente de tickets',
    detailedExamples: [
      {
        title: 'Assistente Homelab no Telegram',
        description: 'Conecte um bot Telegram a um nó AI Agent rodando Qwen3.5 local via Ollama com memória Postgres e ferramentas HTTP/MCP.'
      }
    ],
    hardwareMin: '2 GB RAM + Docker / Node.js',
    hardwareRec: '4–8 GB RAM + PostgreSQL',
    difficulty: 'Fácil',
    targetAudience: 'Criadores de Automação, PMEs, Homelabers e Desenvolvedores',
    subcategories: ['Visual Workflow', 'Self-Hosted', 'MCP', 'Automations'],
    repoUrl: 'https://github.com/n8n-io/n8n',
    downloadUrl: 'https://github.com/n8n-io/n8n/releases',
    docsUrl: 'https://docs.n8n.io/advanced-ai/',
    installCommand: 'docker run -it --rm --name n8n -p 5678:5678 docker.n8n.io/n8nio/n8n',
    commands: [
      { title: 'Iniciar com Docker', description: 'Sobe interface visual em http://localhost:5678', command: 'docker run -p 5678:5678 docker.n8n.io/n8nio/n8n' }
    ],
    installationSteps: [
      { title: 'Executar Docker', description: 'Suba o container n8n com volume persistente e adicione o nó AI Agent conectado ao Ollama ou API.' }
    ],
    supportedDistros: [
      { name: 'Docker / Linux / macOS / Windows', command: 'docker run -p 5678:5678 docker.n8n.io/n8nio/n8n' }
    ],
    deployMethods: { dragNDrop: true, autoDeploy: true, ftp: false, upload: true, cli: false },
    metrics: {
      tokensPerSec: 'Determinada pelo provedor LLM',
      vramUsage: 'Nulo (container leve)',
      latency: 'Baixa',
      efficiency: 'Melhor plataforma self-hosted para ligar agentes a apps reais',
      scores: { 'Facilidade': 10, 'Performance': 8, 'Versatilidade': 10 }
    },
    applicabilityMetrics: { enterpriseReady: 95, researchFocus: 30, personalUse: 100, edgeComputing: 70 },
    implementationGuide: 'Escolha n8n quando precisar conectar rapidamente seus agentes a dezenas de serviços externos com gatilhos automáticos.'
  },
  {
    id: 'semantic-kernel',
    position: 26,
    name: 'Microsoft Semantic Kernel',
    focus: 'Orquestrador de IA corporativo da Microsoft para integrar LLMs em aplicações C#, Python e Java com plugins e memória nativos',
    advantages: [
      { tag: 'Suporte a C# e .NET Enterprise', explanation: 'O padrão ouro para equipes corporativas que utilizam ecossistemas Microsoft e .NET.' },
      { tag: 'Plugins Nativos', explanation: 'Transforme funções e APIs existentes em ferramentas que os agentes acionam de forma inteligente.' },
      { tag: 'Planejadores (Planners)', explanation: 'Agentes planejam automaticamente sequências de chamadas de plugins para atingir objetivos complexos.' }
    ],
    examples: 'Aplicações corporativas .NET, assistentes integrados ao Azure, automação backend',
    detailedExamples: [
      { title: 'Assistente Corporativo .NET', description: 'Empresa integra Semantic Kernel em microsserviços C# para processar faturas e consultar ERP via plugins.' }
    ],
    hardwareMin: '.NET 8 / Python 3.10+',
    hardwareRec: '4 GB RAM',
    difficulty: 'Médio',
    targetAudience: 'Desenvolvedores Enterprise, Arquitetos .NET e Engenheiros',
    subcategories: ['Enterprise AI', '.NET / C#', 'Plugins', 'Orchestration'],
    repoUrl: 'https://github.com/microsoft/semantic-kernel',
    downloadUrl: 'https://github.com/microsoft/semantic-kernel/releases',
    docsUrl: 'https://learn.microsoft.com/semantic-kernel/',
    installCommand: 'dotnet add package Microsoft.SemanticKernel',
    supportedDistros: [{ name: '.NET / Python', command: 'dotnet add package Microsoft.SemanticKernel' }],
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: true, cli: true },
    applicabilityMetrics: { enterpriseReady: 98, researchFocus: 60, personalUse: 60, edgeComputing: 40 }
  },
  {
    id: 'agency-swarm',
    position: 27,
    name: 'Agency Swarm',
    focus: 'Framework open source baseado no OpenAI Assistants API para construir agências de agentes autônomos estruturadas e hierárquicas',
    advantages: [
      { tag: 'Comunicação Baseada em Padrões', explanation: 'Agentes trocam mensagens estruturadas de forma limpa, evitando loops infinitos e alucinações de roteamento.' },
      { tag: 'Ferramentas por Agente', explanation: 'Atribua ferramentas específicas (Ex: Search, Database, Code Interpreter) a cada agente da agência.' },
      { tag: 'Fácil Instanciação', explanation: 'Estrutura orientada a objetos em Python altamente intuitiva e limpa.' }
    ],
    examples: 'Agências de marketing automatizadas, suporte ao cliente departamental, equipes de desenvolvimento',
    detailedExamples: [
      { title: 'Agência de Marketing Digital', description: 'CEO Agent delega tarefas para Copywriter Agent e Designer Agent com troca de arquivos e revisões.' }
    ],
    hardwareMin: 'Python 3.10+',
    hardwareRec: '2 GB RAM',
    difficulty: 'Fácil',
    targetAudience: 'Desenvolvedores Python, Fundadores de SaaS e Agências',
    subcategories: ['Hierarchical Agents', 'Assistants API', 'Python'],
    repoUrl: 'https://github.com/VRSEN/agency-swarm',
    downloadUrl: 'https://github.com/VRSEN/agency-swarm/releases',
    docsUrl: 'https://agency-swarm.ai/',
    installCommand: 'pip install agency-swarm',
    supportedDistros: [{ name: 'Multiplataforma Python', command: 'pip install agency-swarm' }],
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: true, cli: true },
    applicabilityMetrics: { enterpriseReady: 85, researchFocus: 70, personalUse: 90, edgeComputing: 30 }
  },
  {
    id: 'langgraph-studio',
    position: 28,
    name: 'LangGraph Studio',
    focus: 'Ambiente de desenvolvimento visual e IDE dedicada para inspecionar, depurar e executar grafos de agentes do LangGraph em tempo real',
    advantages: [
      { tag: 'Visualização de Estado em Tempo Real', explanation: 'Inspecione cada nó, transição e variável de estado do seu agente graph-based durante a execução.' },
      { tag: 'Time-Travel Debugging', explanation: 'Volte no tempo da execução do agente, modifique o estado e re-execute a partir daquele ponto exato.' },
      { tag: 'Human-in-the-Loop Interativo', explanation: 'Pouse a execução para aprovar ações do agente e continuar com segurança total.' }
    ],
    examples: 'Depuração de fluxos complexos de agentes, testes de regressão de grafos, homologação de fluxos',
    detailedExamples: [
      { title: 'Depuração Visual LangGraph', description: 'Desenvolvedor pausa um agente financeiro no meio de uma transação, corrige o estado na UI e prossegue.' }
    ],
    hardwareMin: 'Docker / Node.js / Python',
    hardwareRec: '4 GB RAM',
    difficulty: 'Médio',
    targetAudience: 'Desenvolvedores LangChain/LangGraph, Engenheiros de IA',
    subcategories: ['Visual IDE', 'Stateful Graphs', 'Debugging', 'LangGraph'],
    repoUrl: 'https://github.com/langchain-ai/langgraph-studio',
    downloadUrl: 'https://github.com/langchain-ai/langgraph-studio/releases',
    docsUrl: 'https://langchain-ai.github.io/langgraph/concepts/langgraph_studio/',
    installCommand: 'npx @langchain/langgraph-cli',
    supportedDistros: [{ name: 'Docker / Desktop App', command: 'npx @langchain/langgraph-cli' }],
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: true, cli: true },
    applicabilityMetrics: { enterpriseReady: 92, researchFocus: 85, personalUse: 85, edgeComputing: 30 }
  },
  // ==========================================================
  // INTERFACES AGÊNTICAS (Web UIs, Desktop Apps, Computer-Use UIs)
  // ==========================================================
  {
    id: 'librechat',
    position: 28,
    name: 'LibreChat',
    focus: 'Interface web open-source (MIT) multi-usuário para operar agentes de IA, servidores MCP, Code Interpreter e múltiplos provedores',
    advantages: [
      { tag: 'Agentes & MCP Nativos', explanation: 'Crie agentes personalizados sem código com conexão direta a servidores MCP, busca web e execução de código.' },
      { tag: 'Multi-Provedor + Local', explanation: 'Conecta simultaneamente Ollama, vLLM, OpenAI, Anthropic, Gemini, Bedrock, Azure e endpoints customizados.' },
      { tag: 'RBAC & SSO Corporativo', explanation: 'Suporta OAuth2, OIDC, LDAP, controle de cotas e histórico isolado para times e empresas.' }
    ],
    examples: 'Portal agêntico corporativo self-hosted, workspace multi-LLM com MCP, assistente interno com RAG e artifacts',
    detailedExamples: [
      { title: 'Workspace Corporativo com MCP', description: 'Implante LibreChat via Docker Compose com autenticação SSO e conecte agentes aos servidores MCP internos de Postgres e GitHub.' }
    ],
    hardwareMin: '2 GB RAM / Docker / MongoDB',
    hardwareRec: '4–8 GB RAM / Docker Compose + Meilisearch',
    difficulty: 'Fácil',
    targetAudience: 'Equipes de Tecnologia, Empresas, Homelabers e Power Users',
    subcategories: ['Agentic Web UI', 'MCP Client', 'Multi-User', 'MIT'],
    repoUrl: 'https://github.com/danny-avila/LibreChat',
    downloadUrl: 'https://github.com/danny-avila/LibreChat/releases',
    docsUrl: 'https://www.librechat.ai/docs',
    installCommand: 'git clone https://github.com/danny-avila/LibreChat.git && docker compose up -d',
    commands: [
      { title: 'Subir via Docker Compose', description: 'Inicia LibreChat completo com banco e busca', command: 'docker compose up -d' }
    ],
    installationSteps: [
      { title: 'Clonar e Configurar', description: 'Clone o repositório, copie `.env.example` para `.env` e configure `librechat.yaml` para MCP e agentes.' },
      { title: 'Subir Containers', description: 'Execute `docker compose up -d` e acesse `http://localhost:3080`.' }
    ],
    supportedDistros: [{ name: 'Linux / macOS / Windows (Docker)', command: 'docker compose up -d' }],
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: true, cli: true },
    applicabilityMetrics: { enterpriseReady: 98, researchFocus: 50, personalUse: 95, edgeComputing: 50 },
    implementationGuide: 'Escolha LibreChat quando precisar de licença MIT permissiva, suporte robusto a multi-usuários e integração completa com agentes e servidores MCP.'
  },
  {
    id: 'open-webui',
    position: 29,
    name: 'Open WebUI',
    focus: 'Interface web self-hosted líder para modelos locais e agentes com Pipelines, RAG nativo, Function Calling, Voz e Busca Web',
    advantages: [
      { tag: 'Pipelines & Tools Extensíveis', explanation: 'Adicione ferramentas Python, filtros, agentes e integrações com Langfuse/n8n em minutos pela UI.' },
      { tag: 'RAG Documental Integrado', explanation: 'Faça upload de PDFs, docs e pastas inteiras com indexação vetorial automática (Chroma/Qdrant/PGVector).' },
      { tag: 'Experiência Polida Ollama/vLLM', explanation: 'Gerencia downloads de modelos Ollama, Modelfiles, voz STT/TTS e geração de imagens em um único painel.' }
    ],
    examples: 'Portal de IA do Homelab, base de conhecimento privada da equipe, interface unificada para Ollama e vLLM',
    detailedExamples: [
      { title: 'Central de Agentes e RAG Local', description: 'Suba Open WebUI conectado ao Ollama e habilite Pipelines para agentes consultarem documentos internos e APIs REST.' }
    ],
    hardwareMin: '2 GB RAM / Docker ou Python 3.11',
    hardwareRec: '8 GB RAM + Ollama/vLLM local',
    difficulty: 'Muito fácil',
    targetAudience: 'Entusiastas Local LLM, Homelabers e Equipes Internas',
    subcategories: ['Agentic Web UI', 'Ollama UI', 'Built-in RAG', 'Pipelines'],
    repoUrl: 'https://github.com/open-webui/open-webui',
    downloadUrl: 'https://github.com/open-webui/open-webui/releases',
    docsUrl: 'https://docs.openwebui.com/',
    installCommand: 'docker run -d -p 3000:8080 --add-host=host.docker.internal:host-gateway -v open-webui:/app/backend/data --name open-webui ghcr.io/open-webui/open-webui:main',
    commands: [
      { title: 'Instalar via pip', description: 'Instalação direta sem Docker', command: 'pip install open-webui && open-webui serve' },
      { title: 'Subir Container Docker', description: 'Executa na porta 3000 conectado ao Ollama do host', command: 'docker run -d -p 3000:8080 -v open-webui:/app/backend/data ghcr.io/open-webui/open-webui:main' }
    ],
    installationSteps: [
      { title: 'Subir Container ou Pip', description: 'Execute via Docker ou `pip install open-webui` e acesse via navegador.' }
    ],
    supportedDistros: [{ name: 'Docker / Linux / macOS / Windows', command: 'pip install open-webui && open-webui serve' }],
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: true, cli: true },
    applicabilityMetrics: { enterpriseReady: 88, researchFocus: 55, personalUse: 100, edgeComputing: 75 },
    implementationGuide: 'A interface self-hosted mais rápida de colocar no ar para trabalhar com Ollama, RAG local e ferramentas Python personalizadas.'
  },
  {
    id: 'anythingllm',
    position: 30,
    name: 'AnythingLLM',
    focus: 'Aplicação desktop e servidor Docker tudo-em-um (MIT) com Workspaces privados, RAG sem configuração, agentes e skills MCP',
    advantages: [
      { tag: 'Agentes em Workspaces', explanation: 'Cada Workspace isola documentos, prompts, ferramentas @agent (web scraping, SQL, gráficos, MCP) e permissões.' },
      { tag: 'Desktop + Docker + Cloud', explanation: 'Instalador nativo para Windows/macOS/Linux com banco vetorial LanceDB embutido zero-config.' },
      { tag: 'No-Code Agent Builder', explanation: 'Construtor visual de Agent Flows para encadear ações de busca, API e arquivos.' }
    ],
    examples: 'Chat privado com milhares de PDFs, workspace de pesquisa com agentes web, portal de suporte interno',
    detailedExamples: [
      { title: 'Analista Privado de Documentos', description: 'Arraste contratos e manuais para um Workspace do AnythingLLM e acione `@agent` para cruzar cláusulas e gerar resumos.' }
    ],
    hardwareMin: '4 GB RAM / Windows, macOS, Linux ou Docker',
    hardwareRec: '8–16 GB RAM + LLM local ou API',
    difficulty: 'Muito fácil',
    targetAudience: 'Profissionais, Analistas, PMEs e Usuários Desktop/Self-Hosted',
    subcategories: ['Desktop App', 'Private RAG', 'Agent Flows', 'MCP'],
    repoUrl: 'https://github.com/Mintplex-Labs/anything-llm',
    downloadUrl: 'https://anythingllm.com/desktop',
    docsUrl: 'https://docs.anythingllm.com/',
    installCommand: 'docker pull mintplexlabs/anythingllm',
    commands: [
      { title: 'Docker Server', description: 'Executa versão web multi-usuário na porta 3001', command: 'docker run -d -p 3001:3001 -v anythingllm:/app/server/storage mintplexlabs/anythingllm' }
    ],
    installationSteps: [
      { title: 'Baixar Desktop ou Docker', description: 'Baixe o app nativo em anythingllm.com/desktop ou suba o container Docker.' }
    ],
    supportedDistros: [{ name: 'Windows / macOS / Linux / Docker', command: 'docker pull mintplexlabs/anythingllm' }],
    deployMethods: { dragNDrop: true, autoDeploy: true, ftp: false, upload: true, cli: true },
    applicabilityMetrics: { enterpriseReady: 92, researchFocus: 60, personalUse: 100, edgeComputing: 80 },
    implementationGuide: 'Ideal quando você quer um app desktop ou Docker pronto para RAG pesado e agentes sem precisar subir bancos vetoriais separados.'
  },
  {
    id: 'cherry-studio',
    position: 31,
    name: 'Cherry Studio',
    focus: 'Cliente desktop moderno multi-provedor para Windows, macOS e Linux com suporte a agentes, servidores MCP e base de conhecimento local',
    advantages: [
      { tag: 'Cliente Desktop Multi-Modelo', explanation: 'Compare e alterne instantaneamente entre OpenAI, Anthropic, Gemini, DeepSeek, Ollama e LM Studio.' },
      { tag: 'MCP & 300+ Assistentes', explanation: 'Catálogo integrado de personas especializadas e suporte nativo para conectar servidores MCP locais.' },
      { tag: 'Knowledge Base Local', explanation: 'Indexação local de PDFs, docs, URLs e notas diretamente na máquina com total privacidade.' }
    ],
    examples: 'Estação de trabalho diária de IA no desktop, pesquisa comparativa entre modelos, uso local de MCP',
    detailedExamples: [
      { title: 'Workstation Desktop com MCP', description: 'Configure servidores MCP de arquivos e terminal no Cherry Studio para consultar seus projetos usando modelos locais ou API.' }
    ],
    hardwareMin: '4 GB RAM / Windows, macOS ou Linux',
    hardwareRec: '8 GB RAM',
    difficulty: 'Muito fácil',
    targetAudience: 'Power Users, Desenvolvedores, Pesquisadores e Criadores',
    subcategories: ['Desktop Client', 'MCP Host', 'Knowledge Base', 'Multi-Model'],
    repoUrl: 'https://github.com/CherryHQ/cherry-studio',
    downloadUrl: 'https://github.com/CherryHQ/cherry-studio/releases',
    docsUrl: 'https://docs.cherry-ai.com/',
    installCommand: 'brew install --cask cherry-studio',
    commands: [
      { title: 'macOS via Homebrew', description: 'Instala aplicativo desktop no macOS', command: 'brew install --cask cherry-studio' }
    ],
    installationSteps: [
      { title: 'Baixar Instalador', description: 'Faça download do binário para Windows (.exe), macOS (.dmg) ou Linux (.AppImage) nos Releases.' }
    ],
    supportedDistros: [{ name: 'Windows / macOS / Linux Desktop', command: 'brew install --cask cherry-studio' }],
    deployMethods: { dragNDrop: true, autoDeploy: false, ftp: false, upload: true, cli: false },
    applicabilityMetrics: { enterpriseReady: 75, researchFocus: 75, personalUse: 100, edgeComputing: 90 },
    implementationGuide: 'Melhor aplicativo desktop leve para quem quer usar múltiplos provedores, MCPs e bases de conhecimento sem gerenciar containers.'
  },
  {
    id: 'lobechat',
    position: 32,
    name: 'LobeChat (LobeHub)',
    focus: 'Workspace agêntico web/desktop de altíssimo acabamento visual com Agent Marketplace, Artifacts, TTS/STT e suporte completo a MCP',
    advantages: [
      { tag: 'Agent & Plugin Marketplace', explanation: 'Centenas de agentes e plugins prontos da comunidade além de suporte direto a MCP Servers.' },
      { tag: 'Artifacts & Branching', explanation: 'Renderização ao vivo de código HTML/React/SVG/Mermaid e conversas com ramificação visual.' },
      { tag: 'Deploy Flexível', explanation: 'Roda localmente via Docker/PostgreSQL ou em serverless (Vercel/Zeabur).' }
    ],
    examples: 'Workspace visual de agentes para times, geração interativa de UIs/diagramas, atendimento multimodal por voz',
    detailedExamples: [
      { title: 'Estúdio Visual de Agentes', description: 'Combine plugins de busca, servidores MCP e Artifacts para prototipar interfaces e relatórios diretamente no chat.' }
    ],
    hardwareMin: '2 GB RAM / Docker ou Node.js',
    hardwareRec: '4–8 GB RAM + PostgreSQL (modo servidor)',
    difficulty: 'Fácil',
    targetAudience: 'Designers de Produto, Desenvolvedores e Equipes Criativas',
    subcategories: ['Agent Workspace', 'Artifacts', 'MCP', 'Marketplace'],
    repoUrl: 'https://github.com/lobehub/lobe-chat',
    downloadUrl: 'https://github.com/lobehub/lobe-chat/releases',
    docsUrl: 'https://lobehub.com/docs/usage/start',
    installCommand: 'docker run -d -p 3210:3210 --name lobe-chat lobehub/lobe-chat',
    commands: [
      { title: 'Subir Container Simples', description: 'Executa LobeChat na porta 3210', command: 'docker run -d -p 3210:3210 lobehub/lobe-chat' }
    ],
    installationSteps: [
      { title: 'Executar Docker', description: 'Rode a imagem oficial e configure suas chaves de API ou Ollama local nas configurações.' }
    ],
    supportedDistros: [{ name: 'Docker / Linux / macOS / Windows', command: 'docker run -d -p 3210:3210 lobehub/lobe-chat' }],
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: true, cli: true },
    applicabilityMetrics: { enterpriseReady: 82, researchFocus: 60, personalUse: 98, edgeComputing: 55 },
    implementationGuide: 'Ótima opção quando o acabamento visual de workspace, Artifacts interativos e marketplace de plugins são prioridade.'
  },
  {
    id: 'browser-use-webui',
    position: 33,
    name: 'Browser-Use WebUI',
    focus: 'Interface gráfica oficial em Gradio para configurar, executar e acompanhar visualmente agentes Browser-Use ao vivo',
    advantages: [
      { tag: 'Controle Visual ao Vivo', explanation: 'Assista ao navegador controlado pelo agente em tempo real, pause tarefas e intervenha quando necessário.' },
      { tag: 'Sessão de Browser Própria', explanation: 'Permite reutilizar seu perfil/cookies reais do Chrome para operar portais já autenticados.' },
      { tag: 'Multi-Provedor', explanation: 'Configuração imediata para OpenAI, Anthropic, Gemini, DeepSeek e Ollama local pela UI.' }
    ],
    examples: 'Automação web assistida sem escrever scripts Python, demonstrações ao vivo de agentes de browser, coleta interativa',
    detailedExamples: [
      { title: 'Operador Web Visual Sem Código', description: 'Abra a WebUI no navegador, selecione um modelo VLM e instrua o agente a pesquisar e preencher formulários ao vivo.' }
    ],
    hardwareMin: '8 GB RAM / Python 3.11+ ou Docker',
    hardwareRec: '16 GB RAM + Playwright Chromium',
    difficulty: 'Fácil',
    targetAudience: 'Analistas de Automação, QA e Entusiastas de Agentes Web',
    subcategories: ['Agentic UI', 'Browser Control', 'Gradio', 'Playwright'],
    repoUrl: 'https://github.com/browser-use/web-ui',
    downloadUrl: 'https://github.com/browser-use/web-ui/releases',
    docsUrl: 'https://docs.browser-use.com/',
    installCommand: 'git clone https://github.com/browser-use/web-ui.git && cd web-ui && uv run webui.py',
    commands: [
      { title: 'Subir via Docker', description: 'Sobe WebUI com VNC integrado para assistir o browser', command: 'docker compose up --build' }
    ],
    installationSteps: [
      { title: 'Clonar e Iniciar', description: 'Clone o repo, configure `.env` e execute `python webui.py --ip 127.0.0.1 --port 7788`.' }
    ],
    supportedDistros: [{ name: 'Docker / Linux / macOS / Windows', command: 'docker compose up --build' }],
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: false, cli: true },
    applicabilityMetrics: { enterpriseReady: 72, researchFocus: 85, personalUse: 95, edgeComputing: 35 },
    implementationGuide: 'A maneira mais rápida de testar e operar agentes Browser-Use com supervisão visual via VNC/Gradio.'
  },
  {
    id: 'ui-tars-desktop',
    position: 34,
    name: 'UI-TARS Desktop',
    focus: 'Aplicativo desktop open-source da ByteDance para agentes GUI de Computer-Use operando mouse, teclado e navegador por visão pura',
    advantages: [
      { tag: 'Computer-Use Nativo por Pixels', explanation: 'Enxerga a tela do SO ou navegador diretamente sem depender de APIs ou seletores DOM específicos.' },
      { tag: 'Integração MCP & Browser', explanation: 'Suporta operadores locais de OS/Browser e modelos multimodais dedicados (UI-TARS / VLMs).' },
      { tag: 'Execução Local Segura', explanation: 'Aplicativo desktop nativo com visualização passo a passo de ações, screenshots e logs.' }
    ],
    examples: 'Automação de softwares desktop legados, tarefas cross-app no Windows/macOS, testes visuais de GUI',
    detailedExamples: [
      { title: 'Operação Desktop Cross-App', description: 'Agente abre planilhas locais, copia dados e preenche sistemas ERP desktop sem APIs disponíveis.' }
    ],
    hardwareMin: '8 GB RAM / Windows ou macOS',
    hardwareRec: '16 GB RAM + endpoint UI-TARS / VLM rápido',
    difficulty: 'Médio',
    targetAudience: 'Engenheiros de Automação RPA, Pesquisadores de Computer-Use e Power Users',
    subcategories: ['Computer-Use UI', 'GUI Agent', 'Multimodal', 'Desktop App'],
    repoUrl: 'https://github.com/bytedance/UI-TARS-desktop',
    downloadUrl: 'https://github.com/bytedance/UI-TARS-desktop/releases',
    docsUrl: 'https://github.com/bytedance/UI-TARS-desktop/tree/main/docs',
    installCommand: 'npx @agent-tars/cli',
    commands: [
      { title: 'Executar Agent TARS CLI', description: 'Inicia interface/CLI do Agent TARS', command: 'npx @agent-tars/cli' }
    ],
    installationSteps: [
      { title: 'Baixar App Desktop', description: 'Baixe o instalador macOS/Windows nos Releases do GitHub e aponte para seu modelo UI-TARS ou VLM compatível.' }
    ],
    supportedDistros: [{ name: 'Windows / macOS Desktop', command: 'npx @agent-tars/cli' }],
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: false, cli: true },
    applicabilityMetrics: { enterpriseReady: 70, researchFocus: 95, personalUse: 90, edgeComputing: 50 },
    implementationGuide: 'Referência open-source quando você precisa que um agente opere interfaces gráficas nativas do sistema operacional por visão computacional.'
  },
  {
    id: 'openclaw',
    position: 35,
    name: 'OpenClaw',
    focus: 'Assistente pessoal e gateway agêntico open-source (MIT) que conecta sub-agentes locais a WhatsApp, Telegram, Slack, Discord e WebChat',
    advantages: [
      { tag: 'Omnichannel Pessoal Self-Hosted', explanation: 'Converse com seus agentes locais pelo WhatsApp, Telegram, Discord, Slack ou painel Web UI.' },
      { tag: 'Orquestração de Sub-Agentes', explanation: 'Delega tarefas para agentes de código (Codex, Claude Code, OpenCode), cron jobs e habilidades modulares.' },
      { tag: 'Memória & Workspace Persistente', explanation: 'Mantém contexto contínuo, arquivos locais e ferramentas autorizadas no seu próprio computador/VPS.' }
    ],
    examples: 'Assistente pessoal 24/7 no Telegram/WhatsApp, disparo remoto de tarefas de código, automação diária via cron agêntico',
    detailedExamples: [
      { title: 'Gateway Agêntico no Homelab', description: 'Envie uma mensagem no Telegram para disparar scripts, pesquisar na web ou delegar correções para sub-agentes locais.' }
    ],
    hardwareMin: 'Node.js 22+ / 2 GB RAM',
    hardwareRec: '4 GB RAM + VPS ou Mac/Linux sempre ligado',
    difficulty: 'Médio',
    targetAudience: 'Power Users, Desenvolvedores, Entusiastas de Automação Pessoal',
    subcategories: ['Personal Agent UI', 'Omnichannel Gateway', 'Sub-Agents', 'Self-Hosted'],
    repoUrl: 'https://github.com/openclaw/openclaw',
    downloadUrl: 'https://github.com/openclaw/openclaw/releases',
    docsUrl: 'https://docs.openclaw.ai/',
    installCommand: 'npm install -g openclaw@latest && openclaw onboard',
    commands: [
      { title: 'Onboarding Wizard', description: 'Configura canais, modelo e gateway local', command: 'openclaw onboard' }
    ],
    installationSteps: [
      { title: 'Instalar CLI', description: 'Instale via `npm install -g openclaw@latest` e execute `openclaw onboard` para conectar seus canais.' }
    ],
    supportedDistros: [{ name: 'Linux / macOS / Windows (WSL2)', command: 'openclaw onboard' }],
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: false, cli: true },
    applicabilityMetrics: { enterpriseReady: 70, researchFocus: 60, personalUse: 100, edgeComputing: 85 },
    implementationGuide: 'Excelente escolha para centralizar assistentes pessoais e sub-agentes acessíveis diretamente dos seus mensageiros favoritos.'
  },
  {
    id: 'zed-ai',
    position: 36,
    name: 'Zed Editor AI',
    focus: 'Editor de código open-source de altíssima performance escrito em Rust com painel agêntico nativo, suporte MCP e modelos locais',
    advantages: [
      { tag: 'Velocidade Nativa em Rust', explanation: 'Renderização acelerada por GPU a 120 FPS com uso mínimo de memória comparado a IDEs Electron.' },
      { tag: 'Agent Panel + ACP/MCP', explanation: 'Suporta edição multi-arquivo autônoma, ferramentas MCP e integração com agentes externos via Agent Client Protocol.' },
      { tag: 'BYOK & Ollama Nativo', explanation: 'Conecte Claude, Gemini, OpenAI, LM Studio ou Ollama localmente sem assinatura obrigatória.' }
    ],
    examples: 'Desenvolvimento diário ultra-rápido com agente integrado, refatorações com diffs em tempo real, coding offline',
    detailedExamples: [
      { title: 'IDE Agêntica Leve em Linux/macOS', description: 'Abra projetos grandes instantaneamente e utilize o Agent Panel conectado ao Ollama/vLLM local e servidores MCP.' }
    ],
    hardwareMin: '4 GB RAM / Linux, macOS ou Windows',
    hardwareRec: '16 GB RAM',
    difficulty: 'Muito fácil',
    targetAudience: 'Desenvolvedores de Sistemas, Full-Stack e Usuários de Performance',
    subcategories: ['Agentic IDE', 'Rust Editor', 'MCP', 'Local Models'],
    repoUrl: 'https://github.com/zed-industries/zed',
    downloadUrl: 'https://zed.dev/download',
    docsUrl: 'https://zed.dev/docs/ai/overview',
    installCommand: 'curl -f https://zed.dev/install.sh | sh',
    commands: [
      { title: 'Instalar no Linux', description: 'Script oficial de instalação do Zed', command: 'curl -f https://zed.dev/install.sh | sh' }
    ],
    installationSteps: [
      { title: 'Instalar Editor', description: 'Baixe em zed.dev/download e configure suas chaves de IA ou endpoint Ollama nas preferências.' }
    ],
    supportedDistros: [{ name: 'macOS / Linux / Windows', command: 'curl -f https://zed.dev/install.sh | sh' }],
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: false, cli: true },
    applicabilityMetrics: { enterpriseReady: 90, researchFocus: 40, personalUse: 100, edgeComputing: 90 },
    implementationGuide: 'A melhor alternativa nativa e ultrarrápida ao VS Code/Cursor quando você deseja uma IDE open-source com fluxo agêntico integrado.'
  },
  // ==========================================================
  // CODING CLI & IDE AGENTS (Novas Adições Verificadas)
  // ==========================================================
  {
    id: 'roo-code',
    position: 37,
    name: 'Roo Code',
    focus: 'Extensão agêntica open-source avançada para VS Code com modos customizáveis (Architect, Code, Debug), automação de browser e MCP',
    advantages: [
      { tag: 'Modos Especializados', explanation: 'Alterne automaticamente entre Architect, Code, Ask, Debug e modos customizados com prompts e permissões próprias.' },
      { tag: 'Edição & Terminal Autônomos', explanation: 'Lê/edita múltiplos arquivos, executa comandos no terminal, inspeciona console do browser e corrige erros.' },
      { tag: '100% BYOK & MCP Ready', explanation: 'Conecta Anthropic, OpenAI, Gemini, OpenRouter, Ollama, LM Studio e qualquer servidor MCP.' }
    ],
    examples: 'Construção de apps completos no VS Code, refatoração guiada com modos, depuração autônoma full-stack',
    detailedExamples: [
      { title: 'Pipeline Architect -> Code', description: 'Peça ao modo Architect para projetar a arquitetura em Markdown e delegar a implementação para o modo Code.' }
    ],
    hardwareMin: 'VS Code / 8 GB RAM',
    hardwareRec: '16 GB RAM',
    difficulty: 'Fácil',
    targetAudience: 'Desenvolvedores Full-Stack, Tech Leads e Engenheiros de Produto',
    subcategories: ['IDE Agent', 'VS Code', 'Custom Modes', 'MCP'],
    repoUrl: 'https://github.com/RooCodeInc/Roo-Code',
    downloadUrl: 'https://github.com/RooCodeInc/Roo-Code/releases',
    docsUrl: 'https://docs.roocode.com/',
    installCommand: 'code --install-extension RooVeterinaryInc.roo-cline',
    commands: [
      { title: 'Instalar Extensão VS Code', description: 'Instala Roo Code pelo terminal', command: 'code --install-extension RooVeterinaryInc.roo-cline' }
    ],
    installationSteps: [
      { title: 'Instalar no VS Code', description: 'Busque por Roo Code no Marketplace e configure seu provedor ou endpoint local.' }
    ],
    supportedDistros: [{ name: 'Windows / macOS / Linux (VS Code)', command: 'code --install-extension RooVeterinaryInc.roo-cline' }],
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: false, cli: false },
    applicabilityMetrics: { enterpriseReady: 90, researchFocus: 50, personalUse: 100, edgeComputing: 75 },
    implementationGuide: 'Escolha Roo Code se você usa VS Code e quer controle granular sobre modos especializados, permissões automáticas e MCP.'
  },
  {
    id: 'kilo-code',
    position: 38,
    name: 'Kilo Code',
    focus: 'Agente open-source completo para IDE e terminal (CLI/TUI) com modos de planejamento, hooks de eventos e roteamento multi-modelo',
    advantages: [
      { tag: 'IDE + CLI Unificados', explanation: 'Disponível como extensão VS Code/JetBrains e como CLI/TUI veloz para automações no terminal.' },
      { tag: 'Modo Orchestrator', explanation: 'Divide tarefas grandes em subtarefas executadas por sub-agentes especializados com revisão.' },
      { tag: 'Extensibilidade & Hooks', explanation: 'Suporta servidores MCP, hooks de shell, diagnósticos LSP e centenas de modelos locais ou cloud.' }
    ],
    examples: 'Engenharia de software multi-etapas no IDE/CLI, refatoração de monorepos, automação CI com agente',
    detailedExamples: [
      { title: 'Orquestração de Tarefas Grandes', description: 'Use o modo Orchestrator do Kilo Code para quebrar uma migração complexa em sub-etapas verificáveis.' }
    ],
    hardwareMin: 'VS Code / Node.js 18+ / 8 GB RAM',
    hardwareRec: '16 GB RAM',
    difficulty: 'Fácil',
    targetAudience: 'Desenvolvedores, Engenheiros de Software e DevOps',
    subcategories: ['IDE + CLI Agent', 'Orchestrator', 'MCP', 'Open Source'],
    repoUrl: 'https://github.com/Kilo-Org/kilocode',
    downloadUrl: 'https://github.com/Kilo-Org/kilocode/releases',
    docsUrl: 'https://kilo.ai/docs',
    installCommand: 'npm install -g @kilocode/cli',
    commands: [
      { title: 'Instalar Kilo CLI', description: 'Instala interface de terminal do Kilo Code', command: 'npm install -g @kilocode/cli' }
    ],
    installationSteps: [
      { title: 'Instalar CLI ou Extensão', description: 'Instale via VS Code Marketplace ou `npm install -g @kilocode/cli`.' }
    ],
    supportedDistros: [{ name: 'Windows / macOS / Linux', command: 'npm install -g @kilocode/cli' }],
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: false, cli: true },
    applicabilityMetrics: { enterpriseReady: 88, researchFocus: 45, personalUse: 100, edgeComputing: 75 },
    implementationGuide: 'Ótima opção open-source para alternar fluidamente entre extensão de IDE e agente de terminal com o mesmo fluxo.'
  },
  {
    id: 'continue-dev',
    position: 39,
    name: 'Continue',
    focus: 'Plataforma open-source líder para criar assistentes e agentes de código customizáveis em VS Code, JetBrains e CLI',
    advantages: [
      { tag: 'Autocomplete + Chat + Agent', explanation: 'Unifica preenchimento FIM em tempo real, edição inline e modo agente com ferramentas MCP.' },
      { tag: 'Configuração Compartilhável (Hub)', explanation: 'Padronize blocos de modelos, regras e MCPs em YAML versionável para toda a equipe de engenharia.' },
      { tag: 'Foco em Modelos Locais', explanation: 'Integração referência com Ollama, llama.cpp, vLLM e LM Studio para empresas air-gapped.' }
    ],
    examples: 'IDE corporativa 100% privada com Ollama/vLLM, padronização de regras e prompts entre times',
    detailedExamples: [
      { title: 'Stack Dev Privada Air-Gapped', description: 'Configure Continue com Qwen2.5-Coder para autocomplete FIM e Qwen3.5 via vLLM para modo agente na rede interna.' }
    ],
    hardwareMin: 'VS Code ou JetBrains / 8 GB RAM',
    hardwareRec: '16 GB RAM',
    difficulty: 'Fácil',
    targetAudience: 'Equipes Corporativas, Engenheiros de Plataforma e Desenvolvedores',
    subcategories: ['IDE Extension', 'Autocomplete + Agent', 'Private Dev', 'MCP'],
    repoUrl: 'https://github.com/continuedev/continue',
    downloadUrl: 'https://github.com/continuedev/continue/releases',
    docsUrl: 'https://docs.continue.dev/',
    installCommand: 'code --install-extension Continue.continue',
    commands: [
      { title: 'Instalar Extensão VS Code', description: 'Instala Continue no VS Code', command: 'code --install-extension Continue.continue' }
    ],
    installationSteps: [
      { title: 'Instalar e Configurar Hub/YAML', description: 'Instale a extensão no VS Code ou JetBrains e aponte seu `config.yaml` para Ollama ou APIs.' }
    ],
    supportedDistros: [{ name: 'Windows / macOS / Linux (VS Code / JetBrains)', command: 'code --install-extension Continue.continue' }],
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: false, cli: true },
    applicabilityMetrics: { enterpriseReady: 96, researchFocus: 50, personalUse: 95, edgeComputing: 85 },
    implementationGuide: 'Padrão consolidado em empresas que precisam combinar tab-autocomplete ultrarrápido com agente local privado no VS Code e JetBrains.'
  },
  {
    id: 'openai-codex-cli',
    position: 40,
    name: 'OpenAI Codex CLI',
    focus: 'Agente oficial de código open-source (Apache-2.0) da OpenAI que roda no terminal com sandbox nativo de sistema operacional',
    advantages: [
      { tag: 'Sandbox em Nível de SO', explanation: 'Executa comandos com isolamento de rede e sistema de arquivos (Seatbelt no macOS / Landlock+Seccomp no Linux).' },
      { tag: 'Leitura Multimodal & Diffs', explanation: 'Aceita capturas de tela e diagramas direto no terminal para implementar ou corrigir interfaces.' },
      { tag: 'Suporte a AGENTS.md & MCP', explanation: 'Lê instruções de projeto em `AGENTS.md` e conecta ferramentas MCP em pipelines locais ou CI.' }
    ],
    examples: 'Desenvolvimento e revisão de código via terminal, correções automatizadas com sandbox seguro, scripts de CI/CD',
    detailedExamples: [
      { title: 'Execução Segura no Repositório', description: 'Rode `codex` em modo auto-approve com sandbox de rede bloqueado para refatorar módulos e validar suítes de testes.' }
    ],
    hardwareMin: 'Node.js / macOS ou Linux (WSL no Windows)',
    hardwareRec: '8 GB RAM + Git',
    difficulty: 'Fácil',
    targetAudience: 'Desenvolvedores de Software, Engenheiros Backend e DevOps',
    subcategories: ['Coding CLI', 'OS Sandbox', 'AGENTS.md', 'Apache-2.0'],
    repoUrl: 'https://github.com/openai/codex',
    downloadUrl: 'https://github.com/openai/codex/releases',
    docsUrl: 'https://developers.openai.com/codex/cli/',
    installCommand: 'npm install -g @openai/codex',
    commands: [
      { title: 'Instalar via npm', description: 'Instala Codex CLI globalmente', command: 'npm install -g @openai/codex' },
      { title: 'Instalar via Homebrew', description: 'Alternativa macOS/Linux', command: 'brew install codex' }
    ],
    installationSteps: [
      { title: 'Instalar e Autenticar', description: 'Instale via npm ou Homebrew e execute `codex` na raiz do repositório.' }
    ],
    supportedDistros: [{ name: 'macOS / Linux / Windows (WSL2)', command: 'npm install -g @openai/codex' }],
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: false, cli: true },
    applicabilityMetrics: { enterpriseReady: 95, researchFocus: 55, personalUse: 95, edgeComputing: 50 },
    implementationGuide: 'Ideal para quem busca um agente CLI open-source com sandboxing rígido de sistema operacional e suporte ao padrão AGENTS.md.'
  },
  {
    id: 'gemini-cli',
    position: 41,
    name: 'Gemini CLI',
    focus: 'Agente open-source oficial do Google no terminal (Apache-2.0) com janela de contexto massiva, busca Google integrada e suporte MCP',
    advantages: [
      { tag: 'Contexto Massivo no Terminal', explanation: 'Analisa repositórios inteiros de uma só vez aproveitando janelas de 1M+ tokens.' },
      { tag: 'Ferramentas Built-in + MCP', explanation: 'Inclui leitura/edição de arquivos, shell seguro, Google Search grounding e servidores MCP.' },
      { tag: 'Open Source Apache-2.0', explanation: 'Código aberto extensível com suporte a `GEMINI.md`, comandos customizados e pipelines headless.' }
    ],
    examples: 'Análise de bases de código extensas, automação DevOps no terminal, pesquisa técnica com grounding web',
    detailedExamples: [
      { title: 'Auditoria Arquitetural de Monorepo', description: 'Execute `gemini` na pasta raiz para mapear dependências, detectar gargalos e gerar planos de refatoração.' }
    ],
    hardwareMin: 'Node.js 18+ / 4 GB RAM',
    hardwareRec: '8 GB RAM + Git',
    difficulty: 'Muito fácil',
    targetAudience: 'Desenvolvedores, Arquitetos de Software e Engenheiros Cloud',
    subcategories: ['Coding CLI', '1M Context', 'MCP', 'Apache-2.0'],
    repoUrl: 'https://github.com/google-gemini/gemini-cli',
    downloadUrl: 'https://github.com/google-gemini/gemini-cli/releases',
    docsUrl: 'https://google-gemini.github.io/gemini-cli/docs/',
    installCommand: 'npm install -g @google/gemini-cli',
    commands: [
      { title: 'Executar sem instalar', description: 'Roda imediatamente via npx', command: 'npx @google/gemini-cli' },
      { title: 'Instalar Globalmente', description: 'Instala comando `gemini` no PATH', command: 'npm install -g @google/gemini-cli' }
    ],
    installationSteps: [
      { title: 'Executar via npx ou npm', description: 'Rode `npx @google/gemini-cli` e faça login com sua conta Google ou chave Gemini API.' }
    ],
    supportedDistros: [{ name: 'Linux / macOS / Windows', command: 'npm install -g @google/gemini-cli' }],
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: false, cli: true },
    applicabilityMetrics: { enterpriseReady: 94, researchFocus: 65, personalUse: 100, edgeComputing: 55 },
    implementationGuide: 'Excelente escolha CLI open-source quando você precisa analisar grandes volumes de código, logs ou documentação com MCP integrado.'
  },
  // ==========================================================
  // FRAMEWORKS AGÊNTICOS, BROWSER & OBSERVABILIDADE (Novas Adições)
  // ==========================================================
  {
    id: 'deerflow',
    position: 42,
    name: 'DeerFlow (ByteDance)',
    focus: 'SuperAgent harness open-source da ByteDance sobre LangGraph com sandboxes Docker/K8s, sub-agentes paralelos, memória e SKILL.md',
    advantages: [
      { tag: 'SuperAgent de Longo Horizonte', explanation: 'Planeja e executa pesquisas profundas, geração multi-arquivo, relatórios e podcasts de forma autônoma.' },
      { tag: 'Sandboxes Isolados por Thread', explanation: 'Provisiona containers Docker/Kubernetes com sistema de arquivos persistente por sessão de usuário.' },
      { tag: 'Skills Progressivas (SKILL.md)', explanation: 'Carrega habilidades sob demanda para economizar tokens e orquestra múltiplos sub-agentes em paralelo.' }
    ],
    examples: 'Pesquisa profunda automatizada (Deep Research), criação autônoma de relatórios/slides, pipelines agênticos em sandbox',
    detailedExamples: [
      { title: 'Plataforma Corporativa de Deep Research', description: 'Implante DeerFlow via Docker para que equipes conduzam pesquisas web profundas e gerem entregáveis estruturados com citações.' }
    ],
    hardwareMin: '8 GB RAM / Docker / Python 3.12 + Node.js',
    hardwareRec: '16 GB RAM + Docker/Kubernetes',
    difficulty: 'Médio',
    targetAudience: 'Engenheiros de IA, Pesquisadores e Times de Produto',
    subcategories: ['SuperAgent Harness', 'Deep Research', 'LangGraph', 'Sandboxes'],
    repoUrl: 'https://github.com/bytedance/deer-flow',
    downloadUrl: 'https://github.com/bytedance/deer-flow/releases',
    docsUrl: 'https://deerflow.tech/',
    installCommand: 'git clone https://github.com/bytedance/deer-flow.git && cd deer-flow && make dev',
    commands: [
      { title: 'Iniciar Stack Local', description: 'Sobe backend LangGraph + frontend Next.js', command: 'make dev' }
    ],
    installationSteps: [
      { title: 'Clonar e Configurar Modelos', description: 'Clone `bytedance/deer-flow`, configure `config.yaml` com seus LLMs/search APIs e inicie via Docker ou `make dev`.' }
    ],
    supportedDistros: [{ name: 'Linux / macOS / Docker', command: 'docker compose up -d' }],
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: true, cli: true },
    applicabilityMetrics: { enterpriseReady: 88, researchFocus: 98, personalUse: 85, edgeComputing: 20 },
    implementationGuide: 'Um dos harnesses open-source mais completos para pesquisas profundas e tarefas multi-etapas com sub-agentes e sandboxes reais.'
  },
  {
    id: 'camel-ai',
    position: 43,
    name: 'CAMEL-AI',
    focus: 'Framework open-source pioneiro em agentes comunicativos e sociedades multi-agente em grande escala (Role-Playing & Workforce)',
    advantages: [
      { tag: 'Arquitetura Workforce & Role-Playing', explanation: 'Coordenadores distribuem tarefas dinamicamente entre agentes especialistas com memória e ferramentas.' },
      { tag: 'Geração de Dados Sintéticos', explanation: 'Gera datasets de treinamento e raciocínio através da interação estruturada entre agentes.' },
      { tag: 'Ecossistema Completo de Toolkits', explanation: 'Dezenas de toolkits prontos (busca, browser, terminal, bancos, MCP, código) com suporte a LLMs locais.' }
    ],
    examples: 'Sociedades multi-agente, geração de dados sintéticos para fine-tuning, pesquisa acadêmica e automação complexa',
    detailedExamples: [
      { title: 'Workforce de Pesquisa e Código', description: 'Instancie uma Workforce do CAMEL combinando agentes de busca web, análise Python e redação técnica.' }
    ],
    hardwareMin: 'Python 3.10+ / 4 GB RAM',
    hardwareRec: '8 GB RAM',
    difficulty: 'Médio',
    targetAudience: 'Pesquisadores de IA, Cientistas de Dados e Desenvolvedores Python',
    subcategories: ['Multi-Agent', 'Communicative Agents', 'Synthetic Data', 'Research'],
    repoUrl: 'https://github.com/camel-ai/camel',
    downloadUrl: 'https://github.com/camel-ai/camel/releases',
    docsUrl: 'https://docs.camel-ai.org/',
    installCommand: 'pip install camel-ai',
    commands: [
      { title: 'Instalar com Todas as Ferramentas', description: 'Instala CAMEL e toolkits extras', command: 'pip install "camel-ai[all]"' }
    ],
    installationSteps: [
      { title: 'Instalar Pacote', description: 'Execute `pip install camel-ai` e conecte modelos OpenAI, Gemini, vLLM ou Ollama.' }
    ],
    supportedDistros: [{ name: 'Multiplataforma Python', command: 'pip install camel-ai' }],
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: true, cli: true },
    applicabilityMetrics: { enterpriseReady: 80, researchFocus: 100, personalUse: 80, edgeComputing: 35 },
    implementationGuide: 'Excelente escolha para simular sociedades de agentes colaborativos ou gerar datasets sintéticos estruturados.'
  },
  {
    id: 'metagpt',
    position: 44,
    name: 'MetaGPT',
    focus: 'Framework multi-agente de meta-programação que transforma um requisito em uma linha em PRDs, diagramas, código e testes completos',
    advantages: [
      { tag: 'SOPs Estruturados (Standard Operating Procedures)', explanation: 'Codifica processos reais de engenharia (PM -> Arquiteto -> Engenheiro -> QA) reduzindo alucinações em cadeia.' },
      { tag: 'Geração de Artefatos Reais', explanation: 'Produz especificações técnicas, diagramas de sequência, APIs, código-fonte e suítes de testes.' },
      { tag: 'Data Interpreter Integrado', explanation: 'Módulo poderoso para ciência de dados, análise estatística e resolução de problemas via código.' }
    ],
    examples: 'Geração automatizada de MVPs, pipelines de análise de dados (Data Interpreter), engenharia multi-agente',
    detailedExamples: [
      { title: 'Geração de Sistema com SOPs', description: 'Forneça um prompt de produto e deixe os papéis do MetaGPT gerarem documentação arquitetural e código sincronizado.' }
    ],
    hardwareMin: 'Python 3.9+ / 4 GB RAM',
    hardwareRec: '8–16 GB RAM',
    difficulty: 'Médio-Difícil',
    targetAudience: 'Engenheiros de IA, Pesquisadores e Arquitetos de Software',
    subcategories: ['Meta-Programming', 'Multi-Agent', 'SOPs', 'Data Interpreter'],
    repoUrl: 'https://github.com/geekan/MetaGPT',
    downloadUrl: 'https://github.com/geekan/MetaGPT/releases',
    docsUrl: 'https://docs.deepwisdom.ai/',
    installCommand: 'pip install metagpt',
    commands: [
      { title: 'Gerar Projeto via CLI', description: 'Inicia criação autônoma a partir de prompt', command: 'metagpt "Crie um CLI de tarefas em Python"' }
    ],
    installationSteps: [
      { title: 'Instalar e Configurar YAML', description: 'Instale com `pip install metagpt`, gere `~/.metagpt/config2.yaml` com seu provedor e execute `metagpt`.' }
    ],
    supportedDistros: [{ name: 'Multiplataforma Python / Docker', command: 'pip install metagpt' }],
    deployMethods: { dragNDrop: false, autoDeploy: false, ftp: false, upload: true, cli: true },
    applicabilityMetrics: { enterpriseReady: 75, researchFocus: 95, personalUse: 85, edgeComputing: 20 },
    implementationGuide: 'Escolha MetaGPT quando quiser impor disciplina de processos (SOPs) e documentação técnica formal entre múltiplos agentes.'
  },
  {
    id: 'skyvern',
    position: 45,
    name: 'Skyvern',
    focus: 'Motor open-source de automação de navegador usando LLMs e visão computacional para operar sites complexos sem seletores XPath/CSS frágeis',
    advantages: [
      { tag: 'Resiliente a Mudanças de Layout', explanation: 'Interpreta visualmente botões, formulários e tabelas mesmo quando o HTML do site muda completamente.' },
      { tag: 'Workflows Encadeados & API', explanation: 'Transforme processos web multi-etapas (login, 2FA, download de faturas, preenchimento) em chamadas REST.' },
      { tag: 'Self-Hosted Completo', explanation: 'Roda via Docker Compose com UI web de monitoramento, gravação de vídeos e logs de raciocínio.' }
    ],
    examples: 'Emissão/coleta de notas fiscais em portais governamentais, cotações de seguros, automação de compras B2B',
    detailedExamples: [
      { title: 'RPA Web Inteligente em Portais Legados', description: 'Automatize downloads de boletos e preenchimento de portais de fornecedores sem quebrar a cada atualização de UI.' }
    ],
    hardwareMin: '4 GB RAM / Docker + Playwright',
    hardwareRec: '8 GB RAM + VLM / API Vision',
    difficulty: 'Fácil',
    targetAudience: 'Engenheiros de RPA, Times de Operações e Desenvolvedores',
    subcategories: ['Browser Agent', 'Computer Vision', 'RPA', 'Self-Hosted'],
    repoUrl: 'https://github.com/Skyvern-AI/skyvern',
    downloadUrl: 'https://github.com/Skyvern-AI/skyvern/releases',
    docsUrl: 'https://docs.skyvern.com/',
    installCommand: 'pip install skyvern && skyvern quickstart',
    commands: [
      { title: 'Quickstart Local', description: 'Configura e inicia Skyvern com UI', command: 'skyvern quickstart' }
    ],
    installationSteps: [
      { title: 'Instalar ou Subir Docker', description: 'Execute `pip install skyvern && skyvern quickstart` ou `docker compose up -d` no repositório oficial.' }
    ],
    supportedDistros: [{ name: 'Docker / Linux / macOS / Windows', command: 'pip install skyvern' }],
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: false, cli: true },
    applicabilityMetrics: { enterpriseReady: 92, researchFocus: 65, personalUse: 85, edgeComputing: 25 },
    implementationGuide: 'Melhor alternativa open-source para RPA web em produção onde seletores CSS tradicionais quebram constantemente.'
  },
  {
    id: 'stagehand',
    position: 46,
    name: 'Stagehand (Browserbase)',
    focus: 'SDK open-source em TypeScript e Python para automação web agêntica previsível combinando Playwright com primitivas act, extract e observe',
    advantages: [
      { tag: 'Primitivas Simples sobre Playwright', explanation: 'Misture código determinístico Playwright com `page.act()`, `page.extract()` e `page.observe()` com schemas Zod/Pydantic.' },
      { tag: 'Cache & Auto-Cura', explanation: 'Faz cache das ações descobertas pela IA para acelerar execuções repetidas e reduzir custo de tokens.' },
      { tag: 'Compatível com Modelos Locais', explanation: 'Funciona com navegadores locais (Chromium) ou em nuvem e provedores OpenAI, Anthropic, Gemini e Ollama.' }
    ],
    examples: 'Scrapers resilientes tipados com Zod, testes E2E inteligentes em CI, fluxos híbridos código + agente',
    detailedExamples: [
      { title: 'Extração Estruturada Híbrida', description: 'Navegue deterministicamente até a página e use `stagehand.extract()` para retornar objetos JSON validados por schema.' }
    ],
    hardwareMin: 'Node.js 18+ ou Python 3.10+ / Chromium',
    hardwareRec: '4 GB RAM',
    difficulty: 'Fácil',
    targetAudience: 'Desenvolvedores TypeScript/Python, Engenheiros de QA e Scraping',
    subcategories: ['Browser SDK', 'Playwright', 'Structured Extract', 'TypeScript'],
    repoUrl: 'https://github.com/browserbase/stagehand',
    downloadUrl: 'https://github.com/browserbase/stagehand/releases',
    docsUrl: 'https://docs.stagehand.dev/',
    installCommand: 'npx create-browser-app',
    commands: [
      { title: 'Criar Projeto Stagehand', description: 'Inicializa template TypeScript com Playwright', command: 'npx create-browser-app' },
      { title: 'Instalar em Projeto Existente', description: 'Adiciona pacote Stagehand via npm', command: 'npm install @browserbasehq/stagehand' }
    ],
    installationSteps: [
      { title: 'Scaffolding', description: 'Execute `npx create-browser-app` e defina sua chave de API ou modelo compatível.' }
    ],
    supportedDistros: [{ name: 'Multiplataforma Node.js / Python', command: 'npm install @browserbasehq/stagehand' }],
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: true, cli: true },
    applicabilityMetrics: { enterpriseReady: 94, researchFocus: 50, personalUse: 90, edgeComputing: 55 },
    implementationGuide: 'Escolha Stagehand se você quer código de automação web confiável misturando Playwright tradicional com ações agênticas pontuais.'
  },
  {
    id: 'nanobrowser',
    position: 47,
    name: 'Nanobrowser',
    focus: 'Extensão open-source para Chrome que executa sistemas multi-agente (Planner, Navigator, Validator) diretamente no navegador do usuário',
    advantages: [
      { tag: '100% no Seu Navegador', explanation: 'Sem servidores externos obrigatórios: roda na sua sessão logada do Chrome preservando privacidade e cookies.' },
      { tag: 'Arquitetura Multi-Agente', explanation: 'Permite atribuir modelos diferentes para Planner, Navigator e Validator (ex: modelo local no Navigator).' },
      { tag: 'Open Source & BYOK', explanation: 'Suporte imediato a Ollama, OpenRouter, OpenAI, Anthropic e Gemini com suas próprias chaves.' }
    ],
    examples: 'Automação pessoal direto no Chrome, pesquisa comparativa em múltiplas abas, preenchimento de formulários autenticados',
    detailedExamples: [
      { title: 'Agente Multi-Modelo na Extensão', description: 'Configure o Planner com um modelo de raciocínio e o Navigator com um modelo local rápido via Ollama.' }
    ],
    hardwareMin: 'Google Chrome / Chromium / 4 GB RAM',
    hardwareRec: '8 GB RAM',
    difficulty: 'Muito fácil',
    targetAudience: 'Usuários Finais, Analistas, Pesquisadores e Desenvolvedores',
    subcategories: ['Chrome Extension', 'Multi-Agent Browser', 'BYOK', 'Privacy'],
    repoUrl: 'https://github.com/nanobrowser/nanobrowser',
    downloadUrl: 'https://github.com/nanobrowser/nanobrowser/releases',
    docsUrl: 'https://nanobrowser.ai/',
    installCommand: 'git clone https://github.com/nanobrowser/nanobrowser.git && pnpm install && pnpm build',
    commands: [
      { title: 'Build Local da Extensão', description: 'Compila extensão para carregar no Chrome', command: 'pnpm install && pnpm build' }
    ],
    installationSteps: [
      { title: 'Instalar na Chrome Web Store ou Releases', description: 'Baixe o pacote nos Releases ou pela Chrome Web Store e adicione suas chaves ou endpoint Ollama.' }
    ],
    supportedDistros: [{ name: 'Chrome / Edge / Brave (Cross-Platform)', command: 'pnpm build' }],
    deployMethods: { dragNDrop: true, autoDeploy: false, ftp: false, upload: false, cli: false },
    applicabilityMetrics: { enterpriseReady: 65, researchFocus: 60, personalUse: 100, edgeComputing: 90 },
    implementationGuide: 'Melhor opção leve e gratuita para ter agentes multi-etapas operando abas diretamente dentro do seu Chrome.'
  },
  {
    id: 'haystack-agents',
    position: 48,
    name: 'Haystack (deepset)',
    focus: 'Framework modular open-source em Python para orquestrar pipelines de busca híbrida, RAG avançado e agentes com ferramentas em produção',
    advantages: [
      { tag: 'Pipelines em Grafo Explícitos', explanation: 'Arquitetura limpa baseada em Components e Pipelines conectáveis, fácil de testar, serializar e versionar.' },
      { tag: 'RAG & Busca Híbrida de Nível Industrial', explanation: 'Suporte nativo a Qdrant, Elasticsearch, OpenSearch, Weaviate, pgvector e rerankers.' },
      { tag: 'Agent Component Integrado', explanation: 'Suporta loops de tool-calling, streaming, fallback e integração direta com Ollama, vLLM e provedores cloud.' }
    ],
    examples: 'Motores corporativos de Q&A e RAG híbrido, agentes de consulta documental, pipelines NLP em produção',
    detailedExamples: [
      { title: 'Pipeline RAG Híbrido + Agente', description: 'Combine BM25 + embeddings densos + reranker antes de acionar ferramentas agênticas em um único grafo Haystack.' }
    ],
    hardwareMin: 'Python 3.10+ / 2 GB RAM',
    hardwareRec: '4–8 GB RAM',
    difficulty: 'Médio',
    targetAudience: 'Engenheiros de NLP/Busca, Desenvolvedores Python e Arquitetos Enterprise',
    subcategories: ['RAG Framework', 'Hybrid Search', 'Agent Pipelines', 'Production'],
    repoUrl: 'https://github.com/deepset-ai/haystack',
    downloadUrl: 'https://github.com/deepset-ai/haystack/releases',
    docsUrl: 'https://docs.haystack.deepset.ai/',
    installCommand: 'pip install haystack-ai',
    commands: [
      { title: 'Instalar Haystack 2.x', description: 'Instala biblioteca principal', command: 'pip install haystack-ai' }
    ],
    installationSteps: [
      { title: 'Instalar Pacote', description: 'Execute `pip install haystack-ai` e instale as integrações de banco vetorial ou Ollama desejadas.' }
    ],
    supportedDistros: [{ name: 'Multiplataforma Python / Docker', command: 'pip install haystack-ai' }],
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: true, cli: true },
    applicabilityMetrics: { enterpriseReady: 98, researchFocus: 75, personalUse: 80, edgeComputing: 55 },
    implementationGuide: 'Escolha Haystack quando busca híbrida de alta precisão e pipelines RAG auditáveis forem o coração dos seus agentes.'
  },
  {
    id: 'langfuse',
    position: 49,
    name: 'Langfuse',
    focus: 'Plataforma open-source (MIT) líder de observabilidade, tracing de agentes, gestão de prompts, datasets e avaliações LLM-as-a-Judge',
    advantages: [
      { tag: 'Tracing Completo de Agentes', explanation: 'Visualize árvores de execução passo a passo, chamadas de ferramentas, latência, custos e tokens por sessão.' },
      { tag: 'Versionamento de Prompts & Evals', explanation: 'Gerencie prompts sem redeploy, execute experimentos A/B e pontue respostas automaticamente com avaliadores.' },
      { tag: '100% Self-Hosted (Docker/K8s)', explanation: 'Roda na sua infraestrutura com Postgres + ClickHouse + Redis mantendo telemetria sensível privada.' }
    ],
    examples: 'Monitoramento de CrewAI/LangGraph/PydanticAI/AutoGen em produção, debug de custos e loops de agentes, suítes de avaliação',
    detailedExamples: [
      { title: 'Observabilidade OpenTelemetry para Agentes', description: 'Conecte LangGraph, CrewAI ou OpenAI Agents SDK ao seu Langfuse self-hosted para auditar cada decisão de agente.' }
    ],
    hardwareMin: '4 GB RAM / Docker Compose',
    hardwareRec: '8–16 GB RAM (Postgres + ClickHouse)',
    difficulty: 'Fácil',
    targetAudience: 'Engenheiros de IA, MLOps, Tech Leads e Equipes de Produto',
    subcategories: ['Observability', 'Agent Tracing', 'Evaluations', 'MIT'],
    repoUrl: 'https://github.com/langfuse/langfuse',
    downloadUrl: 'https://github.com/langfuse/langfuse/releases',
    docsUrl: 'https://langfuse.com/docs',
    installCommand: 'git clone https://github.com/langfuse/langfuse.git && cd langfuse && docker compose up -d',
    commands: [
      { title: 'SDK Python', description: 'Instala cliente de tracing em Python', command: 'pip install langfuse' },
      { title: 'Subir Self-Hosted', description: 'Inicia stack completa via Docker Compose', command: 'docker compose up -d' }
    ],
    installationSteps: [
      { title: 'Subir Servidor ou SDK', description: 'Inicie com `docker compose up -d` e adicione o decorator `@observe()` ou handler OpenTelemetry no seu agente.' }
    ],
    supportedDistros: [{ name: 'Docker / Kubernetes / Helm', command: 'docker compose up -d' }],
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: false, cli: true },
    applicabilityMetrics: { enterpriseReady: 100, researchFocus: 70, personalUse: 85, edgeComputing: 30 },
    implementationGuide: 'Componente essencial de observabilidade para qualquer stack agêntica em produção que exija rastreabilidade e controle de qualidade.'
  },
  {
    id: 'agentops',
    position: 50,
    name: 'AgentOps',
    focus: 'Plataforma open-source de observabilidade, replay de sessões, métricas de custo e diagnóstico de falhas específica para sistemas multi-agente',
    advantages: [
      { tag: 'Session Replays Visuais', explanation: 'Reproduza exatamente a linha do tempo de decisões, chamadas de LLM, ferramentas e erros de cada execução.' },
      { tag: 'Integração em 2 Linhas', explanation: 'Instrumentação automática pronta para CrewAI, AutoGen, LangChain, Agno, Camel-AI e OpenAI Agents SDK.' },
      { tag: 'Detecção de Loops & Gastos', explanation: 'Identifica loops recursivos de agentes e rastreia consumo de tokens por agente individualmente.' }
    ],
    examples: 'Auditoria de sessões multi-agente, benchmark de frameworks, controle de orçamento de chamadas LLM',
    detailedExamples: [
      { title: 'Profiling de Crews em Produção', description: 'Inicialize `agentops.init()` antes de rodar CrewAI/AutoGen para descobrir qual agente consome mais tempo e tokens.' }
    ],
    hardwareMin: 'Python 3.9+ / 2 GB RAM',
    hardwareRec: '4 GB RAM (Docker para self-host)',
    difficulty: 'Muito fácil',
    targetAudience: 'Desenvolvedores de Agentes, Times de QA de IA e Engenheiros MLOps',
    subcategories: ['Agent Observability', 'Session Replay', 'Cost Tracking', 'SDK'],
    repoUrl: 'https://github.com/AgentOps-AI/agentops',
    downloadUrl: 'https://github.com/AgentOps-AI/agentops/releases',
    docsUrl: 'https://docs.agentops.ai/',
    installCommand: 'pip install agentops',
    commands: [
      { title: 'Instalar SDK Python', description: 'Instala instrumentação oficial AgentOps', command: 'pip install agentops' }
    ],
    installationSteps: [
      { title: 'Instalar e Instrumentar', description: 'Execute `pip install agentops` e chame `agentops.init()` no início do seu script de agentes.' }
    ],
    supportedDistros: [{ name: 'Multiplataforma Python / Docker', command: 'pip install agentops' }],
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: false, cli: true },
    applicabilityMetrics: { enterpriseReady: 90, researchFocus: 75, personalUse: 90, edgeComputing: 50 },
    implementationGuide: 'Ideal para diagnosticar rapidamente por que agentes entram em loop ou quanto cada papel em uma equipe multi-agente está custando.'
  },
  // ==========================================================
  // AGENTES AUTÔNOMOS, DEEP RESEARCH & COMPUTER-USE (VERIFICADOS)
  // ==========================================================
  {
    id: 'openmanus',
    position: 51,
    name: 'OpenManus',
    focus: 'Alternativa open-source modular ao Manus para execução autônoma geral com planejamento, terminal, código Python e navegação web',
    advantages: [
      { tag: 'Execução Autônoma Geral', explanation: 'Decompõe tarefas complexas em subtarefas executáveis usando browser, shell e editor de arquivos.' },
      { tag: 'Suporte MCP & Multi-LLM', explanation: 'Compatível com APIs OpenAI, Anthropic, Ollama e servidores MCP externos.' },
      { tag: 'Arquitetura Modular Python', explanation: 'Permite estender ferramentas e fluxos (ManusAgent, DataAnalysis, PlanningFlow) facilmente.' }
    ],
    examples: 'Automação de pesquisas web com entrega de relatórios, análise de planilhas e scripts autônomos',
    detailedExamples: [
      { title: 'Pesquisa e Compilação Autônoma', description: 'Recebe um objetivo complexo, navega na web, extrai dados, gera gráficos em Python e entrega o arquivo final.' }
    ],
    hardwareMin: 'Python 3.12 / 4 GB RAM',
    hardwareRec: '8–16 GB RAM (ou GPU local via Ollama/vLLM)',
    difficulty: 'Médio',
    targetAudience: 'Pesquisadores, Desenvolvedores e Power Users de Automação',
    subcategories: ['Autonomous Agent', 'Open Manus', 'Planning', 'MCP'],
    repoUrl: 'https://github.com/FoundationAgents/OpenManus',
    downloadUrl: 'https://github.com/FoundationAgents/OpenManus/releases',
    docsUrl: 'https://openmanus.github.io/',
    installCommand: 'git clone https://github.com/FoundationAgents/OpenManus.git && pip install -r requirements.txt',
    commands: [
      { title: 'Executar OpenManus', description: 'Inicia o loop agêntico interativo', command: 'python main.py' },
      { title: 'Executar com MCP', description: 'Modo conectado a servidores MCP locais', command: 'python run_mcp.py' }
    ],
    installationSteps: [
      { title: 'Clonar & Ambiente', description: 'Clone `FoundationAgents/OpenManus` e crie um ambiente virtual Python 3.12.' },
      { title: 'Configurar `config.toml`', description: 'Defina seu modelo (OpenAI, Claude ou Ollama local) em `config/config.toml` e rode `python main.py`.' }
    ],
    supportedDistros: [{ name: 'Linux / macOS / Windows (Python / Docker)', command: 'python main.py' }],
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: true, cli: true },
    applicabilityMetrics: { enterpriseReady: 72, researchFocus: 92, personalUse: 94, edgeComputing: 35 }
  },
  {
    id: 'kortix-suna',
    position: 52,
    name: 'Kortix / Suna',
    focus: 'Plataforma open-source de agente generalista autônomo com sandbox isolado, navegador completo, sistema de arquivos e interface web',
    advantages: [
      { tag: 'Sandbox Isolado Completo', explanation: 'Cada tarefa roda em ambiente containerizado seguro com shell, Python e browser dedicado.' },
      { tag: 'Interface Web Estilo SaaS', explanation: 'Painel moderno em Next.js mostrando arquivos gerados, histórico de ações e navegador em tempo real.' },
      { tag: 'Self-Hosted via Docker', explanation: 'Implantação completa em infraestrutura própria com controle total de modelos e credenciais.' }
    ],
    examples: 'Agente generalista corporativo para pesquisa de mercado, geração de documentos e automação browser',
    detailedExamples: [
      { title: 'Pesquisa Competitiva Automatizada', description: 'Suna navega em sites públicos, consolida preços em CSV e gera relatório formatado dentro do sandbox.' }
    ],
    hardwareMin: '8 GB RAM / Docker + Supabase/Postgres',
    hardwareRec: '16 GB RAM / VPS Linux com Docker',
    difficulty: 'Médio',
    targetAudience: 'Equipes de Produto, Analistas e Homelabers Avançados',
    subcategories: ['Generalist Agent', 'Docker Sandbox', 'Browser', 'Self-Hosted'],
    repoUrl: 'https://github.com/kortix-ai/suna',
    downloadUrl: 'https://github.com/kortix-ai/suna/releases',
    docsUrl: 'https://github.com/kortix-ai/suna#readme',
    installCommand: 'git clone https://github.com/kortix-ai/suna.git && python setup.py',
    commands: [
      { title: 'Wizard de Setup', description: 'Configura backend, frontend e sandbox', command: 'python setup.py' }
    ],
    installationSteps: [
      { title: 'Clonar e Rodar Setup', description: 'Clone `kortix-ai/suna` e execute `python setup.py` para configurar variáveis e containers.' }
    ],
    supportedDistros: [{ name: 'Linux / macOS (Docker)', command: 'docker compose up -d' }],
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: true, cli: true },
    applicabilityMetrics: { enterpriseReady: 84, researchFocus: 85, personalUse: 92, edgeComputing: 20 }
  },
  {
    id: 'owl-camel',
    position: 53,
    name: 'OWL (CAMEL-AI)',
    focus: 'Optimized Workforce Learning: sistema multi-agente autônomo open-source líder no benchmark GAIA para tarefas reais com browser, código e mídia',
    advantages: [
      { tag: 'Top Performance GAIA', explanation: 'Arquitetura cooperativa planejador + executor otimizada para resolver tarefas multi-domínio complexas.' },
      { tag: 'Toolkits Multimodais Nativos', explanation: 'Inclui leitura de PDFs, áudio, vídeo, busca web, Excel/Docs e automação Playwright.' },
      { tag: 'Compatível com Modelos Locais', explanation: 'Roda com Qwen, DeepSeek, Ollama, vLLM além de APIs comerciais.' }
    ],
    examples: 'Resolução autônoma de tarefas analíticas complexas cruzando web, planilhas e código',
    detailedExamples: [
      { title: 'Workflow Analítico GAIA', description: 'Um agente planeja e coordena sub-agentes especializados para pesquisar fontes, extrair vídeos e consolidar dados.' }
    ],
    hardwareMin: 'Python 3.10+ / 8 GB RAM',
    hardwareRec: '16 GB RAM (ou GPU para modelos locais)',
    difficulty: 'Médio',
    targetAudience: 'Pesquisadores de IA e Engenheiros de Agentes Autônomos',
    subcategories: ['GAIA Benchmark', 'Workforce', 'Multimodal', 'CAMEL'],
    repoUrl: 'https://github.com/camel-ai/owl',
    downloadUrl: 'https://github.com/camel-ai/owl/releases',
    docsUrl: 'https://docs.camel-ai.org/',
    installCommand: 'git clone https://github.com/camel-ai/owl.git && pip install -e .',
    commands: [
      { title: 'Subir Web UI OWL', description: 'Inicia interface web do OWL', command: 'python owl/webapp.py' }
    ],
    installationSteps: [
      { title: 'Instalar Dependências', description: 'Clone `camel-ai/owl`, instale via `uv` ou `pip install -e .` e inicie `owl/webapp.py`.' }
    ],
    supportedDistros: [{ name: 'Linux / macOS / Windows', command: 'python owl/webapp.py' }],
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: true, cli: true },
    applicabilityMetrics: { enterpriseReady: 78, researchFocus: 96, personalUse: 88, edgeComputing: 25 }
  },
  {
    id: 'agenticseek',
    position: 54,
    name: 'AgenticSeek',
    focus: 'Alternativa 100% local e privada ao Manus com navegação web autônoma, execução de código, roteamento inteligente e suporte a voz',
    advantages: [
      { tag: 'Privacidade 100% Local', explanation: 'Projetado desde o início para rodar com Ollama/LM Studio/vLLM e SearXNG local sem enviar dados para fora.' },
      { tag: 'Roteador Inteligente de Agentes', explanation: 'Escolhe automaticamente entre agente de código, navegador web, planejador ou conversacional.' },
      { tag: 'Zero Custos de API', explanation: 'Executa tarefas longas em loop autônomo usando apenas sua GPU ou servidor local.' }
    ],
    examples: 'Assistente pessoal autônomo air-gapped para programar, pesquisar e preencher tarefas na web',
    detailedExamples: [
      { title: 'Busca & Código Offline', description: 'Consulta SearXNG local via Ollama, escreve scripts em Python/C/Go e valida saídas no sandbox.' }
    ],
    hardwareMin: '16 GB RAM / Docker + Ollama',
    hardwareRec: '24 GB VRAM (RTX 3090/4090 para modelos 14B–32B)',
    difficulty: 'Médio',
    targetAudience: 'Entusiastas de IA Local, Privacy Advocates e Homelabers',
    subcategories: ['100% Local', 'SearXNG', 'Browser + Code', 'Voice'],
    repoUrl: 'https://github.com/Fosowl/agenticSeek',
    downloadUrl: 'https://github.com/Fosowl/agenticSeek/releases',
    docsUrl: 'https://github.com/Fosowl/agenticSeek#readme',
    installCommand: 'git clone https://github.com/Fosowl/agenticSeek.git && docker compose up -d',
    commands: [
      { title: 'Iniciar Serviços', description: 'Sobe SearXNG, backend e interface', command: './start_services.sh full' }
    ],
    installationSteps: [
      { title: 'Configurar `config.ini`', description: 'Aponte o provedor para `ollama` ou `lm-studio` e inicie os containers de busca e navegador.' }
    ],
    supportedDistros: [{ name: 'Linux / macOS / Windows (Docker)', command: 'docker compose up -d' }],
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: false, cli: true },
    applicabilityMetrics: { enterpriseReady: 68, researchFocus: 84, personalUse: 97, edgeComputing: 35 }
  },
  {
    id: 'ii-agent',
    position: 55,
    name: 'II-Agent (Intelligent Internet)',
    focus: 'Agente autônomo open-source full-stack para pesquisa profunda, engenharia de software, geração de apresentações e automação multimodal',
    advantages: [
      { tag: 'Multimodal & Documentos', explanation: 'Gera código, planilhas, apresentações HTML/PDF e realiza buscas profundas estruturadas.' },
      { tag: 'Frontend React + Backend WebSocket', explanation: 'Streaming em tempo real das ações de terminal, arquivos e raciocínio do agente.' },
      { tag: 'Execução Isolada', explanation: 'Suporta ambientes locais ou sandboxes cloud E2B/Docker com controle de workspace.' }
    ],
    examples: 'Workspace autônomo para analistas, pesquisadores e criação automatizada de entregáveis',
    detailedExamples: [
      { title: 'Relatório + App Interativo', description: 'II-Agent coleta fontes na web, analisa dados em Python e publica dashboard interativo no workspace.' }
    ],
    hardwareMin: '8 GB RAM / Python 3.10+ / Node.js',
    hardwareRec: '16 GB RAM / Docker',
    difficulty: 'Médio',
    targetAudience: 'Pesquisadores, Engenheiros de Produto e Times de Dados',
    subcategories: ['General Autonomous', 'Research & Coding', 'WebSocket UI', 'Sandbox'],
    repoUrl: 'https://github.com/Intelligent-Internet/ii-agent',
    downloadUrl: 'https://github.com/Intelligent-Internet/ii-agent/releases',
    docsUrl: 'https://github.com/Intelligent-Internet/ii-agent#readme',
    installCommand: 'git clone https://github.com/Intelligent-Internet/ii-agent.git',
    commands: [
      { title: 'Subir Backend WebSocket', description: 'Inicia servidor do agente na porta 8000', command: 'python ws_server.py' }
    ],
    installationSteps: [
      { title: 'Instalar Backend & Frontend', description: 'Instale dependências Python via `uv sync` e suba o painel React na pasta `frontend/`.' }
    ],
    supportedDistros: [{ name: 'Linux / macOS / Docker', command: 'docker compose up' }],
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: true, cli: true },
    applicabilityMetrics: { enterpriseReady: 80, researchFocus: 92, personalUse: 90, edgeComputing: 20 }
  },
  {
    id: 'gpt-researcher',
    position: 56,
    name: 'GPT-Researcher',
    focus: 'Agente autônomo líder para Deep Research na web e documentos locais, produzindo relatórios longos verificados com citações',
    advantages: [
      { tag: 'Pesquisa Paralela Profunda', explanation: 'Planeja sub-perguntas, dispara dezenas de buscas paralelas (Tavily/SearXNG/DuckDuckGo) e sintetiza sem alucinações.' },
      { tag: 'Pesquisa Híbrida Local + Web', explanation: 'Cruza documentos internos (PDF, DOCX, Markdown) com dados atualizados da internet.' },
      { tag: 'Exportação Multi-Formato', explanation: 'Gera relatórios completos em Markdown, PDF e DOCX com referências bibliográficas.' }
    ],
    examples: 'Due diligence de mercado, síntese acadêmica, inteligência competitiva automatizada',
    detailedExamples: [
      { title: 'Relatório Técnico com 40+ Fontes', description: 'Recebe um tópico técnico, pesquisa 40+ páginas relevantes e compila um relatório estruturado de 2.500 palavras.' }
    ],
    hardwareMin: 'Python 3.11+ / 2 GB RAM',
    hardwareRec: '4–8 GB RAM (Docker)',
    difficulty: 'Fácil',
    targetAudience: 'Pesquisadores, Consultores, Analistas e Desenvolvedores',
    subcategories: ['Deep Research', 'Web Scraping', 'Citations', 'Python / Docker'],
    repoUrl: 'https://github.com/assafelovic/gpt-researcher',
    downloadUrl: 'https://github.com/assafelovic/gpt-researcher/releases',
    docsUrl: 'https://docs.gptr.dev/',
    installCommand: 'pip install gpt-researcher',
    commands: [
      { title: 'Instalar Pacote', description: 'Instala biblioteca Python GPT-Researcher', command: 'pip install gpt-researcher' },
      { title: 'Subir via Docker', description: 'Inicia UI e servidor FastAPI', command: 'docker compose up -d' }
    ],
    installationSteps: [
      { title: 'Configurar Provedor & Buscador', description: 'Defina LLM (OpenAI, Gemini, Ollama) e buscador (Tavily ou SearXNG local) e rode via FastAPI/Docker.' }
    ],
    supportedDistros: [{ name: 'Linux / macOS / Windows / Docker', command: 'pip install gpt-researcher' }],
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: true, cli: true },
    applicabilityMetrics: { enterpriseReady: 88, researchFocus: 99, personalUse: 95, edgeComputing: 40 }
  },
  {
    id: 'open-deep-research',
    position: 57,
    name: 'Open Deep Research (LangChain)',
    focus: 'Implementação open-source configurável de pesquisa autônoma profunda baseada em grafos LangGraph e suporte a servidores MCP',
    advantages: [
      { tag: 'Arquitetura Supervisor + Researchers', explanation: 'Um supervisor coordena pesquisadores paralelos para cobrir tópicos amplos em profundidade.' },
      { tag: 'Compatível com Qualquer LLM & MCP', explanation: 'Funciona com modelos locais, APIs de frontier e ferramentas conectadas via MCP.' },
      { tag: 'Transparente e Auditável', explanation: 'Inspecionável diretamente no LangGraph Studio para ajustar prompts e critérios de qualidade.' }
    ],
    examples: 'Alternativa self-hosted ao OpenAI/Gemini Deep Research dentro da sua própria infraestrutura',
    detailedExamples: [
      { title: 'Analista Corporativo Interno', description: 'Integra MCP do Notion/Confluence + busca web para produzir dossiês internos automatizados.' }
    ],
    hardwareMin: 'Python 3.11+ / 4 GB RAM',
    hardwareRec: '8 GB RAM / LangGraph Server',
    difficulty: 'Médio',
    targetAudience: 'Engenheiros LangGraph, Times de Pesquisa e Analistas',
    subcategories: ['Deep Research', 'LangGraph', 'MCP', 'Parallel Agents'],
    repoUrl: 'https://github.com/langchain-ai/open_deep_research',
    downloadUrl: 'https://github.com/langchain-ai/open_deep_research/releases',
    docsUrl: 'https://github.com/langchain-ai/open_deep_research#readme',
    installCommand: 'git clone https://github.com/langchain-ai/open_deep_research.git && uvx --from "langgraph-cli[inmem]" langgraph dev',
    commands: [
      { title: 'Rodar no LangGraph Studio', description: 'Inicia servidor local com interface visual', command: 'langgraph dev' }
    ],
    installationSteps: [
      { title: 'Clonar e Iniciar Studio', description: 'Clone o repositório, configure `.env` e execute `langgraph dev`.' }
    ],
    supportedDistros: [{ name: 'Linux / macOS / Windows', command: 'langgraph dev' }],
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: true, cli: true },
    applicabilityMetrics: { enterpriseReady: 88, researchFocus: 98, personalUse: 86, edgeComputing: 25 }
  },
  {
    id: 'tongyi-deepresearch',
    position: 58,
    name: 'Tongyi DeepResearch (Alibaba)',
    focus: 'Agente open-source de pesquisa profunda da Alibaba NLP com loops ReAct/IterResearch, sandbox Python e suporte a modelos open-weights',
    advantages: [
      { tag: 'Modelo & Agentic Harness Open-Weights', explanation: 'Otimizado especificamente para pesquisa autônoma de longo horizonte com raciocínio iterativo.' },
      { tag: 'Execução de Ferramentas ReAct', explanation: 'Combina busca web, leitura de páginas extensas e código Python para verificação factual.' },
      { tag: 'Reprodutível em Infra Própria', explanation: 'Permite rodar modelos open-source (30B MoE) localmente via vLLM/SGLang sem depender de nuvem fechada.' }
    ],
    examples: 'Pesquisa científica, verificação avançada de fatos, síntese técnica multi-etapas offline/privada',
    detailedExamples: [
      { title: 'Pipeline ReAct Auto-Hospedado', description: 'Serve o modelo via vLLM e executa scripts de inferência para responder questões investigativas complexas.' }
    ],
    hardwareMin: '16 GB RAM (ou GPU 24GB+ para modelo local)',
    hardwareRec: '24–48 GB VRAM (vLLM / SGLang)',
    difficulty: 'Difícil',
    targetAudience: 'Pesquisadores de IA, Laboratórios e Times de Busca Avançada',
    subcategories: ['Deep Research', 'Open Weights', 'ReAct', 'vLLM'],
    repoUrl: 'https://github.com/Alibaba-NLP/DeepResearch',
    downloadUrl: 'https://github.com/Alibaba-NLP/DeepResearch/releases',
    docsUrl: 'https://github.com/Alibaba-NLP/DeepResearch#readme',
    installCommand: 'git clone https://github.com/Alibaba-NLP/DeepResearch.git && pip install -r requirements.txt',
    commands: [
      { title: 'Rodar Inferência', description: 'Executa o pipeline de pesquisa', command: 'bash inference/run_react_infer.sh' }
    ],
    installationSteps: [
      { title: 'Preparar Ambiente & vLLM', description: 'Suba os pesos via vLLM/SGLang ou configure endpoint OpenAI-compatible e execute os scripts de inferência.' }
    ],
    supportedDistros: [{ name: 'Linux (CUDA / Docker)', command: 'pip install -r requirements.txt' }],
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: false, cli: true },
    applicabilityMetrics: { enterpriseReady: 76, researchFocus: 99, personalUse: 72, edgeComputing: 15 }
  },
  {
    id: 'localagi',
    position: 59,
    name: 'LocalAGI (Mudler)',
    focus: 'Plataforma self-hosted completa para criar e rodar agentes autônomos persistentes 100% locais com memória, ações, triggers e UI web',
    advantages: [
      { tag: 'Agentes Persistentes 24/7', explanation: 'Agentes com memória própria, agendamento periódico, webhooks e conectores Discord/Slack/Telegram.' },
      { tag: 'Ecossistema LocalAI Nativo', explanation: 'Construído em Go para rodar leve em containers ao lado de LocalAI, Ollama ou llama.cpp.' },
      { tag: 'Zero Dependência Cloud', explanation: 'UI web self-hosted para gerenciar múltiplos agentes autônomos trabalhando em segundo plano.' }
    ],
    examples: 'Agentes de monitoramento contínuo no homelab, bots autônomos conectados a webhooks e automação pessoal',
    detailedExamples: [
      { title: 'Agente Monitor de Homelab', description: 'Agente autônomo verifica feeds/logs em intervalo agendado, resume anomalias e notifica no Telegram local.' }
    ],
    hardwareMin: '2 GB RAM / Docker (conecta a Ollama/LocalAI)',
    hardwareRec: '8 GB RAM + GPU local',
    difficulty: 'Fácil',
    targetAudience: 'Homelabers, Enthusiasts de LocalAI e Automação Privada',
    subcategories: ['Self-Hosted', 'Persistent Agents', 'Go', 'Local-First'],
    repoUrl: 'https://github.com/mudler/LocalAGI',
    downloadUrl: 'https://github.com/mudler/LocalAGI/releases',
    docsUrl: 'https://github.com/mudler/LocalAGI#readme',
    installCommand: 'docker run -p 3000:3000 ghcr.io/mudler/localagi:latest',
    commands: [
      { title: 'Subir Container LocalAGI', description: 'Inicia UI e runtime autônomo na porta 3000', command: 'docker compose up -d' }
    ],
    installationSteps: [
      { title: 'Subir Docker Compose', description: 'Configure a URL do seu servidor LocalAI/Ollama/llama.cpp no `.env` e suba via Docker Compose.' }
    ],
    supportedDistros: [{ name: 'Linux / Docker', command: 'docker compose up -d' }],
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: true, cli: true },
    applicabilityMetrics: { enterpriseReady: 76, researchFocus: 80, personalUse: 96, edgeComputing: 55 }
  },
  {
    id: 'superagi',
    position: 60,
    name: 'SuperAGI',
    focus: 'Framework open-source dev-first para provisionar, gerenciar, executar e monitorar múltiplos agentes autônomos concorrentes via GUI',
    advantages: [
      { tag: 'Gerenciamento Multi-Agente Visual', explanation: 'Interface completa para criar agentes, acompanhar telemetria de tokens e pausar execuções.' },
      { tag: 'Marketplace de Ferramentas', explanation: 'Conectores prontos para GitHub, Jira, Slack, Google Search, bancos vetoriais e e-mail.' },
      { tag: 'Memória Vetorial Integrada', explanation: 'Suporta Pinecone, Weaviate, Qdrant e Postgres para memória contínua entre execuções.' }
    ],
    examples: 'Orquestração centralizada de fluxos autônomos recorrentes de marketing, suporte e análise',
    detailedExamples: [
      { title: 'Frota de Agentes de Conteúdo', description: 'Múltiplos agentes concorrentes monitoram RSS/GitHub e geram rascunhos técnicos com auditoria no painel.' }
    ],
    hardwareMin: '8 GB RAM / Docker Compose (Postgres + Redis)',
    hardwareRec: '16 GB RAM',
    difficulty: 'Médio',
    targetAudience: 'Equipes de Produto, Automação Corporativa e Devs',
    subcategories: ['Agent Platform', 'Telemetry GUI', 'Vector Memory', 'Docker'],
    repoUrl: 'https://github.com/TransformerOptimus/SuperAGI',
    downloadUrl: 'https://github.com/TransformerOptimus/SuperAGI/releases',
    docsUrl: 'https://superagi.com/docs/',
    installCommand: 'git clone https://github.com/TransformerOptimus/SuperAGI.git && docker compose up --build',
    commands: [
      { title: 'Subir Stack SuperAGI', description: 'Sobe Postgres, Redis, Backend e UI', command: 'docker compose -f docker-compose.yaml up --build' }
    ],
    installationSteps: [
      { title: 'Clonar e Subir Docker', description: 'Configure `config.yaml` com seu provedor LLM e rode `docker compose up --build`.' }
    ],
    supportedDistros: [{ name: 'Linux / macOS / Windows (Docker)', command: 'docker compose up' }],
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: true, cli: true },
    applicabilityMetrics: { enterpriseReady: 82, researchFocus: 78, personalUse: 84, edgeComputing: 20 }
  },
  {
    id: 'open-interpreter',
    position: 61,
    name: 'Open Interpreter',
    focus: 'Agente local open-source que permite a LLMs executar Python, Bash, JavaScript e AppleScript diretamente no sistema operacional',
    advantages: [
      { tag: 'Code Interpreter Local Real', explanation: 'Manipula arquivos, edita vídeos com FFmpeg, analisa CSVs gigantes e automatiza seu PC sem limites de nuvem.' },
      { tag: 'Modo OS / Computer-Use', explanation: 'Com `--os`, enxerga a tela, move mouse e controla apps visuais via teclado.' },
      { tag: 'Compatível com Modelos Locais', explanation: 'Funciona nativamente com Ollama, llama.cpp e LM Studio (`interpreter --local`).' }
    ],
    examples: 'Automação local de desktop, análise instantânea de datasets locais, manipulação em lote de arquivos',
    detailedExamples: [
      { title: 'Análise de CSV + Gráficos Offline', description: 'Execute `interpreter --local` e peça para limpar uma planilha de 500MB e gerar gráficos PNG na pasta local.' }
    ],
    hardwareMin: 'Python 3.10+ / 2 GB RAM',
    hardwareRec: '8–16 GB RAM',
    difficulty: 'Fácil',
    targetAudience: 'Analistas de Dados, Power Users e Desenvolvedores',
    subcategories: ['Local Execution', 'OS Mode', 'Code Interpreter', 'CLI'],
    repoUrl: 'https://github.com/OpenInterpreter/open-interpreter',
    downloadUrl: 'https://github.com/OpenInterpreter/open-interpreter/releases',
    docsUrl: 'https://docs.openinterpreter.com/',
    installCommand: 'pip install open-interpreter',
    commands: [
      { title: 'Iniciar com Modelo Local', description: 'Usa Ollama/LM Studio automaticamente', command: 'interpreter --local' },
      { title: 'Modo Controle de Tela', description: 'Ativa visão + mouse/teclado', command: 'interpreter --os' }
    ],
    installationSteps: [
      { title: 'Instalar via pip', description: 'Execute `pip install open-interpreter` e inicie com `interpreter` ou `interpreter --local`.' }
    ],
    supportedDistros: [{ name: 'Linux / macOS / Windows', command: 'pip install open-interpreter' }],
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: false, cli: true },
    applicabilityMetrics: { enterpriseReady: 65, researchFocus: 85, personalUse: 98, edgeComputing: 55 }
  },
  {
    id: 'self-operating-computer',
    position: 62,
    name: 'Self-Operating Computer',
    focus: 'Framework open-source que permite a modelos multimodais ver a tela e operar mouse e teclado de forma autônoma em qualquer desktop',
    advantages: [
      { tag: 'Visão Direta da Tela', explanation: 'Opera qualquer aplicação visual (navegador, planilhas, terminal) usando apenas capturas de tela e coordenadas.' },
      { tag: 'Multi-Provedor Multimodal', explanation: 'Suporta modelos de visão comerciais e locais (Ollama LLaVA / Qwen-VL).' },
      { tag: 'Leve e Extensível', explanation: 'Base em Python enxuta ideal para experimentar agentes GUI e automação visual.' }
    ],
    examples: 'Automação de softwares legados sem API, testes visuais de desktop e protótipos de computer-use',
    detailedExamples: [
      { title: 'Operação Autônoma Multi-App', description: 'Lê informação do navegador, abre editor de texto local e preenche relatório automaticamente.' }
    ],
    hardwareMin: 'Python 3.10+ / 4 GB RAM',
    hardwareRec: '8 GB RAM + API/Modelo VLM',
    difficulty: 'Fácil',
    targetAudience: 'Pesquisadores de Computer-Use e Desenvolvedores de Automação',
    subcategories: ['Computer-Use', 'VLM', 'GUI Automation', 'Desktop'],
    repoUrl: 'https://github.com/OthersideAI/self-operating-computer',
    downloadUrl: 'https://github.com/OthersideAI/self-operating-computer/releases',
    docsUrl: 'https://github.com/OthersideAI/self-operating-computer#readme',
    installCommand: 'pip install self-operating-computer',
    commands: [
      { title: 'Iniciar Agente Visual', description: 'Abre prompt para comandar a tela', command: 'operate' }
    ],
    installationSteps: [
      { title: 'Instalar & Conceder Permissões', description: 'Instale via `pip install self-operating-computer`, conceda permissão de gravação de tela/acessibilidade e rode `operate`.' }
    ],
    supportedDistros: [{ name: 'macOS / Windows / Linux X11', command: 'pip install self-operating-computer' }],
    deployMethods: { dragNDrop: false, autoDeploy: false, ftp: false, upload: false, cli: true },
    applicabilityMetrics: { enterpriseReady: 55, researchFocus: 88, personalUse: 90, edgeComputing: 35 }
  },
  {
    id: 'swe-agent',
    position: 63,
    name: 'SWE-agent (Princeton NLP)',
    focus: 'Agente autônomo de engenharia de software projetado com Agent-Computer Interface (ACI) para resolver issues reais do GitHub em sandbox Docker',
    advantages: [
      { tag: 'Referência no SWE-bench', explanation: 'Desenvolvido em Princeton com ferramentas ACI sob medida para navegar, editar com linter e validar patches.' },
      { tag: 'Mini-SWE-Agent Ultraleve', explanation: 'Inclui modo minimalista sem dependências complexas para rodar testes e patches rapidamente.' },
      { tag: 'Execução 100% Sandbox', explanation: 'Cada issue roda isolada em container Docker garantindo reprodutibilidade total.' }
    ],
    examples: 'Correção autônoma de bugs em issues GitHub, geração de patches com testes e benchmarks acadêmicos',
    detailedExamples: [
      { title: 'Resolver Issue GitHub Automaticamente', description: 'Passe a URL de uma issue para o SWE-agent clonar o repo no Docker, reproduzir o bug e abrir PR com o fix.' }
    ],
    hardwareMin: 'Docker / Python 3.10+ / 8 GB RAM',
    hardwareRec: '16 GB RAM',
    difficulty: 'Médio',
    targetAudience: 'Engenheiros de Software, Times de QA e Pesquisadores de IA',
    subcategories: ['SWE-bench', 'Bug Fixing', 'Docker Sandbox', 'Princeton'],
    repoUrl: 'https://github.com/princeton-nlp/SWE-agent',
    downloadUrl: 'https://github.com/princeton-nlp/SWE-agent/releases',
    docsUrl: 'https://swe-agent.com/',
    installCommand: 'pip install sweagent',
    commands: [
      { title: 'Rodar em Issue GitHub', description: 'Executa correção autônoma em container', command: 'sweagent run --agent.model.name=claude-sonnet-4-20250514 --env.repo.github_url=REPO --problem_statement.github_url=ISSUE' }
    ],
    installationSteps: [
      { title: 'Instalar com Docker Ativo', description: 'Instale `pip install sweagent` com Docker rodando e execute `sweagent run` contra o repositório.' }
    ],
    supportedDistros: [{ name: 'Linux / macOS (Docker)', command: 'pip install sweagent' }],
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: false, cli: true },
    applicabilityMetrics: { enterpriseReady: 82, researchFocus: 99, personalUse: 80, edgeComputing: 20 }
  },
  {
    id: 'plandex',
    position: 64,
    name: 'Plandex',
    focus: 'Agente autônomo de terminal em Go para grandes repositórios, com planejamento multi-etapas, sandbox de diffs e controle estrito de contexto',
    advantages: [
      { tag: 'Contexto Gigante & Tree-Sitter', explanation: 'Indexa bases de código enormes usando mapa AST com Tree-Sitter sem estourar a janela de tokens.' },
      { tag: 'Sandbox Acumulativo de Mudanças', explanation: 'Gera mudanças em área isolada para você revisar, ajustar e aplicar somente quando aprovar.' },
      { tag: 'Rollback & Versionamento de Planos', explanation: 'Cada passo do plano possui histórico revertível independente do Git.' }
    ],
    examples: 'Refatorações arquiteturais amplas, migração de bibliotecas entre dezenas de arquivos, features completas via CLI',
    detailedExamples: [
      { title: 'Migração Multi-Arquivo Supervisionada', description: 'Carregue 40 arquivos no contexto do Plandex, deixe ele planejar e aplicar diffs revisáveis em fila.' }
    ],
    hardwareMin: 'CLI Binário Go (< 50 MB RAM)',
    hardwareRec: 'Docker (para servidor local self-hosted)',
    difficulty: 'Fácil',
    targetAudience: 'Desenvolvedores Sêniores e Times com Monorepos Grandes',
    subcategories: ['Large Codebase', 'CLI Agent', 'Go', 'Diff Sandbox'],
    repoUrl: 'https://github.com/plandex-ai/plandex',
    downloadUrl: 'https://github.com/plandex-ai/plandex/releases',
    docsUrl: 'https://docs.plandex.ai/',
    installCommand: 'curl -sL https://plandex.ai/install.sh | bash',
    commands: [
      { title: 'Iniciar Plano', description: 'Abre REPL interativo do Plandex', command: 'plandex' },
      { title: 'Carregar Diretório', description: 'Adiciona arquivos ao contexto', command: 'plandex load src/ -r' }
    ],
    installationSteps: [
      { title: 'Instalar Binário CLI', description: 'Instale via script oficial ou Docker self-hosted e rode `plandex` dentro do seu repo Git.' }
    ],
    supportedDistros: [{ name: 'Linux / macOS / WSL / Docker', command: 'curl -sL https://plandex.ai/install.sh | bash' }],
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: false, cli: true },
    applicabilityMetrics: { enterpriseReady: 88, researchFocus: 70, personalUse: 94, edgeComputing: 80 }
  },
  {
    id: 'agent-s',
    position: 65,
    name: 'Agent S (OSWorld / Simular)',
    focus: 'Framework autônomo de Computer-Use hierárquico com planejamento guiado por experiência e grounding multimodal para operar desktops completos',
    advantages: [
      { tag: 'Memória Experiencial de Interface', explanation: 'Aprende fluxos de aplicativos desktop a partir de execuções anteriores e conhecimento web.' },
      { tag: 'Arquitetura Manager + Worker', explanation: 'Separa planejamento hierárquico de alto nível da execução precisa de cliques/teclas (ACI).' },
      { tag: 'Compatível com macOS, Linux & Windows', explanation: 'SDK `gui-agents` pronto para usar com VLMs e modelos de grounding dedicados.' }
    ],
    examples: 'Automação complexa entre múltiplos aplicativos desktop, benchmarking OSWorld, agentes assistivos',
    detailedExamples: [
      { title: 'Fluxo Multi-App OSWorld', description: 'Executa tarefa combinando navegador, LibreOffice Calc e terminal Linux de forma autônoma.' }
    ],
    hardwareMin: 'Python 3.10+ / 8 GB RAM',
    hardwareRec: '16 GB RAM + Endpoint VLM/Grounding',
    difficulty: 'Médio',
    targetAudience: 'Pesquisadores de Computer-Use e Times de Automação GUI',
    subcategories: ['OSWorld', 'Computer-Use', 'Hierarchical Planning', 'GUI'],
    repoUrl: 'https://github.com/simular-ai/Agent-S',
    downloadUrl: 'https://github.com/simular-ai/Agent-S/releases',
    docsUrl: 'https://github.com/simular-ai/Agent-S#readme',
    installCommand: 'pip install gui-agents',
    commands: [
      { title: 'Executar Agent S', description: 'Inicia agente de desktop com modelo configurado', command: 'agent_s --provider openai --model gpt-4o' }
    ],
    installationSteps: [
      { title: 'Instalar `gui-agents`', description: 'Execute `pip install gui-agents` e configure o modelo principal e o modelo de grounding visual.' }
    ],
    supportedDistros: [{ name: 'Linux / macOS / Windows', command: 'pip install gui-agents' }],
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: false, cli: true },
    applicabilityMetrics: { enterpriseReady: 74, researchFocus: 97, personalUse: 82, edgeComputing: 20 }
  },
  {
    id: 'microsoft-ufo',
    position: 66,
    name: 'Microsoft UFO² (AgentOS)',
    focus: 'Sistema agêntico da Microsoft para Windows OS com arquitetura dual-agent (HostAgent + AppAgents) combinando APIs nativas UIA e visão GUI',
    advantages: [
      { tag: 'Híbrido GUI + API (Windows UIA)', explanation: 'Muito mais rápido e confiável que cliques cegos por usar a árvore nativa de acessibilidade do Windows.' },
      { tag: 'Picture-in-Picture Sandbox', explanation: 'Permite executar o agente em área de trabalho isolada no Windows sem travar o mouse do usuário.' },
      { tag: 'Orquestração Cross-Device (UFO³)', explanation: 'Suporte a grafos de tarefas distribuídos entre múltiplos nós.' }
    ],
    examples: 'Automação RPA inteligente para Excel, Word, PowerPoint, Outlook e apps corporativos Windows',
    detailedExamples: [
      { title: 'Automação Office + ERP Windows', description: 'AppAgents dedicados leem relatórios no Excel e preenchem sistemas corporativos sem scripts frágeis.' }
    ],
    hardwareMin: 'Windows 10/11 / Python 3.10+',
    hardwareRec: '16 GB RAM / Windows 11',
    difficulty: 'Médio',
    targetAudience: 'Empresas Windows-First, Times de RPA e Pesquisadores',
    subcategories: ['Windows AgentOS', 'UIA + GUI', 'Microsoft', 'RPA'],
    repoUrl: 'https://github.com/microsoft/UFO',
    downloadUrl: 'https://github.com/microsoft/UFO/releases',
    docsUrl: 'https://microsoft.github.io/UFO/',
    installCommand: 'git clone https://github.com/microsoft/UFO.git && pip install -r requirements.txt',
    commands: [
      { title: 'Iniciar UFO', description: 'Executa o agente interativo no Windows', command: 'python -m ufo --task "Seu objetivo"' }
    ],
    installationSteps: [
      { title: 'Configurar Chaves & Executar', description: 'Clone `microsoft/UFO` no Windows, configure `config.yaml` e execute `python -m ufo`.' }
    ],
    supportedDistros: [{ name: 'Windows 10 / 11', command: 'python -m ufo' }],
    deployMethods: { dragNDrop: false, autoDeploy: false, ftp: false, upload: false, cli: true },
    applicabilityMetrics: { enterpriseReady: 88, researchFocus: 95, personalUse: 80, edgeComputing: 20 }
  },
  {
    id: 'trycua',
    position: 67,
    name: 'Cua (trycua)',
    focus: 'Infraestrutura open-source completa (VMs macOS/Linux em sandbox, SDK `cua-agent` e servidor MCP) para construir e rodar Computer-Use Agents',
    advantages: [
      { tag: 'Sandboxes Desktop Isolados', explanation: 'Roda VMs leves de macOS (Lume/Apple Silicon) e containers Linux desktop isolados para agentes.' },
      { tag: 'SDK Universal & MCP Server', explanation: 'Separa claramente o driver de computador (`cua-computer`) do raciocínio de qualquer modelo/framework.' },
      { tag: 'Avaliação HUD/OSWorld', explanation: 'Pronto para benchmarks de computer-use e automação segura em produção.' }
    ],
    examples: 'Fábrica de sandboxes seguros para agentes operarem navegadores e apps desktop sem risco ao host',
    detailedExamples: [
      { title: 'Agente em Container Linux Isolado', description: 'Sobe container desktop com VNC web e conecta via `cua-agent` usando Claude, OpenAI ou Qwen-VL.' }
    ],
    hardwareMin: '8 GB RAM / Docker ou macOS Apple Silicon',
    hardwareRec: '16–32 GB RAM',
    difficulty: 'Médio',
    targetAudience: 'Engenheiros de Infraestrutura Agêntica e Plataformas CUA',
    subcategories: ['CUA Infrastructure', 'VM Sandbox', 'MCP Server', 'Computer-Use'],
    repoUrl: 'https://github.com/trycua/cua',
    downloadUrl: 'https://github.com/trycua/cua/releases',
    docsUrl: 'https://docs.trycua.com/',
    installCommand: 'pip install cua-agent cua-computer',
    commands: [
      { title: 'Instalar SDKs Cua', description: 'Instala runtime do agente e driver de computador', command: 'pip install cua-agent cua-computer' }
    ],
    installationSteps: [
      { title: 'Subir Sandbox & SDK', description: 'Instale `cua-computer` e `cua-agent`, conecte a um container Docker Linux ou VM Lume no macOS.' }
    ],
    supportedDistros: [{ name: 'macOS Apple Silicon / Linux Docker', command: 'pip install cua-agent cua-computer' }],
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: false, cli: true },
    applicabilityMetrics: { enterpriseReady: 90, researchFocus: 92, personalUse: 85, edgeComputing: 30 }
  },
  {
    id: 'omniparser',
    position: 68,
    name: 'Microsoft OmniParser v2',
    focus: 'Motor de grounding visual open-source que converte qualquer screenshot de tela em elementos clicáveis estruturados (bounding boxes + descrições) para agentes',
    advantages: [
      { tag: 'Precisão Cirúrgica de Cliques', explanation: 'Transforma telas complexas em mapas estruturados de ícones e botões, multiplicando a taxa de acerto de qualquer LLM.' },
      { tag: 'Agnóstico a Sistema Operacional', explanation: 'Funciona em Windows, macOS, Linux, apps web e emuladores mobile usando apenas visão.' },
      { tag: 'Leve para Rodar Localmente', explanation: 'Modelos compactos de detecção + captioning rodam rápido em GPU local como microserviço.' }
    ],
    examples: 'Camada de visão computacional acoplada a agentes CUA, RPA inteligente e testes UI automatizados',
    detailedExamples: [
      { title: 'Microserviço de Grounding UI', description: 'Recebe screenshot via API REST e devolve coordenadas exatas + legenda semântica de cada botão na tela.' }
    ],
    hardwareMin: 'Python 3.12 / 8 GB RAM / GPU 6GB+ recomendada',
    hardwareRec: 'GPU 8–12 GB VRAM',
    difficulty: 'Médio',
    targetAudience: 'Construtores de Agentes GUI, QA Automation e Pesquisadores VLM',
    subcategories: ['UI Grounding', 'Vision Parser', 'Computer-Use', 'Microsoft'],
    repoUrl: 'https://github.com/microsoft/OmniParser',
    downloadUrl: 'https://github.com/microsoft/OmniParser/releases',
    docsUrl: 'https://microsoft.github.io/OmniParser/',
    installCommand: 'git clone https://github.com/microsoft/OmniParser.git && pip install -r requirements.txt',
    commands: [
      { title: 'Iniciar Demo Gradio', description: 'Abre interface de teste visual do OmniParser v2', command: 'python gradio_demo.py' }
    ],
    installationSteps: [
      { title: 'Baixar Pesos & Rodar', description: 'Clone `microsoft/OmniParser`, baixe os pesos v2 do Hugging Face e suba a API ou demo Gradio.' }
    ],
    supportedDistros: [{ name: 'Linux / Windows (PyTorch CUDA)', command: 'python gradio_demo.py' }],
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: true, cli: true },
    applicabilityMetrics: { enterpriseReady: 84, researchFocus: 96, personalUse: 80, edgeComputing: 30 }
  },
  {
    id: 'brahma-ai-evo',
    position: 69,
    name: 'Brahma AI Evo',
    focus: 'Assistente pessoal desktop open-source estilo JARVIS com UI PyQt6/Electron, visão computacional screen-aware, voz bidirecional e integração MCP',
    advantages: [
      { tag: 'Interface Multimodal Screen-Aware', explanation: 'Enxerga o conteúdo da tela e combina automação de desktop com interface gráfica dedicada.' },
      { tag: 'Voz Bidirecional + MCP', explanation: 'Suporta comandos por voz em tempo real e extensibilidade via Model Context Protocol.' },
      { tag: 'Execução Local First', explanation: 'Projetado para operar diretamente no computador do usuário sem depender exclusivamente da nuvem.' }
    ],
    examples: 'Copiloto pessoal de desktop, automação assistida por voz e tela, integração local com ferramentas MCP',
    detailedExamples: [
      { title: 'Assistente Desktop JARVIS com MCP', description: 'Execute o app PyQt6/Electron localmente para interagir por voz ou chat enquanto o agente lê contexto da tela e aciona servidores MCP.' }
    ],
    hardwareMin: '8 GB RAM / 4 vCPU / 10 GB SSD',
    hardwareRec: '16 GB RAM / GPU 8GB+ VRAM / 25 GB NVMe',
    difficulty: 'Médio',
    targetAudience: 'Entusiastas de IA Local, Power Users Windows/Linux e Makers',
    audiences: [
      { title: 'Entusiastas de Assistentes Estilo JARVIS', description: 'Interface PyQt6/Electron com voz bidirecional e leitura contextual da tela.' },
      { title: 'Usuários MCP & IA Local', description: 'Conecta servidores MCP e modelos locais diretamente no desktop.' }
    ],
    subcategories: ['Desktop UI', 'JARVIS', 'Voz & Visão', 'MCP'],
    repoUrl: 'https://github.com/titechprabhasolutions/Brahma-Ai-Evo',
    downloadUrl: 'https://github.com/titechprabhasolutions/Brahma-Ai-Evo/releases',
    docsUrl: 'https://github.com/titechprabhasolutions/Brahma-Ai-Evo#readme',
    installCommand: 'git clone https://github.com/titechprabhasolutions/Brahma-Ai-Evo.git',
    commands: [
      { title: 'Clonar Repositório', description: 'Baixa o código-fonte do Brahma AI Evo', command: 'git clone https://github.com/titechprabhasolutions/Brahma-Ai-Evo.git' }
    ],
    supportedStacks: [
      { name: 'PyQt6 / Electron + Python', description: 'Interface desktop multiplataforma com captura de tela e áudio.' },
      { name: 'Model Context Protocol (MCP) + Voz Bidirecional', description: 'Execução local de ferramentas via servidores MCP e pipeline STT/TTS.' }
    ],
    installationSteps: [
      { title: 'Clonar e Configurar Ambiente', description: 'Clone o repositório oficial e instale as dependências Python/Electron descritas no README.', command: 'git clone https://github.com/titechprabhasolutions/Brahma-Ai-Evo.git' }
    ],
    supportedDistros: [{ name: 'Windows / Linux Desktop', command: 'git clone https://github.com/titechprabhasolutions/Brahma-Ai-Evo.git' }],
    deployMethods: { dragNDrop: false, autoDeploy: false, ftp: false, upload: false, cli: true },
    metrics: { tokensPerSec: 'Conforme motor LLM/visão local', vramUsage: 'Leve a moderado (com VLM local)', latency: 'Baixa', efficiency: 'Boa integração desktop', scores: { 'JARVIS UX': 9, 'MCP': 8, 'Local-First': 9 } },
    applicabilityMetrics: { enterpriseReady: 55, researchFocus: 80, personalUse: 95, edgeComputing: 75 },
    implementationGuide: 'Configure seu provedor local (Ollama/LM Studio) e registre os servidores MCP desejados antes de ativar a escuta contínua por voz.'
  },
  {
    id: 'locally-uncensored',
    position: 70,
    name: 'Locally Uncensored',
    focus: 'Estúdio desktop all-in-one 100% offline (Windows e Linux) sem Docker ou terminal, reunindo LLMs locais, geração de imagem/vídeo e agentes de código',
    advantages: [
      { tag: 'Zero Docker & Zero Terminal', explanation: 'Instalador desktop unificado voltado a rodar modelos sem censura e ferramentas criativas fora da caixa.' },
      { tag: 'Multi-Modalidade Local', explanation: 'Centraliza chat com LLMs GGUF, geração de imagens/vídeo e coding agents em uma única UI.' },
      { tag: 'Privacidade Absoluta', explanation: 'Sem telemetria, sem chaves de nuvem obrigatórias e operação totalmente desconectada.' }
    ],
    examples: 'Estação pessoal offline com modelos sem censura, geração multimodal local e suporte a código',
    detailedExamples: [
      { title: 'Workspace Offline Unificado', description: 'Instale o pacote desktop, selecione modelos GGUF locais e alterne entre chat, imagem e agentes sem configurar containers.' }
    ],
    hardwareMin: '16 GB RAM / 4 vCPU / 30 GB SSD',
    hardwareRec: '32 GB RAM / GPU 12–24GB VRAM / 80 GB NVMe',
    difficulty: 'Muito fácil',
    targetAudience: 'Criadores, Entusiastas de IA Offline e Usuários de Privacidade',
    audiences: [
      { title: 'Criadores Sem Terminal ou Docker', description: 'Experiência plug-and-play para modelos GGUF, geração visual e assistentes de código.' },
      { title: 'Usuários de Privacidade Absoluta', description: 'Operação air-gapped 100% desconectada sem telemetria.' }
    ],
    subcategories: ['Desktop UI', 'Offline-First', 'Sem Censura', 'All-in-One'],
    repoUrl: 'https://github.com/PurpleDoubleD/locally-uncensored',
    downloadUrl: 'https://github.com/PurpleDoubleD/locally-uncensored/releases',
    docsUrl: 'https://github.com/PurpleDoubleD/locally-uncensored#readme',
    installCommand: 'git clone https://github.com/PurpleDoubleD/locally-uncensored.git',
    commands: [
      { title: 'Clonar Projeto', description: 'Obtém o estúdio desktop Locally Uncensored', command: 'git clone https://github.com/PurpleDoubleD/locally-uncensored.git' }
    ],
    supportedStacks: [
      { name: 'GGUF / llama.cpp Local Engine', description: 'Inferência offline de modelos abertos e sem recusa sem Docker.' },
      { name: 'Geração Imagem/Vídeo + Coding Studio', description: 'Módulos criativos e de código unificados na mesma janela desktop.' }
    ],
    installationSteps: [
      { title: 'Baixar Release Desktop', description: 'Baixe o instalador em Releases no GitHub ou execute a partir do repositório.', command: 'git clone https://github.com/PurpleDoubleD/locally-uncensored.git' }
    ],
    supportedDistros: [{ name: 'Windows / Linux', command: 'git clone https://github.com/PurpleDoubleD/locally-uncensored.git' }],
    deployMethods: { dragNDrop: true, autoDeploy: false, ftp: false, upload: true, cli: false },
    metrics: { tokensPerSec: 'Nativo via GGUF/GPU local', vramUsage: '8–24 GB conforme modelo', latency: 'Baixa (local)', efficiency: 'Setup em minutos sem Docker', scores: { 'Facilidade': 10, 'Privacidade': 10, 'Offline-First': 10 } },
    applicabilityMetrics: { enterpriseReady: 45, researchFocus: 70, personalUse: 100, edgeComputing: 80 },
    implementationGuide: 'Baixe o instalador pré-compilado na aba Releases para Windows ou Linux e aponte sua pasta de modelos GGUF locais.'
  },
  {
    id: 'nod-agent',
    position: 71,
    name: 'Nod (by n8n)',
    focus: 'Agente pessoal open-source da n8n que combina agent harness + Agent Browser dentro de sandbox Docker isolado com aprovações explícitas de segurança',
    advantages: [
      { tag: 'Human-in-the-Loop Nativo', explanation: 'Solicita confirmação explícita do usuário antes de executar ações sensíveis em e-mails, sistema ou navegador.' },
      { tag: 'Sandbox Docker + Browser', explanation: 'Empacota execução de agente e navegação web controlada em container isolado para mitigar riscos.' },
      { tag: 'Integração Ecossistema n8n', explanation: 'Conecta tarefas pessoais cotidianas diretamente a workflows self-hosted.' }
    ],
    examples: 'Assistente pessoal de e-mail e navegador, automação segura de rotinas recorrentes com aprovação humana',
    detailedExamples: [
      { title: 'Agente Pessoal Isolado com Aprovação', description: 'Rode o Nod em container Docker para triar tarefas web e workflows solicitando confirmação antes de enviar ou alterar dados.' }
    ],
    hardwareMin: '4 GB RAM / 2 vCPU / 10 GB SSD',
    hardwareRec: '8 GB RAM / 4 vCPU / 20 GB NVMe',
    difficulty: 'Fácil',
    targetAudience: 'Usuários n8n, Profissionais de Produtividade e Entusiastas Self-Hosted',
    audiences: [
      { title: 'Usuários n8n & Automação Self-Hosted', description: 'Estende fluxos n8n com um agente pessoal seguro e navegador embutido.' },
      { title: 'Equipes Preocupadas com Segurança Agêntica', description: 'Sandbox Docker + confirmação humana explícita evitam ações destrutivas.' }
    ],
    subcategories: ['Personal Agent', 'n8n', 'Sandbox Docker', 'Browser'],
    repoUrl: 'https://github.com/n8n-io/nod',
    downloadUrl: 'https://github.com/n8n-io/nod/releases',
    docsUrl: 'https://github.com/n8n-io/nod#readme',
    installCommand: 'git clone https://github.com/n8n-io/nod.git',
    commands: [
      { title: 'Clonar Nod', description: 'Baixa o repositório oficial do Nod (n8n)', command: 'git clone https://github.com/n8n-io/nod.git' }
    ],
    supportedStacks: [
      { name: 'Node.js 20+ + Docker Sandbox + Agent Browser', description: 'Execução isolada de navegação e ferramentas do agente.' },
      { name: 'Integrações n8n + Human-in-the-Loop', description: 'Gatilhos de aprovação humana antes de ações externas.' }
    ],
    installationSteps: [
      { title: 'Configurar Container & Provedor', description: 'Clone `n8n-io/nod`, configure suas credenciais de modelo e suba a sandbox Docker.', command: 'git clone https://github.com/n8n-io/nod.git' }
    ],
    supportedDistros: [{ name: 'Docker (Linux / macOS / Windows)', command: 'git clone https://github.com/n8n-io/nod.git' }],
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: false, cli: true },
    metrics: { tokensPerSec: 'Via API ou LLM local', vramUsage: 'Nulo no container Nod', latency: 'Baixa', efficiency: 'Alto controle de segurança', scores: { 'Segurança': 10, 'Automação': 9, 'Self-Hosted': 9 } },
    applicabilityMetrics: { enterpriseReady: 78, researchFocus: 75, personalUse: 98, edgeComputing: 65 },
    implementationGuide: 'Mantenha as políticas de aprovação humana habilitadas para envio de e-mails e requisições HTTP com escrita antes de conectar contas reais.'
  },
  {
    id: 'elizaos',
    position: 72,
    name: 'ElizaOS',
    focus: 'Sistema Operacional Agêntico (Agentic OS) open-source em TypeScript com Web UI, memória persistente e conectores para Discord, Telegram e X',
    advantages: [
      { tag: 'Agentic OS Multi-Canal', explanation: 'Gerencia múltiplos personagens/agentes com painéis web, memória vetorial e clientes integrados.' },
      { tag: 'Arquitetura de Plugins Rica', explanation: 'Centenas de plugins comunitários para busca, voz, automação web, RAG e serviços externos.' },
      { tag: 'Suporte a Modelos Locais', explanation: 'Funciona com Ollama, llama.cpp, OpenAI, Anthropic e provedores open-router.' }
    ],
    examples: 'Agentes sociais 24/7 em Discord/Telegram, comunidades automatizadas, assistentes multi-canal com memória',
    detailedExamples: [
      { title: 'Orquestrador de Agentes Omnichannel', description: 'Defina arquivos `character.json`, conecte plugins de canais e acompanhe sessões e memória pelo dashboard web do ElizaOS.' }
    ],
    hardwareMin: '4 GB RAM / 2 vCPU / 10 GB SSD',
    hardwareRec: '8 GB RAM / 4 vCPU / 20 GB NVMe',
    difficulty: 'Médio',
    targetAudience: 'Desenvolvedores TypeScript, Construtoras de Comunidades e Times de Produto',
    audiences: [
      { title: 'Desenvolvedores TypeScript / Bun', description: 'Ecossistema modular de plugins, ações, avaliadores e memória vetorial.' },
      { title: 'Operadores de Comunidades & Canais 24/7', description: 'Conecta o mesmo agente ao Discord, Telegram, X e Web UI simultaneamente.' }
    ],
    subcategories: ['Agentic OS', 'TypeScript', 'Multi-Channel', 'Web UI'],
    repoUrl: 'https://github.com/elizaOS/eliza',
    downloadUrl: 'https://github.com/elizaOS/eliza/releases',
    docsUrl: 'https://eliza.how/',
    installCommand: 'bunx elizaos create meu-agente',
    commands: [
      { title: 'Criar Projeto ElizaOS', description: 'Inicializa novo workspace de agente ElizaOS', command: 'bunx elizaos create meu-agente' },
      { title: 'Iniciar Agente & UI', description: 'Sobe o runtime e interface web local', command: 'elizaos start' }
    ],
    supportedStacks: [
      { name: 'TypeScript + Bun / Node.js 22+ + Web Dashboard', description: 'Runtime rápido com suporte a múltiplos personagens e salas.' },
      { name: 'PostgreSQL/pgvector + PGLite + Ollama / llama.cpp', description: 'Memória persistente embarcada ou escalável em Postgres.' }
    ],
    installationSteps: [
      { title: 'Instalar CLI & Criar Projeto', description: 'Use Bun ou npm para criar o projeto e iniciar o dashboard web.', command: 'bunx elizaos create meu-agente && elizaos start' }
    ],
    supportedDistros: [{ name: 'Linux / macOS / Windows (Bun/Node)', command: 'bunx elizaos create meu-agente' }],
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: true, cli: true },
    metrics: { tokensPerSec: 'Assíncrono multi-canal', vramUsage: 'Nulo no runtime TS', latency: 'Baixa', efficiency: 'Excelente arquitetura de plugins', scores: { 'Plugins': 10, 'Omnichannel': 10, 'Extensibilidade': 9 } },
    applicabilityMetrics: { enterpriseReady: 84, researchFocus: 85, personalUse: 92, edgeComputing: 70 },
    implementationGuide: 'Comece com PGLite embutido em desenvolvimento local (`elizaos start`) e migre para PostgreSQL + pgvector ao publicar 24/7.'
  },
  {
    id: 'laminar-lmnr',
    position: 73,
    name: 'Laminar (lmnr)',
    focus: 'Plataforma open-source de observabilidade, tracing visual e avaliações (evals) construída especificamente para agentes IA e Browser Agents',
    advantages: [
      { tag: 'Tracing em 1 Linha de Código', explanation: 'Instrumenta Browser-Use, Stagehand, LangChain, Vercel AI SDK e chamadas OpenAI/Anthropic via OpenTelemetry.' },
      { tag: 'Gravação de Sessão de Browser', explanation: 'Sincroniza traces de LLM com replay visual de navegador para depurar onde o agente clicou errado.' },
      { tag: 'Self-Hosted via Docker', explanation: 'Arquitetura rápida em Rust + ClickHouse + Postgres pronta para rodar na sua infraestrutura.' }
    ],
    examples: 'Depuração visual de agentes Browser-Use, pipelines contínuos de avaliação (evals) e controle de latência/custo',
    detailedExamples: [
      { title: 'Observabilidade + Replay de Browser Agent', description: 'Conecte o SDK `lmnr` ao seu agente Browser-Use e inspecione cada ação DOM, screenshot e custo no painel self-hosted.' }
    ],
    hardwareMin: '4 GB RAM / 2 vCPU / 20 GB SSD',
    hardwareRec: '16 GB RAM / 4 vCPU / 50 GB NVMe',
    difficulty: 'Fácil',
    targetAudience: 'Engenheiros de IA, Times de QA Agêntico e MLOps',
    audiences: [
      { title: 'Times Rodando Browser Agents & Computer-Use', description: 'Sincroniza vídeo/DOM da sessão do navegador diretamente com cada chamada LLM.' },
      { title: 'Engenheiros de Evals & Observabilidade Self-Hosted', description: 'Backend em Rust + ClickHouse garante alta ingestão de traces sem vendor lock-in.' }
    ],
    subcategories: ['Observabilidade', 'Tracing UI', 'Evals', 'Browser Replay'],
    repoUrl: 'https://github.com/lmnr-ai/lmnr',
    downloadUrl: 'https://github.com/lmnr-ai/lmnr/releases',
    docsUrl: 'https://docs.lmnr.ai/',
    installCommand: 'git clone https://github.com/lmnr-ai/lmnr.git && cd lmnr && docker compose up -d',
    commands: [
      { title: 'Subir Laminar Self-Hosted', description: 'Inicia dashboard, backend Rust e ClickHouse via Docker', command: 'docker compose up -d' }
    ],
    supportedStacks: [
      { name: 'Rust + ClickHouse + PostgreSQL + OpenTelemetry', description: 'Pipeline de alta performance para tracing e datasets de avaliação.' },
      { name: 'SDKs Python/TS + Browser-Use / Stagehand Replay', description: 'Instrumentação em 1 linha com captura visual de sessão.' }
    ],
    installationSteps: [
      { title: 'Subir Docker & Instalar SDK', description: 'Suba `lmnr-ai/lmnr` com Docker Compose e adicione `pip install lmnr` ou `npm i @lmnr-ai/lmnr`.', command: 'docker compose up -d' }
    ],
    supportedDistros: [{ name: 'Docker (Linux / macOS)', command: 'docker compose up -d' }],
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: false, cli: true },
    metrics: { tokensPerSec: 'Zero impacto no fluxo (OTel async)', vramUsage: 'Nulo', latency: 'Ingestão sub-10ms', efficiency: 'Motor Rust + ClickHouse', scores: { 'Tracing': 10, 'Browser Replay': 10, 'Self-Hosted': 9 } },
    applicabilityMetrics: { enterpriseReady: 92, researchFocus: 88, personalUse: 82, edgeComputing: 55 },
    implementationGuide: 'Chame `Laminar.initialize()` no início do seu script Python/TS para capturar automaticamente traces do Browser-Use, Stagehand e LiteLLM.'
  },
  {
    id: 'lumina-agent',
    position: 74,
    name: 'Lumina Desktop Agent',
    focus: 'Aplicativo desktop e agentic harness open-source otimizado para inferência local em hardware doméstico com memória persistente de longo prazo',
    advantages: [
      { tag: 'Otimizado para Hardware Doméstico', explanation: 'Gerencia contexto e memória local sem exigir servidores pesados em nuvem.' },
      { tag: 'Memória Persistente Integrada', explanation: 'Retém fatos e preferências entre sessões com interface desktop limpa.' },
      { tag: 'Integração Nativa Local', explanation: 'Compatível com motores locais OpenAI-compatible (Ollama, llama.cpp, LM Studio).' }
    ],
    examples: 'Assistente pessoal local em notebooks/desktops, organização de conhecimento pessoal privado',
    detailedExamples: [
      { title: 'Agente Desktop Local com Memória', description: 'Conecte seu motor local (Ollama/llama.cpp) ao Lumina para manter contexto contínuo de projetos no desktop.' }
    ],
    hardwareMin: '8 GB RAM / 4 vCPU / 10 GB SSD',
    hardwareRec: '16 GB RAM / GPU 8GB+ VRAM / 20 GB NVMe',
    difficulty: 'Fácil',
    targetAudience: 'Usuários de IA Local, Desenvolvedores e Pesquisadores',
    audiences: [
      { title: 'Usuários de Hardware Doméstico', description: 'Ideal para quem roda modelos locais em notebooks ou desktops de 8–16 GB RAM.' },
      { title: 'Entusiastas de Privacidade', description: 'Mantém todo histórico e memória persistente em disco local.' }
    ],
    subcategories: ['Desktop UI', 'Memória Persistente', 'Local-First'],
    repoUrl: 'https://github.com/Bino5150/lumina',
    downloadUrl: 'https://github.com/Bino5150/lumina/releases',
    docsUrl: 'https://github.com/Bino5150/lumina#readme',
    installCommand: 'git clone https://github.com/Bino5150/lumina.git',
    commands: [
      { title: 'Clonar Repositório', description: 'Baixa o código-fonte do Lumina Desktop Agent', command: 'git clone https://github.com/Bino5150/lumina.git' }
    ],
    supportedStacks: [
      { name: 'Ollama / llama.cpp', description: 'Inferência local via endpoints OpenAI-compatíveis.' },
      { name: 'Memória Persistente Local', description: 'Armazenamento contínuo de contexto e fatos entre sessões.' }
    ],
    installationSteps: [
      { title: 'Clonar Repositório', description: 'Clone `Bino5150/lumina` e siga o guia do README para seu sistema operacional.', command: 'git clone https://github.com/Bino5150/lumina.git' }
    ],
    supportedDistros: [{ name: 'Windows / Linux / macOS', command: 'git clone https://github.com/Bino5150/lumina.git' }],
    deployMethods: { dragNDrop: false, autoDeploy: false, ftp: false, upload: false, cli: true },
    metrics: { tokensPerSec: 'Dependente da GPU/Ollama local', vramUsage: 'Leve (cliente desktop)', latency: 'Baixa', efficiency: 'Alta em PCs domésticos', scores: { 'Facilidade': 9, 'Privacidade': 10, 'Memória': 8 } },
    applicabilityMetrics: { enterpriseReady: 50, researchFocus: 75, personalUse: 94, edgeComputing: 80 },
    implementationGuide: 'Aponte para seu servidor Ollama local e configure os arquivos de perfil para persistência entre sessões.'
  },
  {
    id: 'genesis-agent',
    position: 75,
    name: 'Genesis Agent (Electron + MCP)',
    focus: 'Aplicativo desktop Electron cognitivo com memória episódica persistente, ponte nativa para Obsidian Vault e cliente/servidor MCP local',
    advantages: [
      { tag: 'Ponte Nativa Obsidian + Memória Episódica', explanation: 'Lê e atualiza seu cofre de notas Obsidian enquanto consolida memória de longo prazo.' },
      { tag: 'Cliente & Servidor MCP Embutidos', explanation: 'Conecta ferramentas externas via MCP diretamente na interface desktop.' }
    ],
    examples: 'Segundo cérebro ativo no Obsidian, assistente cognitivo desktop conectado a ferramentas locais',
    detailedExamples: [
      { title: 'Copiloto Cognitivo para Obsidian Vault', description: 'Aponte o Genesis Agent para seu vault Obsidian e conecte servidores MCP locais para pesquisa e síntese contínua.' }
    ],
    hardwareMin: '8 GB RAM / Node.js 20+ / 5 GB SSD',
    hardwareRec: '16 GB RAM / 4 vCPU+ / 15 GB NVMe',
    difficulty: 'Médio',
    targetAudience: 'Usuários de Obsidian/PKM, Entusiastas de IA Local e Makers',
    audiences: [
      { title: 'Usuários de Obsidian & PKM', description: 'Conecta notas Markdown diretamente a memória episódica e agentes MCP.' },
      { title: 'Construtores MCP', description: 'Permite testar clientes e servidores MCP locais no Electron.' }
    ],
    subcategories: ['Desktop UI', 'Electron', 'Obsidian', 'MCP'],
    repoUrl: 'https://github.com/Garrus800-stack/genesis-agent',
    downloadUrl: 'https://github.com/Garrus800-stack/genesis-agent/releases',
    docsUrl: 'https://github.com/Garrus800-stack/genesis-agent#readme',
    installCommand: 'git clone https://github.com/Garrus800-stack/genesis-agent.git && npm install',
    commands: [
      { title: 'Instalar & Rodar', description: 'Clona, instala dependências Electron e inicia o app', command: 'git clone https://github.com/Garrus800-stack/genesis-agent.git && cd genesis-agent && npm install && npm start' }
    ],
    supportedStacks: [
      { name: 'Electron + TypeScript', description: 'Interface desktop multiplataforma com acesso ao sistema de arquivos.' },
      { name: 'Obsidian Vault Bridge + MCP', description: 'Sincronização de notas locais e chamada padronizada de ferramentas.' }
    ],
    installationSteps: [
      { title: 'Clonar e Instalar', description: 'Instale pacotes Node.js e inicie a janela Electron.', command: 'npm install && npm start' }
    ],
    supportedDistros: [{ name: 'Windows / macOS / Linux (Electron)', command: 'npm install && npm start' }],
    deployMethods: { dragNDrop: false, autoDeploy: false, ftp: false, upload: false, cli: true },
    metrics: { tokensPerSec: 'Via LLM local/API', vramUsage: 'Nulo no cliente UI', latency: 'Baixa', efficiency: 'Ótima integração PKM', scores: { 'MCP': 9, 'Memória': 9, 'Desktop UX': 8 } },
    applicabilityMetrics: { enterpriseReady: 50, researchFocus: 80, personalUse: 92, edgeComputing: 75 },
    implementationGuide: 'Aponte o caminho do seu Obsidian Vault nas preferências para habilitar leitura/escrita assistida e memória episódica.'
  },
  {
    id: 'agno-agent-ui',
    position: 76,
    name: 'Agno Agent UI',
    focus: 'Interface web open-source oficial em Next.js e Tailwind CSS para conectar instâncias AgentOS, visualizar tool calls e acompanhar raciocínio em tempo real',
    advantages: [
      { tag: 'Visualização Rica de Tool Calls & Traces', explanation: 'Exibe chamadas de ferramentas, etapas de raciocínio e respostas multimodais em streaming SSE.' },
      { tag: 'Pronta para Customização & White-Label', explanation: 'Base modular em Next.js/TypeScript fácil de embarcar ou adaptar para times e produtos.' }
    ],
    examples: 'Frontend oficial para backends Agno/AgentOS, painel interno de agentes SQL e suporte',
    detailedExamples: [
      { title: 'Painel Web para Agentes Agno', description: 'Suba sua API Agno localmente e aponte o `agent-ui` via `npx create-agent-ui@latest` para ter chat + inspector de ferramentas em 1 minuto.' }
    ],
    hardwareMin: '2 GB RAM / Node.js 18+ / 2 GB SSD',
    hardwareRec: '4 GB RAM / 2 vCPU / 5 GB SSD',
    difficulty: 'Muito fácil',
    targetAudience: 'Desenvolvedores Python/TypeScript usando Agno/AgentOS',
    audiences: [
      { title: 'Desenvolvedores Agno / Python', description: 'Frontend oficial pronto em 1 comando para testar e entregar agentes.' },
      { title: 'Times de Produto & White-Label', description: 'Código Next.js/Tailwind fácil de customizar com identidade própria.' }
    ],
    subcategories: ['Web UI', 'Next.js', 'AgentOS', 'Tool Inspector'],
    repoUrl: 'https://github.com/agno-agi/agent-ui',
    downloadUrl: 'https://github.com/agno-agi/agent-ui/releases',
    docsUrl: 'https://docs.agno.com/',
    installCommand: 'npx create-agent-ui@latest',
    commands: [
      { title: 'Criar Interface Agent UI', description: 'Gera frontend Next.js pré-conectado ao AgentOS', command: 'npx create-agent-ui@latest' },
      { title: 'Rodar em Desenvolvimento', description: 'Inicia servidor local Next.js', command: 'npm run dev' }
    ],
    supportedStacks: [
      { name: 'Next.js + Tailwind CSS + TypeScript', description: 'Frontend reativo com suporte a streaming SSE de agentes.' },
      { name: 'Agno AgentOS API', description: 'Conexão nativa a equipes de agentes, memória e tool calls.' }
    ],
    installationSteps: [
      { title: 'Criar Projeto Frontend', description: 'Execute o gerador oficial via npx e conecte à URL do seu AgentOS.', command: 'npx create-agent-ui@latest' }
    ],
    supportedDistros: [{ name: 'Qualquer SO com Node.js 18+', command: 'npx create-agent-ui@latest' }],
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: true, cli: true },
    metrics: { tokensPerSec: 'Streaming SSE instantâneo', vramUsage: 'Nulo (Frontend)', latency: '< 20ms UI', efficiency: 'Muito leve', scores: { 'Facilidade': 10, 'UI/UX': 9, 'Integração Agno': 10 } },
    applicabilityMetrics: { enterpriseReady: 90, researchFocus: 80, personalUse: 95, edgeComputing: 80 },
    implementationGuide: 'Inicie sua API AgentOS em Python na porta 7777 e conecte o `agent-ui` para inspecionar tool calls em tempo real.'
  },
  {
    id: 'coze-studio',
    position: 77,
    name: 'Coze Studio',
    focus: 'Plataforma visual all-in-one open-source da ByteDance (Go + React/TypeScript) para criar, depurar e publicar agentes IA, RAG e workflows complexos',
    advantages: [
      { tag: 'Canvas Visual IDE-Like Completo', explanation: 'Inclui editor de prompts, base de conhecimento RAG, plugins e orquestração visual FlowGram.ai.' },
      { tag: 'Arquitetura Go + React Escalável', explanation: 'Backend em Go de alta performance pronto para deploy self-hosted em produção.' }
    ],
    examples: 'Construtor corporativo de bots e workflows agênticos, estúdio low-code de automação com IA',
    detailedExamples: [
      { title: 'Estúdio Visual Self-Hosted de Bots & Workflows', description: 'Suba o Coze Studio via Docker Compose, cadastre seu provedor de LLM (inclusive Ollama/OpenAI-compat) e publique bots via API.' }
    ],
    hardwareMin: '8 GB RAM / 4 vCPU / 30 GB SSD',
    hardwareRec: '16 GB RAM / 8 vCPU / 60 GB NVMe',
    difficulty: 'Médio',
    targetAudience: 'Times de Produto, Engenheiros de Automação e Empresas',
    audiences: [
      { title: 'Equipes Low-Code & Produto', description: 'Permite desenhar bots, bases RAG e workflows sem programar do zero.' },
      { title: 'Plataformas SaaS Internas', description: 'Backend em Go robusto para multi-usuário e publicação via API/SDK.' }
    ],
    subcategories: ['Visual Builder', 'Workflows', 'RAG', 'Self-Hosted'],
    repoUrl: 'https://github.com/coze-dev/coze-studio',
    downloadUrl: 'https://github.com/coze-dev/coze-studio/releases',
    docsUrl: 'https://github.com/coze-dev/coze-studio#readme',
    installCommand: 'git clone https://github.com/coze-dev/coze-studio.git',
    commands: [
      { title: 'Clonar e Subir Docker', description: 'Baixa o Coze Studio e inicia serviços via Docker Compose', command: 'git clone https://github.com/coze-dev/coze-studio.git && cd coze-studio/docker && docker compose up -d' }
    ],
    supportedStacks: [
      { name: 'Go (Backend) + React / Semi Design', description: 'Monorepo moderno com FlowGram.ai para grafos visuais.' },
      { name: 'MySQL + Redis + Milvus/Vector + MinIO', description: 'Persistência completa para conhecimento RAG, arquivos e sessões.' }
    ],
    installationSteps: [
      { title: 'Configurar Modelo & Subir Compose', description: 'Configure o YAML do provedor de modelo (OpenAI/Ollama/Volcengine) e suba o stack Docker.' }
    ],
    supportedDistros: [{ name: 'Docker Compose (Linux / macOS / WSL2)', command: 'docker compose up -d' }],
    deployMethods: { dragNDrop: true, autoDeploy: true, ftp: false, upload: true, cli: true },
    metrics: { tokensPerSec: 'Via provedor configurado', vramUsage: 'Nulo no orquestrador', latency: 'Baixa (backend Go)', efficiency: 'Alta escalabilidade', scores: { 'Visual Builder': 10, 'Workflows': 9, 'Enterprise': 9 } },
    applicabilityMetrics: { enterpriseReady: 92, researchFocus: 78, personalUse: 85, edgeComputing: 40 },
    implementationGuide: 'Suba via Docker Compose oficial e conecte seu endpoint Ollama ou OpenAI-compatível na configuração inicial de modelos.'
  },
  {
    id: 'onyx-ai',
    position: 78,
    name: 'Onyx (ex-Danswer)',
    focus: 'Plataforma open-source corporativa de busca e assistentes/agentes IA com Deep Research, web search, RBAC e mais de 50 conectores internos',
    advantages: [
      { tag: '50+ Conectores & Permissões RBAC', explanation: 'Indexa Slack, Google Drive, Confluence, Notion, Jira, GitHub e SharePoint respeitando ACLs corporativas.' },
      { tag: 'Agentes Personalizados & Deep Research', explanation: 'Permite criar assistentes especializados com pesquisa profunda iterativa e citações verificadas.' }
    ],
    examples: 'Portal interno de inteligência corporativa, assistente de engenharia conectado a docs/PRs/tickets',
    detailedExamples: [
      { title: 'Motor de Busca & Agentes para Toda a Empresa', description: 'Implante Onyx via Docker Compose, conecte Slack/Notion/GitHub e libere agentes com citações e controle de acesso.' }
    ],
    hardwareMin: '12 GB RAM / 4 vCPU / 40 GB SSD',
    hardwareRec: '24 GB RAM / 8 vCPU / 100 GB NVMe',
    difficulty: 'Médio',
    targetAudience: 'Empresas, Times de Engenharia, Suporte e Operações',
    audiences: [
      { title: 'Empresas & Equipes Médias/Grandes', description: 'Centraliza conhecimento de dezenas de SaaS com controle de permissão por usuário.' },
      { title: 'Times de Suporte & DevOps', description: 'Respostas imediatas com links exatos para runbooks, tickets e PRs.' }
    ],
    subcategories: ['Enterprise UI', 'RAG Search', '50+ Conectores', 'Deep Research'],
    repoUrl: 'https://github.com/onyx-dot-app/onyx',
    downloadUrl: 'https://github.com/onyx-dot-app/onyx/releases',
    docsUrl: 'https://docs.onyx.app/',
    installCommand: 'git clone https://github.com/onyx-dot-app/onyx.git && cd onyx/deployment/docker_compose && docker compose up -d',
    commands: [
      { title: 'Deploy Docker Compose', description: 'Sobe stack completa do Onyx com Vespa e Postgres', command: 'docker compose -f docker-compose.dev.yml -p onyx-stack up -d' }
    ],
    supportedStacks: [
      { name: 'Next.js + FastAPI + Vespa Search Engine', description: 'Busca híbrida vetorial + BM25 em alta escala.' },
      { name: '50+ Conectores Nativos + OAuth/SAML', description: 'Slack, Google Drive, GitHub, Jira, Notion, Confluence e S3.' }
    ],
    installationSteps: [
      { title: 'Subir Compose & Conectar Fontes', description: 'Suba os containers em `deployment/docker_compose` e adicione conectores no painel Admin.' }
    ],
    supportedDistros: [{ name: 'Docker Compose / Kubernetes Helm', command: 'docker compose up -d' }],
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: true, cli: true },
    metrics: { tokensPerSec: 'Streaming + Busca Híbrida Vespa', vramUsage: 'Opcional p/ embeddings', latency: 'Sub-segundo na busca', efficiency: 'Líder Enterprise RAG', scores: { 'Enterprise': 10, 'Conectores': 10, 'Precisão RAG': 9 } },
    applicabilityMetrics: { enterpriseReady: 98, researchFocus: 85, personalUse: 72, edgeComputing: 30 },
    implementationGuide: 'Reserve pelo menos 12–16 GB RAM para o motor de busca Vespa + containers de indexação em produção.'
  },
  {
    id: 'khoj-ai',
    position: 79,
    name: 'Khoj',
    focus: 'Workspace pessoal de agentes IA e "segundo cérebro" open-source com clientes nativos para Web, Desktop, Obsidian, Emacs e WhatsApp',
    advantages: [
      { tag: 'Multi-Interface Onipresente', explanation: 'Acesse os mesmos agentes e memória via Web UI, app Desktop, Obsidian, Emacs ou WhatsApp.' },
      { tag: 'Agentes Agendados & Pesquisa Web', explanation: 'Suporta automações recorrentes (briefings diários), geração de imagens e busca semântica em PDFs/Markdown.' }
    ],
    examples: 'Segundo cérebro pessoal privado, resumos matinais agendados, assistente integrado direto no Obsidian',
    detailedExamples: [
      { title: 'Agente Pessoal Conectado ao Obsidian & WhatsApp', description: 'Hospede o servidor Khoj via Docker apontando para Ollama e sincronize suas notas do Obsidian automaticamente.' }
    ],
    hardwareMin: '4 GB RAM / 2 vCPU / 10 GB SSD',
    hardwareRec: '8 GB RAM / 4 vCPU / 25 GB NVMe',
    difficulty: 'Fácil',
    targetAudience: 'Pesquisadores, Escritores, Usuários Obsidian/Emacs e Profissionais',
    audiences: [
      { title: 'Pesquisadores & PKM Power Users', description: 'Busca semântica em milhares de notas Obsidian/Org-mode com citações.' },
      { title: 'Usuários Mobile/WhatsApp', description: 'Permite conversar com seu segundo cérebro direto pelo WhatsApp ou app.' }
    ],
    subcategories: ['Second Brain', 'Web & Desktop', 'Obsidian', 'Automação'],
    repoUrl: 'https://github.com/khoj-ai/khoj',
    downloadUrl: 'https://github.com/khoj-ai/khoj/releases',
    docsUrl: 'https://docs.khoj.dev/',
    installCommand: 'pip install khoj',
    commands: [
      { title: 'Instalar via pip', description: 'Instala servidor Khoj Python', command: 'pip install khoj && khoj --anonymous-mode' },
      { title: 'Subir via Docker', description: 'Usa docker-compose oficial do Khoj', command: 'docker compose up -d' }
    ],
    supportedStacks: [
      { name: 'Django / Python + Postgres pgvector', description: 'Indexação vetorial nativa e automações agendadas.' },
      { name: 'Clientes Web, Desktop, Obsidian, Emacs & WhatsApp', description: 'Ecossistema completo de plugins e extensões.' }
    ],
    installationSteps: [
      { title: 'Subir Servidor & Conectar Ollama', description: 'Inicie via Docker Compose ou pip e aponte o provedor LLM para Ollama local.' }
    ],
    supportedDistros: [{ name: 'Docker / Linux / macOS / Windows', command: 'pip install khoj' }],
    deployMethods: { dragNDrop: true, autoDeploy: true, ftp: false, upload: true, cli: true },
    metrics: { tokensPerSec: 'Via Ollama / API', vramUsage: 'Baixo (embeddings locais opcionais)', latency: 'Baixa', efficiency: 'Excelente p/ notas', scores: { 'Multi-Cliente': 10, 'PKM/Obsidian': 10, 'Facilidade': 9 } },
    applicabilityMetrics: { enterpriseReady: 80, researchFocus: 92, personalUse: 98, edgeComputing: 75 },
    implementationGuide: 'Instale o plugin oficial do Khoj dentro do Obsidian para sincronizar notas e conversar sem sair do editor.'
  },
  {
    id: 'copilotkit',
    position: 80,
    name: 'CopilotKit (Protocolo AG-UI)',
    focus: 'Stack frontend open-source líder para embutir chats agênticos, copilotos contextuais e Generative UI dinâmica dentro de apps React, Vue e Angular',
    advantages: [
      { tag: 'Generative UI & Estado Compartilhado', explanation: 'Agentes renderizam gráficos, tabelas e formulários interativos diretamente dentro da interface do seu app.' },
      { tag: 'Criador do Protocolo AG-UI', explanation: 'Padrão aberto de comunicação bidirecional entre backend agêntico (LangGraph, CrewAI, Mastra, Agno) e frontend.' }
    ],
    examples: 'SaaS com copiloto lateral embutido, painéis onde agentes manipulam estado e componentes React ao vivo',
    detailedExamples: [
      { title: 'Copiloto In-App com Generative UI', description: 'Instale `@copilotkit/react-core` e conecte seu grafo LangGraph ou CrewAI via protocolo AG-UI em minutos.' }
    ],
    hardwareMin: '2 GB RAM / Node.js 18+ / 2 GB SSD',
    hardwareRec: '4 GB RAM / 2 vCPU / 5 GB SSD',
    difficulty: 'Médio',
    targetAudience: 'Desenvolvedores Frontend/Full-Stack construindo produtos de IA',
    audiences: [
      { title: 'Times SaaS & Frontend React/Next.js', description: 'Integra copilotos inteligentes que lêem e alteram o estado real da UI.' },
      { title: 'Arquitetos LangGraph / CrewAI / Mastra', description: 'Conecta agentes backend diretamente a componentes visuais interativos.' }
    ],
    subcategories: ['Generative UI', 'AG-UI Protocol', 'React SDK', 'Frontend'],
    repoUrl: 'https://github.com/CopilotKit/CopilotKit',
    downloadUrl: 'https://github.com/CopilotKit/CopilotKit/releases',
    docsUrl: 'https://docs.copilotkit.ai/',
    installCommand: 'npx copilotkit@latest init',
    commands: [
      { title: 'Inicializar CopilotKit', description: 'Adiciona CopilotKit e rota runtime ao projeto web', command: 'npx copilotkit@latest init' }
    ],
    supportedStacks: [
      { name: 'React, Next.js, Angular, Vue & React Native', description: 'Hooks headless (`useCopilotReadable`, `useCopilotAction`) e componentes UI.' },
      { name: 'Protocolo AG-UI + CoAgents', description: 'Integração nativa com LangGraph, CrewAI, Agno e Mastra.' }
    ],
    installationSteps: [
      { title: 'Instalar Pacotes & Runtime', description: 'Rode `npx copilotkit@latest init` e envolva sua aplicação com `<CopilotKit>`.' }
    ],
    supportedDistros: [{ name: 'Web / Node.js Multiplataforma', command: 'npx copilotkit@latest init' }],
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: true, cli: true },
    metrics: { tokensPerSec: 'Streaming bidirecional AG-UI', vramUsage: 'Nulo (SDK Frontend)', latency: 'Sub-50ms em ações UI', efficiency: 'Padrão de mercado UI', scores: { 'Generative UI': 10, 'DX React': 10, 'Protocolo AG-UI': 10 } },
    applicabilityMetrics: { enterpriseReady: 95, researchFocus: 80, personalUse: 88, edgeComputing: 90 },
    implementationGuide: 'Exponha estado da aplicação com `useCopilotReadable` e ações interativas com `useCopilotAction` para criar UIs agênticas reais.'
  },
  {
    id: 'chatbox-ce',
    position: 81,
    name: 'Chatbox (Community Edition)',
    focus: 'Cliente desktop e mobile multi-modelo open-source (GPLv3) rápido para operar Ollama, llama.cpp, OpenAI, Claude e Gemini com renderização de código/artifacts',
    advantages: [
      { tag: 'Cliente Nativo Multiplataforma', explanation: 'Apps leves para Windows, macOS, Linux, iOS e Android com armazenamento local em dispositivo.' },
      { tag: 'Preview de Artifacts, LaTeX & Mermaid', explanation: 'Renderiza diagramas, HTML/SVG e fórmulas matemáticas com excelente legibilidade.' }
    ],
    examples: 'Cliente desktop diário para modelos Ollama locais e múltiplas APIs sem infraestrutura pesada',
    detailedExamples: [
      { title: 'Cliente Local Leve para Ollama/LM Studio', description: 'Baixe o binário desktop do Chatbox e aponte o provedor para `http://localhost:11434` em 10 segundos.' }
    ],
    hardwareMin: '2 GB RAM / 2 vCPU / 1 GB Disco',
    hardwareRec: '4 GB RAM / 4 vCPU / 5 GB SSD',
    difficulty: 'Muito fácil',
    targetAudience: 'Desenvolvedores, Estudantes e Usuários Finais',
    audiences: [
      { title: 'Usuários Ollama / LM Studio', description: 'Alternativa limpa e rápida para conversar com modelos locais sem Docker.' },
      { title: 'Uso Multiplataforma Desktop + Mobile', description: 'Mesmo fluxo disponível em Linux, Windows, macOS, Android e iOS.' }
    ],
    subcategories: ['Desktop UI', 'Mobile', 'Ollama Client', 'Artifacts'],
    repoUrl: 'https://github.com/ChatboxAI/chatbox',
    downloadUrl: 'https://github.com/ChatboxAI/chatbox/releases',
    docsUrl: 'https://chatboxai.app/en/help-center',
    installCommand: 'git clone https://github.com/ChatboxAI/chatbox.git && npm install',
    commands: [
      { title: 'Build Local Electron', description: 'Clona e instala dependências do cliente desktop', command: 'git clone https://github.com/ChatboxAI/chatbox.git && cd chatbox && npm install && npm run dev' }
    ],
    supportedStacks: [
      { name: 'Electron + React + TypeScript', description: 'Cliente rápido com persistência em IndexedDB/local.' },
      { name: 'Ollama, llama.cpp, OpenAI, Anthropic, Gemini', description: 'Multi-provedor com perfis rápidos e prompts customizados.' }
    ],
    installationSteps: [
      { title: 'Baixar Instalador Oficial', description: 'Baixe o `.exe`, `.dmg` ou `.AppImage` em Releases e selecione Ollama ou sua API favorita.' }
    ],
    supportedDistros: [{ name: 'Windows / macOS / Linux / iOS / Android', command: 'npm run dev' }],
    deployMethods: { dragNDrop: true, autoDeploy: false, ftp: false, upload: true, cli: false },
    metrics: { tokensPerSec: 'Streaming imediato', vramUsage: 'Nulo no app', latency: '< 10ms UI', efficiency: 'Muito leve', scores: { 'Facilidade': 10, 'Multiplataforma': 10, 'Artifacts': 8 } },
    applicabilityMetrics: { enterpriseReady: 72, researchFocus: 70, personalUse: 98, edgeComputing: 95 },
    implementationGuide: 'Ideal como cliente universal sem fricção: basta apontar o host do Ollama local nas configurações.'
  },
  {
    id: 'sillytavern',
    position: 82,
    name: 'SillyTavern',
    focus: 'Frontend local avançado para power-users de LLMs locais (llama.cpp, KoboldCpp, ExLlamaV3, Ollama) com sistema de extensões, memória vetorial, TTS e imagens',
    advantages: [
      { tag: 'Controle Granular de Samplers & Prompts', explanation: 'Ajuste min-P, DRY, XTC, templates Jinja, lorebooks dinâmicos e system prompts sem restrições.' },
      { tag: 'Ecossistema Extensível + Function Calling', explanation: 'Suporta RAG vetorial local, busca web, geração de imagem (ComfyUI/SD), voz (XTTS/Kokoro) e extensões Node.' }
    ],
    examples: 'Laboratório avançado de modelos sem censura, roleplay complexo com lorebooks, prototipagem de personas e TTS',
    detailedExamples: [
      { title: 'Frontend Power-User para GGUF & EXL2 Locais', description: 'Conecte o SillyTavern ao KoboldCpp ou TabbyAPI com World Info e TTS local para máxima customização.' }
    ],
    hardwareMin: '1 GB RAM / Node.js 18+ / 2 GB SSD',
    hardwareRec: '4 GB RAM / 2 vCPU / 10 GB SSD + backend GPU',
    difficulty: 'Médio',
    targetAudience: 'Power Users de Modelos Locais, Prompt Engineers e Criadores',
    audiences: [
      { title: 'Power Users de LLMs Sem Censura', description: 'Controle total de samplers, templates ChatML/Llama3 e World Info.' },
      { title: 'Criadores Multimodais (Voz + Imagem)', description: 'Integra ComfyUI, Stable Diffusion, Kokoro/XTTS e RAG vetorial local.' }
    ],
    subcategories: ['Power-User UI', 'Samplers', 'Extensões', 'Sem Censura'],
    repoUrl: 'https://github.com/SillyTavern/SillyTavern',
    downloadUrl: 'https://github.com/SillyTavern/SillyTavern/releases',
    docsUrl: 'https://docs.sillytavern.app/',
    installCommand: 'git clone https://github.com/SillyTavern/SillyTavern -b release && cd SillyTavern && ./start.sh',
    commands: [
      { title: 'Iniciar Linux/macOS', description: 'Sobe servidor local na porta 8000', command: './start.sh' },
      { title: 'Iniciar Windows', description: 'Executa launcher nativo no Windows', command: 'Start.bat' }
    ],
    supportedStacks: [
      { name: 'Node.js Express + Extensões JS/Python', description: 'Frontend altamente modular rodando localmente em localhost:8000.' },
      { name: 'KoboldCpp, TabbyAPI (ExLlamaV3), llama.cpp, Ollama, ComfyUI', description: 'Conectores nativos para quase todo motor local.' }
    ],
    installationSteps: [
      { title: 'Clonar Branch Release & Rodar', description: 'Clone o branch `release`, execute `./start.sh` (ou `Start.bat`) e conecte ao seu backend local.' }
    ],
    supportedDistros: [{ name: 'Linux / Windows / macOS / Termux / Docker', command: './start.sh' }],
    deployMethods: { dragNDrop: true, autoDeploy: true, ftp: false, upload: true, cli: true },
    metrics: { tokensPerSec: 'Streaming completo via backend', vramUsage: 'Nulo no frontend', latency: 'Baixa', efficiency: 'Máxima customização', scores: { 'Customização': 10, 'Extensões': 10, 'Sem Censura': 10 } },
    applicabilityMetrics: { enterpriseReady: 40, researchFocus: 85, personalUse: 100, edgeComputing: 90 },
    implementationGuide: 'Combine SillyTavern com KoboldCpp ou TabbyAPI + Kokoro/XTTS para montar uma estação local multimodal completa.'
  },
  {
    id: 'chainlit',
    position: 83,
    name: 'Chainlit',
    focus: 'Framework Python open-source para criar interfaces web conversacionais ricas com streaming de steps de agentes, upload de arquivos e histórico em minutos',
    advantages: [
      { tag: 'UI de Steps & Chain-of-Thought Nativa', explanation: 'Visualiza passos intermediários, chamadas de ferramentas, documentos citados e botões de ação em Python puro.' },
      { tag: 'Compatível com Qualquer Framework', explanation: 'Integra facilmente LangGraph, CrewAI, LlamaIndex, PydanticAI, AutoGen e OpenAI Assistants.' }
    ],
    examples: 'Portais internos de agentes Python, demos interativas para clientes, frontends rápidos de RAG',
    detailedExamples: [
      { title: 'Frontend Python para Agente LangGraph/CrewAI', description: 'Decore sua função Python com `@cl.on_message` e `cl.Step` para gerar uma Web UI completa com autenticação e histórico.' }
    ],
    hardwareMin: '1 GB RAM / Python 3.9+ / 2 GB SSD',
    hardwareRec: '4 GB RAM / 2 vCPU / 10 GB SSD',
    difficulty: 'Fácil',
    targetAudience: 'Desenvolvedores Python, Cientistas de Dados e Engenheiros de IA',
    audiences: [
      { title: 'Engenheiros Python / IA', description: 'Crie interfaces agênticas completas sem precisar escrever código React.' },
      { title: 'Equipes de PoC & Produto Interno', description: 'Suporta OAuth, upload de arquivos, feedback de usuário e Data Layer Postgres.' }
    ],
    subcategories: ['Python UI', 'Web App', 'Steps Tracing', 'Apache-2.0'],
    repoUrl: 'https://github.com/Chainlit/chainlit',
    downloadUrl: 'https://github.com/Chainlit/chainlit/releases',
    docsUrl: 'https://docs.chainlit.io/',
    installCommand: 'pip install chainlit',
    commands: [
      { title: 'Instalar Chainlit', description: 'Instala biblioteca Python oficial', command: 'pip install chainlit' },
      { title: 'Rodar App', description: 'Inicia Web UI interativa em localhost:8000', command: 'chainlit run app.py -w' }
    ],
    supportedStacks: [
      { name: 'Python + FastAPI + React UI Empacotada', description: 'Gera Web UI moderna com WebSockets e streaming nativo.' },
      { name: 'LangGraph, CrewAI, LlamaIndex, AutoGen, PydanticAI', description: 'Callbacks oficiais para exibir passos de raciocínio.' }
    ],
    installationSteps: [
      { title: 'Instalar & Executar', description: 'Instale via pip, defina `@cl.on_message` em `app.py` e execute `chainlit run app.py -w`.' }
    ],
    supportedDistros: [{ name: 'Linux / macOS / Windows / Docker', command: 'pip install chainlit' }],
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: true, cli: true },
    metrics: { tokensPerSec: 'Streaming WebSocket nativo', vramUsage: 'Nulo', latency: 'Baixa', efficiency: 'Altíssima produtividade', scores: { 'Produtividade Python': 10, 'Steps UI': 9, 'Enterprise': 8 } },
    applicabilityMetrics: { enterpriseReady: 88, researchFocus: 88, personalUse: 92, edgeComputing: 85 },
    implementationGuide: 'Use `cl.Step` para agrupar chamadas de ferramentas e MCP dentro da conversa sem poluir a resposta final.'
  },
  {
    id: 'ael-engine',
    position: 84,
    name: 'AEL (Agentic Engineering Language)',
    focus: 'Linguagem e motor open-source para representar arquitetura, contratos e intenções de código de forma legível por máquina para coding agents validarem mudanças',
    advantages: [
      { tag: 'Arquitetura Verificável por Máquina', explanation: 'Substitui docs Markdown desatualizadas por especificações formais que agentes de código checam em tempo de execução.' },
      { tag: 'Menos Alucinações em Codebases Grandes', explanation: 'Garante invariantes arquiteturais antes de agentes aplicarem diffs em múltiplos arquivos.' }
    ],
    examples: 'Governança arquitetural para Claude Code/Codex/OpenCode em monorepos complexos',
    detailedExamples: [
      { title: 'Contrato Arquitetural para Coding Agents', description: 'Mantenha especificações AEL no repositório para orientar e validar edições automatizadas feitas por agentes.' }
    ],
    hardwareMin: '1 GB RAM / 1 vCPU / 500 MB SSD',
    hardwareRec: '4 GB RAM / 2 vCPU / 2 GB SSD',
    difficulty: 'Médio',
    targetAudience: 'Arquitetos de Software e Times Usando Coding Agents em Escala',
    audiences: [
      { title: 'Equipes com Monorepos Complexos', description: 'Evita que coding agents quebrem fronteiras de módulos ou contratos de API.' }
    ],
    subcategories: ['Agent Engine', 'Spec Language', 'Coding Agents', 'Verificação'],
    repoUrl: 'https://github.com/0xff-ai/ael',
    downloadUrl: 'https://github.com/0xff-ai/ael/releases',
    docsUrl: 'https://ael.sh/',
    installCommand: 'git clone https://github.com/0xff-ai/ael.git',
    commands: [
      { title: 'Clonar AEL', description: 'Obtém especificações e tooling do AEL', command: 'git clone https://github.com/0xff-ai/ael.git' }
    ],
    supportedStacks: [
      { name: 'Spec-Driven Agentic Engineering', description: 'Especificações formais lidas por Claude Code, Codex CLI e OpenCode.' }
    ],
    installationSteps: [
      { title: 'Integrar ao Repositório', description: 'Adicione os arquivos AEL conforme `ael.sh` para validar invariantes arquiteturais.' }
    ],
    supportedDistros: [{ name: 'Linux / macOS / Windows', command: 'git clone https://github.com/0xff-ai/ael.git' }],
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: false, cli: true },
    metrics: { tokensPerSec: 'N/A (Motor de especificação)', vramUsage: 'Nulo', latency: 'Instantânea em CI', efficiency: 'Reduz retrabalho agêntico', scores: { 'Governança': 9, 'Inovação': 9, 'CI/CD': 8 } },
    applicabilityMetrics: { enterpriseReady: 78, researchFocus: 90, personalUse: 75, edgeComputing: 90 },
    implementationGuide: 'Execute a validação AEL no hook de pre-commit ou pipeline CI sempre que coding agents propuserem novos PRs.'
  },
  // =========================================================================
  // STACKS JARVIS, VOZ EM TEMPO REAL & ASSISTENTES PESSOAIS AMBIENTAIS
  // =========================================================================
  {
    id: 'hermes-agent',
    position: 85,
    name: 'Hermes Agent (Nous Research)',
    focus: 'Agente pessoal autoevolutivo líder em estrelas (~275k+ stars) da Nous Research com memória modular persistente, execução de skills, MCP e gateways multi-canal estilo JARVIS',
    advantages: [
      { tag: 'Memória Modular & Auto-Aprimoramento', explanation: 'Consolida habilidades aprendidas e memória de longo prazo entre sessões sem recomeçar do zero.' },
      { tag: 'Gateways Omnichannel Seguros', explanation: 'Conecta terminal local, Telegram, Discord, webhooks e interfaces desktop ao mesmo cérebro.' },
      { tag: 'Suporte Total a Modelos Locais & Hermes', explanation: 'Funciona com Ollama, llama.cpp, vLLM, Nous Hermes e provedores OpenAI-compatíveis.' }
    ],
    examples: 'Assistente pessoal JARVIS 24/7 no homelab, automação pessoal multi-canal com memória contínua',
    detailedExamples: [
      { title: 'Assistente Pessoal Soberano com Skills Persistentes', description: 'Rode o Hermes Agent em seu servidor ou workstation para executar tarefas recorrentes, ler arquivos e responder via CLI ou mensageria.' },
      { title: 'Integração com Modelos Locais + MCP', description: 'Conecte seu servidor vLLM/Ollama local e plugue servidores MCP de calendário, notas e automação residencial.' }
    ],
    hardwareMin: '4 GB RAM / 2 vCPU / 10 GB SSD',
    hardwareRec: '16 GB RAM / 4+ vCPU / 40 GB NVMe (+ GPU p/ modelo local)',
    difficulty: 'Médio',
    targetAudience: 'Entusiastas de JARVIS Pessoal, Engenheiros de IA e Usuários Self-Hosted',
    audiences: [
      { title: 'Construtores de Assistente Pessoal (JARVIS)', description: 'Um dos repositórios mais populares do ecossistema para operar um agente pessoal contínuo.' },
      { title: 'Times de Pesquisa & Automação', description: 'Arquitetura extensível de skills, sandboxes e memória reutilizável.' }
    ],
    subcategories: ['JARVIS Stack', 'Nous Research', 'Memória Modular', '275k+ Stars'],
    repoUrl: 'https://github.com/NousResearch/hermes-agent',
    downloadUrl: 'https://github.com/NousResearch/hermes-agent/releases',
    docsUrl: 'https://hermes-agent.nousresearch.com/docs/',
    installCommand: 'git clone https://github.com/NousResearch/hermes-agent.git && cd hermes-agent',
    commands: [
      { title: 'Clonar Hermes Agent', description: 'Baixa o repositório oficial da Nous Research', command: 'git clone https://github.com/NousResearch/hermes-agent.git && cd hermes-agent' }
    ],
    supportedStacks: [
      { name: 'Python + Modular Skills Engine', description: 'Execução segura de ferramentas, código e skills versionadas.' },
      { name: 'MCP + Gateways (CLI, Telegram, Discord)', description: 'Acesso unificado em múltiplos dispositivos e canais.' },
      { name: 'Ollama / llama.cpp / vLLM / OpenRouter', description: 'Backend agnóstico compatível com modelos locais ou remotos.' }
    ],
    installationSteps: [
      { title: 'Clonar Repositório Oficial', description: 'Clone `NousResearch/hermes-agent` e siga a documentação oficial em `hermes-agent.nousresearch.com/docs/`.', command: 'git clone https://github.com/NousResearch/hermes-agent.git' },
      { title: 'Configurar Provedor & Gateways', description: 'Defina seu modelo padrão (ex: local Ollama/vLLM) e habilite canais e servidores MCP desejados.' }
    ],
    supportedDistros: [{ name: 'Linux / macOS / WSL2 / Docker', command: 'git clone https://github.com/NousResearch/hermes-agent.git' }],
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: true, cli: true },
    deployDescription: 'Rode em servidor dedicado Linux/Docker para operar como daemon 24/7 com memória persistente.',
    deployDetails: {
      cli: { description: 'Execução direta via terminal após configurar variáveis do provedor e skills.', script: 'git clone https://github.com/NousResearch/hermes-agent.git && cd hermes-agent' }
    },
    metrics: { tokensPerSec: 'Conforme motor local/API', vramUsage: 'Nulo no orquestrador', latency: 'Baixa', efficiency: 'Altíssima retenção de skills', scores: { 'Comunidade/Stars': 10, 'Memória/Skills': 10, 'Versatilidade': 10 } },
    applicabilityMetrics: { enterpriseReady: 82, researchFocus: 95, personalUse: 100, edgeComputing: 75 },
    implementationGuide: 'Consulte `hermes-agent.nousresearch.com/docs/` para configurar isolamento de ferramentas e memória persistente em disco.'
  },
  {
    id: 'project-airi',
    position: 86,
    name: 'Project AIRI',
    focus: 'Companheiro e assistente pessoal AI self-hosted (~52k+ stars) com voz em tempo real, avatar Live2D/VRM, visão e integração nativa com desktop, navegador e jogos',
    advantages: [
      { tag: 'Avatar 3D VRM / Live2D + Voz Real-Time', explanation: 'Interface responsiva com síntese vocal, STT local e animações expressivas em desktop ou navegador.' },
      { tag: 'WebGPU / Desktop / Multi-Canal', explanation: 'Funciona no navegador (WebGPU/Wasm), Electron desktop e integra Discord, Telegram, Minecraft e Factorio.' },
      { tag: '100% Self-Hosted & Open-Source', explanation: 'Sem assinatura fechada: conecte Ollama, llama.cpp, Whisper e TTS locais.' }
    ],
    examples: 'Companheiro desktop estilo JARVIS/AI-chan com voz natural, copiloto de tela e presença em Discord',
    detailedExamples: [
      { title: 'Assistente Desktop com Avatar VRM & Voz Local', description: 'Inicie o app desktop do Project AIRI conectado ao Ollama + Whisper + Kokoro/Piper para conversar em tempo real.' },
      { title: 'Presença Multi-Canal (Discord + Jogos)', description: 'Conecte o mesmo cérebro de memória ao Discord e a módulos de automação.' }
    ],
    hardwareMin: '8 GB RAM / 4 vCPU / 10 GB SSD',
    hardwareRec: '16 GB RAM / GPU 8GB+ VRAM / 25 GB NVMe',
    difficulty: 'Fácil',
    targetAudience: 'Entusiastas de Assistentes Multimodais, Criadores, Gamers e Self-Hosters',
    audiences: [
      { title: 'Usuários de Assistentes Pessoais com Voz & Face', description: 'Une presença visual Live2D/VRM, audição e fala em baixa latência.' },
      { title: 'Desenvolvedores TypeScript / WebGPU', description: 'Stack moderna pronta para estender com novos módulos.' }
    ],
    subcategories: ['JARVIS Stack', 'Voz Real-Time', 'VRM/Live2D', '52k+ Stars'],
    repoUrl: 'https://github.com/moeru-ai/airi',
    downloadUrl: 'https://github.com/moeru-ai/airi/releases',
    docsUrl: 'https://airi.moeru.ai/docs/',
    installCommand: 'git clone https://github.com/moeru-ai/airi.git && cd airi && pnpm install',
    commands: [
      { title: 'Clonar & Instalar Dependências', description: 'Prepara o workspace TypeScript/Electron do AIRI', command: 'git clone https://github.com/moeru-ai/airi.git && cd airi && pnpm install' },
      { title: 'Rodar Modo Web', description: 'Inicia interface web local via Vite', command: 'pnpm dev' }
    ],
    supportedStacks: [
      { name: 'TypeScript + Vue + Electron / Tauri + WebGPU', description: 'Renderização 3D VRM e Live2D fluida no navegador ou desktop.' },
      { name: 'Whisper STT + Kokoro/Piper/ElevenLabs TTS', description: 'Pipeline de voz bidirecional com VAD em tempo real.' },
      { name: 'Ollama / OpenAI-compat / Discord / Telegram', description: 'Provedores de LLM locais e conectores de mensageria.' }
    ],
    installationSteps: [
      { title: 'Baixar Release Desktop ou Clonar', description: 'Baixe o instalador em GitHub Releases ou rode localmente com `pnpm install && pnpm dev`.', command: 'pnpm install && pnpm dev' },
      { title: 'Conectar LLM & Áudio Locais', description: 'Configure seu endpoint Ollama/llama.cpp e motores STT/TTS nas configurações da interface.' }
    ],
    supportedDistros: [{ name: 'Windows / macOS / Linux / Web (WebGPU)', command: 'pnpm dev' }],
    deployMethods: { dragNDrop: true, autoDeploy: true, ftp: false, upload: true, cli: true },
    metrics: { tokensPerSec: 'Streaming áudio + texto', vramUsage: 'Compartilhada com WebGPU/LLM', latency: 'Baixa (VAD local)', efficiency: 'Excelente UX multimodal', scores: { 'Voz & Avatar': 10, 'Self-Hosted': 10, 'Comunidade': 10 } },
    applicabilityMetrics: { enterpriseReady: 55, researchFocus: 85, personalUse: 100, edgeComputing: 70 },
    implementationGuide: 'Para operação 100% offline, aponte o provedor de chat para Ollama local e use WebGPU/Whisper local para transcrição.'
  },
  {
    id: 'eigent-ai',
    position: 87,
    name: 'Eigent (AI Coworker Desktop)',
    focus: 'Aplicativo desktop open-source de "AI Coworker" multi-agente (~16k+ stars) construído sobre CAMEL para coordenar pesquisa, código, browser e arquivos em paralelo',
    advantages: [
      { tag: 'Força de Trabalho Multi-Agente Desktop', explanation: 'Decompõe tarefas complexas entre agentes especialistas (Developer, Search, Document, Multimodal) em paralelo.' },
      { tag: '100% Local & MCP Ready', explanation: 'Suporta Ollama, vLLM e APIs externas mantendo execução e arquivos no seu computador.' },
      { tag: 'Human-in-the-Loop Visual', explanation: 'Acompanhe cada etapa, aprovações e entregáveis em um painel desktop limpo.' }
    ],
    examples: 'Coworker autônomo no desktop para gerar relatórios, automatizar planilhas, pesquisar e programar',
    detailedExamples: [
      { title: 'Equipe Autônoma de Desktop em Paralelo', description: 'Dê um objetivo complexo no Eigent e veja o Developer Agent e Search Agent colaborarem localmente com entrega em arquivos reais.' }
    ],
    hardwareMin: '8 GB RAM / 4 vCPU / 15 GB SSD',
    hardwareRec: '16 GB RAM / 8 vCPU / 30 GB NVMe',
    difficulty: 'Fácil',
    targetAudience: 'Profissionais de Produto, Pesquisadores, Devs e Usuários Desktop',
    audiences: [
      { title: 'Usuários Buscando Coworker Desktop Open-Source', description: 'Alternativa open-source a assistentes de desktop fechados sem lock-in.' },
      { title: 'Times usando CAMEL-AI & MCP', description: 'Interface gráfica polida sobre orquestração multi-agente madura.' }
    ],
    subcategories: ['JARVIS Stack', 'Desktop Coworker', 'CAMEL-AI', '16k+ Stars'],
    repoUrl: 'https://github.com/eigent-ai/eigent',
    downloadUrl: 'https://github.com/eigent-ai/eigent/releases',
    docsUrl: 'https://docs.eigent.ai/',
    installCommand: 'git clone https://github.com/eigent-ai/eigent.git',
    commands: [
      { title: 'Clonar Eigent', description: 'Obtém o código-fonte do aplicativo desktop', command: 'git clone https://github.com/eigent-ai/eigent.git && cd eigent' }
    ],
    supportedStacks: [
      { name: 'Electron + React + TypeScript', description: 'Workspace desktop moderno com painel multi-agente.' },
      { name: 'CAMEL-AI Workforce + MCP', description: 'Agentes paralelos especializados com suporte a ferramentas MCP.' },
      { name: 'Ollama / vLLM / OpenAI / Anthropic', description: 'Compatível com modelos locais e comerciais.' }
    ],
    installationSteps: [
      { title: 'Baixar Instalador Oficial', description: 'Baixe o instalador macOS/Windows/Linux na aba Releases do GitHub ou configure localmente via `docs.eigent.ai`.' }
    ],
    supportedDistros: [{ name: 'macOS / Windows / Linux Desktop', command: 'git clone https://github.com/eigent-ai/eigent.git' }],
    deployMethods: { dragNDrop: true, autoDeploy: false, ftp: false, upload: true, cli: true },
    metrics: { tokensPerSec: 'Execução paralela multi-agente', vramUsage: 'Nulo no app', latency: 'Moderada (multi-etapa)', efficiency: 'Alta paralelização', scores: { 'Desktop UX': 10, 'Multi-Agente': 9, 'Local-First': 9 } },
    applicabilityMetrics: { enterpriseReady: 82, researchFocus: 88, personalUse: 96, edgeComputing: 65 },
    implementationGuide: 'Configure seus servidores MCP locais (filesystem, browser, git) e conecte um modelo com bom tool-calling para melhores resultados.'
  },
  {
    id: 'leon-ai',
    position: 88,
    name: 'Leon AI',
    focus: 'Assistente pessoal open-source clássico (~16k+ stars) em Node.js e Python focado em privacidade, execução offline, voz bidirecional, skills modulares e MCP',
    advantages: [
      { tag: 'Privacidade Offline & Voz', explanation: 'Suporta reconhecimento de fala e síntese de voz localmente no servidor ou desktop.' },
      { tag: 'Arquitetura Modular de Skills', explanation: 'Crie facilmente novas habilidades em Python/Node ou integre workflows e servidores MCP.' },
      { tag: 'Web UI + CLI + API', explanation: 'Interface web elegante incluída para conversar por texto ou áudio com histórico.' }
    ],
    examples: 'Assistente doméstico/homelab estilo JARVIS, controle de scripts do servidor por voz e automação pessoal',
    detailedExamples: [
      { title: 'Servidor Pessoal de Voz & Skills no Homelab', description: 'Instale o Leon CLI no seu servidor Linux e converse pelo navegador ou microfone mantendo 100% dos dados privados.' }
    ],
    hardwareMin: '4 GB RAM / 2 vCPU / 10 GB SSD',
    hardwareRec: '8 GB RAM / 4 vCPU / 20 GB SSD',
    difficulty: 'Fácil',
    targetAudience: 'Entusiastas de Homelab, Devs Node.js/Python e Fãs de Assistentes Pessoais',
    audiences: [
      { title: 'Donos de Homelab & Servidores Pessoais', description: 'Roda contínuo no servidor doméstico atendendo por Web UI ou API.' },
      { title: 'Criadores de Skills Personalizadas', description: 'SDK simples para ensinar novas ações em Python ou JavaScript.' }
    ],
    subcategories: ['JARVIS Stack', 'Personal Assistant', 'Voz Offline', '16k+ Stars'],
    repoUrl: 'https://github.com/leon-ai/leon',
    downloadUrl: 'https://github.com/leon-ai/leon/releases',
    docsUrl: 'https://docs.getleon.ai/',
    installCommand: 'npm install --global @leon-ai/cli && leon create birth',
    commands: [
      { title: 'Instalar & Criar Instância', description: 'Instala a CLI oficial do Leon e cria seu assistente', command: 'npm install --global @leon-ai/cli && leon create birth' },
      { title: 'Iniciar Leon', description: 'Inicia servidor TCP/HTTP e interface web', command: 'leon start' }
    ],
    supportedStacks: [
      { name: 'Node.js + Fastify + Python Bridge', description: 'Núcleo em Node com execução poliglota de skills Python.' },
      { name: 'STT / TTS Local + LLM / MCP', description: 'Pipeline modular de voz, NLU e chamada de ferramentas.' }
    ],
    installationSteps: [
      { title: 'Instalar CLI & Criar Instância', description: 'Instale `@leon-ai/cli` globalmente e rode `leon create birth`.', command: 'npm install --global @leon-ai/cli && leon create birth' },
      { title: 'Iniciar & Abrir Web UI', description: 'Execute `leon start` e acesse `http://localhost:1337`.' }
    ],
    supportedDistros: [{ name: 'Linux / macOS / Windows / Docker', command: 'leon start' }],
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: true, cli: true },
    metrics: { tokensPerSec: 'Baixíssimo overhead NLU/LLM', vramUsage: 'Leve', latency: 'Baixa', efficiency: 'Muito estável em 24/7', scores: { 'Privacidade': 10, 'Skills': 9, 'Maturidade': 9 } },
    applicabilityMetrics: { enterpriseReady: 70, researchFocus: 75, personalUse: 98, edgeComputing: 85 },
    implementationGuide: 'Consulte `docs.getleon.ai` para habilitar módulos de voz offline e escrever skills próprias em minutos.'
  },
  {
    id: 'open-llm-vtuber',
    position: 89,
    name: 'Open-LLM-VTuber',
    focus: 'Companheiro de IA por voz em tempo real 100% offline com percepção visual de tela/câmera, Live2D interativo e suporte completo a Ollama/llama.cpp',
    advantages: [
      { tag: 'Conversa Contínua por Voz + Interrupção', explanation: 'VAD automático permite conversar naturalmente por voz sem apertar botões, funcionando totalmente offline.' },
      { tag: 'Visão de Tela & Webcam em Tempo Real', explanation: 'Pode observar sua tela ou câmera e reagir contextualmente junto com modelos VLM.' },
      { tag: 'Live2D + Múltiplos Motores STT/TTS', explanation: 'Integra Whisper/Sherpa-ONNX, Kokoro/EdgeTTS/GPT-SoVITS e Ollama/vLLM.' }
    ],
    examples: 'Assistente desktop falante 100% offline com visão de tela, companheiro interativo para streaming/estudo',
    detailedExamples: [
      { title: 'Assistente Offline Multimodal (Voz + Visão + Live2D)', description: 'Suba o servidor Python conectado ao Ollama + Sherpa-ONNX + Kokoro TTS e converse por voz enquanto o avatar reage em tempo real.' }
    ],
    hardwareMin: '8 GB RAM / 4 vCPU / 15 GB SSD',
    hardwareRec: '16 GB RAM / GPU 8–12GB VRAM / 30 GB NVMe',
    difficulty: 'Fácil',
    targetAudience: 'Entusiastas de IA Offline, Streamers e Usuários de Assistentes Multimodais',
    audiences: [
      { title: 'Quem Quer IA Falante 100% Offline', description: 'Roda STT, LLM e TTS localmente sem depender da nuvem.' },
      { title: 'Criadores de Conteúdo & Power Users', description: 'Suporte a captura de tela, câmera e avatares Live2D customizáveis.' }
    ],
    subcategories: ['JARVIS Stack', 'Voz Offline', 'Visão & Live2D', 'Desktop/Web'],
    repoUrl: 'https://github.com/Open-LLM-VTuber/Open-LLM-VTuber',
    downloadUrl: 'https://github.com/Open-LLM-VTuber/Open-LLM-VTuber/releases',
    docsUrl: 'https://open-llm-vtuber.github.io/',
    installCommand: 'git clone https://github.com/Open-LLM-VTuber/Open-LLM-VTuber.git --recursive',
    commands: [
      { title: 'Clonar com Submódulos', description: 'Baixa projeto e frontend Live2D', command: 'git clone https://github.com/Open-LLM-VTuber/Open-LLM-VTuber.git --recursive' },
      { title: 'Iniciar com uv', description: 'Executa servidor local com gerenciamento uv', command: 'uv run run_server.py' }
    ],
    supportedStacks: [
      { name: 'Python + WebSockets + Live2D Web/Electron', description: 'Comunicação full-duplex de áudio e eventos visuais.' },
      { name: 'Faster-Whisper / Sherpa-ONNX + Kokoro / GPT-SoVITS', description: 'Motores de voz offline de baixíssima latência.' },
      { name: 'Ollama / llama.cpp / vLLM / LM Studio', description: 'Compatível com modelos texto e visão (VLM).' }
    ],
    installationSteps: [
      { title: 'Clonar & Configurar `conf.yaml`', description: 'Clone com `--recursive`, configure LLM/STT/TTS em `conf.yaml` e execute `uv run run_server.py`.', command: 'uv run run_server.py' }
    ],
    supportedDistros: [{ name: 'Windows / macOS / Linux / Docker', command: 'uv run run_server.py' }],
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: true, cli: true },
    metrics: { tokensPerSec: 'Baixa latência áudio-a-áudio', vramUsage: '4–10 GB (com STT/TTS/LLM local)', latency: '< 800ms ponta-a-ponta', efficiency: 'Fluidez em tempo real', scores: { 'Voz Offline': 10, 'Multimodal': 9, 'Offline-First': 10 } },
    applicabilityMetrics: { enterpriseReady: 55, researchFocus: 85, personalUse: 100, edgeComputing: 70 },
    implementationGuide: 'Use `uv` para instalar dependências em segundos e habilite `sherpa_onnx` + `kokoro` se quiser voz instantânea em CPU.'
  },
  {
    id: 'pipecat-ai',
    position: 90,
    name: 'Pipecat',
    focus: 'Framework Python open-source líder para construir agentes JARVIS de voz e vídeo em tempo real com pipelines de áudio/VLM, VAD, interrupção e +200 integrações',
    advantages: [
      { tag: 'Pipelines Streaming Ultrabaixa Latência', explanation: 'Processa áudio em frames contínuos conectando VAD (Silero), STT, LLM/VLM e TTS sem travamentos.' },
      { tag: 'Detecção de Turno & Interrupção Natural', explanation: 'Permite interromper o assistente no meio da fala como em conversas humanas reais.' },
      { tag: 'Agnóstico a Transporte & Motores', explanation: 'Suporta WebRTC (Daily/SmallWebRTC), WebSockets, telefonia SIP/Twilio e modelos locais (Ollama, Whisper, Kokoro).' }
    ],
    examples: 'Motor de voz em tempo real para assistentes JARVIS, atendentes telefônicos IA e tutores multimodais',
    detailedExamples: [
      { title: 'Agente de Voz Local com WebRTC + Ollama', description: 'Monte um pipeline `SmallWebRTCTransport -> WhisperSTT -> OllamaLLM -> KokoroTTS` em menos de 100 linhas de Python.' },
      { title: 'Assistente Multimodal com Visão de Câmera', description: 'Envie frames de vídeo junto com áudio para VLMs responderem sobre objetos ou telas.' }
    ],
    hardwareMin: '4 GB RAM / 2 vCPU / 5 GB SSD',
    hardwareRec: '8–16 GB RAM / 4+ vCPU / GPU opcional p/ STT/TTS local',
    difficulty: 'Médio',
    targetAudience: 'Engenheiros de IA, Desenvolvedores de Voz/WebRTC e Times de Produto',
    audiences: [
      { title: 'Desenvolvedores de Assistentes de Voz Reais', description: 'Arquitetura modular para construir seu próprio JARVIS sob medida.' },
      { title: 'Times de Telefonia, Atendimento & Real-Time AI', description: 'Pronto para produção com observabilidade, interrupções e WebRTC.' }
    ],
    subcategories: ['JARVIS Stack', 'Voice AI Framework', 'WebRTC', 'Python'],
    repoUrl: 'https://github.com/pipecat-ai/pipecat',
    downloadUrl: 'https://github.com/pipecat-ai/pipecat/releases',
    docsUrl: 'https://docs.pipecat.ai/',
    installCommand: 'pip install pipecat-ai',
    commands: [
      { title: 'Instalar Core', description: 'Instala Pipecat com extras conforme provedor', command: 'pip install "pipecat-ai[webrtc,silero,ollama]"' }
    ],
    supportedStacks: [
      { name: 'Python Asyncio + WebRTC / WebSockets / SIP', description: 'Transporte bidirecional em tempo real de áudio e vídeo.' },
      { name: 'Silero VAD + Smart Turn Detection', description: 'Corte natural de pausas e interrupções humanas.' },
      { name: '200+ Conectores (Ollama, Whisper, Kokoro, Gemini Live, OpenAI Realtime)', description: 'Flexibilidade total entre local e nuvem.' }
    ],
    installationSteps: [
      { title: 'Instalar Pacote com Extras', description: 'Escolha apenas os plugins de transporte, STT, LLM e TTS que deseja usar.', command: 'pip install "pipecat-ai[silero,webrtc]"' },
      { title: 'Rodar Exemplo Local', description: 'Execute um dos bots de exemplo do repositório e conecte pelo browser WebRTC.' }
    ],
    supportedDistros: [{ name: 'Linux / macOS / Windows / Docker', command: 'pip install pipecat-ai' }],
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: true, cli: true },
    metrics: { tokensPerSec: 'Streaming Frame-by-Frame', vramUsage: 'Nulo no framework', latency: '300–600ms voz-a-voz', efficiency: 'Líder em Voice Pipelines', scores: { 'Latência Voz': 10, 'Modularidade': 10, 'Produção': 9 } },
    applicabilityMetrics: { enterpriseReady: 95, researchFocus: 92, personalUse: 90, edgeComputing: 75 },
    implementationGuide: 'Comece pelo transporte `SmallWebRTCTransport` em desenvolvimento local para testar latência direto no navegador sem conta externa.'
  },
  {
    id: 'livekit-agents',
    position: 91,
    name: 'LiveKit Agents',
    focus: 'Framework open-source da LiveKit para construir assistentes de voz e vídeo WebRTC escaláveis estilo JARVIS com worker distribuído, turn detection e MCP',
    advantages: [
      { tag: 'WebRTC Industrial + Self-Hosted', explanation: 'Roda sobre o servidor LiveKit SFU open-source garantindo áudio cristalino mesmo em redes instáveis.' },
      { tag: 'Semantic Turn Detection & Noise Cancellation', explanation: 'Modelos open-weights integrados para distinguir pausas de fim de frase e limpar ruído de fundo.' },
      { tag: 'Function Calling + MCP + Telefonia SIP', explanation: 'Conecta ferramentas Python/Node.js e ligações telefônicas nativamente.' }
    ],
    examples: 'Assistentes de voz/vídeo corporativos, copilotos por WebRTC em apps web/mobile, centrais inteligentes SIP',
    detailedExamples: [
      { title: 'Worker de Voz Self-Hosted com LiveKit Server', description: 'Suba `livekit-server --dev` localmente e execute um worker Python `AgentSession` com Whisper, Ollama e Piper/Kokoro.' }
    ],
    hardwareMin: '4 GB RAM / 2 vCPU / 5 GB SSD',
    hardwareRec: '8–16 GB RAM / 4+ vCPU / 20 GB NVMe',
    difficulty: 'Médio',
    targetAudience: 'Engenheiros Full-Stack, Times de Voz/Vídeo Real-Time e Arquitetos',
    audiences: [
      { title: 'Produtos Web & Mobile em Tempo Real', description: 'SDKs prontos para React, iOS, Android e Flutter conectados ao agente.' },
      { title: 'Infra Self-Hosted Escalável', description: 'Workers stateless que escalam horizontalmente junto ao LiveKit SFU.' }
    ],
    subcategories: ['JARVIS Stack', 'WebRTC', 'Voice & Video', 'Enterprise'],
    repoUrl: 'https://github.com/livekit/agents',
    downloadUrl: 'https://github.com/livekit/agents/releases',
    docsUrl: 'https://docs.livekit.io/agents/',
    installCommand: 'pip install livekit-agents',
    commands: [
      { title: 'Instalar SDK Python', description: 'Instala LiveKit Agents e plugins', command: 'pip install "livekit-agents[silero,turn-detector]"' },
      { title: 'Rodar em Modo Console', description: 'Testa conversa por voz direto no terminal', command: 'python agent.py console' }
    ],
    supportedStacks: [
      { name: 'LiveKit WebRTC SFU + Python/Node Workers', description: 'Mídia resiliente em tempo real para web, mobile e telefonia SIP.' },
      { name: 'Plugins Ollama, OpenAI, Gemini Live, Deepgram, Cartesia, Kokoro', description: 'Troca rápida entre modelos locais e nuvem.' }
    ],
    installationSteps: [
      { title: 'Instalar SDK & Testar no Console', description: 'Instale `livekit-agents` e use `python agent.py console` para falar direto pelo microfone antes de subir o servidor LiveKit.' }
    ],
    supportedDistros: [{ name: 'Linux / macOS / Windows / Docker / K8s', command: 'pip install livekit-agents' }],
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: true, cli: true },
    metrics: { tokensPerSec: 'Streaming WebRTC full-duplex', vramUsage: 'Nulo no worker base', latency: '< 450ms voz-a-voz', efficiency: 'Escalabilidade horizontal', scores: { 'WebRTC': 10, 'Produção': 10, 'Turn Detection': 10 } },
    applicabilityMetrics: { enterpriseReady: 98, researchFocus: 88, personalUse: 86, edgeComputing: 70 },
    implementationGuide: 'Use o modo `console` integrado para prototipar rápido no terminal e depois aponte para um `livekit-server` self-hosted.'
  },
  {
    id: 'open-interpreter-01',
    position: 92,
    name: '01 (Open Interpreter 01 OS)',
    focus: 'Interface e sistema operacional de voz open-source (~10k+ stars) inspirado no computador de Star Trek e JARVIS para operar desktop, apps e hardware ESP32 por linguagem natural',
    advantages: [
      { tag: 'Software + Hardware Portátil (ESP32)', explanation: 'Roda como servidor de voz para PC/Mac/Linux e oferece firmware para dispositivos físicos estilo walkie-talkie/pendant.' },
      { tag: 'Execução Direta no Sistema via Open Interpreter', explanation: 'Transforma comandos falados em scripts Python/Bash, automações GUI e manipulação de arquivos.' },
      { tag: 'Modo 100% Local Disponível', explanation: 'Compatível com `01 --local` usando modelos locais + Whisper + Piper TTS.' }
    ],
    examples: 'Controle do computador inteiro por voz, dispositivo físico DIY de bolso conectado ao servidor doméstico',
    detailedExamples: [
      { title: 'Servidor de Voz Local (`01 --local`)', description: 'Execute o 01 localmente para ditar tarefas complexas ("organize meus downloads e gere um PDF resumo") com resposta falada.' }
    ],
    hardwareMin: '8 GB RAM / 4 vCPU / 15 GB SSD',
    hardwareRec: '16 GB RAM / GPU 8GB+ VRAM / 30 GB NVMe',
    difficulty: 'Médio',
    targetAudience: 'Makers, Hardware Hackers e Entusiastas de Computação por Voz',
    audiences: [
      { title: 'Makers & DIY Hardware (ESP32)', description: 'Permite construir seu próprio comunicador físico conectado ao servidor Open Interpreter.' },
      { title: 'Power Users de Automação por Voz', description: 'Vai além de perguntas: executa código e scripts reais no SO.' }
    ],
    subcategories: ['JARVIS Stack', 'Voice OS', 'ESP32 Hardware', '10k+ Stars'],
    repoUrl: 'https://github.com/openinterpreter/01',
    downloadUrl: 'https://github.com/openinterpreter/01/releases',
    docsUrl: 'https://01.openinterpreter.com/',
    installCommand: 'pip install 01os',
    commands: [
      { title: 'Iniciar Servidor 01', description: 'Inicia interface de voz do 01 OS', command: '01' },
      { title: 'Modo Offline Local', description: 'Executa pipeline local sem APIs externas', command: '01 --local' }
    ],
    supportedStacks: [
      { name: 'Open Interpreter Core + WebSocket Audio Server', description: 'Execução de código local acionada por stream de áudio.' },
      { name: 'Whisper + Piper TTS + Firmware ESP32/M5Stack', description: 'Stack completa de hardware e software aberto.' }
    ],
    installationSteps: [
      { title: 'Instalar Pacote & Dependências Áudio', description: 'Instale `01os`, garanta ffmpeg/portaudio no sistema e rode `01 --local`.' }
    ],
    supportedDistros: [{ name: 'macOS / Linux / Windows / ESP32', command: 'pip install 01os' }],
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: false, cli: true },
    metrics: { tokensPerSec: 'Streaming áudio + código', vramUsage: 'Conforme LLM/Whisper local', latency: 'Baixa', efficiency: 'Automação real de SO', scores: { 'Hardware/IoT': 10, 'Automação SO': 9, 'Conceito JARVIS': 10 } },
    applicabilityMetrics: { enterpriseReady: 55, researchFocus: 90, personalUse: 96, edgeComputing: 85 },
    implementationGuide: 'Teste primeiro no computador rodando `01` em ambiente isolado antes de parear dispositivos físicos ESP32 na rede local.'
  },
  {
    id: 'open-voice-os',
    position: 93,
    name: 'OpenVoiceOS (OVOS)',
    focus: 'Plataforma e sistema operacional de voz open-source orientado à privacidade (sucessor comunitário do Mycroft) para criar assistentes domésticos tipo JARVIS em Linux e Raspberry Pi',
    advantages: [
      { tag: 'Substituto Soberano de Alexa / Google Home', explanation: 'Roda em Raspberry Pi, desktops Linux e smart displays sem gravar nem enviar áudio para Big Techs.' },
      { tag: 'Arquitetura Messagebus + HiveMind', explanation: 'Permite múltiplos satélites de microfone pela casa conectados a um servidor central com GPU.' },
      { tag: 'Integração Home Assistant & LLMs Locais', explanation: 'Plugins de persona conectam OVOS ao Ollama/llama.cpp para respostas inteligentes fora das skills fixas.' }
    ],
    examples: 'Assistente de voz residencial em Raspberry Pi, terminais de voz distribuídos pela casa integrados ao Home Assistant',
    detailedExamples: [
      { title: 'Rede Residencial de Satélites de Voz + LLM', description: 'Instale o OVOS em um mini PC ou Raspberry Pi com `ovos-installer` e conecte ao Ollama + Home Assistant.' }
    ],
    hardwareMin: '2 GB RAM / Raspberry Pi 4 ou 2 vCPU / 16 GB SD/SSD',
    hardwareRec: '4–8 GB RAM / 4 vCPU / 32 GB SSD',
    difficulty: 'Médio',
    targetAudience: 'Entusiastas de Automação Residencial, Privacidade e Raspberry Pi',
    audiences: [
      { title: 'Usuários de Casa Inteligente Privada', description: 'Controle luzes, mídia, alarmes e LLMs sem microfones proprietários.' },
      { title: 'Desenvolvedores Python / Linux Embedded', description: 'Sistema de skills e plugins altamente modular sobre barramento de eventos.' }
    ],
    subcategories: ['JARVIS Stack', 'Voice OS', 'Raspberry Pi', 'Privacy'],
    repoUrl: 'https://github.com/OpenVoiceOS/OpenVoiceOS',
    downloadUrl: 'https://github.com/OpenVoiceOS/ovos-installer/releases',
    docsUrl: 'https://openvoiceos.github.io/ovos-technical-manual/',
    installCommand: 'sh -c "$(curl -s https://raw.githubusercontent.com/OpenVoiceOS/ovos-installer/main/installer.sh)"',
    commands: [
      { title: 'Instalador Oficial OVOS', description: 'Guia interativo para Raspberry Pi, Debian, Ubuntu e containers', command: 'sh -c "$(curl -s https://raw.githubusercontent.com/OpenVoiceOS/ovos-installer/main/installer.sh)"' }
    ],
    supportedStacks: [
      { name: 'OVOS Messagebus + HiveMind', description: 'Arquitetura distribuída servidor + satélites leves.' },
      { name: 'OpenWakeWord / Precise + Piper TTS + Whisper + Ollama Persona', description: 'Wake-word customizável ("Hey Jarvis") 100% local.' }
    ],
    installationSteps: [
      { title: 'Executar `ovos-installer`', description: 'Escolha instalação nativa ou container Docker, selecione microfone/alto-falante e habilite o plugin LLM Persona.' }
    ],
    supportedDistros: [{ name: 'Debian / Ubuntu / Raspberry Pi OS / Docker', command: 'curl -s https://raw.githubusercontent.com/OpenVoiceOS/ovos-installer/main/installer.sh | sh' }],
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: false, cli: true },
    metrics: { tokensPerSec: 'Wake-word instantâneo local', vramUsage: 'Roda até sem GPU em CPU ARM', latency: 'Baixa com Piper TTS', efficiency: 'Líder em Edge/Raspberry Pi', scores: { 'Privacidade': 10, 'Smart Home': 10, 'Edge/ARM': 10 } },
    applicabilityMetrics: { enterpriseReady: 70, researchFocus: 82, personalUse: 98, edgeComputing: 100 },
    implementationGuide: 'Configure o `ovos-solver-openai-plugin` apontando para seu Ollama local para combinar comandos rápidos de casa inteligente com conversas abertas.'
  },
  {
    id: 'ailis-agent',
    position: 94,
    name: 'AILIS (Tauri 3D VRM Desktop Agent)',
    focus: 'Assistente desktop leve em Tauri + Rust com avatar 3D VRM interativo, chat por voz, memória de longo prazo e capacidades de agente computer-use local',
    advantages: [
      { tag: 'Binário Leve em Tauri + Avatar 3D VRM', explanation: 'Consome muito menos RAM que apps Electron mantendo avatar 3D expressivo na área de trabalho.' },
      { tag: 'Leitura de Tela, Arquivos & Código', explanation: 'Opera ferramentas locais de arquivo, código e contexto de tela via Ollama ou APIs.' }
    ],
    examples: 'Companheiro desktop 3D estilo JARVIS/AI assistant com baixo consumo e integração local Ollama',
    detailedExamples: [
      { title: 'Companheiro 3D VRM em Desktop com Ollama', description: 'Instale o AILIS, carregue seu modelo VRM e conecte ao Ollama local para assistência com voz e ferramentas.' }
    ],
    hardwareMin: '8 GB RAM / 4 vCPU / 5 GB SSD',
    hardwareRec: '16 GB RAM / GPU 8GB+ / 15 GB NVMe',
    difficulty: 'Fácil',
    targetAudience: 'Entusiastas de IA Desktop, Usuários Ollama e Criadores',
    audiences: [
      { title: 'Usuários de PC Doméstico', description: 'App leve em Tauri com interface 3D, voz e memória contínua.' }
    ],
    subcategories: ['JARVIS Stack', 'Tauri 3D VRM', 'Desktop UI', 'Ollama'],
    repoUrl: 'https://github.com/haowenGuo/AILIS',
    downloadUrl: 'https://github.com/haowenGuo/AILIS/releases',
    docsUrl: 'https://github.com/haowenGuo/AILIS#readme',
    installCommand: 'git clone https://github.com/haowenGuo/AILIS.git && cd AILIS && npm install',
    commands: [
      { title: 'Clonar & Desenvolver', description: 'Prepara ambiente Tauri + frontend', command: 'git clone https://github.com/haowenGuo/AILIS.git && cd AILIS && npm install && npm run tauri dev' }
    ],
    supportedStacks: [
      { name: 'Tauri (Rust) + TypeScript + Three.js VRM', description: 'Baixo consumo de memória com renderização 3D nativa.' },
      { name: 'Ollama / OpenAI-compat + Voz STT/TTS + Tools', description: 'Agente local com memória persistente e ferramentas de sistema.' }
    ],
    installationSteps: [
      { title: 'Baixar Release ou Build Tauri', description: 'Baixe o instalador em Releases ou compile com Rust + Node.js.' }
    ],
    supportedDistros: [{ name: 'Windows / macOS / Linux (Tauri)', command: 'npm run tauri dev' }],
    deployMethods: { dragNDrop: true, autoDeploy: false, ftp: false, upload: true, cli: true },
    metrics: { tokensPerSec: 'Via Ollama local', vramUsage: 'Baixo (app Tauri)', latency: 'Baixa', efficiency: 'Muito mais leve que Electron', scores: { 'Eficiência Tauri': 10, '3D VRM': 9, 'Local-First': 9 } },
    applicabilityMetrics: { enterpriseReady: 45, researchFocus: 75, personalUse: 96, edgeComputing: 85 },
    implementationGuide: 'Ideal para quem busca um assistente visual leve no desktop sem abrir mão de memória e automação local.'
  },
  {
    id: 'fullstack-agent',
    position: 95,
    name: 'Fullstack Agent (Jarvis Modular Kit)',
    focus: 'Kit modular viral open-source para dar voz (wake-word/push-to-talk), memória em Markdown/Obsidian, visualizador holográfico e hand-tracking webcam a agentes locais',
    advantages: [
      { tag: 'Experiência JARVIS Completa em Camadas', explanation: 'Integra cérebro (Claude Code/LLM), memória em texto plano, voz bidirecional, rosto holográfico reativo e gestos (`barehands`).' },
      { tag: 'Memory Vault Auditável em Markdown', explanation: 'Toda memória de longo prazo fica legível e editável como arquivos Markdown no seu disco.' }
    ],
    examples: 'Transformar CLI/coding agent em um painel holográfico controlado por voz e gestos estilo Homem de Ferro',
    detailedExamples: [
      { title: 'Estação Holográfica com Voz & Memory Vault', description: 'Instale os módulos de voz (`backtalk`), visualizador de circuito e rastreamento de mãos para interagir por fala e gestos.' }
    ],
    hardwareMin: '8 GB RAM / 4 vCPU / 5 GB SSD',
    hardwareRec: '16 GB RAM / Webcam + Microfone / 15 GB SSD',
    difficulty: 'Médio',
    targetAudience: 'Makers, Devs Experimentando HCI Agêntica e Fãs de Setup JARVIS',
    audiences: [
      { title: 'Entusiastas de Interfaces Futuristas / HCI', description: 'Combina voz, visualizador holográfico e controle por gestos via webcam.' }
    ],
    subcategories: ['JARVIS Stack', 'Holographic HUD', 'Memory Vault', 'Voice & Gestures'],
    repoUrl: 'https://github.com/jaredrhod/fullstack-agent',
    downloadUrl: 'https://github.com/jaredrhod/fullstack-agent/releases',
    docsUrl: 'https://github.com/jaredrhod/fullstack-agent#readme',
    installCommand: 'git clone https://github.com/jaredrhod/fullstack-agent.git',
    commands: [
      { title: 'Clonar Fullstack Agent', description: 'Baixa o wizard modular JARVIS', command: 'git clone https://github.com/jaredrhod/fullstack-agent.git && cd fullstack-agent' }
    ],
    supportedStacks: [
      { name: 'Whisper STT + Local TTS (backtalk)', description: 'Ativação por voz e resposta falada em tempo real.' },
      { name: 'Markdown Memory Vault + MediaPipe Hand Tracking', description: 'Memória persistente em arquivos + gestos na webcam.' }
    ],
    installationSteps: [
      { title: 'Clonar & Rodar Wizard', description: 'Siga o setup guiado do README para escolher quais sentidos (voz, face, mãos, vault) ativar.' }
    ],
    supportedDistros: [{ name: 'macOS / Linux / Windows', command: 'git clone https://github.com/jaredrhod/fullstack-agent.git' }],
    deployMethods: { dragNDrop: false, autoDeploy: false, ftp: false, upload: false, cli: true },
    metrics: { tokensPerSec: 'Conforme agente/LLM acoplado', vramUsage: 'Leve (roda em CPU/Mac)', latency: 'Baixa', efficiency: 'Modular por sentidos', scores: { 'Visual JARVIS': 10, 'Memória Markdown': 9, 'Inovação HCI': 10 } },
    applicabilityMetrics: { enterpriseReady: 40, researchFocus: 85, personalUse: 98, edgeComputing: 80 },
    implementationGuide: 'Comece ativando apenas Voz + Memory Vault em Markdown e adicione o visualizador holográfico e hand-tracking conforme sua máquina.'
  },
  {
    id: 'piper-tts',
    position: 96,
    name: 'Piper TTS (OHF-Voice / Rhasspy)',
    focus: 'Motor neural de síntese de voz (TTS) local ultrarrápido (~11.4k+ stars) projetado para Raspberry Pi, Home Assistant, OpenVoiceOS e pipelines JARVIS com vozes em PT-BR',
    advantages: [
      { tag: 'Mais Rápido que Tempo Real em CPU', explanation: 'Gera áudio natural em ONNX Runtime em milissegundos até mesmo em Raspberry Pi sem GPU dedicada.' },
      { tag: 'Suporte Nativo a Português (PT-BR) & +30 Idiomas', explanation: 'Modelos oficiais leves (15–60 MB) em português do Brasil, inglês e dezenas de idiomas.' },
      { tag: 'Base do Ecossistema Open Home / Jarvis', explanation: 'Motor oficial usado por Home Assistant Assist, OVOS, 01 OS, Open WebUI e Open-LLM-VTuber.' }
    ],
    examples: 'Camada de voz offline para seu próprio JARVIS em Python, Home Assistant Assist e servidores homelab',
    detailedExamples: [
      { title: 'Servidor de Voz JARVIS PT-BR em 1 Comando', description: 'Instale `piper-tts` e sintetize respostas de agentes diretamente para WAV ou stream de áudio em baixa latência.' }
    ],
    hardwareMin: '512 MB RAM / 1 vCPU ARM/x86 / 1 GB SSD',
    hardwareRec: '2 GB RAM / 2 vCPU / 2 GB SSD',
    difficulty: 'Muito fácil',
    targetAudience: 'Construtores de JARVIS, Usuários Home Assistant e Devs Edge/IoT',
    audiences: [
      { title: 'Engenheiros de Voice AI & IoT', description: 'Componente essencial para dar voz local rápida a qualquer agente Python/Node.' },
      { title: 'Usuários Raspberry Pi & Smart Home', description: 'Consumo mínimo permitindo rodar junto com outros serviços no homelab.' }
    ],
    subcategories: ['JARVIS Stack', 'Local TTS', 'PT-BR Offline', '11k+ Stars'],
    repoUrl: 'https://github.com/OHF-Voice/piper1-gpl',
    downloadUrl: 'https://github.com/OHF-Voice/piper1-gpl/releases',
    docsUrl: 'https://github.com/rhasspy/piper#readme',
    installCommand: 'pip install piper-tts',
    commands: [
      { title: 'Instalar Piper TTS', description: 'Instala runtime Python + ONNX', command: 'pip install piper-tts' },
      { title: 'Sintetizar Áudio Local', description: 'Gera arquivo WAV a partir de texto', command: 'echo "Sistemas online, senhor." | piper --model pt_BR-faber-medium.onnx --output_file jarvis.wav' }
    ],
    supportedStacks: [
      { name: 'ONNX Runtime + VITS Neural TTS', description: 'Inferência ultraleve em CPU ARM64 e x86_64.' },
      { name: 'Wyoming Protocol + HTTP Server', description: 'Integração plug-and-play com Home Assistant, Open WebUI, OVOS e Pipecat.' }
    ],
    installationSteps: [
      { title: 'Instalar via pip & Baixar Voz PT-BR', description: 'Instale `piper-tts` e deixe o comando baixar automaticamente a voz `pt_BR-faber-medium` na primeira execução.', command: 'pip install piper-tts' }
    ],
    supportedDistros: [{ name: 'Linux x86_64 / ARM64 (Raspberry Pi) / macOS / Windows', command: 'pip install piper-tts' }],
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: false, cli: true },
    metrics: { tokensPerSec: 'Real-Time Factor < 0.1x em CPU', vramUsage: 'Nulo (100% CPU ONNX)', latency: '< 80ms primeiro áudio', efficiency: 'Líder absoluto em TTS Edge', scores: { 'Velocidade CPU': 10, 'Edge/Pi': 10, 'Suporte PT-BR': 9 } },
    applicabilityMetrics: { enterpriseReady: 90, researchFocus: 85, personalUse: 100, edgeComputing: 100 },
    implementationGuide: 'Para máxima naturalidade em GPU combine com Kokoro-82M; para Raspberry Pi e baixa latência em CPU, o Piper continua imbatível.'
  }
];

export type AgentCategory = 'ui' | 'jarvis' | 'multiagent' | 'coding' | 'toolrag' | 'browser' | 'memory' | 'autonomous';

export interface AgentMeta {
  category: AgentCategory;
  secondaryCategories?: AgentCategory[];
  tagline: string;
}

export const AGENT_META: Record<string, AgentMeta> = {
  // Interfaces Agênticas & UIs
  librechat: { category: 'ui', tagline: 'Web UI MIT com Agentes & MCP' },
  'open-webui': { category: 'ui', tagline: 'Web UI líder p/ Ollama, RAG & Pipelines' },
  anythingllm: { category: 'ui', tagline: 'Desktop/Docker RAG privado & Agent Flows' },
  'cherry-studio': { category: 'ui', tagline: 'Cliente Desktop multi-modelo + MCP' },
  lobechat: { category: 'ui', tagline: 'Workspace visual com Artifacts & MCP' },
  'browser-use-webui': { category: 'ui', secondaryCategories: ['browser'], tagline: 'Interface Gradio p/ Browser Agents' },
  'ui-tars-desktop': { category: 'ui', secondaryCategories: ['browser'], tagline: 'Desktop GUI Computer-Use multimodal' },
  openclaw: { category: 'ui', secondaryCategories: ['jarvis', 'autonomous'], tagline: 'Gateway pessoal omnichannel + sub-agentes' },
  'zed-ai': { category: 'ui', secondaryCategories: ['coding'], tagline: 'IDE nativa em Rust c/ painel agêntico' },
  'langgraph-studio': { category: 'ui', secondaryCategories: ['multiagent'], tagline: 'IDE visual de debugging para grafos' },
  langflow: { category: 'ui', secondaryCategories: ['toolrag'], tagline: 'Editor visual drag-and-drop de fluxos IA' },
  'brahma-ai-evo': { category: 'ui', secondaryCategories: ['jarvis', 'autonomous'], tagline: 'Desktop JARVIS screen-aware c/ voz & MCP' },
  'locally-uncensored': { category: 'ui', tagline: 'Desktop Studio offline sem Docker & sem censura' },
  'nod-agent': { category: 'ui', secondaryCategories: ['jarvis', 'autonomous', 'browser'], tagline: 'Agente pessoal n8n c/ sandbox & aprovações' },
  elizaos: { category: 'ui', secondaryCategories: ['multiagent', 'jarvis'], tagline: 'Agentic OS omnichannel + Web UI & plugins' },
  'lumina-agent': { category: 'ui', tagline: 'Desktop harness local c/ memória persistente' },
  'genesis-agent': { category: 'ui', secondaryCategories: ['jarvis'], tagline: 'App Electron cognitivo + Obsidian + MCP' },
  'agno-agent-ui': { category: 'ui', secondaryCategories: ['toolrag'], tagline: 'Web UI Next.js p/ AgentOS & tool traces' },
  'coze-studio': { category: 'ui', secondaryCategories: ['multiagent'], tagline: 'Estúdio visual Go+React p/ agentes & RAG' },
  'onyx-ai': { category: 'ui', secondaryCategories: ['toolrag'], tagline: 'Workspace corporativo RAG + 50 conectores' },
  'khoj-ai': { category: 'ui', secondaryCategories: ['jarvis', 'autonomous'], tagline: 'Segundo cérebro Web/Desktop/Obsidian/WhatsApp' },
  copilotkit: { category: 'ui', secondaryCategories: ['toolrag'], tagline: 'Frontend SDK & Generative UI (Protocolo AG-UI)' },
  'chatbox-ce': { category: 'ui', tagline: 'Cliente Desktop/Mobile open-source c/ Artifacts' },
  sillytavern: { category: 'ui', tagline: 'Frontend power-user p/ LLMs locais & TTS' },
  chainlit: { category: 'ui', secondaryCategories: ['toolrag'], tagline: 'Framework Python p/ Web UIs agênticas rápidas' },

  // JARVIS, Voz Real-Time & Assistentes Pessoais
  'hermes-agent': { category: 'jarvis', secondaryCategories: ['autonomous'], tagline: 'Agente pessoal Nous Research (~275k★) c/ skills' },
  'project-airi': { category: 'jarvis', secondaryCategories: ['ui'], tagline: 'Companheiro Voz + VRM/Live2D (~52k★) self-hosted' },
  'eigent-ai': { category: 'jarvis', secondaryCategories: ['ui', 'multiagent'], tagline: 'Coworker desktop multi-agente CAMEL (~16k★)' },
  'leon-ai': { category: 'jarvis', secondaryCategories: ['ui'], tagline: 'Assistente pessoal offline c/ voz & skills (~16k★)' },
  'open-llm-vtuber': { category: 'jarvis', secondaryCategories: ['ui'], tagline: 'Voz offline tempo real + visão + Live2D' },
  'pipecat-ai': { category: 'jarvis', secondaryCategories: ['toolrag'], tagline: 'Pipelines WebRTC voz/vídeo tempo real (Daily)' },
  'livekit-agents': { category: 'jarvis', secondaryCategories: ['toolrag'], tagline: 'Workers WebRTC voz/SIP + Turn Detection' },
  'open-interpreter-01': { category: 'jarvis', secondaryCategories: ['autonomous'], tagline: 'Voice OS & hardware ESP32 estilo Star Trek (~10k★)' },
  'open-voice-os': { category: 'jarvis', secondaryCategories: ['autonomous'], tagline: 'OS de voz privado p/ Linux & Raspberry Pi' },
  'ailis-agent': { category: 'jarvis', secondaryCategories: ['ui'], tagline: 'Desktop Tauri + avatar 3D VRM + Ollama + tools' },
  'fullstack-agent': { category: 'jarvis', secondaryCategories: ['ui'], tagline: 'Kit JARVIS c/ HUD holográfico, voz & Markdown Vault' },
  'piper-tts': { category: 'jarvis', secondaryCategories: ['toolrag'], tagline: 'Motor neural TTS local ultrarrápido + PT-BR (~11k★)' },

  // Frameworks Multi-Agent & Orquestração
  crewai: { category: 'multiagent', tagline: 'Orquestração baseada em papéis' },
  langgraph: { category: 'multiagent', tagline: 'Grafos stateful complexos' },
  autogen: { category: 'multiagent', tagline: 'Conversas programáveis multi-agente' },
  deerflow: { category: 'multiagent', secondaryCategories: ['ui'], tagline: 'SuperAgent harness c/ sandboxes & skills' },
  'camel-ai': { category: 'multiagent', tagline: 'Sociedades comunicativas multi-agente' },
  metagpt: { category: 'multiagent', tagline: 'Meta-programação com SOPs de software' },
  'openai-agents-sdk': { category: 'multiagent', tagline: 'Handoffs & guardrails oficiais' },
  'google-adk': { category: 'multiagent', secondaryCategories: ['ui'], tagline: 'Multi-agentes multimodais + Dev UI' },
  'agency-swarm': { category: 'multiagent', tagline: 'Agências estruturadas p/ Assistants API' },
  chatdev: { category: 'multiagent', tagline: 'Empresa virtual de software multi-agente' },

  // Coding CLI & IDE Agents
  'claude-code': { category: 'coding', tagline: 'Harness CLI oficial da Anthropic' },
  'openai-codex-cli': { category: 'coding', tagline: 'CLI Apache-2.0 c/ sandbox nativo de SO' },
  'gemini-cli': { category: 'coding', tagline: 'CLI Apache-2.0 c/ 1M contexto & MCP' },
  'roo-code': { category: 'coding', secondaryCategories: ['ui'], tagline: 'Extensão VS Code c/ modos especializados' },
  'kilo-code': { category: 'coding', secondaryCategories: ['ui'], tagline: 'Agente IDE + CLI com modo Orchestrator' },
  'continue-dev': { category: 'coding', secondaryCategories: ['ui'], tagline: 'Autocomplete + Agent privado p/ IDEs' },
  cline: { category: 'coding', secondaryCategories: ['ui'], tagline: 'Agente IDE VS Code + Plan & Act' },
  'goose-agent': { category: 'coding', secondaryCategories: ['ui'], tagline: 'Engenharia local Desktop UI / CLI + MCP' },
  aider: { category: 'coding', tagline: 'Pair-programming nativo Git' },
  opencode: { category: 'coding', secondaryCategories: ['ui'], tagline: 'TUI/Desktop multi-provedor de alta velocidade' },
  openhands: { category: 'coding', secondaryCategories: ['ui', 'autonomous'], tagline: 'Engenharia autônoma c/ Web UI & sandbox' },
  'swe-agent': { category: 'coding', tagline: 'Princeton ACI autônomo p/ issues GitHub' },
  plandex: { category: 'coding', tagline: 'Agente CLI p/ grandes codebases & diffs' },
  mastra: { category: 'coding', tagline: 'Framework agêntico TypeScript-first' },
  'ael-engine': { category: 'coding', tagline: 'Linguagem/motor de specs p/ coding agents' },

  // Tool Calling, MCP & RAG
  'mcp-protocol': { category: 'toolrag', tagline: 'Protocolo universal de ferramentas & contexto' },
  phidata: { category: 'toolrag', tagline: 'Agno: Assistentes com AgentOS, SQL & Memória' },
  'pydantic-ai': { category: 'toolrag', tagline: 'Agentes tipados e validados em Python' },
  'haystack-agents': { category: 'toolrag', tagline: 'Pipelines RAG híbridos e agentes modulares' },
  'strands-agents': { category: 'toolrag', tagline: 'SDK model-driven + OpenTelemetry + MCP' },
  'semantic-kernel': { category: 'toolrag', tagline: 'Orquestrador corporativo .NET/Python' },
  'n8n-ai-agents': { category: 'toolrag', secondaryCategories: ['ui'], tagline: 'Automação visual self-hosted com IA' },

  // Browser & Computer-Use Engines
  'browser-use': { category: 'browser', tagline: 'Automação web via VLM, DOM e Playwright' },
  skyvern: { category: 'browser', secondaryCategories: ['ui'], tagline: 'RPA web resiliente por visão computacional' },
  stagehand: { category: 'browser', tagline: 'SDK act/extract/observe sobre Playwright' },
  nanobrowser: { category: 'browser', secondaryCategories: ['ui'], tagline: 'Extensão Chrome multi-agente local' },
  'agent-s': { category: 'browser', tagline: 'Computer-Use hierárquico líder no OSWorld' },
  'microsoft-ufo': { category: 'browser', tagline: 'AgentOS dual-agent UIA+GUI p/ Windows' },
  trycua: { category: 'browser', tagline: 'Sandboxes VM + SDK + MCP p/ Computer-Use' },
  omniparser: { category: 'browser', tagline: 'Grounding visual de telas p/ agentes GUI' },

  // Memória, Tracing & Evals
  letta: { category: 'memory', secondaryCategories: ['ui'], tagline: 'Memória virtual hierárquica + ADE UI' },
  langfuse: { category: 'memory', secondaryCategories: ['ui'], tagline: 'Observabilidade MIT, tracing UI e evals' },
  'laminar-lmnr': { category: 'memory', secondaryCategories: ['ui'], tagline: 'Tracing, evals & browser replay p/ agentes' },
  agentops: { category: 'memory', tagline: 'Session replay e custo para multi-agentes' },
  smolagents: { category: 'memory', tagline: 'CodeAgents ultraleves da Hugging Face' },

  // Agentes Autônomos & Deep Research
  openmanus: { category: 'autonomous', tagline: 'Manus open-source modular p/ tarefas gerais' },
  'kortix-suna': { category: 'autonomous', secondaryCategories: ['ui'], tagline: 'Agente generalista c/ sandbox & Web UI' },
  'owl-camel': { category: 'autonomous', tagline: 'Workforce multi-agente líder no GAIA' },
  agenticseek: { category: 'autonomous', secondaryCategories: ['ui'], tagline: 'Alternativa Manus 100% local c/ SearXNG' },
  'ii-agent': { category: 'autonomous', secondaryCategories: ['ui'], tagline: 'Agente autônomo full-stack multimodal' },
  'gpt-researcher': { category: 'autonomous', tagline: 'Deep Research web & docs c/ citações' },
  'open-deep-research': { category: 'autonomous', tagline: 'Deep Research configurável em LangGraph' },
  'tongyi-deepresearch': { category: 'autonomous', tagline: 'Agente ReAct open-weights da Alibaba NLP' },
  localagi: { category: 'autonomous', secondaryCategories: ['ui'], tagline: 'Agentes persistentes 24/7 100% locais' },
  superagi: { category: 'autonomous', secondaryCategories: ['ui'], tagline: 'Plataforma dev-first de agentes concorrentes' },
  'open-interpreter': { category: 'autonomous', secondaryCategories: ['jarvis'], tagline: 'Execução local de código & controle de SO' },
  'self-operating-computer': { category: 'autonomous', tagline: 'Controle autônomo de desktop por visão' },
  'agent-zero': { category: 'autonomous', secondaryCategories: ['ui'], tagline: 'Agente autônomo em sandbox Linux Docker' },
  autogpt: { category: 'autonomous', tagline: 'Pioneiro em loops autônomos orientados a metas' },
};

