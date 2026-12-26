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
    downloadUrl: 'https://www.crewai.com/',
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
    repoUrl: 'https://github.com/phidatahq/phidata',
    downloadUrl: 'https://www.phidata.com/',
    installCommand: 'pip install phidata',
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
    downloadUrl: 'https://www.langflow.org/',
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
    downloadUrl: 'https://ai.pydantic.dev/',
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
    downloadUrl: 'https://langchain-ai.github.io/langgraph/',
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
    downloadUrl: 'https://microsoft.github.io/autogen/',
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
    downloadUrl: 'https://github.com/Significant-Gravitas/AutoGPT',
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
    downloadUrl: 'https://github.com/All-Hands-AI/OpenHands',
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
    downloadUrl: 'https://modelcontextprotocol.io',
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
    downloadUrl: 'https://huggingface.co/docs/smolagents',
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
    downloadUrl: 'https://browser-use.com',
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
    downloadUrl: 'https://block.github.io/goose/',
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
    downloadUrl: 'https://cline.bot',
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
    downloadUrl: 'https://aider.chat',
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
    downloadUrl: 'https://opencode.ai',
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
    downloadUrl: 'https://docs.anthropic.com/en/docs/claude-code',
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
    downloadUrl: 'https://github.com/agent0ai/agent-zero',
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
    downloadUrl: 'https://docs.letta.com',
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
    downloadUrl: 'https://mastra.ai',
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
    downloadUrl: 'https://openai.github.io/openai-agents-python/',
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
    downloadUrl: 'https://google.github.io/adk-docs/',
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
    downloadUrl: 'https://strandsagents.com',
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
    downloadUrl: 'https://n8n.io',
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
  }
];
