export interface GlossaryTerm {
  id: string;
  term: string;
  acronym?: string;
  category: 'Arquiteturas & Atenção' | 'Quantização & Formatos' | 'Treinamento & Raciocínio' | 'Métricas & Hardware' | 'Inovação & Técnicas';
  definition: string;
  detailedExplanation: string;
  keyBenefits: string[];
  practicalExample: string;
  relatedTerms: string[];
}

export interface LLMManufacturer {
  id: string;
  name: string;
  shortName: string;
  country: string;
  category: 'Open Weights' | 'Open Source' | 'Proprietário (API)' | 'Híbrido';
  description: string;
  distributionPhilosophy: string;
  notableInnovations: string[];
  keyModelFamilies: string[];
  recommendedDeployEngines: string[];
  officialLinks: {
    website?: string;
    huggingFace?: string;
    gitHub?: string;
    ollamaLibrary?: string;
    docs?: string;
  };
}

export const LLM_GLOSSARY_TERMS: GlossaryTerm[] = [
  {
    id: 'mla',
    term: 'Multi-Head Latent Attention',
    acronym: 'MLA',
    category: 'Arquiteturas & Atenção',
    definition: 'Mecanismo de atenção pioneiro da DeepSeek que comprime o KV Cache em um espaço latente de baixa dimensão, reduzindo o consumo de memória VRAM em até 93%.',
    detailedExplanation: 'Em transformadores tradicionais (MHA/GQA), o cache de chaves e valores (KV Cache) cresce linearmente com o tamanho do contexto e o batch de requisições, tornando-se o principal gargalo de VRAM. O MLA projeta as projeções de chave e valor em um vetor latente comprimido durante a geração, permitindo manter contextos de 128k tokens com fração ínfima do consumo de memória RAM/VRAM sem perder fidelidade.',
    keyBenefits: [
      'Redução drástica do KV Cache durante a inferência',
      'Permite batches de usuários concorrentes muito maiores',
      'Chave do sucesso de modelos como DeepSeek-V3 e DeepSeek-R1'
    ],
    practicalExample: 'No DeepSeek-V3 671B, o MLA permite atender até 10x mais usuários simultâneos por nó de GPU H100 comparado a arquiteturas GQA equivalentes.',
    relatedTerms: ['KV Cache', 'GQA', 'DeepSeek-V3', 'RadixAttention']
  },
  {
    id: 'moe',
    term: 'Mixture of Experts',
    acronym: 'MoE',
    category: 'Arquiteturas & Atenção',
    definition: 'Arquitetura que divide a rede neural em múltiplos sub-modelos especializados ("experts"), ativando apenas um subconjunto reduzido de parâmetros para cada token gerado.',
    detailedExplanation: 'Em vez de calcular todos os pesos da rede para cada palavra (arquitetura Dense), uma camada MoE possui um "Router" (gating network) que analisa o token atual e direciona o cálculo apenas para os K melhores experts (ex: 2 de 8 no Mixtral 8x7B, ou 8 de 256 no DeepSeek-V3). Isso viabiliza a capacidade de inteligência de modelos com centenas de bilhões de parâmetros com o custo de computação e velocidade de modelos 10x menores.',
    keyBenefits: [
      'Throughput de inferência muito mais rápido (tokens/segundo)',
      'Capacidade de conhecimento vasta com baixo custo FLOP por token',
      'Treinamento mais eficiente e paralelizável'
    ],
    practicalExample: 'O DeepSeek-R1 possui 671 bilhões de parâmetros totais, mas ativa apenas 37 bilhões por token durante a inferência, gerando respostas com velocidade de um modelo 37B.',
    relatedTerms: ['Dense Architecture', 'Router / Gating', 'DeepSeek-V3', 'Mixtral 8x22B']
  },
  {
    id: 'gqa',
    term: 'Grouped-Query Attention',
    acronym: 'GQA',
    category: 'Arquiteturas & Atenção',
    definition: 'Técnica de atenção que agrupa múltiplos query heads para compartilhar um único key-value head, equilibrando a velocidade do MQA com a expressividade do MHA.',
    detailedExplanation: 'No Multi-Head Attention (MHA) original, cada cabeça de Query possui sua própria cabeça de Key e Value. No GQA, as cabeças de query são divididas em grupos que compartilham os mesmos pares Key-Value. Isso reduz o tamanho do KV Cache em 4x a 8x, sendo o padrão adotado na família Meta Llama 3, Mistral e Qwen 2.5.',
    keyBenefits: [
      'Padrão moderno em 90% dos LLMs Open Weights atuais',
      'Acelera o tempo de geração (decode phase) sem degradação perceptível',
      'Economia de VRAM em longos contextos (128k+)'
    ],
    practicalExample: 'O Llama 3 70B utiliza GQA com 64 query heads e 8 KV heads (proporção 8:1), reduzindo a VRAM necessária para armazenar o contexto.',
    relatedTerms: ['MHA', 'MQA', 'MLA', 'KV Cache']
  },
  {
    id: 'gguf',
    term: 'GPT-Generated Unified Format',
    acronym: 'GGUF',
    category: 'Quantização & Formatos',
    definition: 'Formato de arquivo binário universal e autocontido criado pela comunidade llama.cpp para carregar e executar LLMs com quantização flexível em CPU e GPU.',
    detailedExplanation: 'Substituto moderno dos antigos formatos GGML e GGJT. O GGUF armazena em um único arquivo todos os metadados do modelo (arquitetura, vocabulário, tokenizador, parâmetros de contexto e pesos quantizados). É o formato nativo do Ollama, LM Studio, KoboldCPP e Jan, permitindo executar modelos distribuindo camadas entre a RAM do sistema e a VRAM da GPU (offloading).',
    keyBenefits: [
      'Arquivo único plug-and-play sem dependência de scripts externos',
      'Permite rodar modelos em CPUs com instruções AVX/AVX2/AVX-512 e GPUs híbridas',
      'Suporte a quantizações K-quants (Q4_K_M, Q5_K_S, Q8_0, etc.)'
    ],
    practicalExample: 'Executar um modelo 8B em um notebook sem placa de vídeo: `ollama run llama3.2:3b` ou carregar `qwen2.5-coder-7b-instruct-q4_k_m.gguf` no KoboldCPP.',
    relatedTerms: ['llama.cpp', 'Ollama', 'AWQ', 'EXL2', 'Quantização']
  },
  {
    id: 'awq',
    term: 'Activation-aware Weight Quantization',
    acronym: 'AWQ',
    category: 'Quantização & Formatos',
    definition: 'Algoritmo de quantização de 4 bits para GPUs que protege os 1% dos pesos mais importantes com base nas ativações reais durante a inferência.',
    detailedExplanation: 'Ao contrário de métodos que quantizam todos os pesos uniformemente gerando perda de raciocínio, o AWQ observa quais canais de pesos sofrem as maiores ativações dinâmicas e os preserva com precisão superior. É altamente otimizado para inferência massiva em servidores com vLLM, SGLang e TGI em placas NVIDIA.',
    keyBenefits: [
      'Preservação quase perfeita da perplexidade original de 16 bits',
      'Velocidade superior para processamento de batches concorrentes em GPU',
      'Compatível nativamente com vLLM e Hugging Face TGI'
    ],
    practicalExample: 'Servir Qwen-2.5-72B em duas GPUs RTX 3090 de 24GB usando AWQ de 4 bits no vLLM com tempo de resposta ultra-rápido.',
    relatedTerms: ['vLLM', 'GPTQ', 'EXL2', 'FP8']
  },
  {
    id: 'exl2',
    term: 'ExLlamaV2 Format',
    acronym: 'EXL2',
    category: 'Quantização & Formatos',
    definition: 'Formato proprietário de quantização de ultra-alta velocidade para GPUs NVIDIA que permite taxas fracionárias de bits (ex: 2.2 a 8.0 bits por peso).',
    detailedExplanation: 'Desenvolvido por turboderp para o motor ExLlamaV2. Permite calibrar a quantização de cada camada do modelo individualmente com precisão sub-bit (por exemplo, 3.5 bpw ou 4.65 bpw), encaixando exatamente o modelo no limite máximo de VRAM da placa sem desperdiçar um único megabyte.',
    keyBenefits: [
      'Velocidade bruta de geração mais rápida do ecossistema local (100+ tokens/s em 4090)',
      'Quantização mista (camadas críticas recebem mais bits, camadas periféricas menos)',
      'Excelente integração com TabbyAPI e Oobabooga'
    ],
    practicalExample: 'Carregar um modelo 70B quantizado a 3.0 bpw diretamente nos 24GB de VRAM de uma única RTX 4090 ou 3090.',
    relatedTerms: ['ExLlamaV2', 'AWQ', 'GGUF', 'Bits per Weight (bpw)']
  },
  {
    id: 'fp8',
    term: '8-bit Floating Point (E4M3 / E5M2)',
    acronym: 'FP8',
    category: 'Quantização & Formatos',
    definition: 'Novo padrão de ponto flutuante de 8 bits suportado nativamente pelo hardware das arquiteturas NVIDIA Ada Lovelace, Hopper e Blackwell.',
    detailedExplanation: 'Composto por duas variantes: E4M3 (4 bits de expoente e 3 de mantissa, focado em precisão para inferência) e E5M2 (5 bits de expoente e 2 de mantissa, focado em alcance dinâmico). O DeepSeek-V3 foi pré-treinado nativamente em FP8, quebrando o paradigma de que o treino exigia BF16/FP16.',
    keyBenefits: [
      'Execução em núcleos Tensor Cores dedicados de última geração',
      'Consome metade da memória de BF16 sem necessidade de desquantização na ALU',
      'Padrão da indústria para servidores corporativos H100 e B200'
    ],
    practicalExample: 'Executar DeepSeek-V3 ou Llama-3.1-405B em nós de inferência FP8 com throughput máximo e latência mínima.',
    relatedTerms: ['BF16', 'Hopper H100', 'DeepSeek-V3', 'vLLM']
  },
  {
    id: 'reasoning-models',
    term: 'Modelos de Raciocínio & Chain-of-Thought (CoT)',
    acronym: 'Reasoning / R1 / o-series',
    category: 'Treinamento & Raciocínio',
    definition: 'Nova classe de LLMs treinados com Reinforcement Learning que dedicam "tempo de pensamento" prévio, gerando cadeias lógicas invisíveis ou visíveis com autocorreção antes de responder.',
    detailedExplanation: 'Ao contrário de LLMs tradicionais de previsão estocástica do próximo token imediato, modelos como OpenAI o1/o3-mini e DeepSeek-R1 utilizam tokens de pensamento (`<think>...</think>`). O modelo explora hipóteses, detecta erros no próprio raciocínio (backtracking), verifica fórmulas matemáticas e só então formula a resposta final, elevando a precisão em matemática, lógica formal e código de nível olímpico.',
    keyBenefits: [
      'Redução dramática de alucinações em tarefas lógicas e científicas',
      'Capacidade de auto-verificação e correção de estratégias no meio do fluxo',
      'Desempenho equivalente a PhD em benchmarks de matemática e programação'
    ],
    practicalExample: 'DeepSeek-R1 e OpenAI o1 resolvendo problemas de física teórica, provas matemáticas formais e refatorações complexas de algoritmos com centenas de linhas.',
    relatedTerms: ['GRPO', 'DeepSeek-R1', 'OpenAI o1', 'Chain of Thought']
  },
  {
    id: 'grpo',
    term: 'Group Relative Policy Optimization',
    acronym: 'GRPO',
    category: 'Treinamento & Raciocínio',
    definition: 'Algoritmo de Aprendizado por Reforço inventado pela DeepSeek que elimina a necessidade de um modelo Crítico (Value Model), barateando o treino de raciocínio.',
    detailedExplanation: 'No RLHF tradicional (PPO), é necessário manter em memória tanto o modelo que gera quanto um modelo "Crítico" que avalia as saídas, duplicando o custo de VRAM. O GRPO gera um grupo de respostas para cada prompt e calcula a recompensa relativa entre os membros do próprio grupo (média e desvio padrão), reduzindo drasticamente os custos computacionais de treinamento por reforço.',
    keyBenefits: [
      'Elimina o modelo crítico de avaliação durante o aprendizado por reforço',
      'Permitiu criar o DeepSeek-R1-Zero com custos computacionais fracionários',
      'Nova base para a comunidade open source replicar raciocínio profundo'
    ],
    practicalExample: 'Treinar um modelo open source a resolver equações matemáticas gerando 8 caminhos de raciocínio e recompensando apenas as respostas com sintaxe e resultado corretos.',
    relatedTerms: ['RLHF', 'PPO', 'DPO', 'DeepSeek-R1']
  },
  {
    id: 'distillation',
    term: 'Destilação de Conhecimento (Model Distillation)',
    acronym: 'Distill',
    category: 'Treinamento & Raciocínio',
    definition: 'Processo no qual um modelo compacto ("aluno") é treinado usando as explicações lógicas e raciocínios detalhados gerados por um modelo gigante ("professor").',
    detailedExplanation: 'Em vez de tentar treinar um modelo pequeno de 8B ou 14B com reinforcement learning bruto a partir do zero, os pesquisadores utilizam centenas de milhares de cadeias de raciocínio geradas pelo DeepSeek-R1 671B como dataset supervisionado para ajustar modelos menores como Qwen 2.5 e Llama 3. O modelo destilado adquire a capacidade de pensar passo a passo mesmo operando em hardware local.',
    keyBenefits: [
      'Permite rodar modelos com raciocínio estilo R1 em notebooks e homelabs (8B a 32B)',
      'Velocidade incomparavelmente superior aos modelos gigantes de 600B+',
      'Qualidade surpreendentemente próxima do modelo mestre em benchmarks específicos'
    ],
    practicalExample: 'DeepSeek-R1-Distill-Qwen-32B ou DeepSeek-R1-Distill-Llama-8B rodando no Ollama local com velocidade de 45 tokens/s e raciocínio de alta precisão.',
    relatedTerms: ['DeepSeek-R1', 'SFT', 'Fine-Tuning', 'Ollama']
  },
  {
    id: 'radix-attention',
    term: 'RadixAttention & Prefix Caching',
    acronym: 'RadixAttention',
    category: 'Inovação & Técnicas',
    definition: 'Técnica de gerenciamento de KV Cache baseada em árvores de prefixo (Radix Tree) que reutiliza instantaneamente o contexto de prompts compartilhados.',
    detailedExplanation: 'Pioneira no motor SGLang. Em fluxos de agentes, RAG ou chamadas multi-turn, muitas mensagens repetem o mesmo prompt de sistema, esquema JSON ou histórico. O RadixAttention mapeia os tokens em uma árvore Radix mantida em VRAM/RAM; quando uma nova requisição chega compartilhando o mesmo prefixo, o cálculo de atenção é dispensado e o KV Cache é reaproveitado na hora.',
    keyBenefits: [
      'Redução de até 80% na latência do primeiro token (Time To First Token - TTFT)',
      'Aumento massivo no throughput de pipelines com agentes que chamam ferramentas em loop',
      'Economia substancial de ciclos computacionais em servidores de produção'
    ],
    practicalExample: 'Um agente LangGraph que envia 50 requisições seguidas com o mesmo contexto de código tem seu tempo de resposta reduzido de 2s para 150ms no SGLang.',
    relatedTerms: ['SGLang', 'TTFT', 'KV Cache', 'PagedAttention']
  },
  {
    id: 'paged-attention',
    term: 'PagedAttention',
    acronym: 'PagedAttention',
    category: 'Inovação & Técnicas',
    definition: 'Algoritmo de gerenciamento de memória inspirado na paginação de memória virtual dos sistemas operacionais para alocar o KV Cache em blocos não contíguos.',
    detailedExplanation: 'Criado pelos autores do vLLM. Antes do PagedAttention, o KV Cache precisava de memória VRAM contígua pré-alocada para o tamanho máximo da requisição, gerando até 80% de desperdício por fragmentação interna. O PagedAttention divide o cache em blocos dinâmicos de 16 ou 32 tokens, aumentando a capacidade de requisições simultâneas em até 24x no mesmo servidor.',
    keyBenefits: [
      'Elimina a fragmentação de memória VRAM em servidores de inferência',
      'Permite compartilhamento seguro de memória para amostragem paralela (ex: beam search)',
      'Fundação tecnológica do sucesso do vLLM em ambientes corporativos'
    ],
    practicalExample: 'Servir dezenas de conexões concorrentes em uma única GPU A100/H100 mantendo utilização de VRAM acima de 95% sem estouro de memória.',
    relatedTerms: ['vLLM', 'KV Cache', 'Throughput', 'RadixAttention']
  },
  {
    id: 'ttft',
    term: 'Time To First Token & Inter-Token Latency',
    acronym: 'TTFT / ITL',
    category: 'Métricas & Hardware',
    definition: 'As duas métricas fundamentais para avaliar a velocidade e experiência de uso de um LLM durante a inferência.',
    detailedExplanation: 'TTFT (Tempo até o Primeiro Token) mede quanto tempo o motor leva para processar o prompt de entrada (fase de Prefill, computação paralela intensa). ITL (Latência Inter-Token) mede o intervalo de tempo entre cada token gerado subsequentemente (fase de Decode, limitada pela largura de banda de memória da GPU).',
    keyBenefits: [
      'Métrica essencial para dimensionar infraestrutura e SLAs de aplicações',
      'TTFT baixo é crucial para RAG e agentes; ITL baixo é crucial para leitura humana confortável'
    ],
    practicalExample: 'Um TTFT < 200ms garante sensação de resposta instantânea, enquanto um ITL de 25ms equivale a uma velocidade de leitura confortável de 40 tokens/segundo.',
    relatedTerms: ['Throughput', 'Prefill Phase', 'Decode Phase', 'Memory Bandwidth']
  },
  {
    id: 'memory-bandwidth',
    term: 'Memory Bandwidth Bound (Gargalo de Banda de Memória)',
    acronym: 'Bandwidth Bound',
    category: 'Métricas & Hardware',
    definition: 'Princípio físico pelo qual a velocidade de geração de um LLM é limitada pela velocidade com que os pesos são lidos da memória para os núcleos da GPU, e não pelo poder de cálculo.',
    detailedExplanation: 'Na fase autoregressiva (geração token a token), a cada palavra gerada todos os bilhões de parâmetros do modelo precisam ser lidos da VRAM uma vez. Por isso, a velocidade de tokens/s em batch=1 é calculada aproximadamente como: `Velocidade (tokens/s) = Largura de Banda de Memória (GB/s) / Tamanho do Modelo (GB)`. É por essa razão que GPUs com memórias HBM3 (como H100 com 3.35 TB/s) ou barramentos de 384-bit (RTX 4090 com 1 TB/s) são muito mais rápidas que placas com memórias lentas.',
    keyBenefits: [
      'Explica por que modelos quantizados (4-bit) rodam 2x a 3x mais rápido que modelos 16-bit',
      'Orienta a escolha de hardware para servidores homelab e data centers'
    ],
    practicalExample: 'Uma RTX 4090 (1008 GB/s de banda) lendo um modelo Llama 3 8B Q4 (5 GB) gera aproximadamente ~120 tokens/segundo (`1008 / 5 * eficiência`).',
    relatedTerms: ['VRAM', 'GGUF', 'AWQ', 'Throughput']
  },
  {
    id: 'rope-yarn',
    term: 'Rotary Position Embeddings & YaRN',
    acronym: 'RoPE / YaRN',
    category: 'Arquiteturas & Atenção',
    definition: 'Métodos matemáticos para codificar posições de tokens que permitem estender o tamanho da janela de contexto para 128k, 1M ou mais sem re-treinar a rede do zero.',
    detailedExplanation: 'RoPE codifica a posição multiplicando as representações por uma matriz de rotação complexa. O YaRN (Yet another RoPE extensioN) introduz uma interpolação de frequência e escala de temperatura que permite a modelos treinados originalmente em 8k tokens processarem 128k+ tokens com alta retenção de dados e mínima perda de atenção (Needle In A Haystack).',
    keyBenefits: [
      'Viabilizou a expansão da janela de contexto para 128k em Llama 3 e Qwen 2.5',
      'Permite alimentar livros inteiros, repositórios de código e logs corporativos no contexto'
    ],
    practicalExample: 'Qwen 2.5 e Llama 3.3 conseguem localizar uma instrução oculta no meio de 128.000 tokens com 99.8% de precisão graças ao RoPE/YaRN.',
    relatedTerms: ['Context Window', 'Needle In A Haystack', 'Qwen 2.5', 'Llama 3.3']
  },
  {
    id: 'abliteration',
    term: 'Abliteration (Remoção Vetorial de Recusa)',
    acronym: 'Abliteration',
    category: 'Inovação & Técnicas',
    definition: 'Técnica de engenharia reversa de ativações que identifica a direção matemática responsável pelas recusas e a remove dos pesos sem re-treinar o modelo.',
    detailedExplanation: 'Ao contrário do fine-tuning tradicional (que pode degradar lógica, matemática e código), a abliteração projeta e ortogonaliza a "direção de recusa" nas matrizes de atenção e MLP do transformador. Assim, modelos como Qwen3.5, Gemma 4 e DeepSeek-R1 preservam benchmarks quase intactos enquanto deixam de emitir recusas padronizadas.',
    keyBenefits: [
      'Preserva inteligência, raciocínio e código do modelo original',
      'Não exige re-treinamento caro em clusters gigantes',
      'Base dos lançamentos de huihui_ai e coleções GGUF sem censura'
    ],
    practicalExample: 'ollama run huihui_ai/qwen3.5-abliterated:35b — versão sem recusa do Qwen3.5 mantendo visão e modo thinking.',
    relatedTerms: ['Heretic', 'Uncensored Fine-Tuning', 'Dolphin', 'huihui_ai']
  },
  {
    id: 'heretic-method',
    term: 'Método Heretic de Abliteracão',
    acronym: 'Heretic',
    category: 'Inovação & Técnicas',
    definition: 'Variação refinada de remoção de recusas focada em mínima perda de perplexidade e máxima preservação da cadeia de raciocínio (<think>).',
    detailedExplanation: 'Builds marcados como Heretic ajustam com precisão quais camadas e escalas sofrem intervenção para evitar degradação de estilo ou loops repetitivos em modelos de raciocínio destilados (como DeepSeek-R1-0528).',
    keyBenefits: [
      'Menos artefatos ou perda lógica em modelos pequenos (7B–14B)',
      'Boa preservação do raciocínio em tags <think>'
    ],
    practicalExample: 'ollama run richardyoung/deepseek-r1-0528-qwen3-8b-heretic',
    relatedTerms: ['Abliteration', 'DeepSeek-R1', 'Reasoning']
  },
  {
    id: 'hybrid-vram-ram-moe',
    term: 'Inferência Híbrida VRAM + RAM & MoE Cache',
    acronym: 'VRAM+RAM MoE',
    category: 'Métricas & Hardware',
    definition: 'Execução dividida mantendo atenção e KV Cache na VRAM da GPU enquanto especialistas MoE inativos ficam na RAM do sistema.',
    detailedExplanation: 'Modelos Mixture-of-Experts modernos (como Qwen3.5-35B-A3B, Gemma 4 26B-A4B e DeepSeek-V4.1-Flash) possuem dezenas ou centenas de bilhões de parâmetros totais, mas ativam apenas uma fração mínima por token. Flags como --cpu-moe e --moe-cache no llama.cpp/ik_llama.cpp (e kernels do KTransformers) colocam os especialistas quentes na VRAM livre e o resto na RAM DDR4/DDR5.',
    keyBenefits: [
      'Permite rodar modelos de 30B–235B+ em placas de 8–24 GB VRAM',
      'Velocidade muito superior ao split clássico de modelos densos'
    ],
    practicalExample: 'llama-server -m Qwen3.5-35B-A3B-Q4_K_M.gguf --cpu-moe --moe-cache -c 32768',
    relatedTerms: ['MoE', 'KTransformers', 'ik_llama.cpp', 'Memory Bandwidth']
  },
  {
    id: 'gated-deltanet',
    term: 'Gated DeltaNet (Atenção Linear Híbrida)',
    acronym: 'DeltaNet',
    category: 'Arquiteturas & Atenção',
    definition: 'Arquitetura híbrida usada na família Qwen3.5 que combina blocos de atenção linear com camadas esporádicas de atenção tradicional e MoE.',
    detailedExplanation: 'Reduz o custo quadrático de memória e computação em contextos muito longos (262k+ a 1M tokens) mantendo alta capacidade de recuperação exata de informações em conjunto com as camadas de Gated Attention.',
    keyBenefits: [
      'Contextos nativos de 262k+ com menor consumo de KV Cache',
      'Velocidade de decodificação superior em conversas longas'
    ],
    practicalExample: 'No Qwen3.5, blocos repetem 3 camadas Gated DeltaNet seguidas de 1 camada Gated Attention.',
    relatedTerms: ['MoE', 'MLA', 'Context Window', 'Qwen 3.5']
  },
  {
    id: 'mtp',
    term: 'Multi-Token Prediction',
    acronym: 'MTP',
    category: 'Treinamento & Raciocínio',
    definition: 'Técnica de treinamento e inferência onde o modelo prevê múltiplos tokens futuros simultaneamente, acelerando a decodificação (speculative decoding nativo).',
    detailedExplanation: 'Introduzido em escala pela DeepSeek e adotado na série Qwen3.5+, o MTP melhora a representação interna durante o treinamento e atua como um draft head integrado durante a inferência para gerar mais tokens por passo sem modelo auxiliar externo.',
    keyBenefits: [
      'Aumenta a velocidade real de tokens/s em servidores e uso local',
      'Melhora a coerência de código e planejamento de longo prazo'
    ],
    practicalExample: 'Utilizado em DeepSeek-V3/V4 e Qwen3.5 para acelerar respostas em vLLM e SGLang.',
    relatedTerms: ['Throughput', 'Speculative Decoding', 'DeepSeek-V4', 'Qwen 3.5']
  },
  {
    id: 'mmproj',
    term: 'Multimodal Projector (mmproj)',
    acronym: 'mmproj',
    category: 'Quantização & Formatos',
    definition: 'Arquivo GGUF complementar que conecta o codificador visual (imagem/vídeo/áudio) ao modelo de linguagem principal em runtimes locais.',
    detailedExplanation: 'Em execuções GGUF de VLMs (como Gemma 4, Qwen3.5, Mistral Small 3.1 ou Muse-Glimmer 1.5), o arquivo principal contém o LLM e o arquivo mmproj traduz patches de imagem ou áudio em embeddings compreensíveis pelo modelo.',
    keyBenefits: [
      'Habilita visão e áudio local no llama.cpp, LM Studio e Ollama',
      'Permite quantizar o LLM agressivamente sem degradar o encoder visual (mmproj-f16/bf16)'
    ],
    practicalExample: 'llama-server -m modelo-abliterated-Q4_K_M.gguf --mmproj mmproj-model-f16.gguf',
    relatedTerms: ['GGUF', 'VLM', 'Ollama', 'llama.cpp']
  },
  {
    id: 'exl3',
    term: 'ExLlamaV3 / EXL3 (QTIP Trellis Quantization)',
    acronym: 'EXL3',
    category: 'Quantização & Formatos',
    definition: 'Formato de quantização de última geração do ExLlamaV3 baseado em trellis coding (QTIP), superando o EXL2 em qualidade de baixa precisão (2–4 bpw) e com suporte a CUDA e ROCm.',
    detailedExplanation: 'Desenvolvido por turboderp como sucessor direto do EXL2. Ao aplicar quantização por treliça (QTIP), o EXL3 mantém muito mais fidelidade lógica e estilística em modelos grandes comprimidos para caber em 16–32 GB de VRAM. É servido nativamente pelo TabbyAPI e compatível com GPUs NVIDIA e AMD (ROCm).',
    keyBenefits: [
      'Retenção de qualidade superior em 2 a 4 bits por peso frente ao EXL2',
      'Velocidade de decodificação de ponta em GPUs dedicadas (RTX 30/40/50)',
      'Suporte ampliado para CUDA e ROCm com TabbyAPI'
    ],
    practicalExample: 'Servir Qwen4-35B, DeepSeek-V4.1 ou Cydonia-24B em EXL3 via TabbyAPI com endpoints compatíveis com OpenAI.',
    relatedTerms: ['EXL2', 'ExLlamaV3', 'TabbyAPI', 'GGUF', 'AWQ']
  },
  {
    id: 'abliterix',
    term: 'Abliterix / OBLITERATED (Abliteração Cirúrgica)',
    acronym: 'Abliterix',
    category: 'Inovação & Técnicas',
    definition: 'Técnica avançada de remoção de recusas por projeção vetorial seletiva (TPE / directional orthogonalization) que elimina bloqueios automáticos preservando raciocínio, código e alinhamento factual.',
    detailedExplanation: 'Enquanto a abliteração ingênua pode degradar perplexidade ou causar alucinações em modelos menores, abordagens cirúrgicas como Abliterix, OBLITERATED e Heretic identificam camadas e cabeças de atenção específicas associadas ao vetor de recusa — inclusive mantendo os encoders de visão e áudio intactos em modelos omni (ex: LFM3-Omni-2B e variantes Ornith 1.5).',
    keyBenefits: [
      'Remove recusas desnecessárias sem re-treinamento completo',
      'Preserva desempenho em matemática, código e tool calling',
      'Compatível com backbones multimodais sem quebrar projeções de visão/áudio'
    ],
    practicalExample: 'Modelos como OBLITERATUS/Ornith-1.5-9B-OBLITERATED e dealignai/Ornith-1.5-35B-A3B-UNCENSORED-GGUF aplicam remoção cirúrgica antes da quantização GGUF/EXL3.',
    relatedTerms: ['Abliterated', 'Heretic', 'Ornith', 'Orthogonalization', 'DPO']
  },
  {
    id: 'liquid-lfm-tri-hybrid',
    term: 'Arquitetura Tri-Híbrida Liquid (LFM2.5 / LFM3)',
    acronym: 'LFM',
    category: 'Arquiteturas & Atenção',
    definition: 'Arquitetura da Liquid AI que combina convoluções curtas (short convolutions), blocos de atenção gated e MoE opcional para altíssima eficiência em CPU, borda e memória limitada.',
    detailedExplanation: 'Diferente de transformers puros cuja atenção quadrática encarece o KV Cache e o prefill, os modelos LFM2.5 e LFM3 usam convoluções curtas para capturar contexto local com custo linear, intercaladas com camadas de atenção seletiva (e variantes esparsas A1B/MoE ou Omni). Isso resulta em respostas muito rápidas em laptops, Raspberry Pi, mobile e GPUs de 4–8 GB.',
    keyBenefits: [
      'Consumo de RAM/VRAM muito menor que transformers densos equivalentes',
      'Baixa latência em edge, CPU e inferência híbrida VRAM + RAM',
      'Suporte nativo a texto, visão e áudio nas variantes Omni'
    ],
    practicalExample: 'LFM3-1.7B-Uncensored e huihui_ai/lfm2.5-abliterated:1.2b rodam confortavelmente em notebooks sem GPU dedicada via llama.cpp ou Ollama.',
    relatedTerms: ['MoE', 'KV Cache', 'Liquid AI', 'Edge AI', 'Omni']
  },
  {
    id: 'mcp-protocol',
    term: 'Model Context Protocol (MCP)',
    acronym: 'MCP',
    category: 'Inovação & Técnicas',
    definition: 'Padrão aberto que conecta agentes de IA e LLMs a ferramentas, bancos de dados, repositórios, navegadores e APIs locais por meio de servidores padronizados.',
    detailedExplanation: 'Criado para substituir integrações ad-hoc entre cada modelo e cada ferramenta, o MCP define uma interface cliente-servidor uniforme (stdio ou HTTP/SSE) para expor resources, tools e prompts. Em stacks self-hosted, o mesmo servidor MCP pode atender Goose, Cline, Claude Code, OpenCode, n8n, LangGraph e Agno.',
    keyBenefits: [
      'Reutilização imediata de integrações entre múltiplos agentes e clientes',
      'Isolamento de permissões e execução local segura via stdio/Docker',
      'Adoção universal em ecossistemas open-source de 2025/2026'
    ],
    practicalExample: 'Conectar o agente local Goose ou Cline a um servidor MCP de PostgreSQL, Git e Playwright para automação ponta a ponta.',
    relatedTerms: ['Tool Calling', 'Agentes AI', 'Goose', 'Cline', 'n8n']
  },
  {
    id: 'framepack-progressive-video',
    term: 'FramePack (Geração Progressiva de Vídeo)',
    acronym: 'FramePack',
    category: 'Métricas & Hardware',
    definition: 'Técnica de compressão de contexto temporal que permite gerar vídeos locais de até 1 minuto mantendo o consumo de VRAM constante (a partir de ~6 GB).',
    detailedExplanation: 'Em geradores de vídeo baseados em Diffusion Transformer (DiT), o uso de memória explode conforme o número de quadros aumenta. O FramePack comprime frames passados em níveis progressivos de importância, mantendo a janela de computação fixa independente da duração final do vídeo — viabilizando HunyuanVideo/FramePack em GPUs domésticas de 6–12 GB.',
    keyBenefits: [
      'Uso de VRAM praticamente constante para vídeos curtos ou longos',
      'Viabiliza geração de vídeo local em placas de 6–8 GB (ex: RTX 3060/4060)',
      'Boa coerência temporal em sequências de dezenas de segundos'
    ],
    practicalExample: 'Executar FramePack-F1 ou P1 localmente em 6 GB de VRAM para animar uma imagem de referência por até 60 segundos.',
    relatedTerms: ['VRAM', 'Diffusion Transformer', 'HunyuanVideo', 'Wan2.2', 'SkyReels']
  },
  {
    id: 'flow-matching-tts',
    term: 'Flow-Matching TTS & Speech-LLMs',
    acronym: 'TTS',
    category: 'Treinamento & Raciocínio',
    definition: 'Nova geração de modelos abertos de síntese de voz (F5-TTS, Kokoro, Chatterbox, Orpheus, Dia) que combinam flow-matching não-autoregressivo ou backbones LLM para clonagem zero-shot e prosódia emocional.',
    detailedExplanation: 'Diferente dos TTS antigos e robóticos, sistemas como F5-TTS e Kokoro-82M entregam baixa latência e naturalidade com pegada mínima de VRAM, enquanto Speech-LLMs como Orpheus-TTS (3B) e Dia-1.6B controlam risadas, pausas, entonação e múltiplos locutores diretamente a partir de tags textuais.',
    keyBenefits: [
      'Clonagem de voz zero-shot com poucos segundos de áudio de referência',
      'Execução local privada em CPU ou GPUs de 2–8 GB de VRAM',
      'Expressividade natural com suporte multilíngue (incluindo PT-BR em Chatterbox/Kokoro)'
    ],
    practicalExample: 'Rodar Kokoro-82M em CPU para latência mínima ou Orpheus-TTS 3B / Dia-1.6B em GPU de 8 GB para diálogos expressivos.',
    relatedTerms: ['Kokoro-82M', 'Orpheus-TTS', 'F5-TTS', 'Chatterbox', 'Dia-1.6B']
  }
];

export const LLM_MANUFACTURERS: LLMManufacturer[] = [
  {
    id: 'deepseek',
    name: 'DeepSeek AI',
    shortName: 'DeepSeek',
    country: 'China (Hangzhou)',
    category: 'Open Source',
    description: 'Laboratório de pesquisa independente que revolucionou o setor global de inteligência artificial em 2025/2026 com inovações arquiteturais como MLA, DeepSeekMoE e modelos de raciocínio puro (DeepSeek-R1) com licença MIT irrestrita.',
    distributionPhilosophy: 'Open Source Puro (Licença MIT). Pesos abertos, código aberto e datasets sintéticos disponibilizados para a comunidade sem restrições comerciais.',
    notableInnovations: [
      'Multi-Head Latent Attention (MLA) para compressão extrema de KV Cache',
      'Treinamento nativo em precisão mista FP8 em larga escala',
      'DualPipe e infraestrutura de comunicação GPU paralela de custo ultra-baixo',
      'DeepSeek-R1 & GRPO: Raciocínio por reforço sem modelo crítico',
      'Destilação aberta de raciocínio para arquiteturas Qwen e Llama'
    ],
    keyModelFamilies: ['DeepSeek-R1 (671B MoE)', 'DeepSeek-V3 (671B MoE)', 'DeepSeek-R1-Distill (1.5B a 70B)', 'DeepSeek-Coder-V2', 'DeepSeek-VL2'],
    recommendedDeployEngines: ['vLLM', 'SGLang', 'Ollama', 'llama.cpp', 'TGI'],
    officialLinks: {
      website: 'https://www.deepseek.com',
      huggingFace: 'https://huggingface.co/deepseek-ai',
      gitHub: 'https://github.com/deepseek-ai',
      ollamaLibrary: 'https://ollama.com/library/deepseek-r1',
      docs: 'https://api-docs.deepseek.com'
    }
  },
  {
    id: 'meta',
    name: 'Meta AI',
    shortName: 'Meta',
    country: 'Estados Unidos (Menlo Park)',
    category: 'Open Weights',
    description: 'Líder histórica na democratização de modelos de pesos abertos de alta escala com a família Llama, estabelecendo o padrão ouro da indústria para ecossistemas de desenvolvimento aberto e infraestrutura corporativa.',
    distributionPhilosophy: 'Open Weights (Meta Llama 3 License). Livre para pesquisa e uso comercial para empresas com até 700 milhões de usuários ativos mensais.',
    notableInnovations: [
      'GQA (Grouped-Query Attention) em escala massiva',
      'Treinamento em mais de 15 trilhões de tokens de alta curadoria',
      'Llama 3.1 405B: O primeiro modelo de pesos abertos de classe de fronteira mundial',
      'Llama Stack: Padronização de APIs para inferência, RAG, segurança e agentes',
      'Llama 3.2 Vision: Multimodalidade nativa e modelos leves para dispositivos de borda'
    ],
    keyModelFamilies: ['Llama 3.3 (70B)', 'Llama 3.1 (8B, 70B, 405B)', 'Llama 3.2 Vision (11B, 90B)', 'Llama 3.2 SLM (1B, 3B)', 'Llama Guard 3'],
    recommendedDeployEngines: ['vLLM', 'Ollama', 'TGI', 'ExLlamaV2', 'Llama Stack'],
    officialLinks: {
      website: 'https://llama.meta.com',
      huggingFace: 'https://huggingface.co/meta-llama',
      gitHub: 'https://github.com/meta-llama',
      ollamaLibrary: 'https://ollama.com/library/llama3.3',
      docs: 'https://llama.meta.com/docs'
    }
  },
  {
    id: 'alibaba',
    name: 'Alibaba Cloud (Qwen Team)',
    shortName: 'Alibaba / Qwen',
    country: 'China (Hangzhou)',
    category: 'Open Source',
    description: 'Divisão de inteligência artificial da Alibaba responsável pela prestigiada família Qwen (Tongyi Qianwen), referência mundial absoluta em modelos abertos para codificação, matemática, raciocínio e visão computacional.',
    distributionPhilosophy: 'Open Source (Apache 2.0 na grande maioria dos modelos). Livre comercialmente sem restrições de faturamento ou limite de usuários.',
    notableInnovations: [
      'Qwen 2.5 Coder 32B: Líder global em benchmarks de engenharia de software open source',
      'Qwen 2.5-VL: Reconhecimento dinâmico de resolução em Visão e Linguagem',
      'QwQ-32B-Preview: Modelo de raciocínio aberto de alta densidade',
      'Excelente suporte nativo multilíngue com mais de 29 idiomas',
      'Suporte a 128k tokens com YaRN e prefill ultra-veloz'
    ],
    keyModelFamilies: ['Qwen 2.5 (0.5B a 72B)', 'Qwen 2.5 Coder (1.5B a 32B)', 'Qwen 2.5-VL (7B, 72B)', 'QwQ-32B (Reasoning)', 'Qwen 2.5 Math'],
    recommendedDeployEngines: ['vLLM', 'SGLang', 'Ollama', 'llama.cpp', 'ModelScope'],
    officialLinks: {
      website: 'https://qwenlm.github.io',
      huggingFace: 'https://huggingface.co/Qwen',
      gitHub: 'https://github.com/QwenLM',
      ollamaLibrary: 'https://ollama.com/library/qwen2.5-coder',
      docs: 'https://qwen.readthedocs.io'
    }
  },
  {
    id: 'mistral',
    name: 'Mistral AI',
    shortName: 'Mistral AI',
    country: 'França (Paris)',
    category: 'Híbrido',
    description: 'Empresa europeia pioneira de IA fundada por pesquisadores ex-Google DeepMind e Meta, famosa por criar modelos de extrema densidade de inteligência por parâmetro, como a linha Mixtral MoE, Codestral e Pixtral.',
    distributionPhilosophy: 'Híbrido (Apache 2.0 para modelos base e intermediários como Mistral NeMo / Mixtral 8x7B; Mistral Research License para modelos flagship como Mistral Large 2 e Codestral).',
    notableInnovations: [
      'Pioneirismo em Mixture of Experts prático e eficiente com Mixtral 8x7B e 8x22B',
      'Sliding Window Attention e Tokenizador Tekken de 131k vocabulário',
      'Codestral 22B: Modelo especializado com suporte a mais de 80 linguagens de programação',
      'Pixtral 12B/Large: Multimodalidade visual de alta fidelidade nativa'
    ],
    keyModelFamilies: ['Mistral Large 2 (123B)', 'Pixtral Large (124B)', 'Codestral (22B)', 'Mistral NeMo (12B)', 'Mixtral 8x22B'],
    recommendedDeployEngines: ['vLLM', 'TGI', 'Ollama', 'Mistral vLLM backend'],
    officialLinks: {
      website: 'https://mistral.ai',
      huggingFace: 'https://huggingface.co/mistralai',
      gitHub: 'https://github.com/mistralai',
      ollamaLibrary: 'https://ollama.com/library/mistral-large',
      docs: 'https://docs.mistral.ai'
    }
  },
  {
    id: 'google',
    name: 'Google DeepMind',
    shortName: 'Google',
    country: 'Estados Unidos / Reino Unido',
    category: 'Híbrido',
    description: 'Gigante tecnológica criadora da arquitetura Transformer original, da linha comercial proprietária Gemini e da aclamada família de modelos abertos leves Gemma 2 e Gemma 3.',
    distributionPhilosophy: 'Híbrido (Gemma: Termos de Uso Abertos com autorização comercial; Gemini: API na nuvem via Google AI Studio e Vertex AI).',
    notableInnovations: [
      'Invenção da arquitetura Transformer em 2017 (Attention Is All You Need)',
      'Gemma 2 com camadas alternadas de atenção local e global com logit soft-capping',
      'Gemini 1.5/2.0 Pro com janela de contexto recorde de 2.000.000 tokens',
      'Modelos multimodais nativos de áudio, vídeo e imagem em tempo real (Live API)'
    ],
    keyModelFamilies: ['Gemma 2 (2B, 9B, 27B)', 'CodeGemma', 'PaliGemma 2 (VLM)', 'Gemini 2.0 Flash / Pro', 'Gemini 1.5 Pro'],
    recommendedDeployEngines: ['Ollama', 'KoboldCPP', 'vLLM', 'Google AI Studio', 'TensorRT-LLM'],
    officialLinks: {
      website: 'https://deepmind.google/technologies/gemma',
      huggingFace: 'https://huggingface.co/google',
      gitHub: 'https://github.com/google-deepmind',
      ollamaLibrary: 'https://ollama.com/library/gemma2',
      docs: 'https://ai.google.dev'
    }
  },
  {
    id: 'microsoft',
    name: 'Microsoft Research',
    shortName: 'Microsoft',
    country: 'Estados Unidos (Redmond)',
    category: 'Open Source',
    description: 'Braço de pesquisa pioneiro na filosofia "Small Language Models" (SLMs) com a série Phi, demonstrando que dados sintéticos de alta qualidade ("Textbooks Are All You Need") superam o volume bruto de dados da web.',
    distributionPhilosophy: 'Open Source (Licença MIT). Livre total para uso comercial e modificações.',
    notableInnovations: [
      'Filosofia de curadoria pedagógica extrema de dados de treino',
      'Phi-4 14B: Campeão mundial em matemática e raciocínio lógico na classe de 14 bilhões',
      'Phi-3.5 MoE e Phi-3.5 Vision para computação de borda e dispositivos Surface/NPU'
    ],
    keyModelFamilies: ['Phi-4 (14B)', 'Phi-3.5 MoE (16x3.8B)', 'Phi-3.5 Vision (4.2B)', 'Phi-3 Mini (3.8B)'],
    recommendedDeployEngines: ['Ollama', 'KoboldCPP', 'ONNX Runtime', 'vLLM', 'LM Studio'],
    officialLinks: {
      website: 'https://www.microsoft.com/research',
      huggingFace: 'https://huggingface.co/microsoft',
      gitHub: 'https://github.com/microsoft/Phi-3CookBook',
      ollamaLibrary: 'https://ollama.com/library/phi4',
      docs: 'https://azure.microsoft.com/products/ai-studio'
    }
  },
  {
    id: 'anthropic',
    name: 'Anthropic',
    shortName: 'Anthropic',
    country: 'Estados Unidos (San Francisco)',
    category: 'Proprietário (API)',
    description: 'Empresa focada em segurança de IA (Constitutional AI), criadora da aclamada família Claude 3.5 (Opus, Sonnet, Haiku), amplamente considerada o padrão ouro da indústria em codificação autônoma e uso de computadores.',
    distributionPhilosophy: 'Proprietário (Acesso via API e Claude.ai). Não distribui pesos abertos para download local.',
    notableInnovations: [
      'Constitutional AI e alinhamento de segurança baseado em princípios',
      'Claude 3.5 Sonnet: Referência mundial em SWE-bench e refatoração de código',
      'Computer Use: Capacidade de interagir diretamente com telas, mouse e teclado de SOs',
      'Prompt Caching na nuvem com redução de 90% nos custos de contexto estático'
    ],
    keyModelFamilies: ['Claude 3.5 Sonnet', 'Claude 3.5 Haiku', 'Claude 3 Opus', 'Claude 3.7 Sonnet'],
    recommendedDeployEngines: ['API Cloud Oficial', 'Amazon Bedrock', 'Google Cloud Vertex AI'],
    officialLinks: {
      website: 'https://www.anthropic.com',
      gitHub: 'https://github.com/anthropics',
      docs: 'https://docs.anthropic.com'
    }
  },
  {
    id: 'openai',
    name: 'OpenAI',
    shortName: 'OpenAI',
    country: 'Estados Unidos (San Francisco)',
    category: 'Proprietário (API)',
    description: 'Pioneira do fenômeno ChatGPT e criadora dos primeiros modelos de raciocínio com pensamento profundo via reinforcement learning em grande escala (família o1 e o3-mini).',
    distributionPhilosophy: 'Proprietário (Acesso via API e ChatGPT). Fornece APIs pagas e playground interativo.',
    notableInnovations: [
      'OpenAI o1 & o3-mini: Paradigma de "Test-Time Compute" e raciocínio CoT autônomo',
      'GPT-4o: Modelo Omni com processamento audiovisual e textual unificado em tempo real',
      'Structured Outputs com conformidade formal de 100% a esquemas JSON'
    ],
    keyModelFamilies: ['OpenAI o1', 'OpenAI o3-mini', 'GPT-4o', 'GPT-4o mini', 'GPT-4.5'],
    recommendedDeployEngines: ['API Cloud Oficial', 'Microsoft Azure OpenAI Service'],
    officialLinks: {
      website: 'https://openai.com',
      gitHub: 'https://github.com/openai',
      docs: 'https://platform.openai.com/docs'
    }
  },
  {
    id: 'cohere',
    name: 'Cohere',
    shortName: 'Cohere',
    country: 'Canadá (Toronto)',
    category: 'Híbrido',
    description: 'Especialista em soluções de IA focadas no mercado corporativo, criadora da linha Command R+ e modelos de RAG/Rerank líderes mundiais.',
    distributionPhilosophy: 'Híbrido (Pesos abertos para pesquisa e testes sob licença CC-BY-NC no HuggingFace; APIs corporativas gerenciadas).',
    notableInnovations: [
      'Command R+: Modelo líder em Retrieval-Augmented Generation (RAG) com citação de fontes',
      'Cohere Rerank 3.5: O reranker neural de documentos mais eficiente da indústria',
      'Aya Expanse: Projeto multilíngue cobrindo mais de 100 idiomas com pesos abertos'
    ],
    keyModelFamilies: ['Command R+ (08-2024)', 'Command R (35B)', 'Aya Expanse (8B, 32B)', 'Cohere Embed v3'],
    recommendedDeployEngines: ['vLLM', 'Ollama', 'TGI', 'Cohere Platform'],
    officialLinks: {
      website: 'https://cohere.com',
      huggingFace: 'https://huggingface.co/CohereForAI',
      gitHub: 'https://github.com/cohere-ai',
      ollamaLibrary: 'https://ollama.com/library/command-r-plus',
      docs: 'https://docs.cohere.com'
    }
  },
  {
    id: 'nvidia',
    name: 'NVIDIA AI',
    shortName: 'NVIDIA',
    country: 'Estados Unidos (Santa Clara)',
    category: 'Open Weights',
    description: 'Líder absoluta em semicondutores e hardware para IA, também desenvolvedora da família de modelos de alta escala Nemotron e do software de inferência TensorRT-LLM.',
    distributionPhilosophy: 'Open Weights (NVIDIA Open Model License). Pesos livres para download no HuggingFace e NGC.',
    notableInnovations: [
      'Nemotron-4 340B: Dataset sintético e modelo de recompensa líder para treinar outros LLMs',
      'Llama-3.1-Nemotron-70B-Instruct: Ajuste fino do Llama 3.1 com alinhamento de ponta da NVIDIA',
      'TensorRT-LLM e NIM (NVIDIA Inference Microservices) para aceleração máxima de GPU'
    ],
    keyModelFamilies: ['Llama-3.1-Nemotron-70B', 'Nemotron-4 340B', 'Nemotron-Mini-4B-Instruct', 'NV-Embed-v2'],
    recommendedDeployEngines: ['TensorRT-LLM', 'vLLM', 'NVIDIA NIM', 'Ollama'],
    officialLinks: {
      website: 'https://build.nvidia.com',
      huggingFace: 'https://huggingface.co/nvidia',
      gitHub: 'https://github.com/NVIDIA',
      ollamaLibrary: 'https://ollama.com/library/nemotron',
      docs: 'https://docs.nvidia.com/nim'
    }
  },
  {
    id: 'tii',
    name: 'Technology Innovation Institute (TII)',
    shortName: 'TII / Falcon',
    country: 'Emirados Árabes Unidos (Abu Dhabi)',
    category: 'Open Source',
    description: 'Instituto de pesquisa avançada responsável pela famosa família de modelos Falcon, pioneira em modelos de pesos abertos de escala massiva como o Falcon 180B e Falcon 2.',
    distributionPhilosophy: 'Open Source (Licença Apache 2.0 / TII Falcon License). Livre comercialmente.',
    notableInnovations: [
      'Falcon 180B: Um dos primeiros modelos abertos a desafiar modelos de fronteira em 2023/2024',
      'Falcon 2 11B com recursos de Visão integrados e arquitetura Mamba híbrida',
      'Curadoria do dataset massivo e público RefinedWeb'
    ],
    keyModelFamilies: ['Falcon 2 11B (VLM)', 'Falcon 180B', 'Falcon 40B', 'Falcon Mamba 7B'],
    recommendedDeployEngines: ['vLLM', 'TGI', 'Ollama', 'llama.cpp'],
    officialLinks: {
      website: 'https://falconllm.tii.ae',
      huggingFace: 'https://huggingface.co/tiiuae',
      gitHub: 'https://github.com/falconllm',
      ollamaLibrary: 'https://ollama.com/library/falcon2',
      docs: 'https://falconllm.tii.ae/docs'
    }
  },
  {
    id: 'huggingface',
    name: 'Hugging Face & BigCode',
    shortName: 'Hugging Face',
    country: 'Estados Unidos / França',
    category: 'Open Source',
    description: 'O principal hub e comunidade de inteligência artificial do mundo, desenvolvedora de bibliotecas essenciais como `transformers`, `accelerate` e modelos abertos como SmolLM2 e StarCoder2.',
    distributionPhilosophy: 'Open Source Puro (Apache 2.0 / OpenRAIL). Totalmente livre e comunitário.',
    notableInnovations: [
      'Padronização mundial da biblioteca Transformers e Hub de Modelos',
      'SmolLM2 (135M, 360M, 1.7B): Os modelos mais eficientes do mundo para dispositivos ultra-leves e navegadores (WebGPU)',
      'StarCoder 2 (em parceria com ServiceNow): Treinado em dados abertos com auditoria completa de licenças'
    ],
    keyModelFamilies: ['SmolLM2 (1.7B, 360M, 135M)', 'StarCoder 2 (3B, 7B, 15B)', 'Zephyr', 'Idefics3 (VLM)'],
    recommendedDeployEngines: ['llama.cpp', 'Transformers.js', 'Ollama', 'vLLM', 'TGI'],
    officialLinks: {
      website: 'https://huggingface.co',
      huggingFace: 'https://huggingface.co/HuggingFaceTB',
      gitHub: 'https://github.com/huggingface',
      ollamaLibrary: 'https://ollama.com/library/smollm2',
      docs: 'https://huggingface.co/docs'
    }
  },
  {
    id: 'xai',
    name: 'xAI',
    shortName: 'xAI / Grok',
    country: 'Estados Unidos',
    category: 'Proprietário (API)',
    description: 'Laboratório criador da família Grok (4.3 / 4.7), focado em raciocínio de fronteira, contextos de 500k a 1M tokens e análise em tempo real.',
    distributionPhilosophy: 'Proprietário via API Cloud e assinatura.',
    notableInnovations: [
      'Grok 4.7 com janela de 500k tokens e variantes 4.3 com 1M',
      'Alta velocidade em tarefas de raciocínio e síntese'
    ],
    keyModelFamilies: ['Grok 4.7', 'Grok 4.3', 'Grok 4.20'],
    recommendedDeployEngines: ['API Cloud xAI'],
    officialLinks: {
      website: 'https://x.ai',
      docs: 'https://docs.x.ai'
    }
  },
  {
    id: 'moonshot',
    name: 'Moonshot AI',
    shortName: 'Moonshot / Kimi',
    country: 'China (Pequim)',
    category: 'Open Weights',
    description: 'Criadora da família Kimi K2 / K2.5, referência em MoEs massivos (1T total / 32B ativos) voltados a raciocínio e enxames de agentes.',
    distributionPhilosophy: 'Open Weights sob licença Modified MIT, distribuídos com INT4 e Block-FP8.',
    notableInnovations: [
      'Kimi K2 (1T MoE, 32B ativos) nativo para uso de ferramentas',
      'Capacidades multimodais e Agent Swarm em K2.5/K2.6'
    ],
    keyModelFamilies: ['Kimi K2 Instruct', 'Kimi K2 Thinking', 'Kimi K2.5 / K2.6'],
    recommendedDeployEngines: ['vLLM', 'SGLang', 'KTransformers'],
    officialLinks: {
      website: 'https://kimi.ai',
      huggingFace: 'https://huggingface.co/moonshotai'
    }
  },
  {
    id: 'zhipu',
    name: 'Zhipu AI (zai-org)',
    shortName: 'Z.ai / GLM',
    country: 'China (Pequim)',
    category: 'Open Source',
    description: 'Desenvolvedora da série GLM (GLM-4.5, GLM-4.5-Air e gerações GLM-5), combinando raciocínio híbrido e orquestração agêntica.',
    distributionPhilosophy: 'Open Weights / Open Source no Hugging Face.',
    notableInnovations: [
      'Raciocínio híbrido alternável (thinking / non-thinking)',
      'GLM-4.5 (355B-A32B) e GLM-4.5-Air (106B-A12B)'
    ],
    keyModelFamilies: ['GLM-4.5', 'GLM-4.5-Air', 'GLM-5.x'],
    recommendedDeployEngines: ['vLLM', 'SGLang', 'KTransformers', 'llama.cpp'],
    officialLinks: {
      website: 'https://z.ai',
      huggingFace: 'https://huggingface.co/zai-org'
    }
  },
  {
    id: 'minimax',
    name: 'MiniMax AI',
    shortName: 'MiniMax',
    country: 'China',
    category: 'Open Weights',
    description: 'Laboratório focado em atenção esparsa eficiente e modelos abertos de raciocínio e contexto longo (família MiniMax-M).',
    distributionPhilosophy: 'Open Weights disponíveis no Hugging Face.',
    notableInnovations: [
      'Arquiteturas de atenção esparsa otimizadas para hardware',
      'Família MiniMax M1 / M2 / M2.5'
    ],
    keyModelFamilies: ['MiniMax-M1', 'MiniMax-M2', 'MiniMax-M2.5'],
    recommendedDeployEngines: ['vLLM', 'SGLang'],
    officialLinks: {
      website: 'https://www.minimax.io',
      huggingFace: 'https://huggingface.co/MiniMaxAI'
    }
  },
  {
    id: 'huihui_ai',
    name: 'huihui_ai (Abliterated Hub)',
    shortName: 'huihui_ai',
    country: 'Comunidade Global',
    category: 'Open Source',
    description: 'Um dos publicadores comunitários mais ativos em versões abliterated (sem recusa) de Qwen3/3.5, Gemma 3/4, DeepSeek-R1 e Mistral.',
    distributionPhilosophy: 'Pesos derivados abertos acompanhando as licenças dos modelos base.',
    notableInnovations: [
      'Publicação rápida de versões abliterated na biblioteca do Ollama',
      'Cobertura ampla de tamanhos (de modelos edge a 235B+)'
    ],
    keyModelFamilies: ['Qwen3/3.5 Abliterated', 'Gemma 3/4 Abliterated', 'DeepSeek-R1 Abliterated', 'Mistral Small Abliterated'],
    recommendedDeployEngines: ['Ollama', 'llama.cpp', 'ik_llama.cpp', 'LM Studio'],
    officialLinks: {
      huggingFace: 'https://huggingface.co/huihui-ai',
      ollamaLibrary: 'https://ollama.com/huihui_ai'
    }
  },
  {
    id: 'cognitivecomputations',
    name: 'Cognitive Computations (Dolphin)',
    shortName: 'Dolphin',
    country: 'Comunidade Global',
    category: 'Open Source',
    description: 'Criada por Eric Hartford, responsável pela célebre família Dolphin e pela edição Dolphin-Mistral-24B-Venice sem censura e altamente controlável via system prompt.',
    distributionPhilosophy: 'Open Source / Open Weights voltados à soberania do usuário.',
    notableInnovations: [
      'Datasets filtrados sem preleções morais',
      'Dolphin 3.0 e Dolphin-Mistral-24B-Venice-Edition'
    ],
    keyModelFamilies: ['Dolphin 3.0', 'Dolphin-Mistral-24B-Venice-Edition'],
    recommendedDeployEngines: ['Ollama', 'llama.cpp', 'LM Studio', 'KoboldCPP'],
    officialLinks: {
      huggingFace: 'https://huggingface.co/cognitivecomputations',
      ollamaLibrary: 'https://ollama.com/library/dolphin3'
    }
  },
  {
    id: 'nousresearch',
    name: 'Nous Research (Hermes)',
    shortName: 'Nous Research',
    country: 'Estados Unidos / Global',
    category: 'Open Source',
    description: 'Laboratório aberto criador da série Hermes (Hermes 3 e Hermes 4), referência em roleplay profundo, tool calling e agentes autônomos.',
    distributionPhilosophy: 'Open Weights e pesquisa aberta.',
    notableInnovations: [
      'Hermes 3 e Hermes 4 com raciocínio híbrido e alinhamento ao usuário',
      'Grande estabilidade em múltiplos turnos e roleplay'
    ],
    keyModelFamilies: ['Hermes 3 (3B–70B)', 'Hermes 4 (36B–70B)'],
    recommendedDeployEngines: ['Ollama', 'vLLM', 'SGLang', 'KoboldCPP', 'llama.cpp'],
    officialLinks: {
      huggingFace: 'https://huggingface.co/NousResearch',
      ollamaLibrary: 'https://ollama.com/library/hermes3'
    }
  },
  {
    id: 'thedrummer',
    name: 'TheDrummer',
    shortName: 'TheDrummer',
    country: 'Comunidade Global',
    category: 'Open Weights',
    description: 'Um dos principais criadores independentes de modelos de escrita criativa e roleplay sem censura (Cydonia, Behemoth, Rocinante, Skyfall, Valkyrie).',
    distributionPhilosophy: 'Pesos abertos comunitários publicados diretamente no Hugging Face.',
    notableInnovations: [
      'Prosa literária natural com alta continuidade narrativa em longos contextos',
      'Forte cobertura de 12B até 123B otimizados para KoboldCPP, TabbyAPI e Aphrodite'
    ],
    keyModelFamilies: ['Cydonia-24B', 'Behemoth-123B', 'Rocinante-12B', 'Skyfall-31B', 'Valkyrie-49B'],
    recommendedDeployEngines: ['KoboldCPP', 'ExLlamaV3 / TabbyAPI', 'Aphrodite Engine', 'Ollama', 'llama.cpp'],
    officialLinks: {
      huggingFace: 'https://huggingface.co/TheDrummer'
    }
  },
  {
    id: 'davidau',
    name: 'DavidAU (David Belton)',
    shortName: 'DavidAU',
    country: 'Comunidade Global',
    category: 'Open Weights',
    description: 'Criador prolífico de merges experimentais, ajustes de raciocínio/criatividade com método Heretic-Abliterated-Uncensored e quantizações GGUF iMatrix.',
    distributionPhilosophy: 'Pesos abertos e GGUFs prontos para uso local no Hugging Face.',
    notableInnovations: [
      'Aplicação ampla de Heretic-Abliterated-Uncensored em múltiplas famílias',
      'Quantizações GGUF iMatrix otimizadas para retenção de qualidade'
    ],
    keyModelFamilies: ['Heretic-Abliterated Merges', 'GGUF iMatrix Builds'],
    recommendedDeployEngines: ['Ollama', 'llama.cpp', 'LM Studio', 'KoboldCPP', 'Jan'],
    officialLinks: {
      huggingFace: 'https://huggingface.co/DavidAU'
    }
  },
  {
    id: 'mlabonne',
    name: 'mlabonne (Maxime Labonne)',
    shortName: 'mlabonne',
    country: 'Comunidade Global',
    category: 'Open Source',
    description: 'Pesquisador que popularizou a abliteração vetorial de LLMs e mantém coleções de modelos abliterated, tutoriais de ortogonalização e MergeKit.',
    distributionPhilosophy: 'Open Source educacional e pesos derivados abertos no Hugging Face.',
    notableInnovations: [
      'Popularização da técnica de abliteração sem re-treinamento',
      'Guias e ferramentas práticas para DPO, abliteração e merging'
    ],
    keyModelFamilies: ['Coleções Abliterated (Llama / Qwen / Gemma)'],
    recommendedDeployEngines: ['Ollama', 'llama.cpp', 'vLLM', 'ExLlamaV3 / TabbyAPI'],
    officialLinks: {
      huggingFace: 'https://huggingface.co/mlabonne'
    }
  },
  {
    id: 'sicarius',
    name: 'SicariusSicariiStuff',
    shortName: 'Sicarius',
    country: 'Comunidade Global',
    category: 'Open Weights',
    description: 'Publicador comunitário especializado em fine-tunes criativos e de roleplay completamente unaligned acompanhados de datasets próprios.',
    distributionPhilosophy: 'Pesos abertos e datasets comunitários sem alinhamento restritivo.',
    notableInnovations: [
      'Fine-tunes voltados a autenticidade de personagem e ausência de sermões',
      'Datasets curados para comunidades de ficção interativa local'
    ],
    keyModelFamilies: ['RP & Creative Unaligned Fine-tunes'],
    recommendedDeployEngines: ['KoboldCPP', 'Aphrodite Engine', 'ExLlamaV3 / TabbyAPI', 'llama.cpp'],
    officialLinks: {
      huggingFace: 'https://huggingface.co/SicariusSicariiStuff'
    }
  },
  {
    id: 'deepreinforce',
    name: 'DeepReinforce (Família Ornith)',
    shortName: 'DeepReinforce',
    country: 'Comunidade Global',
    category: 'Open Source',
    description: 'Equipe por trás da família Ornith (1.0 e 1.5), modelos open-source sob licença MIT com variantes densas e MoE (9B, 35B-A3B e 122B–397B) amplamente adotadas pela comunidade sem censura.',
    distributionPhilosophy: 'Open Source (Licença MIT) com pesos abertos e variantes comunitárias abliterated/uncensored no Hugging Face.',
    notableInnovations: [
      'Variantes MoE eficientes como Ornith-1.5-35B-A3B ideais para VRAM + RAM',
      'Forte retenção de raciocínio e código após abliteração cirúrgica'
    ],
    keyModelFamilies: ['Ornith-1.5-9B', 'Ornith-1.5-35B-A3B', 'Ornith-1.5-122B/397B'],
    recommendedDeployEngines: ['llama.cpp', 'Ollama', 'LM Studio', 'ExLlamaV3 / TabbyAPI', 'vLLM'],
    officialLinks: {
      huggingFace: 'https://huggingface.co/models?search=Ornith-1.5'
    }
  },
  {
    id: 'liquidai',
    name: 'Liquid AI (Família LFM)',
    shortName: 'Liquid AI',
    country: 'Estados Unidos (MIT Spin-off)',
    category: 'Open Weights',
    description: 'Laboratório criador dos Liquid Foundation Models (LFM2.5 e LFM3), baseados em arquitetura tri-híbrida de convoluções curtas e atenção gated para máxima eficiência em borda, CPU e dispositivos multimodais.',
    distributionPhilosophy: 'Pesos abertos para pesquisa e uso comunitário (famílias LFM2.5, LFM3 e LFM3-Omni) com ampla conversão GGUF e versões abliterated da comunidade.',
    notableInnovations: [
      'Arquitetura tri-híbrida com baixa pegada de memória e prefill ultrarrápido',
      'Variantes compactas Omni (visão, áudio e fala) em apenas 2B parâmetros'
    ],
    keyModelFamilies: ['LFM2.5-1.2B', 'LFM2.5-8B-A1B', 'LFM3-1.7B', 'LFM3-Omni-2B'],
    recommendedDeployEngines: ['llama.cpp', 'Ollama', 'LM Studio', 'Jan', 'Lemonade'],
    officialLinks: {
      website: 'https://www.liquid.ai',
      huggingFace: 'https://huggingface.co/LiquidAI'
    }
  },
  {
    id: 'obliteratus',
    name: 'OBLITERATUS & dealignai',
    shortName: 'OBLITERATUS',
    country: 'Comunidade Global',
    category: 'Open Weights',
    description: 'Publicadores comunitários focados em remoção cirúrgica de recusas (OBLITERATED / Abliterix / Uncensored) para famílias recentes como Ornith 1.5 e modelos multimodais compactos.',
    distributionPhilosophy: 'Pesos derivados abertos e quantizações comunitárias disponíveis no Hugging Face.',
    notableInnovations: [
      'Abliteração cirúrgica preservando raciocínio e capacidades multimodais',
      'Entrega rápida de variantes 9B e MoE 35B-A3B prontas para inferência local'
    ],
    keyModelFamilies: ['Ornith-1.5-9B-OBLITERATED', 'Ornith-1.5-35B-A3B-UNCENSORED'],
    recommendedDeployEngines: ['llama.cpp', 'Ollama', 'KoboldCPP', 'ExLlamaV3 / TabbyAPI'],
    officialLinks: {
      huggingFace: 'https://huggingface.co/OBLITERATUS'
    }
  }
];
