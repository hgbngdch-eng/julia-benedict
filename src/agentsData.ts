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
  }
];

export type AgentCategory = 'ui' | 'multiagent' | 'coding' | 'toolrag' | 'browser' | 'memory' | 'autonomous';

export interface AgentMeta {
  category: AgentCategory;
  tagline: string;
}

export const AGENT_META: Record<string, AgentMeta> = {
  // Interfaces Agênticas & UIs
  librechat: { category: 'ui', tagline: 'Web UI MIT com Agentes & MCP' },
  'open-webui': { category: 'ui', tagline: 'Web UI líder p/ Ollama, RAG & Pipelines' },
  anythingllm: { category: 'ui', tagline: 'Desktop/Docker RAG privado & Agent Flows' },
  'cherry-studio': { category: 'ui', tagline: 'Cliente Desktop multi-modelo + MCP' },
  lobechat: { category: 'ui', tagline: 'Workspace visual com Artifacts & MCP' },
  'browser-use-webui': { category: 'ui', tagline: 'Interface Gradio p/ Browser Agents' },
  'ui-tars-desktop': { category: 'ui', tagline: 'Desktop GUI Computer-Use multimodal' },
  openclaw: { category: 'ui', tagline: 'Gateway pessoal omnichannel + sub-agentes' },
  'zed-ai': { category: 'ui', tagline: 'IDE nativa em Rust c/ painel agêntico' },
  'langgraph-studio': { category: 'ui', tagline: 'IDE visual de debugging para grafos' },
  langflow: { category: 'ui', tagline: 'Editor visual drag-and-drop de fluxos IA' },

  // Frameworks Multi-Agent & Orquestração
  crewai: { category: 'multiagent', tagline: 'Orquestração baseada em papéis' },
  langgraph: { category: 'multiagent', tagline: 'Grafos stateful complexos' },
  autogen: { category: 'multiagent', tagline: 'Conversas programáveis multi-agente' },
  deerflow: { category: 'multiagent', tagline: 'SuperAgent harness c/ sandboxes & skills' },
  'camel-ai': { category: 'multiagent', tagline: 'Sociedades comunicativas multi-agente' },
  metagpt: { category: 'multiagent', tagline: 'Meta-programação com SOPs de software' },
  'openai-agents-sdk': { category: 'multiagent', tagline: 'Handoffs & guardrails oficiais' },
  'google-adk': { category: 'multiagent', tagline: 'Multi-agentes multimodais + evals' },
  'agency-swarm': { category: 'multiagent', tagline: 'Agências estruturadas p/ Assistants API' },
  chatdev: { category: 'multiagent', tagline: 'Empresa virtual de software multi-agente' },

  // Coding CLI & IDE Agents
  'claude-code': { category: 'coding', tagline: 'Harness CLI oficial da Anthropic' },
  'openai-codex-cli': { category: 'coding', tagline: 'CLI Apache-2.0 c/ sandbox nativo de SO' },
  'gemini-cli': { category: 'coding', tagline: 'CLI Apache-2.0 c/ 1M contexto & MCP' },
  'roo-code': { category: 'coding', tagline: 'Extensão VS Code c/ modos especializados' },
  'kilo-code': { category: 'coding', tagline: 'Agente IDE + CLI com modo Orchestrator' },
  'continue-dev': { category: 'coding', tagline: 'Autocomplete + Agent privado p/ IDEs' },
  cline: { category: 'coding', tagline: 'Agente IDE VS Code + Plan & Act' },
  'goose-agent': { category: 'coding', tagline: 'Engenharia local CLI/Desktop + MCP' },
  aider: { category: 'coding', tagline: 'Pair-programming nativo Git' },
  opencode: { category: 'coding', tagline: 'TUI multi-provedor de alta velocidade' },
  openhands: { category: 'coding', tagline: 'Engenharia de software autônoma em sandbox' },
  mastra: { category: 'coding', tagline: 'Framework agêntico TypeScript-first' },

  // Tool Calling, MCP & RAG
  'mcp-protocol': { category: 'toolrag', tagline: 'Protocolo universal de ferramentas & contexto' },
  phidata: { category: 'toolrag', tagline: 'Agno: Assistentes com AgentOS, SQL & Memória' },
  'pydantic-ai': { category: 'toolrag', tagline: 'Agentes tipados e validados em Python' },
  'haystack-agents': { category: 'toolrag', tagline: 'Pipelines RAG híbridos e agentes modulares' },
  'strands-agents': { category: 'toolrag', tagline: 'SDK model-driven + OpenTelemetry + MCP' },
  'semantic-kernel': { category: 'toolrag', tagline: 'Orquestrador corporativo .NET/Python' },
  'n8n-ai-agents': { category: 'toolrag', tagline: 'Automação visual self-hosted com IA' },

  // Browser & Computer-Use Engines
  'browser-use': { category: 'browser', tagline: 'Automação web via VLM, DOM e Playwright' },
  skyvern: { category: 'browser', tagline: 'RPA web resiliente por visão computacional' },
  stagehand: { category: 'browser', tagline: 'SDK act/extract/observe sobre Playwright' },
  nanobrowser: { category: 'browser', tagline: 'Extensão Chrome multi-agente local' },

  // Memória, Tracing & Evals
  letta: { category: 'memory', tagline: 'Memória virtual hierárquica de longo prazo' },
  langfuse: { category: 'memory', tagline: 'Observabilidade MIT, tracing e evals' },
  agentops: { category: 'memory', tagline: 'Session replay e custo para multi-agentes' },
  smolagents: { category: 'memory', tagline: 'CodeAgents ultraleves da Hugging Face' },

  // Agentes Autônomos
  'agent-zero': { category: 'autonomous', tagline: 'Agente autônomo em sandbox Linux Docker' },
  autogpt: { category: 'autonomous', tagline: 'Pioneiro em loops autônomos orientados a metas' },
};

