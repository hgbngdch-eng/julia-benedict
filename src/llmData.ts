import { Platform } from './types';

export interface LLMModel {
  id: string;
  name: string;
  creator: string;
  manufacturerId?: string;
  size: string;
  parameters: string;
  quantization: string;
  vramRequired: string;
  contextWindow: string;
  focus: string;
  license: string;
  type: 'open' | 'closed';
  optimalRunner: string;
  architecture?: string;
  specialties?: string[];
  huggingFaceUrl?: string;
  ollamaCommand?: string;
  officialUrl?: string;
  downloadUrl?: string;
  modelScopeUrl?: string;
  releaseYear?: string;
}

export const NEW_LLM_PLATFORMS: Platform[] = [
  {
    id: 'sglang',
    position: 24,
    name: 'SGLang',
    focus: 'Inference engine ultra-rápida com RadixAttention para LLMs e VLMs estruturados',
    advantages: [
      { tag: 'RadixAttention', explanation: 'Compartilhamento automático de cache KV entre requisições semelhantes, acelerando geração de JSON estruturado e prompts longos.' },
      { tag: 'Alta Concorrência', explanation: 'Até 5x mais throughput do que vLLM para tarefas complexas de lógica e encadeamento de prompts.' },
      { tag: 'Suporte a VLMs', explanation: 'Iniciador e servidor otimizados para modelos de Visão e Linguagem como LLaVA, Qwen2-VL e DeepSeek-VL.' }
    ],
    examples: 'Backend para Agentes Multi-Etapas, Geração Massiva de JSON, Apis de Visão Computacional',
    detailedExamples: [
      {
        title: 'Geração Estruturada de Relatórios',
        description: 'Utilize SGLang para extrair dados estruturados (JSON) de milhares de PDFs simultâneos com reaproveitamento do prompt de sistema. Benefícios: Latência de primeiro token minimizada em 80%.'
      }
    ],
    hardwareMin: '16 GB RAM / GPU NVIDIA 16GB+ VRAM (RTX 4090 ou similar)',
    hardwareRec: '64 GB RAM / GPUs NVIDIA A100 ou H100 de 80GB',
    difficulty: 'Difícil',
    targetAudience: 'Engenheiros de IA, Cientistas de Dados e DevOps',
    subcategories: ['Inference', 'RadixAttention', 'Structured Output', 'VLM'],
    repoUrl: 'https://github.com/sgl-project/sglang',
    downloadUrl: 'https://sgl-project.github.io/',
    installCommand: 'pip install "sglang[all]"',
    commands: [
      { title: 'Iniciar Servidor', description: 'Inicia API compatível com OpenAI para Llama-3', command: 'python -m sglang.entrypoints.openai_api_server --model meta-llama/Meta-Llama-3-8B-Instruct --port 3000' },
      { title: 'Rodar com GPU Única', description: 'Uso otimizado de VRAM via tensor-parallel', command: 'python -m sglang.entrypoints.openai_api_server --model meta-llama/Llama-3-70b --tp 4' }
    ],
    installationSteps: [
      { title: 'Verificar CUDA', description: 'Garanta drivers atualizados e CUDA Toolkit 12.x instalado.' },
      { title: 'Instalar Pacote', description: 'Execute o comando de instalação python no ambiente virtual.', command: 'pip install --upgrade pip && pip install "sglang[all]" --find-links https://flashinfer.ai/whl/cu121/torch2.4/flashinfer/' },
      { title: 'Subir Serviço', description: 'Inicie o servidor de modelo apontando para seu repositório local ou HuggingFace.', command: 'python -m sglang.entrypoints.openai_api_server --model Qwen/Qwen2.5-7B-Instruct' }
    ],
    supportedDistros: [
      { name: 'Ubuntu / Rocky Linux com Docker NVIDIA', command: 'docker run --gpus all -p 3000:3000 sglproject/sglang:latest' }
    ],
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: false, cli: true },
    metrics: {
      tokensPerSec: '50-150 t/s por usuário em lotes densos',
      vramUsage: 'Gerenciamento eficiente de cache KV',
      latency: 'Extremamente baixa (< 50ms TTFT)',
      efficiency: 'Líder em concorrência estruturada',
      scores: { 'Facilidade': 4, 'Performance': 10, 'Versatilidade': 9 }
    },
    applicabilityMetrics: { enterpriseReady: 90, researchFocus: 80, personalUse: 30, edgeComputing: 10 },
    implementationGuide: 'Substitua vLLM por SGLang se seu foco for agentes que chamam muitas APIs, geram JSON estruturado via Regex ou enviam imagens frequentemente.'
  },
  {
    id: 'dspy',
    position: 26,
    name: 'DSPy (Stanford)',
    focus: 'Programação de LLMs em vez de Prompt Engineering tradicional',
    advantages: [
      { tag: 'Compilação de Prompts', explanation: 'Otimiza automaticamente seus prompts e pesos de LLM usando exemplos fornecidos pelo usuário.' },
      { tag: 'Assinaturas de Código', explanation: 'Declare o comportamento esperado ("input: texto -> output: json_resolvido") em código limpo, sem se preocupar em escrever "você é um assistente legal".' },
      { tag: 'Modularidade', explanation: 'Substitua o modelo subjacente (ex: de GPT-4 para Llama local) e o DSPy recompila o prompt ideal para o novo modelo automaticamente.' }
    ],
    examples: 'RAG Otimizado, pipelines de tradução complexos, chatbots ultra-confiáveis para produção',
    detailedExamples: [
      {
        title: 'Pipeline RAG Auto-Otimizável',
        description: 'Construa um buscador e gerador de respostas onde o DSPy analisa os resultados de sucesso e calibra os prompts de contexto sozinho.'
      }
    ],
    hardwareMin: 'Ambiente Python simples / Conexão API ou LLM local',
    hardwareRec: 'Para compilações robustas, recomenda-se rodar ao lado de um provedor de inferência rápida.',
    difficulty: 'Difícil',
    targetAudience: 'Pesquisadores de IA e Engenheiros Avançados de Prompts',
    subcategories: ['LLM Programming', 'Prompt Optimization', 'ML Framework', 'RAG'],
    repoUrl: 'https://github.com/stanfordnlp/dspy',
    downloadUrl: 'https://dspy-docs.vercel.app/',
    installCommand: 'pip install dspy-ai',
    commands: [
      { title: 'Instalar Pacote', description: 'Instala a biblioteca oficial via pip', command: 'pip install dspy-ai' }
    ],
    installationSteps: [
      { title: 'Configurar Client', description: 'Conecte o DSPy a um provedor como OpenAI ou Ollama local.', command: 'import dspy; lm = dspy.LM("ollama/llama3", api_base="http://localhost:11434")' },
      { title: 'Escrever Módulo', description: 'Defina assinaturas declarando as entradas e saídas.' },
      { title: 'Compilar', description: 'Use o otimizador Teleprompt fornecendo uma lista curta de exemplos desejados.' }
    ],
    supportedDistros: [
      { name: 'Multiplataforma Linux/macOS/Windows', command: 'pip install dspy-ai' }
    ],
    deployMethods: { dragNDrop: false, autoDeploy: false, ftp: false, upload: true, cli: true },
    metrics: {
      tokensPerSec: 'Variável com o modelo de backend',
      vramUsage: 'Nulo (Executado em CPU local para lógica)',
      latency: 'Adiciona ~100ms nas etapas de otimização/recompilação',
      efficiency: 'Reduz tokens inúteis no prompt em até 40%',
      scores: { 'Facilidade': 3, 'Performance': 9, 'Versatilidade': 9 }
    },
    applicabilityMetrics: { enterpriseReady: 85, researchFocus: 100, personalUse: 50, edgeComputing: 60 },
    implementationGuide: 'Adeus "Prompt Engineering" artesanal. DSPy trata LLMs como módulos computacionais que podem ser otimizados programaticamente usando algoritmos matemáticos e exemplos.'
  },
  {
    id: 'llama-stack',
    position: 27,
    name: 'Llama Stack',
    focus: 'Conjunto de APIs padronizadas da Meta para implantar a família Llama de ponta a ponta',
    advantages: [
      { tag: 'Padronização da Meta', explanation: 'API unificada oficial para inferência, embeddings, RAG, segurança (Llama Guard) e agentes.' },
      { tag: 'Independência de Infra', explanation: 'Rode o mesmo código Llama Stack local no seu notebook, no seu servidor corporativo ou em nuvens públicas (AWS, Azure, GCP).' },
      { tag: 'Segurança Integrada', explanation: 'Filtros de moderação integrados nativamente usando os modelos Llama Guard e Prompt Guard.' }
    ],
    examples: 'Provedor unificado de IA corporativa, Chatbots seguros para RH, Servidor RAG homologado',
    detailedExamples: [
      {
        title: 'Central de IA com Llama Guard',
        description: 'Crie uma API centralizada que roda Llama 3 para geração de texto e Llama Guard para verificar inputs e outputs em menos de 10ms adicionais. Benefícios: Governança total e segurança contra injeção de prompt.'
      }
    ],
    hardwareMin: '16 GB RAM / GPU de 12GB VRAM (para rodar Llama 3 8B + Llama Guard)',
    hardwareRec: '128 GB RAM / Múltiplas GPUs de alto desempenho (RTX 4090 / A100)',
    difficulty: 'Médio-Difícil',
    targetAudience: 'Desenvolvedores Enterprise, Arquitetos Cloud e Provedores de Serviço',
    subcategories: ['API Standard', 'Security', 'Meta Llama', 'Agent Ecosystem'],
    repoUrl: 'https://github.com/meta-llama/llama-stack',
    downloadUrl: 'https://llama-stack.readthedocs.io/',
    installCommand: 'pip install llama-stack',
    commands: [
      { title: 'Iniciar CLI', description: 'Configura o template do Llama Stack', command: 'llama-stack-config build' },
      { title: 'Subir Servidor', description: 'Inicia o gateway de API local', command: 'llama-stack-config run' }
    ],
    installationSteps: [
      { title: 'Instalar Pacote', description: 'Instale a CLI e bibliotecas cliente.', command: 'pip install llama-stack' },
      { title: 'Escolher Template', description: 'Configure o provedor de backend (ex: Ollama, vLLM, Fireworks).' },
      { title: 'Deploy', description: 'Inicie a API unificada em http://localhost:5000.', command: 'llama-stack start --template local-ollama' }
    ],
    supportedDistros: [
      { name: 'Linux com Python / Docker Compose', command: 'docker compose up' }
    ],
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: false, cli: true },
    metrics: {
      tokensPerSec: 'Determinada pelo backend de inferência selecionado',
      vramUsage: 'Overhead mínimo (~500MB de RAM adicionais para o gateway)',
      latency: 'Adição de apenas 1-2ms sobre a inferência pura',
      efficiency: 'Alta padronização',
      scores: { 'Facilidade': 5, 'Performance': 8, 'Versatilidade': 9 }
    },
    applicabilityMetrics: { enterpriseReady: 100, researchFocus: 50, personalUse: 70, edgeComputing: 80 },
    implementationGuide: 'Adote o Llama Stack se você quer construir aplicações orientadas ao ecossistema da Meta, garantindo portabilidade entre provedores de nuvem e ferramentas de moderação oficiais.'
  },
  {
    id: 'litellm',
    position: 28,
    name: 'LiteLLM',
    focus: 'Gateway unificado e proxy de alta disponibilidade para 100+ provedores de LLM',
    advantages: [
      { tag: 'API Tradutora', explanation: 'Conecte em dezenas de provedores (OpenAI, Anthropic, Bedrock, Vertex, Cohere, Ollama) usando exatamente a estrutura de chamada do SDK da OpenAI.' },
      { tag: 'Balanceamento e Failover', explanation: 'Roteia requisições dinamicamente entre múltiplos endpoints e chaves se o provedor principal cair ou sofrer rate-limit.' },
      { tag: 'Controle de Custos', explanation: 'Dashboard integrado para monitorar gastos por usuário, registrar logs e aplicar cotas financeiras estritas por API Key.' }
    ],
    examples: 'Proxy Central de IA corporativo, Redutor de Falhas de API, Roteador inteligente de LLMs',
    detailedExamples: [
      {
        title: 'Centralizador de APIs com Failover',
        description: 'Configure um servidor proxy central onde chamadas para Claude 3.5 são redirecionadas automaticamente para GPT-4o caso a Anthropic apresente lentidão ou erro. Benefícios: Uptime garantido de 99.9% para a empresa.'
      }
    ],
    hardwareMin: '1 núcleo CPU / 1 GB RAM / Docker ou Instância leve',
    hardwareRec: '2 núcleos CPU / 4 GB RAM / Banco de Dados PostgreSQL (para guardar métricas e tokens)',
    difficulty: 'Fácil',
    targetAudience: 'Administradores de TI, Líderes de Engenharia e SysAdmins',
    subcategories: ['LLM Proxy', 'Load Balancing', 'Cost Tracking', 'Failover'],
    repoUrl: 'https://github.com/BerriAI/litellm',
    downloadUrl: 'https://docs.litellm.ai/',
    installCommand: 'pip install litellm[proxy]',
    commands: [
      { title: 'Iniciar Proxy', description: 'Sobe o servidor tradutor local', command: 'litellm --model ollama/llama3 --port 4000' },
      { title: 'Iniciar com Config', description: 'Executa usando um arquivo yaml de rotas e provedores', command: 'litellm --config config.yaml' }
    ],
    installationSteps: [
      { title: 'Instalar CLI', description: 'Instale o pacote com suporte a servidor proxy.', command: 'pip install "litellm[proxy]"' },
      { title: 'Definir Chaves', description: 'Exporte suas credenciais do sistema.', command: 'export OPENAI_API_KEY="..." && export ANTHROPIC_API_KEY="..."' },
      { title: 'Subir Servidor', description: 'Inicie o proxy e receba chamadas na rota padrão da OpenAI.', command: 'litellm --config config.yaml --port 4000' }
    ],
    supportedDistros: [
      { name: 'Multiplataforma / Docker Compose', command: 'docker run -p 4000:4000 ghcr.io/berriai/litellm:main' }
    ],
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: true, upload: true, cli: true },
    metrics: {
      tokensPerSec: 'Processamento ultra rápido (< 5ms de latência do gateway)',
      vramUsage: 'Nulo (Serviço de rede sem modelo embarcado)',
      latency: 'Sem impacto perceptível',
      efficiency: 'Líder em gerenciamento de tráfego de IA',
      scores: { 'Facilidade': 9, 'Performance': 10, 'Versatilidade': 10 }
    },
    applicabilityMetrics: { enterpriseReady: 100, researchFocus: 30, personalUse: 90, edgeComputing: 50 },
    implementationGuide: 'Crucial para qualquer empresa de tecnologia moderna. O LiteLLM unifica o acesso a APIs de IA, resolve gargalos de concorrência e evita o lock-in com fornecedores.'
  },
  {
    id: 'exllamav2',
    position: 30,
    name: 'ExLlamaV2',
    focus: 'Inference engine de velocidade absurda para rodar modelos EXL2 em GPUs modernas',
    advantages: [
      { tag: 'Desempenho Extremo', explanation: 'A velocidade de amostragem mais rápida do mercado para modelos quantizados em GPUs NVIDIA simples.' },
      { tag: 'Quantização EXL2', explanation: 'Formato inovador que permite quantizações mistas e precisas (ex: 4.25 bits, 3.5 bits) ajustando-se exatamente à sua memória VRAM disponível.' },
      { tag: 'Kernels Otimizados', explanation: 'Escrito em C++ e CUDA puro para espremer até a última gota de performance física da placa gráfica.' }
    ],
    examples: 'Runner de chat local ultrarrápido, Servidor de API local de baixo custo, Escritores de código com 100+ t/s',
    detailedExamples: [
      {
        title: 'Servidor de Chat Doméstico Otimizado',
        description: 'Instale o ExLlamaV2 no seu computador com uma RTX 3060 12GB e rode um modelo Llama-3 8B Instruct a mais de 90 tokens por segundo. Benefícios: Fluidez impressionante com custo de hardware acessível.'
      }
    ],
    hardwareMin: '8 GB RAM / GPU NVIDIA (Pascal ou mais nova com suporte a CUDA)',
    hardwareRec: '32 GB RAM / GPU NVIDIA RTX 4080/4090 ou 3090/4090 de 24GB VRAM',
    difficulty: 'Muito Difícil',
    targetAudience: 'Entusiastas de hardware local, Desenvolvedores de Aplicativos Offline',
    subcategories: ['Local Runner', 'EXL2 format', 'CUDA', 'Extreme Performance'],
    repoUrl: 'https://github.com/turboderp/exllamav2',
    downloadUrl: 'https://github.com/turboderp/exllamav2/releases',
    installCommand: 'pip install exllamav2',
    commands: [
      { title: 'Instalar Pacote', description: 'Compila e instala kernels CUDA locais', command: 'pip install exllamav2' },
      { title: 'Iniciar Chat', description: 'Inicia interface simples de chat no terminal', command: 'python test_inference.py -m /caminho/do/modelo/' }
    ],
    installationSteps: [
      { title: 'Compilar C++', description: 'Garanta ferramentas de build do C++ e CUDA Toolkit instalados no sistema operacional.' },
      { title: 'Instalar via Pip', description: 'Baixe e compile os módulos CUDA usando gerenciador.', command: 'pip install exllamav2' },
      { title: 'Baixar Modelo EXL2', description: 'Adquira modelos em formato EXL2 no HuggingFace (ex: repositórios de LoneStriker ou turboderp).' }
    ],
    supportedDistros: [
      { name: 'Linux / Windows com suporte nativo a WSL e CUDA', command: 'python -m exllamav2.server' }
    ],
    deployMethods: { dragNDrop: false, autoDeploy: false, ftp: false, upload: false, cli: true },
    metrics: {
      tokensPerSec: '80-160 t/s (8B em RTX 4090)',
      vramUsage: 'Configurável bit a bit (EXL2 formato)',
      latency: 'Instantânea (< 15ms TTFT)',
      efficiency: 'Máxima eficiência de hardware local',
      scores: { 'Facilidade': 2, 'Performance': 10, 'Versatilidade': 6 }
    },
    applicabilityMetrics: { enterpriseReady: 40, researchFocus: 70, personalUse: 100, edgeComputing: 60 },
    implementationGuide: 'Se você trabalha com hardware NVIDIA dedicado e quer a velocidade de digitação de IA mais rápida do planeta, migre seus modelos para EXL2 e utilize o ExLlamaV2.'
  },
  {
    id: 'koboldcpp',
    position: 31,
    name: 'KoboldCPP',
    focus: 'Executável portátil "tudo-em-um" com Web UI de chat integrada para rodar GGUF',
    advantages: [
      { tag: 'Zero Dependência', explanation: 'Arquivo executável único que roda instantaneamente em CPU ou GPU sem precisar configurar Python, Docker ou Node.' },
      { tag: 'Excelente Web UI', explanation: 'Vem com um painel web completo de chat com controle preciso de parâmetros de geração.' },
      { tag: 'Context Shift', explanation: 'Algoritmo inteligente de gerenciamento de memória que evita reprocessar o prompt se apenas as últimas mensagens mudaram.' }
    ],
    examples: 'IA Pessoal Offline de Viagem, Assistente Local para Computadores sem placa dedicada',
    detailedExamples: [
      {
        title: 'Assistente Corporativo em Notebooks',
        description: 'Distribua o KoboldCPP para funcionários usarem modelos locais leves (ex: Phi-3) sem requisições de rede ou instalações administrativas. Benefícios: Simplicidade absoluta de implantação.'
      }
    ],
    hardwareMin: '4 GB RAM / Qualquer processador compatível com AVX2 / 5 GB espaço',
    hardwareRec: '16 GB RAM / CPU moderna com placa de vídeo dedicada integrada (M-chips ou AMD/NVIDIA)',
    difficulty: 'Muito fácil',
    targetAudience: 'Iniciantes de IA Local, Usuários Corporativos e Escritores Criativos',
    subcategories: ['Local Runner', 'GGUF format', 'All-in-One', 'Web UI included'],
    repoUrl: 'https://github.com/LostRuins/koboldcpp',
    downloadUrl: 'https://github.com/LostRuins/koboldcpp/releases',
    installCommand: 'curl -LO https://github.com/LostRuins/koboldcpp/releases/latest/download/koboldcpp-linux64 && chmod +x koboldcpp-linux64',
    commands: [
      { title: 'Iniciar no Linux', description: 'Inicia o executável portátil', command: './koboldcpp-linux64 --model llama-3-8b.gguf' },
      { title: 'Rodar no Windows', description: 'Basta dar duplo clique no executável koboldcpp.exe baixado', command: 'double-click koboldcpp.exe' }
    ],
    installationSteps: [
      { title: 'Baixar Binário', description: 'Obtenha o executável correspondente ao seu sistema operacional (Windows/Linux/macOS).' },
      { title: 'Baixar GGUF', description: 'Baixe um modelo no formato .gguf do HuggingFace (ex: TheBloke ou Bartowski).' },
      { title: 'Executar', description: 'Inicie e abra o navegador no endereço local indicado (ex: http://localhost:5001).', command: './koboldcpp --model Qwen2.5-Coder.gguf' }
    ],
    supportedDistros: [
      { name: 'Independente de Distribuição (Executável estático compilado)', command: './koboldcpp' }
    ],
    deployMethods: { dragNDrop: true, autoDeploy: true, ftp: false, upload: true, cli: true },
    metrics: {
      tokensPerSec: '8-30 t/s dependendo do uso de CPU ou placa gráfica',
      vramUsage: 'Carregamento parcial de camadas da GPU para economizar VRAM',
      latency: 'Baixa',
      efficiency: 'Excelente para computadores comuns',
      scores: { 'Facilidade': 10, 'Performance': 7, 'Versatilidade': 8 }
    },
    applicabilityMetrics: { enterpriseReady: 70, researchFocus: 40, personalUse: 100, edgeComputing: 90 },
    implementationGuide: 'Se Ollama parece muito focado em linha de comando, e LM Studio pesado demais para sua máquina, o KoboldCPP é a alternativa perfeita com executável portátil e interface de chat.'
  },
  {
    id: 'ktransformers',
    position: 29,
    name: 'KTransformers',
    focus: 'Motor híbrido GPU + CPU (AMX/AVX-512) projetado para rodar MoEs gigantes (235B a 763B+) localmente',
    advantages: [
      { tag: 'Inferência Híbrida Real', explanation: 'Mantém camadas de atenção e KV Cache na VRAM da GPU e executa especialistas MoE esparsos na RAM DDR5 com kernels CPU otimizados.' },
      { tag: 'Suporte AMX / INT4 / MXFP4', explanation: 'Aceleração nativa para Intel AMX e formatos de baixa precisão sem sacrificar a usabilidade.' },
      { tag: 'Integração SGLang', explanation: 'Pode operar em conjunto com SGLang para API compatível com OpenAI e batching contínuo.' }
    ],
    examples: 'DeepSeek-V4.1-Flash / R1 local em 1× RTX 4090 + 256–512 GB RAM, Qwen3-235B-A22B em servidor doméstico',
    detailedExamples: [
      {
        title: 'MoE Frontier em Workstation Doméstica',
        description: 'Execute modelos MoE ultra-esparsos combinando uma única GPU de 24 GB VRAM com memória DDR5 multi-canal, eliminando custos mensais de API.'
      }
    ],
    hardwareMin: '128 GB RAM DDR5 + GPU NVIDIA 24 GB VRAM',
    hardwareRec: '256–512 GB RAM DDR5 (multi-canal / AMX) + RTX 4090/5090',
    difficulty: 'Difícil',
    targetAudience: 'Entusiastas de Homelab Avançado, Pesquisadores e Infraestrutura Local',
    subcategories: ['Hybrid Inference', 'VRAM+RAM', 'MoE Offloading', 'CPU AMX'],
    repoUrl: 'https://github.com/kvcache-ai/ktransformers',
    downloadUrl: 'https://github.com/kvcache-ai/ktransformers/releases',
    installCommand: 'pip install ktransformers',
    commands: [
      { title: 'Iniciar Chat Híbrido', description: 'Inicia inferência híbrida GPU + CPU para modelo MoE', command: 'python -m ktransformers.local_chat --model_path deepseek-ai/DeepSeek-R1 --gguf_path ./models' }
    ],
    installationSteps: [
      { title: 'Ambiente CUDA + C++', description: 'Garanta CUDA 12.x, PyTorch atualizado e suporte AVX2/AVX-512/AMX.' },
      { title: 'Instalar KTransformers', description: 'Instale via pip ou compile da fonte para habilitar otimizações da CPU.', command: 'pip install ktransformers' }
    ],
    supportedDistros: [
      { name: 'Ubuntu Linux (x86_64 com CUDA)', command: 'pip install ktransformers' }
    ],
    deployMethods: { dragNDrop: false, autoDeploy: false, ftp: false, upload: false, cli: true },
    metrics: {
      tokensPerSec: '8–25 t/s em MoEs gigantes via VRAM+RAM',
      vramUsage: 'Apenas atenção/shared + KV Cache (16–24 GB)',
      latency: 'Moderada',
      efficiency: 'Líder para MoEs > 200B em 1 GPU',
      scores: { 'Facilidade': 4, 'Performance': 10, 'Versatilidade': 8 }
    },
    applicabilityMetrics: { enterpriseReady: 70, researchFocus: 95, personalUse: 55, edgeComputing: 5 },
    implementationGuide: 'Escolha KTransformers quando você tem muita RAM DDR5 rápida (192 GB+) e apenas 1 ou 2 GPUs de 24 GB e quer rodar MoEs de escala frontier.'
  },
  {
    id: 'ik-llama-cpp',
    position: 30,
    name: 'ik_llama.cpp',
    focus: 'Fork de alta performance do llama.cpp focado em quantizações híbridas, CPUmaxxing e MoE offloading',
    advantages: [
      { tag: 'MoE Cache & -ot Regex', explanation: 'Permite manter especialistas quentes na VRAM livre e rotear os demais para RAM com controle fino por tensor.' },
      { tag: 'Kernels AVX-512 / Fused QKV', explanation: 'Acelera significativamente o processamento de prompt (prefill) em sistemas híbridos GPU + CPU.' },
      { tag: 'Quants Dinâmicos IQ', explanation: 'Excelente retenção de qualidade em quantizações agressivas (IQ2/IQ3/IQ4).' }
    ],
    examples: 'Servidores locais EPYC/Xeon + RTX 3090/4090, Qwen3-235B/Qwen3.5-35B em modo VRAM + RAM',
    detailedExamples: [
      {
        title: 'Execução Híbrida Ajustada',
        description: 'Combine atenção na GPU e especialistas na RAM com --cpu-moe e --moe-cache para dobrar a velocidade de geração em placas de 8–24 GB.'
      }
    ],
    hardwareMin: '8 GB RAM + CPU moderna (AVX2)',
    hardwareRec: '32–256 GB RAM DDR5 + GPU NVIDIA 12–24 GB VRAM',
    difficulty: 'Médio',
    targetAudience: 'Usuários Avançados de LLM Local e Homelab',
    subcategories: ['Hybrid Inference', 'GGUF', 'MoE Cache', 'VRAM+RAM'],
    repoUrl: 'https://github.com/ikawrakow/ik_llama.cpp',
    downloadUrl: 'https://github.com/ikawrakow/ik_llama.cpp',
    installCommand: 'git clone https://github.com/ikawrakow/ik_llama.cpp && cmake -B build -DGGML_CUDA=ON && cmake --build build -j',
    commands: [
      { title: 'Servidor Híbrido MoE', description: 'Inicia servidor OpenAI-compatible com especialistas na RAM', command: './build/bin/llama-server -m model.gguf --cpu-moe -ngl 99 -c 32768' }
    ],
    installationSteps: [
      { title: 'Clonar e compilar', description: 'Compile com suporte CUDA (ou CPU nativa AVX-512).', command: 'cmake -B build -DGGML_CUDA=ON && cmake --build build --config Release -j' }
    ],
    supportedDistros: [
      { name: 'Linux (Ubuntu/Debian/Arch)', command: 'cmake -B build -DGGML_CUDA=ON' }
    ],
    deployMethods: { dragNDrop: false, autoDeploy: false, ftp: false, upload: false, cli: true },
    metrics: {
      tokensPerSec: '15–60 t/s em MoEs médios e grandes',
      vramUsage: 'Flexível via -ngl e --ot / --moe-cache',
      latency: 'Baixa',
      efficiency: 'Altíssima em hardware híbrido',
      scores: { 'Facilidade': 5, 'Performance': 10, 'Versatilidade': 9 }
    },
    applicabilityMetrics: { enterpriseReady: 65, researchFocus: 90, personalUse: 80, edgeComputing: 35 },
    implementationGuide: 'Ideal para quem esbarra no limite de VRAM da GPU e quer extrair cada token/segundo extra em rigs VRAM + RAM.'
  },
  {
    id: 'mlx-lm',
    position: 31,
    name: 'MLX LM (Apple Silicon)',
    focus: 'Framework nativo da Apple para inferência e fine-tuning ultrarrápidos em memória unificada (M1–M4+)',
    advantages: [
      { tag: 'Memória Unificada Zero-Copy', explanation: 'GPU e CPU compartilham o mesmo pool de RAM sem gargalo de PCIe, ideal para modelos de 32B a 235B+ em Mac Studio.' },
      { tag: 'Suporte a Modelos Abliterated e VLM', explanation: 'Ecossistema vasto no Hugging Face (mlx-community) incluindo versões 4-bit e 8-bit otimizadas.' },
      { tag: 'API OpenAI Local', explanation: 'Sobe um servidor leve compatível com OpenAI em segundos.' }
    ],
    examples: 'MacBook Pro 32–64 GB rodando Qwen3.5-35B/Gemma 4 31B, Mac Studio 192–512 GB rodando MoEs frontier',
    detailedExamples: [
      {
        title: 'Inferência Silenciosa de Alto Contexto',
        description: 'Aproveite largura de banda de 400–800 GB/s nos chips Max/Ultra com consumo energético muito inferior a rigs multi-GPU.'
      }
    ],
    hardwareMin: 'Mac Apple Silicon (M1/M2/M3/M4) 16 GB',
    hardwareRec: 'MacBook Pro / Mac Studio 32 GB a 192 GB+',
    difficulty: 'Fácil',
    targetAudience: 'Usuários macOS, Desenvolvedores e Criadores',
    subcategories: ['Apple Silicon', 'Unified Memory', 'Local Runner', 'LoRA Fine-Tune'],
    repoUrl: 'https://github.com/ml-explore/mlx-lm',
    downloadUrl: 'https://huggingface.co/mlx-community',
    installCommand: 'pip install mlx-lm',
    commands: [
      { title: 'Iniciar Servidor MLX', description: 'Inicia servidor local compatível com OpenAI', command: 'mlx_lm.server --model mlx-community/Qwen3-30B-A3B-4bit' }
    ],
    installationSteps: [
      { title: 'Instalar via pip', description: 'Instale o pacote oficial em ambiente Python no macOS ARM64.', command: 'pip install mlx-lm' }
    ],
    supportedDistros: [
      { name: 'macOS (Apple Silicon M1–M4+)', command: 'pip install mlx-lm' }
    ],
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: false, cli: true },
    metrics: {
      tokensPerSec: '20–90 t/s dependendo do chip (Pro/Max/Ultra)',
      vramUsage: 'Compartilha RAM unificada do Mac',
      latency: 'Muito baixa',
      efficiency: 'Melhor eficiência watts/token no desktop',
      scores: { 'Facilidade': 9, 'Performance': 9, 'Versatilidade': 9 }
    },
    applicabilityMetrics: { enterpriseReady: 60, researchFocus: 85, personalUse: 100, edgeComputing: 80 },
    implementationGuide: 'A escolha número 1 para usuários de Mac com Apple Silicon que desejam desempenho máximo e baixo ruído.'
  },
  {
    id: 'exllamav3-tabbyapi',
    position: 32,
    name: 'ExLlamaV3 + TabbyAPI',
    focus: 'Sucessor do ExLlamaV2 com quantização EXL3 (QTIP), suporte CUDA/ROCm e servidor FastAPI OpenAI-compatible',
    advantages: [
      { tag: 'Formato EXL3 (QTIP)', explanation: 'Baseado em trellis quantization, entrega retenção de qualidade muito superior em taxas agressivas (2 a 4 bpw) para caber modelos grandes em 16–32 GB VRAM.' },
      { tag: 'CUDA & ROCm', explanation: 'Além de NVIDIA (RTX 30/40/50), amplia compatibilidade para GPUs AMD com alta largura de banda.' },
      { tag: 'TabbyAPI Integrada', explanation: 'Servidor FastAPI leve com suporte a multi-GPU, draft models (speculative decoding), cache quantizado e endpoints compatíveis com OpenAI e SillyTavern.' }
    ],
    examples: 'Servir Cydonia-24B, Qwen3.5/Qwen4 ou DeepSeek-V4.1 em EXL3 com velocidade máxima em RTX 4090 / 5090',
    detailedExamples: [
      {
        title: 'API Local Ultra-Rápida em 24–32 GB',
        description: 'Execute modelos 30B–49B em EXL3 4.0 bpw via TabbyAPI mantendo baixíssima latência e alta taxa de tokens/s com suporte a quantização de KV Cache.'
      }
    ],
    hardwareMin: '12 GB RAM / GPU NVIDIA (CUDA) ou AMD (ROCm) com 8 GB+ VRAM',
    hardwareRec: '32–64 GB RAM / RTX 3090, 4090, 5090 ou multi-GPU',
    difficulty: 'Difícil',
    targetAudience: 'Entusiastas de IA Local, Roleplay Avançado e Servidores Domésticos',
    subcategories: ['Local Runner', 'EXL3 format', 'QTIP', 'CUDA / ROCm'],
    repoUrl: 'https://github.com/turboderp-org/exllamav3',
    downloadUrl: 'https://github.com/theroyallab/tabbyAPI',
    installCommand: 'pip install exllamav3',
    commands: [
      { title: 'Instalar ExLlamaV3', description: 'Instala biblioteca EXL3 via pip', command: 'pip install exllamav3' },
      { title: 'Iniciar TabbyAPI', description: 'Sobe servidor FastAPI compatível com OpenAI', command: 'python main.py' }
    ],
    installationSteps: [
      { title: 'Ambiente CUDA/ROCm', description: 'Configure PyTorch compatível com sua GPU antes de instalar.' },
      { title: 'Subir TabbyAPI', description: 'Clone theroyallab/tabbyAPI, configure config.yml apontando para o modelo EXL3 e inicie o servidor.' }
    ],
    supportedDistros: [
      { name: 'Linux / Windows (WSL2)', command: 'pip install exllamav3' }
    ],
    deployMethods: { dragNDrop: false, autoDeploy: false, ftp: false, upload: false, cli: true },
    metrics: {
      tokensPerSec: '90–180+ t/s em GPUs RTX 4090/5090',
      vramUsage: 'Sub-bit preciso via EXL3 (2–6 bpw)',
      latency: 'Instantânea (< 15ms TTFT)',
      efficiency: 'Líder em velocidade bruta VRAM dedicada',
      scores: { 'Facilidade': 4, 'Performance': 10, 'Versatilidade': 8 }
    },
    applicabilityMetrics: { enterpriseReady: 55, researchFocus: 85, personalUse: 95, edgeComputing: 30 },
    implementationGuide: 'Migre de EXL2 para EXL3 + TabbyAPI se busca qualidade superior em 2–4 bits por peso e máximo throughput em GPUs dedicadas.'
  },
  {
    id: 'aphrodite-engine',
    position: 33,
    name: 'Aphrodite Engine',
    focus: 'Motor de inferência de alta vazão baseado em vLLM com samplers avançados para roleplay e escrita criativa',
    advantages: [
      { tag: 'Samplers Criativos Completos', explanation: 'Integra DRY, XTC, Min-P, Mirostat, TFS e Dynamic Temperature nativamente — essenciais para SillyTavern e modelos sem censura.' },
      { tag: 'Alto Throughput Multi-Usuário', explanation: 'Aproveita PagedAttention e batching contínuo herdado do vLLM para servir dezenas de conexões simultâneas.' },
      { tag: 'Amplo Suporte de Formatos', explanation: 'Suporta FP8, AWQ, GPTQ, EXL2/EXL3 e modelos long-context em clusters GPU.' }
    ],
    examples: 'Backend multi-usuário para modelos TheDrummer (Cydonia/Behemoth), Dolphin e Hermes',
    detailedExamples: [
      {
        title: 'Servidor API de Roleplay em Escala',
        description: 'Combine Aphrodite Engine com SillyTavern para servir modelos de 24B a 123B com máxima naturalidade de amostragem e baixa latência concorrente.'
      }
    ],
    hardwareMin: '16 GB RAM / GPU NVIDIA 16 GB+ VRAM',
    hardwareRec: '64 GB RAM / RTX 3090/4090/5090 ou multi-GPU (A100/H100)',
    difficulty: 'Difícil',
    targetAudience: 'Comunidades RP, Provedores de API e Engenheiros de Inferência',
    subcategories: ['Inference', 'Roleplay', 'PagedAttention', 'Advanced Samplers'],
    repoUrl: 'https://github.com/PygmalionAI/aphrodite-engine',
    downloadUrl: 'https://github.com/PygmalionAI/aphrodite-engine/releases',
    installCommand: 'pip install aphrodite-engine',
    commands: [
      { title: 'Iniciar Servidor OpenAI', description: 'Sobe servidor compatível com OpenAI API', command: 'aphrodite run TheDrummer/Cydonia-24B-v4.1 --port 2242' }
    ],
    installationSteps: [
      { title: 'Instalar via pip ou Docker', description: 'Recomendado em ambiente Linux com drivers NVIDIA atualizados.', command: 'pip install aphrodite-engine' }
    ],
    supportedDistros: [
      { name: 'Linux / Docker NVIDIA', command: 'docker run --gpus all -p 2242:2242 alpindale/aphrodite-openai:latest' }
    ],
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: false, cli: true },
    metrics: {
      tokensPerSec: 'Alta vazão concorrente (base vLLM)',
      vramUsage: 'Gerenciado via PagedAttention',
      latency: 'Muito baixa',
      efficiency: 'Melhor opção para RP em escala',
      scores: { 'Facilidade': 5, 'Performance': 10, 'Versatilidade': 9 }
    },
    applicabilityMetrics: { enterpriseReady: 75, researchFocus: 70, personalUse: 85, edgeComputing: 10 },
    implementationGuide: 'Escolha Aphrodite Engine quando precisar da velocidade de servidor do vLLM sem abrir mão dos samplers criativos do KoboldCPP.'
  },
  {
    id: 'airllm',
    position: 34,
    name: 'AirLLM',
    focus: 'Biblioteca de economia extrema de VRAM que executa modelos 70B+ carregando uma camada por vez',
    advantages: [
      { tag: 'VRAM Ultra-Reduzida', explanation: 'Permite rodar modelos gigantes (70B+) em GPUs pequenas de 4–8 GB VRAM ao streaming de camadas do disco/RAM.' },
      { tag: 'Zero Quantização Obrigatória', explanation: 'Mantém precisão próxima ao original sem depender exclusivamente de quants agressivos (com suporte opcional a 4/8-bit).' },
      { tag: 'Simplicidade Python', explanation: 'Integração direta com Hugging Face em poucas linhas de código.' }
    ],
    examples: 'Experimentar modelos 70B/123B em notebooks gamer ou placas antigas com 4–8 GB VRAM',
    detailedExamples: [
      {
        title: 'Execução de 70B em GPU Doméstica',
        description: 'Utilize SSD NVMe rápido para streaming camada-a-camada quando a VRAM disponível é drasticamente inferior ao tamanho do modelo.'
      }
    ],
    hardwareMin: '16 GB RAM / GPU 4–8 GB VRAM + SSD NVMe rápido',
    hardwareRec: '32–64 GB RAM / GPU 8–12 GB VRAM + NVMe Gen4/Gen5',
    difficulty: 'Médio',
    targetAudience: 'Pesquisadores com Hardware Limitado e Experimentadores Offline',
    subcategories: ['Low VRAM', 'Layer Streaming', 'Python', 'Research'],
    repoUrl: 'https://github.com/lyogavin/airllm',
    downloadUrl: 'https://pypi.org/project/airllm/',
    installCommand: 'pip install airllm',
    commands: [
      { title: 'Instalar Biblioteca', description: 'Instala AirLLM via pip', command: 'pip install airllm' }
    ],
    installationSteps: [
      { title: 'Instalar pacote', description: 'Garanta espaço livre em SSD NVMe para o cache de camadas divididas.', command: 'pip install airllm' }
    ],
    supportedDistros: [
      { name: 'Linux / Windows / macOS (Python)', command: 'pip install airllm' }
    ],
    deployMethods: { dragNDrop: false, autoDeploy: false, ftp: false, upload: false, cli: true },
    metrics: {
      tokensPerSec: 'Baixa (0.5–3 t/s em 70B; limitado pelo I/O)',
      vramUsage: 'Mínimo extremo (4–8 GB VRAM p/ 70B)',
      latency: 'Alta',
      efficiency: 'Viabiliza testes de modelos impossíveis no hardware',
      scores: { 'Facilidade': 7, 'Performance': 3, 'Versatilidade': 6 }
    },
    applicabilityMetrics: { enterpriseReady: 15, researchFocus: 80, personalUse: 75, edgeComputing: 50 },
    implementationGuide: 'Use AirLLM para testes pontuais, batch offline ou avaliação de modelos 70B+ quando não há RAM/VRAM suficiente para llama.cpp ou KTransformers.'
  },
  {
    id: 'ramalama',
    position: 35,
    name: 'RamaLama',
    focus: 'CLI open-source da comunidade de containers que executa LLMs como imagens OCI (Podman/Docker)',
    advantages: [
      { tag: 'Modelo como Container', explanation: 'Empacota, versiona e baixa modelos de Hugging Face, Ollama e registros OCI usando fluxos idênticos a containers.' },
      { tag: 'Isolamento de Drivers', explanation: 'Detecta automaticamente GPU (CUDA/ROCm/Metal/Vulkan) e sobe a imagem adequada sem poluir seu sistema host.' },
      { tag: 'Foco em Segurança', explanation: 'Executa inferência isolada por padrão sem privilégios elevados nem exposição acidental à rede.' }
    ],
    examples: 'Equipes DevOps/Red Hat/Fedora padronizando modelos locais e CI/CD de IA',
    detailedExamples: [
      {
        title: 'Execução Reproduzível com 1 Comando',
        description: 'Use `ramalama run` para baixar e servir modelos GGUF isolados em Podman/Docker com API compatível com OpenAI.'
      }
    ],
    hardwareMin: '8 GB RAM + Podman ou Docker instalado',
    hardwareRec: '16–64 GB RAM + GPU com passthrough CUDA/ROCm/Vulkan',
    difficulty: 'Fácil',
    targetAudience: 'DevOps, SysAdmins Linux e Desenvolvedores Cloud-Native',
    subcategories: ['OCI Containers', 'Podman / Docker', 'CLI', 'GGUF'],
    repoUrl: 'https://github.com/containers/ramalama',
    downloadUrl: 'https://github.com/containers/ramalama',
    installCommand: 'pip install ramalama',
    commands: [
      { title: 'Executar Modelo', description: 'Baixa e inicia chat local em container isolado', command: 'ramalama run hf://huihui-ai/Qwen3.5-9B-abliterated' },
      { title: 'Servir API', description: 'Expõe servidor OpenAI-compatible local', command: 'ramalama serve ollama://dolphin3' }
    ],
    installationSteps: [
      { title: 'Instalar RamaLama', description: 'Disponível via pip, Fedora dnf ou Homebrew.', command: 'pip install ramalama' }
    ],
    supportedDistros: [
      { name: 'Linux (Fedora/Ubuntu/Arch) & macOS', command: 'pip install ramalama' }
    ],
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: false, cli: true },
    metrics: {
      tokensPerSec: 'Equivalente ao backend llama.cpp/vLLM',
      vramUsage: 'Suporte a offload GGUF padrão',
      latency: 'Baixa',
      efficiency: 'Máxima reprodutibilidade operacional',
      scores: { 'Facilidade': 9, 'Performance': 8, 'Versatilidade': 9 }
    },
    applicabilityMetrics: { enterpriseReady: 90, researchFocus: 60, personalUse: 85, edgeComputing: 75 },
    implementationGuide: 'Perfeito para quem já vive no ecossistema Docker/Podman e quer governança, isolamento e versionamento OCI para modelos locais.'
  },
  {
    id: 'lemonade',
    position: 36,
    name: 'Lemonade',
    focus: 'Plataforma local omni-modal unificada (CLI, GUI e API) para texto, imagem, código, fala e transcrição',
    advantages: [
      { tag: 'Omni-Modal Nativo', explanation: 'Reúne em uma única instalação LLMs, VLMs, geradores de imagem, TTS e ASR (transcrição) offline.' },
      { tag: 'Aceleração Multi-Hardware', explanation: 'Aproveita GPU, CPU e NPUs modernas com seleção otimizada de backend.' },
      { tag: 'CLI + GUI + API OpenAI', explanation: 'Funciona tanto para usuários finais quanto integrado a aplicativos externos via API local.' }
    ],
    examples: 'Estação local completa de criação (chat + visão + imagem + áudio) sem depender de serviços em nuvem',
    detailedExamples: [
      {
        title: 'Hub Criativo Local Integrado',
        description: 'Substitua múltiplas ferramentas isoladas por uma única interface/API servindo modelos de texto, imagem e voz no mesmo host.'
      }
    ],
    hardwareMin: '16 GB RAM / CPU moderna ou GPU/NPU integrada',
    hardwareRec: '32–64 GB RAM / GPU 12–24 GB VRAM ou Ryzen AI / Apple Silicon',
    difficulty: 'Fácil',
    targetAudience: 'Criadores, Desenvolvedores e Usuários Desktop Omni-Modais',
    subcategories: ['Omni-Modal', 'Text / Image / Audio', 'GUI + CLI + API', 'NPU / GPU'],
    repoUrl: 'https://lemonade-server.ai',
    downloadUrl: 'https://lemonade-server.ai',
    installCommand: 'curl -sSf https://lemonade-server.ai | sh',
    commands: [
      { title: 'Acessar Portal', description: 'Instaladores oficiais para desktop e CLI', command: 'open https://lemonade-server.ai' }
    ],
    installationSteps: [
      { title: 'Baixar Instalador Oficial', description: 'Obtenha o pacote para seu sistema operacional em lemonade-server.ai.' }
    ],
    supportedDistros: [
      { name: 'Windows / Linux / macOS', command: 'https://lemonade-server.ai' }
    ],
    deployMethods: { dragNDrop: true, autoDeploy: true, ftp: false, upload: true, cli: true },
    metrics: {
      tokensPerSec: 'Variável por backend (GPU/NPU/CPU)',
      vramUsage: 'Gerenciamento integrado por modalidade',
      latency: 'Baixa',
      efficiency: 'Unifica texto, imagem e áudio em um só app',
      scores: { 'Facilidade': 9, 'Performance': 8, 'Versatilidade': 10 }
    },
    applicabilityMetrics: { enterpriseReady: 65, researchFocus: 60, personalUse: 100, edgeComputing: 85 },
    implementationGuide: 'Recomendado se você quer ir além de chat e rodar modelos de imagem, transcrição e voz localmente com interface e API padronizadas.'
  },
  {
    id: 'jan',
    position: 37,
    name: 'Jan',
    focus: 'Aplicativo desktop open-source 100% offline alimentado por llama.cpp com API equivalente à OpenAI',
    advantages: [
      { tag: '100% Open Source & Privado', explanation: 'Código aberto com armazenamento totalmente local das conversas, extensões e pesos de modelos.' },
      { tag: 'Interface Moderna', explanation: 'Experiência visual limpa para gerenciar downloads GGUF e ajustar parâmetros sem usar terminal.' },
      { tag: 'Servidor Local Integrado', explanation: 'Expõe endpoint OpenAI-compatible para conectar editores de código, agentes e ferramentas externas.' }
    ],
    examples: 'Substituto gratuito e open-source ao ChatGPT Desktop ou LM Studio em estações de trabalho offline',
    detailedExamples: [
      {
        title: 'Assistente Offline em Notebook',
        description: 'Instale o Jan, baixe um GGUF Qwen3.5 ou Gemma 4 abliterated e utilize localmente sem telemetria nem assinatura.'
      }
    ],
    hardwareMin: '8 GB RAM / CPU moderna (AVX2)',
    hardwareRec: '16–32 GB RAM / GPU 8–24 GB VRAM (CUDA/Vulkan/Metal)',
    difficulty: 'Muito fácil',
    targetAudience: 'Usuários Desktop, Entusiastas de Privacidade e Desenvolvedores',
    subcategories: ['Desktop App', 'Open Source', 'Offline First', 'GGUF'],
    repoUrl: 'https://github.com/menloresearch/jan',
    downloadUrl: 'https://jan.ai',
    installCommand: 'brew install --cask jan',
    commands: [
      { title: 'Download Oficial', description: 'Instaladores nativos Windows/macOS/Linux em jan.ai', command: 'open https://jan.ai' }
    ],
    installationSteps: [
      { title: 'Instalar Jan', description: 'Baixe o aplicativo em jan.ai e selecione o modelo desejado na aba Hub.' }
    ],
    supportedDistros: [
      { name: 'Windows / macOS / Linux (AppImage/Deb)', command: 'https://jan.ai' }
    ],
    deployMethods: { dragNDrop: true, autoDeploy: true, ftp: false, upload: true, cli: false },
    metrics: {
      tokensPerSec: 'Equivalente ao llama.cpp nativo',
      vramUsage: 'Slider e detecção automática de GPU',
      latency: 'Baixa',
      efficiency: 'Excelente UX desktop open source',
      scores: { 'Facilidade': 10, 'Performance': 8, 'Versatilidade': 8 }
    },
    applicabilityMetrics: { enterpriseReady: 65, researchFocus: 40, personalUse: 100, edgeComputing: 85 },
    implementationGuide: 'Ideal para quem gosta da praticidade do LM Studio mas prefere uma ferramenta 100% open source.'
  },
  {
    id: 'docker-model-runner',
    position: 38,
    name: 'Docker Model Runner',
    focus: 'Execução containerizada nativa de LLMs no Docker Desktop e Engine com passthrough automático de GPU',
    advantages: [
      { tag: 'Integração Nativa Docker', explanation: 'Gerencie modelos com `docker model pull/run` ao lado dos seus containers e arquivos Docker Compose.' },
      { tag: 'Aceleração Sem Atrito', explanation: 'Passthrough padronizado para CUDA, ROCm e Metal sem configurar manualmente toolkits complexos.' },
      { tag: 'API OpenAI embutida', explanation: 'Permite que microserviços dentro do Compose consumam o modelo local via rede interna segura.' }
    ],
    examples: 'Stacks full-stack com backend Node/Python + LLM local declarados em um único docker-compose.yml',
    detailedExamples: [
      {
        title: 'IA Local no Docker Compose',
        description: 'Inclua modelos diretamente na definição da sua aplicação para ambientes de desenvolvimento idênticos em toda a equipe.'
      }
    ],
    hardwareMin: '8 GB RAM + Docker Desktop / Engine atualizado',
    hardwareRec: '16–64 GB RAM + GPU dedicada ou Apple Silicon',
    difficulty: 'Fácil',
    targetAudience: 'Desenvolvedores Full-Stack, Equipes DevOps e Docker Users',
    subcategories: ['Docker', 'Containers', 'Compose Integration', 'Local Runner'],
    repoUrl: 'https://github.com/docker/model-runner',
    downloadUrl: 'https://docs.docker.com/ai/model-runner/',
    installCommand: 'docker model --help',
    commands: [
      { title: 'Baixar Modelo', description: 'Puxa imagem de modelo diretamente via Docker CLI', command: 'docker model pull ai/qwen3' },
      { title: 'Executar Chat', description: 'Testa modelo no terminal com aceleração GPU', command: 'docker model run ai/qwen3' }
    ],
    installationSteps: [
      { title: 'Habilitar Model Runner', description: 'Ative o recurso nas configurações do Docker Desktop ou instale o plugin no Docker Engine.' }
    ],
    supportedDistros: [
      { name: 'Windows / macOS / Linux (Docker)', command: 'docker model ls' }
    ],
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: false, cli: true },
    metrics: {
      tokensPerSec: 'Equivalente ao llama.cpp nativo com GPU',
      vramUsage: 'Gerenciado pelo daemon do Docker',
      latency: 'Baixa',
      efficiency: 'Fluxo unificado para equipes que já usam Docker',
      scores: { 'Facilidade': 9, 'Performance': 8, 'Versatilidade': 9 }
    },
    applicabilityMetrics: { enterpriseReady: 90, researchFocus: 45, personalUse: 85, edgeComputing: 70 },
    implementationGuide: 'A opção mais limpa se sua aplicação inteira já roda em Docker Compose e você deseja adicionar um LLM local sem serviços extras.'
  }
];

export const LLM_MODELS_LIST: LLMModel[] = [
  {
    id: 'deepseek-v4.1-flash',
    name: 'DeepSeek-V4.1-Flash (1214)',
    creator: 'DeepSeek AI',
    manufacturerId: 'deepseek',
    size: '763B (MoE: 16B Ativos)',
    parameters: '763B total (16B ativos/token)',
    quantization: 'MXFP8, FP8, GGUF (Unsloth), BF16',
    vramRequired: 'IQ2/GGUF híbrido: 24GB VRAM + 256GB RAM | FP8: ~770GB',
    contextWindow: '256k–1M tokens',
    focus: 'Modelo ultra-esparso multimodal de dezembro de 2026 focado em raciocínio rápido, engenharia de software e agentes com apenas 16B parâmetros ativos.',
    license: 'MIT (Open Source)',
    type: 'open',
    optimalRunner: 'KTransformers, SGLang, vLLM, ik_llama.cpp, Ollama',
    architecture: 'Ultra-Sparse MoE Multimodal + MXFP8',
    specialties: ['Reasoning', 'Coding', 'Vision / VLM', 'Open Weights', 'Hybrid VRAM+RAM'],
    huggingFaceUrl: 'https://huggingface.co/deepseek-ai/DeepSeek-V4.1-Flash-1214',
    ollamaCommand: 'ollama run deepseek-v4.1-flash:763b-a16b-1214-mxfp8',
    officialUrl: 'https://www.deepseek.com',
    downloadUrl: 'https://huggingface.co/unsloth/DeepSeek-V4.1-Flash-1214-GGUF',
    releaseYear: 'Dez 2026'
  },
  {
    id: 'gemma-4-31b',
    name: 'Gemma 4 31B Instruct',
    creator: 'Google DeepMind',
    manufacturerId: 'google',
    size: '31B (Denso Multimodal)',
    parameters: '31 Billion Dense',
    quantization: 'GGUF (Q4_K_M), BF16, FP8, MLX',
    vramRequired: 'Q4: ~20–21GB | BF16: ~62GB',
    contextWindow: '256k tokens',
    focus: 'Flagship denso aberto do Google (Abril 2026) com licença Apache 2.0, modo thinking configurável e multimodalidade nativa.',
    license: 'Apache 2.0',
    type: 'open',
    optimalRunner: 'Ollama, llama.cpp, vLLM, SGLang, MLX',
    architecture: 'Dense Transformer + Thinking Mode + Multimodal',
    specialties: ['Reasoning', 'Vision / VLM', 'Apache 2.0', 'Local 24–32GB'],
    huggingFaceUrl: 'https://huggingface.co/google/gemma-4-31B-it',
    ollamaCommand: 'ollama run gemma4:31b',
    officialUrl: 'https://deepmind.google/technologies/gemma',
    downloadUrl: 'https://huggingface.co/google/gemma-4-31B-it',
    releaseYear: '2026'
  },
  {
    id: 'gemma-4-26b-a4b',
    name: 'Gemma 4 26B-A4B (MoE)',
    creator: 'Google DeepMind',
    manufacturerId: 'google',
    size: '25.2B (MoE: 3.8B Ativos)',
    parameters: '25.2B total (3.8B ativos)',
    quantization: 'GGUF (Q4_K_M), FP8, BF16, MLX',
    vramRequired: 'Q4: ~16–17.5GB (ideal VRAM+RAM em 8–12GB)',
    contextWindow: '256k tokens',
    focus: 'MoE multimodal leve e ultra-rápido com apenas 3.8B parâmetros ativos, excelente para RTX 3090/4090, Macs 32GB e modo híbrido VRAM+RAM.',
    license: 'Apache 2.0',
    type: 'open',
    optimalRunner: 'Ollama, llama.cpp, ik_llama.cpp, vLLM, SGLang',
    architecture: 'Sparse MoE + Thinking Mode + Vision',
    specialties: ['Local 24GB', 'Vision / VLM', 'Reasoning', 'Apache 2.0'],
    huggingFaceUrl: 'https://huggingface.co/google/gemma-4-26B-A4B-it',
    ollamaCommand: 'ollama run gemma4:26b',
    officialUrl: 'https://deepmind.google/technologies/gemma',
    downloadUrl: 'https://huggingface.co/google/gemma-4-26B-A4B-it',
    releaseYear: '2026'
  },
  {
    id: 'qwen3.5-397b-a17b',
    name: 'Qwen 3.5 (397B-A17B / 35B-A3B)',
    creator: 'Alibaba Cloud',
    manufacturerId: 'alibaba',
    size: '397B MoE (17B ativos) / 35B-A3B',
    parameters: '397B MoE (17B ativos) & variantes 0.8B–122B',
    quantization: 'GGUF, FP8, AWQ, BF16, MLX',
    vramRequired: '35B-A3B Q4: ~20GB | 397B Q4: ~230GB (VRAM+RAM)',
    contextWindow: '262k tokens (1M hosted)',
    focus: 'Arquitetura híbrida com Gated DeltaNet + Sparse MoE e suporte nativo a 201 idiomas/dialetos, visão, código e agentes autônomos.',
    license: 'Open Source / Apache 2.0',
    type: 'open',
    optimalRunner: 'Ollama, vLLM, SGLang, llama.cpp, KTransformers',
    architecture: 'Hybrid Gated DeltaNet + Sparse MoE + MTP',
    specialties: ['Vision / VLM', 'Coding', 'Agents', 'Local 24GB', 'Multilingual'],
    huggingFaceUrl: 'https://huggingface.co/Qwen/Qwen3.5-397B-A17B',
    ollamaCommand: 'ollama run qwen3.5',
    officialUrl: 'https://qwen.ai',
    downloadUrl: 'https://huggingface.co/Qwen/Qwen3.5-397B-A17B',
    releaseYear: '2026'
  },
  {
    id: 'qwen3-coder-480b',
    name: 'Qwen3-Coder (480B-A35B / Next)',
    creator: 'Alibaba Cloud',
    manufacturerId: 'alibaba',
    size: '480B (MoE: 35B Ativos)',
    parameters: '480B total (35B ativos)',
    quantization: 'FP8, GGUF, AWQ, BF16',
    vramRequired: 'Q4/IQ: ~260GB | FP8: ~490GB (ou KTransformers)',
    contextWindow: '256k tokens (1M c/ YaRN)',
    focus: 'Referência de pesos abertos para engenharia de software autônoma, navegação em grandes repositórios e uso intensivo de ferramentas de código.',
    license: 'Apache 2.0',
    type: 'open',
    optimalRunner: 'vLLM, SGLang, KTransformers, Ollama',
    architecture: 'Sparse MoE + Agentic Code Tool Calling',
    specialties: ['Coding Champion', 'Agents', 'Long Context', 'Apache 2.0'],
    huggingFaceUrl: 'https://huggingface.co/Qwen/Qwen3-Coder-480B-A35B-Instruct',
    ollamaCommand: 'ollama run qwen3-coder',
    officialUrl: 'https://qwen.ai',
    downloadUrl: 'https://huggingface.co/Qwen/Qwen3-Coder-480B-A35B-Instruct',
    releaseYear: '2025–2026'
  },
  {
    id: 'llama-4-scout',
    name: 'Llama 4 Scout (17B-16E)',
    creator: 'Meta AI',
    manufacturerId: 'meta',
    size: '109B (MoE: 17B Ativos, 16 Experts)',
    parameters: '109B total (17B ativos)',
    quantization: 'FP8, GGUF, INT4, BF16',
    vramRequired: 'Q4: ~60GB (ou H100 única / VRAM+RAM 64–96GB)',
    contextWindow: 'até 10M tokens',
    focus: 'Primeiro MoE multimodal nativo da Meta com early fusion e janela recorde de contexto para análise massiva de código, vídeos e documentos.',
    license: 'Llama 4 Community License',
    type: 'open',
    optimalRunner: 'vLLM, SGLang, Ollama, llama.cpp',
    architecture: 'MoE (16 Experts) + Native Early-Fusion Multimodal',
    specialties: ['Vision / VLM', 'Long Context', 'Agents', 'Open Weights'],
    huggingFaceUrl: 'https://huggingface.co/meta-llama/Llama-4-Scout-17B-16E',
    ollamaCommand: 'ollama run llama4:scout',
    officialUrl: 'https://llama.meta.com',
    downloadUrl: 'https://huggingface.co/meta-llama/Llama-4-Scout-17B-16E',
    releaseYear: '2025'
  },
  {
    id: 'deepseek-r1-0528',
    name: 'DeepSeek-R1-0528 (671B & Qwen3-8B)',
    creator: 'DeepSeek AI',
    manufacturerId: 'deepseek',
    size: '671B MoE / Distill Qwen3-8B',
    parameters: '671B (37B ativos) / 8.2B distill',
    quantization: 'FP8, GGUF (Q4/Q8), BF16',
    vramRequired: '8B Q4: ~5.5GB | 671B Q4: ~400GB (ou KTransformers)',
    contextWindow: '128k tokens',
    focus: 'Revisão aprimorada do R1 com maior rigor em código, lógica e matemática; sua destilação Qwen3-8B cabe em qualquer GPU gamer de 8 GB.',
    license: 'MIT',
    type: 'open',
    optimalRunner: 'Ollama, vLLM, SGLang, llama.cpp, KTransformers',
    architecture: 'MoE (MLA + GRPO) & Dense Qwen3 Reasoning Distill',
    specialties: ['Reasoning', 'Coding', 'Math', 'Local 24GB'],
    huggingFaceUrl: 'https://huggingface.co/deepseek-ai/DeepSeek-R1-0528-Qwen3-8B',
    ollamaCommand: 'ollama run deepseek-r1:8b',
    officialUrl: 'https://www.deepseek.com',
    downloadUrl: 'https://huggingface.co/deepseek-ai/DeepSeek-R1-0528',
    releaseYear: '2025'
  },
  {
    id: 'gemma-3-27b',
    name: 'Gemma 3 27B Instruct (QAT)',
    creator: 'Google DeepMind',
    manufacturerId: 'google',
    size: '27B Multimodal',
    parameters: '27 Billion Dense',
    quantization: 'QAT Q4_0, GGUF, BF16, FP8',
    vramRequired: 'QAT Q4: ~16–18GB | BF16: ~54GB',
    contextWindow: '128k tokens',
    focus: 'Clássico multimodal do Google com quantização nativa QAT oficial, mantendo alta qualidade de texto e visão em GPUs de 24 GB.',
    license: 'Gemma Terms of Use',
    type: 'open',
    optimalRunner: 'Ollama, llama.cpp, LM Studio, vLLM, SGLang',
    architecture: 'Multimodal Dense Transformer + QAT Q4_0',
    specialties: ['Vision / VLM', 'Local 24GB', 'Multilingual'],
    huggingFaceUrl: 'https://huggingface.co/google/gemma-3-27b-it',
    ollamaCommand: 'ollama run gemma3:27b',
    officialUrl: 'https://deepmind.google/technologies/gemma',
    downloadUrl: 'https://huggingface.co/google/gemma-3-27b-it-qat-q4_0-gguf',
    releaseYear: '2025'
  },
  {
    id: 'mistral-small-3.1-24b',
    name: 'Mistral Small 3.1 24B Instruct',
    creator: 'Mistral AI',
    manufacturerId: 'mistral',
    size: '24B Multimodal',
    parameters: '24 Billion Dense',
    quantization: 'GGUF (Q4_K_M), AWQ, EXL2, BF16',
    vramRequired: 'Q4: ~15–16GB | BF16: ~48GB',
    contextWindow: '128k tokens',
    focus: 'Denso, rápido e licenciado sob Apache 2.0, com visão nativa, excelente function calling e ajuste ideal para RTX 4090 ou Mac 32 GB.',
    license: 'Apache 2.0',
    type: 'open',
    optimalRunner: 'Ollama, vLLM, SGLang, llama.cpp, ExLlamaV2',
    architecture: 'Dense Vision-Language + Tekken Tokenizer',
    specialties: ['Vision / VLM', 'Local 24GB', 'Tool Calling', 'Apache 2.0'],
    huggingFaceUrl: 'https://huggingface.co/mistralai/Mistral-Small-3.1-24B-Instruct-2503',
    ollamaCommand: 'ollama run mistral-small3.1',
    officialUrl: 'https://mistral.ai',
    downloadUrl: 'https://huggingface.co/mistralai/Mistral-Small-3.1-24B-Instruct-2503',
    releaseYear: '2025'
  },
  {
    id: 'glm-4.5',
    name: 'GLM-4.5 (355B-A32B / Air 106B)',
    creator: 'Zhipu AI (zai-org)',
    manufacturerId: 'zhipu',
    size: '355B MoE (32B ativos) / Air 106B',
    parameters: '355B (32B ativos) | Air: 106B (12B ativos)',
    quantization: 'FP8, GGUF, AWQ, BF16',
    vramRequired: 'Air Q4: ~60GB | Full FP8: ~360GB',
    contextWindow: '128k tokens',
    focus: 'Modelo de raciocínio híbrido (thinking e non-thinking) projetado para agentes autônomos, chamadas de ferramentas e código.',
    license: 'Open Source / Apache 2.0 / MIT',
    type: 'open',
    optimalRunner: 'vLLM, SGLang, KTransformers, llama.cpp',
    architecture: 'Sparse MoE + Hybrid Reasoning',
    specialties: ['Agents', 'Reasoning', 'Coding', 'Open Weights'],
    huggingFaceUrl: 'https://huggingface.co/zai-org/GLM-4.5',
    officialUrl: 'https://z.ai',
    downloadUrl: 'https://huggingface.co/zai-org/GLM-4.5',
    releaseYear: '2025'
  },
  {
    id: 'kimi-k2',
    name: 'Kimi K2 / K2.5 (1T MoE)',
    creator: 'Moonshot AI',
    manufacturerId: 'moonshot',
    size: '1T (MoE: 32B Ativos)',
    parameters: '1 Trilhão total (32B ativos)',
    quantization: 'INT4 Nativo, Block-FP8',
    vramRequired: 'Cluster Multi-GPU ou rig servidor 512GB+ RAM',
    contextWindow: '128k–256k tokens',
    focus: 'MoE agêntico de escala trilhão voltado a raciocínio multi-turn, enxames de agentes (Agent Swarm) e orquestração complexa de ferramentas.',
    license: 'Modified MIT',
    type: 'open',
    optimalRunner: 'vLLM, SGLang, KTransformers',
    architecture: 'Ultra-Large Agentic MoE (INT4 / FP8)',
    specialties: ['Agents', 'Reasoning', 'Coding', 'Open Weights'],
    huggingFaceUrl: 'https://huggingface.co/moonshotai/Kimi-K2-Instruct',
    officialUrl: 'https://kimi.ai',
    downloadUrl: 'https://huggingface.co/moonshotai/Kimi-K2-Instruct',
    releaseYear: '2025–2026'
  },
  {
    id: 'minimax-m2',
    name: 'MiniMax-M2 / M2.5',
    creator: 'MiniMax',
    manufacturerId: 'minimax',
    size: 'MoE Eficiente (Open Weights)',
    parameters: 'Sparse MoE',
    quantization: 'FP8, BF16, GGUF',
    vramRequired: 'Varia conforme variante (cluster ou híbrido)',
    contextWindow: '128k–1M tokens',
    focus: 'Excelente eficiência de parâmetros ativos para engenharia de software, raciocínio longo e fluxos de agentes em produção.',
    license: 'Open Weights',
    type: 'open',
    optimalRunner: 'vLLM, SGLang',
    architecture: 'Sparse Attention MoE',
    specialties: ['Coding', 'Agents', 'Long Context', 'Open Weights'],
    huggingFaceUrl: 'https://huggingface.co/MiniMaxAI',
    officialUrl: 'https://www.minimax.io',
    downloadUrl: 'https://huggingface.co/MiniMaxAI',
    releaseYear: '2025–2026'
  },
  {
    id: 'openai-gpt-5.6',
    name: 'OpenAI GPT-5 / GPT-5.6',
    creator: 'OpenAI',
    manufacturerId: 'openai',
    size: 'API Servida na Nuvem',
    parameters: 'Proprietário',
    quantization: 'Proprietário',
    vramRequired: '0 GB (Nuvem OpenAI)',
    contextWindow: '400k a ~1.05M tokens',
    focus: 'Nova geração de fronteira da OpenAI com saída máxima de até 128k tokens, raciocínio unificado e excelência em agentes, código e pesquisa.',
    license: 'Proprietária (API)',
    type: 'closed',
    optimalRunner: 'API Cloud OpenAI',
    architecture: 'Unified Reasoning + Multimodal Frontier',
    specialties: ['General Intelligence', 'Reasoning', 'Coding', 'Long Context'],
    officialUrl: 'https://platform.openai.com',
    releaseYear: '2025–2026'
  },
  {
    id: 'claude-4.6-opus-sonnet',
    name: 'Claude Opus / Sonnet 4.6',
    creator: 'Anthropic',
    manufacturerId: 'anthropic',
    size: 'API Servida na Nuvem',
    parameters: 'Proprietário',
    quantization: 'Proprietário',
    vramRequired: '0 GB (Nuvem Anthropic)',
    contextWindow: '200k a 1M tokens (beta/API)',
    focus: 'Líder em engenharia de software agêntica, análise profunda de codebases completas e escrita de alto rigor.',
    license: 'Proprietária (API)',
    type: 'closed',
    optimalRunner: 'API Cloud Anthropic / Bedrock / Vertex',
    architecture: 'Constitutional Frontier Transformer + Agentic Tools',
    specialties: ['Coding', 'Agents', 'Long Context', 'General Intelligence'],
    officialUrl: 'https://www.anthropic.com/claude',
    releaseYear: '2026'
  },
  {
    id: 'gemini-3-pro-flash',
    name: 'Gemini 3 / 3.1 Pro & Flash',
    creator: 'Google DeepMind',
    manufacturerId: 'google',
    size: 'API Servida na Nuvem',
    parameters: 'Proprietário',
    quantization: 'Proprietário',
    vramRequired: '0 GB (Google AI Studio / Vertex)',
    contextWindow: '1.048.576 tokens (1M)',
    focus: 'Processamento multimodal nativo simultâneo de vídeo, áudio, imagens e grandes bases de código com baixa latência.',
    license: 'Proprietária (API)',
    type: 'closed',
    optimalRunner: 'Google AI Studio / Vertex AI',
    architecture: 'Native Multimodal Frontier Transformer',
    specialties: ['Vision / VLM', 'Long Context', 'General Intelligence', 'Reasoning'],
    officialUrl: 'https://aistudio.google.com',
    releaseYear: '2026'
  },
  {
    id: 'xai-grok-4.7',
    name: 'Grok 4.7 / Grok 4.3',
    creator: 'xAI',
    manufacturerId: 'xai',
    size: 'API Servida na Nuvem',
    parameters: 'Proprietário',
    quantization: 'Proprietário',
    vramRequired: '0 GB (Nuvem xAI)',
    contextWindow: '500k (4.7) a 1M tokens (4.3)',
    focus: 'Modelo de fronteira da xAI voltado a raciocínio direto, análise em tempo real e longos contextos de engenharia.',
    license: 'Proprietária (API)',
    type: 'closed',
    optimalRunner: 'API Cloud xAI',
    architecture: 'Frontier Reasoning Transformer',
    specialties: ['Reasoning', 'Long Context', 'General Intelligence'],
    officialUrl: 'https://x.ai',
    releaseYear: '2026'
  },
  {
    id: 'deepseek-r1',
    name: 'DeepSeek-R1',
    creator: 'DeepSeek AI',
    manufacturerId: 'deepseek',
    size: '671B (MoE: 37B Ativos)',
    parameters: '671B total (37B ativos por token)',
    quantization: 'FP8, BF16, GGUF (Q4_K_M, Q8_0), AWQ, EXL2',
    vramRequired: 'GGUF Q4: ~400GB | FP8: ~680GB | Distills: 6GB a 45GB',
    contextWindow: '128k tokens',
    focus: 'Raciocínio lógico de fronteira, matemática avançada, programação competitiva e pensamento sistemático profundo com CoT nativo.',
    license: 'MIT (Open Source sem restrições comerciais)',
    type: 'open',
    optimalRunner: 'vLLM, SGLang, Ollama, llama.cpp',
    architecture: 'MoE (MLA + DeepSeekMoE + GRPO Reasoning)',
    specialties: ['Reasoning', 'Math', 'Coding', 'Open Weights', 'Deep Logic'],
    huggingFaceUrl: 'https://huggingface.co/deepseek-ai/DeepSeek-R1',
    ollamaCommand: 'ollama run deepseek-r1',
    officialUrl: 'https://www.deepseek.com',
    downloadUrl: 'https://huggingface.co/deepseek-ai/DeepSeek-R1',
    releaseYear: '2025'
  },
  {
    id: 'deepseek-r1-distill-qwen-32b',
    name: 'DeepSeek-R1-Distill-Qwen-32B',
    creator: 'DeepSeek AI / Alibaba',
    manufacturerId: 'deepseek',
    size: '32B',
    parameters: '32 Billion Dense',
    quantization: 'GGUF (Q4_K_M, Q8_0), AWQ, EXL2, BF16',
    vramRequired: 'Q4: ~20GB | Q8: ~34GB | BF16: ~64GB',
    contextWindow: '128k tokens',
    focus: 'O campeão de raciocínio para Homelabs e GPUs de 24GB (RTX 3090/4090). Supera modelos gigantes em provas de matemática e lógica.',
    license: 'Apache 2.0 (100% Livre comercial)',
    type: 'open',
    optimalRunner: 'Ollama, vLLM, KoboldCPP, LM Studio',
    architecture: 'Dense Transformer + Distilled R1 Reasoning',
    specialties: ['Reasoning', 'Math', 'Homelab Friendly', 'Local 24GB'],
    huggingFaceUrl: 'https://huggingface.co/deepseek-ai/DeepSeek-R1-Distill-Qwen-32B',
    ollamaCommand: 'ollama run deepseek-r1:32b',
    officialUrl: 'https://www.deepseek.com',
    downloadUrl: 'https://huggingface.co/deepseek-ai/DeepSeek-R1-Distill-Qwen-32B',
    releaseYear: '2025'
  },
  {
    id: 'deepseek-r1-distill-llama-70b',
    name: 'DeepSeek-R1-Distill-Llama-70B',
    creator: 'DeepSeek AI / Meta',
    manufacturerId: 'deepseek',
    size: '70B',
    parameters: '70 Billion Dense',
    quantization: 'GGUF (Q4_K_M), AWQ, EXL2, BF16',
    vramRequired: 'Q4: ~42GB | BF16: ~140GB',
    contextWindow: '128k tokens',
    focus: 'Combina a sólida base enciclopédica do Llama 3.3 com o raciocínio formal destilado do DeepSeek-R1.',
    license: 'Meta Llama 3 License',
    type: 'open',
    optimalRunner: 'vLLM, Ollama, SGLang, ExLlamaV2',
    architecture: 'Dense Transformer + Distilled R1 Reasoning',
    specialties: ['Reasoning', 'Enterprise', 'Coding', 'English/Multilingual'],
    huggingFaceUrl: 'https://huggingface.co/deepseek-ai/DeepSeek-R1-Distill-Llama-70B',
    ollamaCommand: 'ollama run deepseek-r1:70b',
    officialUrl: 'https://www.deepseek.com',
    downloadUrl: 'https://huggingface.co/deepseek-ai/DeepSeek-R1-Distill-Llama-70B',
    releaseYear: '2025'
  },
  {
    id: 'deepseek-v3',
    name: 'DeepSeek-V3',
    creator: 'DeepSeek AI',
    manufacturerId: 'deepseek',
    size: '671B (MoE: 37B Ativos)',
    parameters: '671B MoE',
    quantization: 'FP8 Nativo, BF16, GGUF, AWQ',
    vramRequired: 'FP8: ~680GB VRAM (nós H100/H200)',
    contextWindow: '128k tokens',
    focus: 'Conversação geral de alta fidelidade, redação profissional, engenharia de software e raciocínio lógico instantâneo sem delay de CoT.',
    license: 'MIT',
    type: 'open',
    optimalRunner: 'vLLM, SGLang, TGI',
    architecture: 'MoE (MLA + DeepSeekMoE + FP8 Native)',
    specialties: ['General Intelligence', 'High Throughput', 'Coding', 'Open Source'],
    huggingFaceUrl: 'https://huggingface.co/deepseek-ai/DeepSeek-V3',
    ollamaCommand: 'ollama run deepseek-v3',
    officialUrl: 'https://www.deepseek.com',
    downloadUrl: 'https://huggingface.co/deepseek-ai/DeepSeek-V3',
    releaseYear: '2025'
  },
  {
    id: 'llama-3.3-70b',
    name: 'Llama 3.3 70B Instruct',
    creator: 'Meta AI',
    manufacturerId: 'meta',
    size: '70B',
    parameters: '70 Billion Dense',
    quantization: 'GGUF (Q4_K_M, Q8_0), EXL2, AWQ, BF16',
    vramRequired: 'GGUF Q4: ~40GB | BF16: ~140GB',
    contextWindow: '128k tokens',
    focus: 'O modelo padrão ouro corporativo. Tomada de decisão, redação de alto nível, suporte multilíngue e integração direta com Llama Stack.',
    license: 'Meta Llama 3 License (Livre comercial até 700M MAU)',
    type: 'open',
    optimalRunner: 'vLLM, Ollama, ExLlamaV2, SGLang',
    architecture: 'Dense Transformer + GQA (Grouped Query Attention)',
    specialties: ['Enterprise Standard', 'Agents', 'Tool Calling', 'High Reliability'],
    huggingFaceUrl: 'https://huggingface.co/meta-llama/Llama-3.3-70B-Instruct',
    ollamaCommand: 'ollama run llama3.3',
    officialUrl: 'https://llama.meta.com',
    downloadUrl: 'https://huggingface.co/meta-llama/Llama-3.3-70B-Instruct',
    releaseYear: '2024'
  },
  {
    id: 'llama-3.2-11b-vision',
    name: 'Llama 3.2 11B Vision Instruct',
    creator: 'Meta AI',
    manufacturerId: 'meta',
    size: '11B Multimodal',
    parameters: '11 Billion Multimodal',
    quantization: 'GGUF (Q4_K_M), BF16, AWQ',
    vramRequired: 'Q4: ~8GB | BF16: ~22GB',
    contextWindow: '128k tokens',
    focus: 'Compreensão avançada de imagens, leitura de gráficos, OCR multilíngue e raciocínio visual rodando em GPUs modestas de 8GB/12GB.',
    license: 'Meta Llama 3.2 Community License',
    type: 'open',
    optimalRunner: 'Ollama, vLLM, SGLang, KoboldCPP',
    architecture: 'Vision-Language Cross-Attention Transformer',
    specialties: ['Vision / OCR', 'Diagram Analysis', 'Low VRAM', 'Multimodal'],
    huggingFaceUrl: 'https://huggingface.co/meta-llama/Llama-3.2-11B-Vision-Instruct',
    ollamaCommand: 'ollama run llama3.2-vision:11b',
    officialUrl: 'https://llama.meta.com',
    downloadUrl: 'https://huggingface.co/meta-llama/Llama-3.2-11B-Vision-Instruct',
    releaseYear: '2024'
  },
  {
    id: 'llama-3.2-3b',
    name: 'Llama 3.2 3B Instruct',
    creator: 'Meta AI',
    manufacturerId: 'meta',
    size: '3B (Edge SLM)',
    parameters: '3 Billion',
    quantization: 'GGUF (Q4_K_M, Q8_0), BF16',
    vramRequired: 'Q4: ~2.2GB | BF16: ~6GB',
    contextWindow: '128k tokens',
    focus: 'IA ultra-leve otimizada para smartphones, Raspberry Pi, automações de borda e assistentes de latência zero.',
    license: 'Meta Llama 3.2 License',
    type: 'open',
    optimalRunner: 'Ollama, KoboldCPP, llama.cpp',
    architecture: 'Dense Transformer + GQA',
    specialties: ['Edge Computing', 'Raspberry Pi', 'Zero Latency', 'Mobile'],
    huggingFaceUrl: 'https://huggingface.co/meta-llama/Llama-3.2-3B-Instruct',
    ollamaCommand: 'ollama run llama3.2:3b',
    officialUrl: 'https://llama.meta.com',
    downloadUrl: 'https://huggingface.co/meta-llama/Llama-3.2-3B-Instruct',
    releaseYear: '2024'
  },
  {
    id: 'qwen-2.5-coder-32b',
    name: 'Qwen 2.5 Coder 32B Instruct',
    creator: 'Alibaba Cloud',
    manufacturerId: 'alibaba',
    size: '32B',
    parameters: '32 Billion Dense',
    quantization: 'GGUF (Q4_K_M, Q8_0), EXL2, AWQ, BF16',
    vramRequired: 'Q4: ~20GB | BF16: ~64GB',
    contextWindow: '128k tokens (YaRN)',
    focus: 'O campeão absoluto de código aberto para desenvolvimento de software. Supera GPT-4o em geração de código, refatoração, debug e testes.',
    license: 'Apache 2.0 (100% Livre comercial)',
    type: 'open',
    optimalRunner: 'vLLM, SGLang, Ollama, ExLlamaV2',
    architecture: 'Dense Transformer + RoPE/YaRN + Code Specialized',
    specialties: ['Coding Champion', 'Code Refactoring', 'Repository Understanding', 'Apache 2.0'],
    huggingFaceUrl: 'https://huggingface.co/Qwen/Qwen2.5-Coder-32B-Instruct',
    ollamaCommand: 'ollama run qwen2.5-coder:32b',
    officialUrl: 'https://qwenlm.github.io',
    downloadUrl: 'https://huggingface.co/Qwen/Qwen2.5-Coder-32B-Instruct',
    modelScopeUrl: 'https://www.modelscope.cn/models/qwen/Qwen2.5-Coder-32B-Instruct',
    releaseYear: '2024'
  },
  {
    id: 'qwq-32b-preview',
    name: 'QwQ 32B Preview (Reasoning)',
    creator: 'Alibaba Cloud',
    manufacturerId: 'alibaba',
    size: '32B (Reasoning)',
    parameters: '32 Billion',
    quantization: 'GGUF (Q4_K_M), AWQ, BF16',
    vramRequired: 'Q4: ~20GB | BF16: ~64GB',
    contextWindow: '32k tokens',
    focus: 'Modelo de raciocínio profundo pioneiro da Alibaba com pensamento analítico passo a passo em matemática, código e lógica dedutiva.',
    license: 'Apache 2.0',
    type: 'open',
    optimalRunner: 'Ollama, vLLM, SGLang',
    architecture: 'Dense Transformer + Reinforced Reasoning CoT',
    specialties: ['Reasoning', 'Math Puzzles', 'Deductive Logic', 'Step-by-Step'],
    huggingFaceUrl: 'https://huggingface.co/Qwen/QwQ-32B-Preview',
    ollamaCommand: 'ollama run qwq',
    officialUrl: 'https://qwenlm.github.io',
    downloadUrl: 'https://huggingface.co/Qwen/QwQ-32B-Preview',
    releaseYear: '2024'
  },
  {
    id: 'qwen-2.5-vl-72b',
    name: 'Qwen 2.5-VL 72B Instruct',
    creator: 'Alibaba Cloud',
    manufacturerId: 'alibaba',
    size: '72B Multimodal',
    parameters: '72 Billion Vision-Language',
    quantization: 'GGUF, AWQ, BF16',
    vramRequired: 'Q4: ~44GB | BF16: ~144GB',
    contextWindow: '128k tokens',
    focus: 'Modelo de visão computacional de alta fidelidade com suporte dinâmico a resoluções, análise de vídeos longos e localização precisa em telas de computador.',
    license: 'Apache 2.0',
    type: 'open',
    optimalRunner: 'vLLM, SGLang, Ollama',
    architecture: 'Dynamic Resolution Vision Transformer (ViT + LLM)',
    specialties: ['Vision / VLM', 'Video Analysis', 'GUI Agent', 'Document Parsing'],
    huggingFaceUrl: 'https://huggingface.co/Qwen/Qwen2.5-VL-72B-Instruct',
    ollamaCommand: 'ollama run qwen2.5-vl:72b',
    officialUrl: 'https://qwenlm.github.io',
    downloadUrl: 'https://huggingface.co/Qwen/Qwen2.5-VL-72B-Instruct',
    releaseYear: '2025'
  },
  {
    id: 'qwen-2.5-72b',
    name: 'Qwen 2.5 72B Instruct',
    creator: 'Alibaba Cloud',
    manufacturerId: 'alibaba',
    size: '72B',
    parameters: '72 Billion Dense',
    quantization: 'GGUF, AWQ, BF16',
    vramRequired: 'Q4: ~42GB | BF16: ~144GB',
    contextWindow: '128k tokens',
    focus: 'Modelo multilíngue generalista de altíssima escala. Raciocínio, compreensão cultural profunda, criação de conteúdo e processamento de instruções complexas.',
    license: 'Apache 2.0',
    type: 'open',
    optimalRunner: 'vLLM, SGLang, Ollama',
    architecture: 'Dense Transformer + GQA',
    specialties: ['Multilingual (29+ idiomas)', 'General Intelligence', 'Tool Calling', 'Apache 2.0'],
    huggingFaceUrl: 'https://huggingface.co/Qwen/Qwen2.5-72B-Instruct',
    ollamaCommand: 'ollama run qwen2.5:72b',
    officialUrl: 'https://qwenlm.github.io',
    downloadUrl: 'https://huggingface.co/Qwen/Qwen2.5-72B-Instruct',
    releaseYear: '2024'
  },
  {
    id: 'mistral-large-2',
    name: 'Mistral Large 2 (123B)',
    creator: 'Mistral AI',
    manufacturerId: 'mistral',
    size: '123B',
    parameters: '123 Billion Dense',
    quantization: 'GGUF (Q4_K_M), AWQ, BF16',
    vramRequired: 'Q4: ~72GB | BF16: ~246GB',
    contextWindow: '128k tokens',
    focus: 'Poliglota europeu de alta precisão para auditoria de código, conformidade de dados corporativos e raciocínio avançado.',
    license: 'Mistral Research License',
    type: 'open',
    optimalRunner: 'vLLM, TGI, Ollama',
    architecture: 'Dense Transformer + Tekken Tokenizer (131k vocabulário)',
    specialties: ['Multilingual', 'Code Audit', 'Enterprise Reasoning', 'Large Vocabulary'],
    huggingFaceUrl: 'https://huggingface.co/mistralai/Mistral-Large-Instruct-2407',
    ollamaCommand: 'ollama run mistral-large',
    officialUrl: 'https://mistral.ai',
    downloadUrl: 'https://huggingface.co/mistralai/Mistral-Large-Instruct-2407',
    releaseYear: '2024'
  },
  {
    id: 'pixtral-large-124b',
    name: 'Pixtral Large (124B)',
    creator: 'Mistral AI',
    manufacturerId: 'mistral',
    size: '124B Multimodal',
    parameters: '124 Billion Vision-Language',
    quantization: 'GGUF, AWQ, BF16',
    vramRequired: 'Q4: ~75GB | BF16: ~250GB',
    contextWindow: '128k tokens',
    focus: 'Multimodalidade nativa de grande escala. Análise de gráficos complexos, diagramas técnicos e raciocínio de imagens de alta resolução.',
    license: 'Mistral Research License',
    type: 'open',
    optimalRunner: 'vLLM, TGI, Ollama',
    architecture: 'Vision-Language Transformer + Native Image Encoder',
    specialties: ['Vision / VLM', 'Chart Interpretation', 'Diagrams', 'Multimodal'],
    huggingFaceUrl: 'https://huggingface.co/mistralai/Pixtral-Large-Instruct-2411',
    ollamaCommand: 'ollama run pixtral-large',
    officialUrl: 'https://mistral.ai',
    downloadUrl: 'https://huggingface.co/mistralai/Pixtral-Large-Instruct-2411',
    releaseYear: '2024'
  },
  {
    id: 'codestral-22b',
    name: 'Codestral 22B',
    creator: 'Mistral AI',
    manufacturerId: 'mistral',
    size: '22B (Code)',
    parameters: '22 Billion',
    quantization: 'GGUF (Q4_K_M), AWQ, EXL2, BF16',
    vramRequired: 'Q4: ~14GB | BF16: ~44GB',
    contextWindow: '32k tokens',
    focus: 'Otimizado especificamente para geração de código e fill-in-the-middle (FIM) com suporte a mais de 80 linguagens de programação.',
    license: 'Mistral Non-Production License (Livre para dev e testes)',
    type: 'open',
    optimalRunner: 'vLLM, Ollama, Tabby, Continue.dev',
    architecture: 'Dense Transformer + FIM (Fill-In-The-Middle)',
    specialties: ['Code Completion', '80+ Languages', 'Fill-In-The-Middle', 'IDE Copilot'],
    huggingFaceUrl: 'https://huggingface.co/mistralai/Codestral-22B-v0.1',
    ollamaCommand: 'ollama run codestral',
    officialUrl: 'https://mistral.ai',
    downloadUrl: 'https://huggingface.co/mistralai/Codestral-22B-v0.1',
    releaseYear: '2024'
  },
  {
    id: 'phi-4-14b',
    name: 'Phi-4 (14B)',
    creator: 'Microsoft',
    manufacturerId: 'microsoft',
    size: '14B',
    parameters: '14 Billion Dense',
    quantization: 'GGUF (Q4_K_M, Q8_0), BF16',
    vramRequired: 'Q4: ~9GB | BF16: ~28GB',
    contextWindow: '16k tokens',
    focus: 'Treinado em dados sintéticos e acadêmicos de elite. Desempenho em matemática e lógica superior a modelos de 70B.',
    license: 'MIT (Livre total para qualquer uso comercial)',
    type: 'open',
    optimalRunner: 'Ollama, KoboldCPP, LM Studio, vLLM',
    architecture: 'Dense Transformer + Synthetic High-Quality Curriculum',
    specialties: ['Math Prodigy', 'Deductive Logic', 'MIT License', 'Compact Power'],
    huggingFaceUrl: 'https://huggingface.co/microsoft/phi-4',
    ollamaCommand: 'ollama run phi4',
    officialUrl: 'https://www.microsoft.com/research',
    downloadUrl: 'https://huggingface.co/microsoft/phi-4',
    releaseYear: '2024'
  },
  {
    id: 'gemma-2-27b',
    name: 'Gemma 2 27B Instruct',
    creator: 'Google DeepMind',
    manufacturerId: 'google',
    size: '27B',
    parameters: '27 Billion Dense',
    quantization: 'GGUF (Q4_K_M, Q8_0), EXL2, BF16',
    vramRequired: 'Q4: ~17GB | BF16: ~54GB',
    contextWindow: '8k tokens',
    focus: 'Excepcional equilíbrio entre densidade e eficiência, usando camadas alternadas de atenção e soft-capping de logits.',
    license: 'Gemma Terms of Use (Livre comercialmente)',
    type: 'open',
    optimalRunner: 'Ollama, KoboldCPP, ExLlamaV2, vLLM',
    architecture: 'Interleaved Sliding Window + Local/Global Attention',
    specialties: ['Google Engineering', 'Soft-Capping', 'High Density', 'Local 24GB'],
    huggingFaceUrl: 'https://huggingface.co/google/gemma-2-27b-it',
    ollamaCommand: 'ollama run gemma2:27b',
    officialUrl: 'https://deepmind.google/technologies/gemma',
    downloadUrl: 'https://huggingface.co/google/gemma-2-27b-it',
    releaseYear: '2024'
  },
  {
    id: 'gemma-2-9b',
    name: 'Gemma 2 9B Instruct',
    creator: 'Google DeepMind',
    manufacturerId: 'google',
    size: '9B',
    parameters: '9 Billion Dense',
    quantization: 'GGUF (Q4_K_M), BF16',
    vramRequired: 'Q4: ~6.2GB | BF16: ~18GB',
    contextWindow: '8k tokens',
    focus: 'Ideal para rodar localmente em notebooks de 8GB/16GB de RAM com qualidade lógica superior a modelos legados de 30B.',
    license: 'Gemma Terms of Use',
    type: 'open',
    optimalRunner: 'Ollama, KoboldCPP, LM Studio',
    architecture: 'Dense Transformer + Logit Soft-Capping',
    specialties: ['Laptop Friendly', 'High Precision', 'Google DeepMind', 'Low VRAM'],
    huggingFaceUrl: 'https://huggingface.co/google/gemma-2-9b-it',
    ollamaCommand: 'ollama run gemma2:9b',
    officialUrl: 'https://deepmind.google/technologies/gemma',
    downloadUrl: 'https://huggingface.co/google/gemma-2-9b-it',
    releaseYear: '2024'
  },
  {
    id: 'smollm2-1.7b',
    name: 'SmolLM2 1.7B Instruct',
    creator: 'Hugging Face',
    manufacturerId: 'huggingface',
    size: '1.7B (Edge SLM)',
    parameters: '1.7 Billion',
    quantization: 'GGUF, ONNX, WebGPU, BF16',
    vramRequired: 'Q4: ~1.2GB | BF16: ~3.4GB',
    contextWindow: '8k tokens',
    focus: 'Desenvolvido para rodar no navegador (Transformers.js) ou em CPUs modestas com consumo insignificante de bateria e RAM.',
    license: 'Apache 2.0',
    type: 'open',
    optimalRunner: 'Ollama, Transformers.js, WebGPU, llama.cpp',
    architecture: 'Compact Transformer + Curated Datasets',
    specialties: ['Browser / WebGPU', 'Ultra Lightweight', 'Apache 2.0', 'Mobile / IoT'],
    huggingFaceUrl: 'https://huggingface.co/HuggingFaceTB/SmolLM2-1.7B-Instruct',
    ollamaCommand: 'ollama run smollm2:1.7b',
    officialUrl: 'https://huggingface.co',
    downloadUrl: 'https://huggingface.co/HuggingFaceTB/SmolLM2-1.7B-Instruct',
    releaseYear: '2024'
  },
  {
    id: 'aya-expanse-32b',
    name: 'Aya Expanse 32B',
    creator: 'Cohere For AI',
    manufacturerId: 'cohere',
    size: '32B Multilingual',
    parameters: '32 Billion Dense',
    quantization: 'GGUF, AWQ, BF16',
    vramRequired: 'Q4: ~20GB | BF16: ~64GB',
    contextWindow: '8k tokens',
    focus: 'Especializado em preservação cultural e alta performance em mais de 100 idiomas com paridade linguística.',
    license: 'CC-BY-NC 4.0 (Pesquisa e Homelab)',
    type: 'open',
    optimalRunner: 'vLLM, Ollama, Cohere Platform',
    architecture: 'Dense Transformer + Multilingual Alignment',
    specialties: ['100+ Idiomas', 'Cultural Fluency', 'Translation', 'Cohere'],
    huggingFaceUrl: 'https://huggingface.co/CohereForAI/aya-expanse-32b',
    ollamaCommand: 'ollama run aya-expanse:32b',
    officialUrl: 'https://cohere.com',
    downloadUrl: 'https://huggingface.co/CohereForAI/aya-expanse-32b',
    releaseYear: '2024'
  },
  {
    id: 'llama-3.1-nemotron-70b',
    name: 'Llama-3.1-Nemotron-70B-Instruct',
    creator: 'NVIDIA AI',
    manufacturerId: 'nvidia',
    size: '70B',
    parameters: '70 Billion',
    quantization: 'FP8, GGUF, AWQ, BF16',
    vramRequired: 'Q4: ~40GB | BF16: ~140GB',
    contextWindow: '128k tokens',
    focus: 'Ajuste fino da NVIDIA treinado com RLHF de recompensa neural avançada, superando GPT-4o em Arena ELO de redação e alinhamento.',
    license: 'NVIDIA Open Model License',
    type: 'open',
    optimalRunner: 'TensorRT-LLM, vLLM, Ollama, NIM',
    architecture: 'Dense Transformer + NVIDIA Neural Reward RLHF',
    specialties: ['Arena ELO Leader', 'RLHF Alignment', 'Writing Quality', 'NVIDIA NIM'],
    huggingFaceUrl: 'https://huggingface.co/nvidia/Llama-3.1-Nemotron-70B-Instruct-HF',
    ollamaCommand: 'ollama run nemotron',
    officialUrl: 'https://build.nvidia.com',
    downloadUrl: 'https://huggingface.co/nvidia/Llama-3.1-Nemotron-70B-Instruct-HF',
    releaseYear: '2024'
  },
  {
    id: 'openai-o3-mini',
    name: 'OpenAI o3-mini',
    creator: 'OpenAI',
    manufacturerId: 'openai',
    size: 'API Servida na Nuvem',
    parameters: 'Proprietário',
    quantization: 'Proprietário',
    vramRequired: '0 GB (Executado nos servidores da OpenAI)',
    contextWindow: '200k tokens',
    focus: 'Modelo de raciocínio de alta velocidade otimizado para STEM, matemática, codificação e chamadas estruturadas de ferramentas.',
    license: 'Proprietária (Uso pago por Token)',
    type: 'closed',
    optimalRunner: 'API Cloud OpenAI',
    architecture: 'Reinforced Reasoning CoT + Fast Inference Engine',
    specialties: ['Fast Reasoning', 'STEM', 'Structured Outputs', 'Function Calling'],
    officialUrl: 'https://openai.com/index/openai-o3-mini/',
    releaseYear: '2025'
  },
  {
    id: 'openai-o1',
    name: 'OpenAI o1',
    creator: 'OpenAI',
    manufacturerId: 'openai',
    size: 'API Servida na Nuvem',
    parameters: 'Proprietário',
    quantization: 'Proprietário',
    vramRequired: '0 GB (Executado na Nuvem)',
    contextWindow: '200k tokens',
    focus: 'O modelo de pensamento mais profundo da OpenAI para pesquisas científicas, formulação de teses e resolução de bugs ultra-complexos.',
    license: 'Proprietária',
    type: 'closed',
    optimalRunner: 'API Cloud OpenAI',
    architecture: 'Deep Reinforcement Learning + Self-Correction CoT',
    specialties: ['Deep Research', 'Hard Science', 'Ph.D Level Logic', 'Self-Correction'],
    officialUrl: 'https://openai.com/o1/',
    releaseYear: '2024'
  },
  {
    id: 'claude-3.5-sonnet',
    name: 'Claude 3.5 Sonnet',
    creator: 'Anthropic',
    manufacturerId: 'anthropic',
    size: 'API Servida na Nuvem',
    parameters: 'Proprietário',
    quantization: 'Proprietário',
    vramRequired: '0 GB (Executado nos servidores da Anthropic)',
    contextWindow: '200k tokens',
    focus: 'O padrão ouro mundial em engenharia de software autônoma, uso direto de computador (Computer Use) e geração de conteúdo sofisticado.',
    license: 'Proprietária',
    type: 'closed',
    optimalRunner: 'API Cloud Anthropic / Bedrock / Vertex',
    architecture: 'Constitutional Transformer + Computer Use Subsystems',
    specialties: ['SWE-Bench Leader', 'Computer Use', 'Code Refactoring', 'Natural Tone'],
    officialUrl: 'https://www.anthropic.com/claude/sonnet',
    releaseYear: '2024'
  },
  {
    id: 'gemini-2.0-flash',
    name: 'Gemini 2.0 Flash',
    creator: 'Google DeepMind',
    manufacturerId: 'google',
    size: 'API Servida na Nuvem',
    parameters: 'Proprietário',
    quantization: 'Proprietário',
    vramRequired: '0 GB (Executado nos servidores do Google)',
    contextWindow: '1.000.000 tokens',
    focus: 'Velocidade de geração em tempo real para áudio, visão e texto com suporte a streaming bidirecional e imensa janela de contexto.',
    license: 'Proprietária (Disponível no Google AI Studio)',
    type: 'closed',
    optimalRunner: 'Google AI Studio / Vertex AI',
    architecture: 'Native Multimodal Transformer + Real-time Streaming Engine',
    specialties: ['Real-time Multimodal', 'Audio/Video Streaming', '1M Context', 'Free Tier in AI Studio'],
    officialUrl: 'https://ai.google.dev',
    releaseYear: '2025'
  },
  {
    id: 'prismml-bonsai-27b',
    name: 'Bonsai 27B / Ternary-Bonsai-2-27B',
    creator: 'PrismML',
    manufacturerId: 'prismml',
    size: '27B Ternário (~4.5–6.2 GB em disco)',
    parameters: '27B (grade ternária 1.58-bit / PQ2_0)',
    quantization: 'PQ2_0, Q2_0, MLX 1-bit/2-bit (fork PrismML)',
    vramRequired: '~4.5–6.2 GB VRAM (vs ~54 GB em FP16)',
    contextWindow: '32k–128k tokens',
    focus: 'Comprime um modelo denso da classe 27B para caber em 6–8 GB de VRAM usando quantização ternária {-1, 0, +1} com transformações Hadamard. Conta com versões comunitárias abliterated (Hikari07jp / s3nh).',
    license: 'Open Weights (PrismML)',
    type: 'open',
    optimalRunner: 'llama.cpp (fork PrismML), MLX, Ollama (unpacked)',
    architecture: 'Ternary 1.58-bit Lattice + Hadamard Hybrid Attention',
    specialties: ['Edge Computing', 'Local 24GB', 'Reasoning', 'Coding'],
    huggingFaceUrl: 'https://huggingface.co/prism-ml',
    officialUrl: 'https://github.com/PrismML-Eng/llama.cpp',
    downloadUrl: 'https://huggingface.co/Hikari07jp/Ternary-Bonsai-27B-Abliterated-LowDeg-GGUF',
    releaseYear: '2026'
  },
  {
    id: 'prismml-bonsai-8b-4b-1.7b',
    name: 'Bonsai Family (8B / 4B / 1.7B 1-bit)',
    creator: 'PrismML',
    manufacturerId: 'prismml',
    size: '1.7B / 4B / 8B (0.4–2.4 GB)',
    parameters: '1.7B, 4B e 8B (1-bit / 1.58-bit)',
    quantization: 'Q2_0 Group-128 GGUF, MLX 1-bit / 2-bit',
    vramRequired: '1.7B: ~0.5 GB | 4B: ~1.2 GB | 8B: ~2.2 GB',
    contextWindow: '32k tokens',
    focus: 'Família de LLMs ultra-densos em 1-bit e 1.58-bit ternário projetada para laptops modestos, smartphones, mini-PCs e Apple Silicon.',
    license: 'Open Weights (PrismML)',
    type: 'open',
    optimalRunner: 'llama.cpp (fork PrismML), MLX',
    architecture: '1-bit / 1.58-bit Ternary Group-128',
    specialties: ['Edge Computing', 'General Intelligence'],
    huggingFaceUrl: 'https://huggingface.co/prism-ml/Ternary-Bonsai-8B-gguf',
    officialUrl: 'https://prismml.com',
    downloadUrl: 'https://huggingface.co/prism-ml',
    releaseYear: '2026'
  },
  {
    id: 'tii-falcon-edge-series',
    name: 'Falcon-Edge / Falcon-E (1B & 3B 1.58-bit)',
    creator: 'TII (Technology Innovation Institute)',
    manufacturerId: 'tii',
    size: '1B (~665 MB) / 3B (~999 MB)',
    parameters: 'Classe 1B (~0.5B ef.) e 3B (~0.9B ef.) BitNet',
    quantization: '1.58-bit BitNet, prequantized, bfloat16, GGUF',
    vramRequired: '1B: ~0.7 GB | 3B: ~1.0 GB (roda em CPU)',
    contextWindow: '32k tokens',
    focus: 'Série ternária 1.58-bit da TII baseada em BitNet com biblioteca onebitllms para fine-tuning. Checkpoints oficiais têm guardrails padrão (versões abliterated ainda são feitas localmente pela comunidade).',
    license: 'Falcon-LLM License',
    type: 'open',
    optimalRunner: 'BitNet / llama.cpp, MLX, Transformers',
    architecture: 'Pure-Transformer Causal Decoder + 1.58-bit BitNet',
    specialties: ['Edge Computing', 'General Intelligence'],
    huggingFaceUrl: 'https://huggingface.co/collections/tiiuae/falcon-edge-series',
    officialUrl: 'https://huggingface.co/tiiuae/Falcon-E-3B-Instruct',
    downloadUrl: 'https://huggingface.co/tiiuae/Falcon-E-3B-Instruct',
    releaseYear: '2025–2026'
  }
];
