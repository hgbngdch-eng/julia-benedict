import { Platform } from './types';

export type OsintCategory = 'recon' | 'socmint' | 'infra' | 'cti' | 'media' | 'ai-osint';

export interface OsintMetaEntry {
  category: OsintCategory;
  tagline: string;
  opsecLevel: 'Passivo' | 'Híbrido' | 'Ativo / Recon';
}

export interface OsintPlaybook {
  id: string;
  title: string;
  category: OsintCategory;
  objective: string;
  steps: string[];
  opsecTip: string;
}

export const OSINT_META: Record<string, OsintMetaEntry> = {
  'osint-spiderfoot': { category: 'recon', tagline: 'Automação 200+ Módulos', opsecLevel: 'Híbrido' },
  'osint-maltego': { category: 'recon', tagline: 'Link Analysis & Grafos OSINT', opsecLevel: 'Passivo' },
  'osint-sn0int': { category: 'recon', tagline: 'Framework Rust/Lua Sandbox', opsecLevel: 'Híbrido' },
  'osint-recon-ng': { category: 'recon', tagline: 'Framework Modular Web', opsecLevel: 'Híbrido' },
  'osint-theharvester': { category: 'recon', tagline: 'E-mails & Subdomínios', opsecLevel: 'Passivo' },
  'osint-framework': { category: 'recon', tagline: 'Diretório Taxonômico OSINT', opsecLevel: 'Passivo' },

  'osint-sherlock': { category: 'socmint', tagline: 'Busca Username 400+ Sites', opsecLevel: 'Passivo' },
  'osint-maigret': { category: 'socmint', tagline: 'Dossiê OSINT 3.000+ Sites', opsecLevel: 'Passivo' },
  'osint-social-analyzer': { category: 'socmint', tagline: 'Web UI + API 1.000+ Redes', opsecLevel: 'Passivo' },
  'osint-phoneinfoga': { category: 'socmint', tagline: 'Footprinting de Telefones', opsecLevel: 'Passivo' },
  'osint-holehe': { category: 'socmint', tagline: 'Auditoria E-mail em Contas', opsecLevel: 'Passivo' },
  'osint-blackbird': { category: 'socmint', tagline: 'Username & E-mail + IA', opsecLevel: 'Passivo' },
  'osint-ghunt': { category: 'socmint', tagline: 'Investigação Ecossistema Google', opsecLevel: 'Passivo' },

  'osint-bbot': { category: 'infra', tagline: 'Scanner Recursivo OSINT (BLS)', opsecLevel: 'Híbrido' },
  'osint-amass': { category: 'infra', tagline: 'OWASP Mapeamento ASN/DNS', opsecLevel: 'Híbrido' },
  'osint-subfinder': { category: 'infra', tagline: 'Enumeração Passiva Rápida', opsecLevel: 'Passivo' },
  'osint-dnsx': { category: 'infra', tagline: 'Resolução & Brute DNS Rápido', opsecLevel: 'Híbrido' },
  'osint-httpx': { category: 'infra', tagline: 'HTTP Prober & Tech Fingerprinting', opsecLevel: 'Ativo / Recon' },
  'osint-katana': { category: 'infra', tagline: 'Crawler Web & Extrator JS/URL', opsecLevel: 'Ativo / Recon' },
  'osint-ffuf': { category: 'infra', tagline: 'Fuzzer Rotas, Vhosts & Parâmetros', opsecLevel: 'Ativo / Recon' },
  'osint-whatweb': { category: 'infra', tagline: 'Fingerprinter CMS 1.800+ Plugins', opsecLevel: 'Ativo / Recon' },
  'osint-gowitness': { category: 'infra', tagline: 'Screenshots Headless & SQLite UI', opsecLevel: 'Ativo / Recon' },
  'osint-cloud-enum': { category: 'infra', tagline: 'Buckets AWS/Azure/GCP Expostos', opsecLevel: 'Passivo' },
  'osint-censys-cli': { category: 'infra', tagline: 'Busca Global Hosts & Certs TLS', opsecLevel: 'Passivo' },
  'osint-photon': { category: 'infra', tagline: 'Crawler Web & Extração OSINT', opsecLevel: 'Ativo / Recon' },
  'osint-waybackurls': { category: 'infra', tagline: 'Histórico URLs Archive.org', opsecLevel: 'Passivo' },
  'osint-nuclei': { category: 'infra', tagline: 'Scanner Templates YAML', opsecLevel: 'Ativo / Recon' },
  'osint-shodan-cli': { category: 'infra', tagline: 'IoT & Superfície Exposta', opsecLevel: 'Passivo' },

  'osint-opencti': { category: 'cti', tagline: 'Plataforma STIX2 & Grafos', opsecLevel: 'Passivo' },
  'osint-intelowl': { category: 'cti', tagline: 'Orquestrador 200+ Analisadores', opsecLevel: 'Passivo' },
  'osint-trufflehog': { category: 'cti', tagline: 'Caça Segredos & Validação Ativa', opsecLevel: 'Passivo' },
  'osint-gitleaks': { category: 'cti', tagline: 'Scanner Git Offline Regex/Entropia', opsecLevel: 'Passivo' },
  'osint-h8mail': { category: 'cti', tagline: 'Auditoria Vazamentos & Leaks', opsecLevel: 'Passivo' },

  'osint-exiftool': { category: 'media', tagline: 'Extração Metadados EXIF/XMP', opsecLevel: 'Passivo' },
  'osint-mat2': { category: 'media', tagline: 'Limpeza Forense de Metadados', opsecLevel: 'Passivo' },
  'osint-auto-archiver': { category: 'media', tagline: 'Bellingcat Preservação Mídia', opsecLevel: 'Passivo' },

  'osint-perplexica': { category: 'ai-osint', tagline: 'Deep Search RAG Local', opsecLevel: 'Passivo' },
  'osint-robin': { category: 'ai-osint', tagline: 'IA OSINT & Dark Web (Tor)', opsecLevel: 'Passivo' },
  'osint-torbot': { category: 'ai-osint', tagline: 'Crawler Estrutural .onion (Tor)', opsecLevel: 'Passivo' },
  'osint-searxng': { category: 'ai-osint', tagline: 'Metabuscador Privado Self-Hosted', opsecLevel: 'Passivo' },
  'osint-cai': { category: 'ai-osint', tagline: 'Cybersecurity AI Agêntico', opsecLevel: 'Ativo / Recon' },
  'osint-artex': { category: 'ai-osint', tagline: 'Multi-Agent Recon & Grafos (Auditado)', opsecLevel: 'Ativo / Recon' },
};

export const OSINT_PLAYBOOKS: OsintPlaybook[] = [
  {
    id: 'playbook-footprint',
    title: 'Auditoria de Pegada Digital (SOCMINT Passivo)',
    category: 'socmint',
    objective: 'Mapear contas públicas vinculadas a handles ou e-mails corporativos em auditorias de exposição e prevenção a engenharia social.',
    steps: [
      '1. Enumere usernames com Maigret ou Sherlock exportando relatório JSON/HTML.',
      '2. Verifique registros públicos de e-mail corporativo com Holehe e Blackbird.',
      '3. Cruze metadados públicos em repositórios ou perfis Google com GHunt (com autorização formal).'
    ],
    opsecTip: 'Execute via container isolado e VPN dedicada para evitar rate-limit e vazamento do IP residencial do analista.'
  },
  {
    id: 'playbook-attack-surface',
    title: 'Mapeamento de Superfície Exposta (ASN / Subdomínios)',
    category: 'infra',
    objective: 'Descobrir subdomínios esquecidos, buckets, históricos de endpoints e serviços expostos antes de invasores.',
    steps: [
      '1. Enumere passivamente subdomínios via Subfinder + OWASP Amass.',
      '2. Recupere rotas históricas e parâmetros legados usando Waybackurls e theHarvester.',
      '3. Valide apenas alvos autorizados com templates de exposição/misconfig do Nuclei.'
    ],
    opsecTip: 'Sempre mantenha escopo contratual/escrito ao passar de fontes passivas (CT logs/DNS) para varredura ativa.'
  },
  {
    id: 'playbook-media-geoint',
    title: 'Verificação & Preservação Forense de Mídia',
    category: 'media',
    objective: 'Validar autenticidade de arquivos, preservar evidências digitais com hash SHA-256 e sanitizar documentos antes de publicar.',
    steps: [
      '1. Extraia GPS, câmera, software e timestamps originais com ExifTool.',
      '2. Arquive páginas e vídeos sujeitos a remoção via Bellingcat Auto-Archiver.',
      '3. Remova rastros ocultos (autor, impressora, GPS) com MAT2 antes de compartilhar arquivos.'
    ],
    opsecTip: 'Nunca abra arquivos não confiáveis fora de sandbox; processe metadados em VM descartável ou container sem rede.'
  },
  {
    id: 'playbook-ai-cti',
    title: 'Inteligência de Ameaças (CTI) & Busca com IA Local',
    category: 'ai-osint',
    objective: 'Correlacionar IOCs, campanhas e pesquisas abertas sem vazar termos investigados para buscadores comerciais ou LLMs em nuvem.',
    steps: [
      '1. Suba SearXNG + Perplexica conectados ao Ollama/llama.cpp local para pesquisa RAG privada.',
      '2. Automatize triagem de hashes, IPs e domínios suspeitos via IntelOwl e TorBot para .onion.',
      '3. Consolide grafos de ameaças e feeds STIX2 no OpenCTI com histórico versionado.'
    ],
    opsecTip: 'Combine SearXNG via Tor/VPN com modelos locais para que nenhuma consulta saia para APIs de terceiros.'
  },
  {
    id: 'playbook-secrets-cloud',
    title: 'Auditoria de Segredos, Nuvem & Vazamentos Públicos',
    category: 'cti',
    objective: 'Localizar chaves de API expostas em repositórios Git públicos, buckets S3/Azure/GCP abertos e e-mails corporativos presentes em vazamentos históricos.',
    steps: [
      '1. Varra organizações/repositórios Git com Gitleaks (offline) e TruffleHog (validação de chaves ativas).',
      '2. Verifique buckets e blobs públicos ligados à empresa usando cloud_enum.',
      '3. Audite exposição histórica de e-mails corporativos em bases públicas via h8mail + Holehe.'
    ],
    opsecTip: 'Revogue imediatamente qualquer token confirmado como ativo antes de abrir chamados públicos e mantenha logs de acesso restritos.'
  },
  {
    id: 'playbook-lab-web-recon',
    title: 'Pipeline Completo de Recon Web em Laboratório Autorizado',
    category: 'infra',
    objective: 'Encadear ferramentas ProjectDiscovery e Go de alta velocidade para mapear subdomínios, hosts ativos, endpoints JS, screenshots e misconfigs em escopo de teste.',
    steps: [
      '1. Resolva e filtre wildcards em massa: `subfinder -d lab.local -silent | dnsx -silent | httpx -title -tech-detect`.',
      '2. Extraia endpoints ocultos e rotas JS com Katana + ffuf e capture visão geral no Gowitness.',
      '3. Cruze os resultados em BBOT ou valide exposições conhecidas com templates YAML do Nuclei.'
    ],
    opsecTip: 'Uso exclusivo em laboratórios isolados ou alvos com autorização contratual; ajuste rate-limits (`-rl`) para não causar indisponibilidade.'
  }
];

export const OSINT_PLATFORMS: Platform[] = [
  {
    id: 'osint-spiderfoot',
    position: 1,
    name: 'SpiderFoot',
    focus: 'Motor de automação OSINT com mais de 200 módulos para correlacionar IPs, domínios, e-mails, ASN, vazamentos e DNS',
    advantages: [
      { tag: '200+ Módulos Integrados', explanation: 'Coleta automática de Shodan, VirusTotal, WHOIS, Certificate Transparency, BGP, redes sociais e feeds de ameaças.' },
      { tag: 'Interface Web & CLI', explanation: 'Painel gráfico com visualização em grafo interativo, linha do tempo de descobertas e exportação CSV/JSON/GEXF.' },
      { tag: 'Correção & Correlação', explanation: 'Encadeia automaticamente novas entidades descobertas (ex: domínio -> IP -> ASN -> outros domínios).' }
    ],
    examples: 'Mapeamento de superfície corporativa, triagem de infraestrutura de phishing, auditoria de exposição externa',
    detailedExamples: [
      {
        title: 'Auditoria Passiva de Superfície Corporativa',
        description: 'Informe o domínio principal em modo Passivo no SpiderFoot Web UI e deixe o motor cruzar Certificate Transparency, registros MX/TXT e WHOIS para descobrir ativos esquecidos.'
      }
    ],
    hardwareMin: '2 vCPU / 2 GB RAM / Python 3.9+ ou Docker',
    hardwareRec: '4 vCPU / 8 GB RAM / SSD para scans extensos e grafo SQLite',
    difficulty: 'Fácil',
    targetAudience: 'Analistas SOC, Blue Team, Auditores de Segurança e Pesquisadores OSINT',
    subcategories: ['All-in-One', 'Web UI', 'Automação', 'Docker'],
    repoUrl: 'https://github.com/smicallef/spiderfoot',
    downloadUrl: 'https://github.com/smicallef/spiderfoot/releases',
    docsUrl: 'https://github.com/smicallef/spiderfoot/wiki',
    installCommand: 'docker run -p 5001:5001 ghcr.io/smicallef/spiderfoot:latest',
    commands: [
      { title: 'Subir via Docker', description: 'Inicia interface web na porta 5001', command: 'docker run -p 5001:5001 ghcr.io/smicallef/spiderfoot:latest' },
      { title: 'Scan Passivo CLI', description: 'Executa varredura passiva via linha de comando', command: 'python3 sf.py -s example.com -u passive -o json' }
    ],
    installationSteps: [
      { title: 'Clonar ou Docker', description: 'Rode direto com container oficial ou clone o repositório Python.', command: 'git clone https://github.com/smicallef/spiderfoot.git' },
      { title: 'Instalar Dependências', description: 'Instale pacotes Python se optar pela execução nativa.', command: 'pip3 install -r requirements.txt' },
      { title: 'Abrir Web UI', description: 'Inicie o servidor em localhost:5001 e configure chaves opcionais de API.', command: 'python3 sf.py -l 127.0.0.1:5001' }
    ],
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: false, cli: true },
    applicabilityMetrics: { enterpriseReady: 90, researchFocus: 95, personalUse: 90, edgeComputing: 65 },
    estimatedCost: 'Grátis',
    implementationGuide: 'Comece pelo perfil "Passive" para evitar tráfego direto contra o alvo e configure APIs gratuitas (crt.sh, ThreatCrowd, AbuseIPDB) para máxima cobertura.'
  },
  {
    id: 'osint-recon-ng',
    position: 2,
    name: 'Recon-ng',
    focus: 'Framework completo de reconhecimento web em Python com arquitetura modular, workspaces e banco SQLite integrado',
    advantages: [
      { tag: 'Experiência Tipo Metasploit', explanation: 'Console interativo com workspaces isolados por projeto, marketplace de módulos e consultas SQL internas.' },
      { tag: 'Banco Estruturado', explanation: 'Armazena hosts, contatos, portas e credenciais vazadas em tabelas relacionais prontas para relatórios HTML/CSV.' },
      { tag: 'Zero Bloat', explanation: 'Instale apenas os módulos necessários via marketplace oficial.' }
    ],
    examples: 'Engajamentos de Pentest autorizados, enumeração de contatos corporativos, geração de relatórios OSINT',
    detailedExamples: [
      {
        title: 'Pipeline Modular por Workspace',
        description: 'Crie um workspace isolado, adicione o domínio alvo e execute módulos do marketplace (hackertarget, profiler, reporting/html) mantendo histórico limpo.'
      }
    ],
    hardwareMin: '1 vCPU / 512 MB RAM / Python 3',
    hardwareRec: '2 vCPU / 2 GB RAM',
    difficulty: 'Médio',
    targetAudience: 'Pentesters, Red/Purple Teams e Investigadores de Infraestrutura',
    subcategories: ['Framework', 'CLI', 'Workspaces', 'Python'],
    repoUrl: 'https://github.com/lanmaster53/recon-ng',
    downloadUrl: 'https://github.com/lanmaster53/recon-ng/releases',
    docsUrl: 'https://github.com/lanmaster53/recon-ng/wiki',
    installCommand: 'git clone https://github.com/lanmaster53/recon-ng.git && cd recon-ng && pip install -r REQUIREMENTS',
    commands: [
      { title: 'Iniciar Console', description: 'Abre o shell interativo do Recon-ng', command: './recon-ng' },
      { title: 'Instalar Módulos', description: 'Baixa todos os módulos do marketplace oficial', command: 'marketplace install all' }
    ],
    applicabilityMetrics: { enterpriseReady: 85, researchFocus: 90, personalUse: 80, edgeComputing: 85 },
    estimatedCost: 'Grátis',
    implementationGuide: 'Organize cada investigação em um `workspaces create <nome>` separado e utilize `marketplace search` para selecionar módulos sem API paga.'
  },
  {
    id: 'osint-theharvester',
    position: 3,
    name: 'theHarvester',
    focus: 'Coleta rápida de e-mails, nomes, subdomínios, IPs e URLs usando fontes públicas passivas e motores de busca',
    advantages: [
      { tag: 'Fontes Passivas Diversas', explanation: 'Consulta crt.sh, DuckDuckGo, Bing, DNSdumpster, Shodan, Censys, Brave e dezenas de agregadores.' },
      { tag: 'Leve & Scriptável', explanation: 'Ideal para rodar no início de auditorias ou pipelines CI/CD de monitoramento de superfície.' }
    ],
    examples: 'Descoberta inicial de subdomínios e formatos de e-mail corporativo antes de auditorias de segurança',
    detailedExamples: [
      {
        title: 'Inventário Rápido de Domínio',
        description: 'Execute um comando único combinando `-b crtsh,dnsdumpster,duckduckgo` para listar subdomínios e IPs associados sem tocar diretamente nos servidores do alvo.'
      }
    ],
    hardwareMin: '1 vCPU / 512 MB RAM / Python 3.10+',
    hardwareRec: '2 vCPU / 2 GB RAM',
    difficulty: 'Fácil',
    targetAudience: 'Pentesters, Analistas de Segurança e Blue Team',
    subcategories: ['Recon Passivo', 'E-mails', 'Subdomínios', 'CLI'],
    repoUrl: 'https://github.com/laramies/theHarvester',
    downloadUrl: 'https://github.com/laramies/theHarvester/releases',
    docsUrl: 'https://github.com/laramies/theHarvester/wiki',
    installCommand: 'pip install theHarvester',
    commands: [
      { title: 'Coleta Passiva Básica', description: 'Busca em crt.sh e DuckDuckGo exportando JSON', command: 'theHarvester -d example.com -b crtsh,duckduckgo -f resultado' }
    ],
    applicabilityMetrics: { enterpriseReady: 88, researchFocus: 90, personalUse: 92, edgeComputing: 90 },
    estimatedCost: 'Grátis',
    implementationGuide: 'Configure `api-keys.yaml` para fontes opcionais como Shodan, VirusTotal e SecurityTrails quando precisar de cobertura histórica profunda.'
  },
  {
    id: 'osint-framework',
    position: 4,
    name: 'OSINT Framework',
    focus: 'Árvore taxonômica interativa open-source catalogando centenas de ferramentas gratuitas e web-based por tipo de dado',
    advantages: [
      { tag: 'Taxonomia Visual em Árvore', explanation: 'Navegue rapidamente por Username, Email, Domain, IP, Geolocation, Metadata, Dark Web e Threat Intelligence.' },
      { tag: '100% Estático / Self-Hostable', explanation: 'Pode ser rodado localmente em segundos para equipes corporativas ou customizado como wiki interna de OSINT.' }
    ],
    examples: 'Ponto de partida estruturado para investigações, treinamento de analistas júniores, bookmarking de fontes OSINT',
    detailedExamples: [
      {
        title: 'Base Interna de Fontes para Equipe SOC',
        description: 'Clone o repositório e hospede sua própria árvore D3.js adicionando links internos da empresa e feeds regionais (Brasil/LATAM).'
      }
    ],
    hardwareMin: 'Qualquer servidor estático / Node.js ou Nginx',
    hardwareRec: '1 vCPU / 256 MB RAM',
    difficulty: 'Muito fácil',
    targetAudience: 'Jornalistas Investigativos, Analistas SOC e Iniciantes em OSINT',
    subcategories: ['Diretório', 'Taxonomia', 'Web', 'Referência'],
    repoUrl: 'https://github.com/lockfale/OSINT-Framework',
    downloadUrl: 'https://github.com/lockfale/OSINT-Framework/releases',
    docsUrl: 'https://osintframework.com/',
    installCommand: 'git clone https://github.com/lockfale/OSINT-Framework.git',
    applicabilityMetrics: { enterpriseReady: 75, researchFocus: 95, personalUse: 100, edgeComputing: 95 },
    estimatedCost: 'Grátis',
    implementationGuide: 'Sirva a pasta `public/` via Nginx ou Docker para manter uma referência rápida offline e editar o arquivo `arf.json` com seus próprios links.'
  },
  {
    id: 'osint-sherlock',
    position: 5,
    name: 'Sherlock',
    focus: 'Busca rápida de nomes de usuário (usernames) em mais de 400 redes sociais e plataformas públicas',
    advantages: [
      { tag: 'Execução Assíncrona Rápida', explanation: 'Consulta centenas de plataformas em segundos com exportação para TXT, CSV e XLSX.' },
      { tag: 'Suporte a Tor/Proxy', explanation: 'Permite roteamento via Tor (`--tor`) ou SOCKS5 para preservar anonimato operacional.' }
    ],
    examples: 'Auditoria de exposição de marca/executivos, verificação de reutilização de handles em investigações autorizadas',
    detailedExamples: [
      {
        title: 'Varredura de Handle com Exportação CSV',
        description: 'Execute `sherlock --csv handle_alvo` para mapear perfis existentes e conferir manualmente possíveis falsos positivos.'
      }
    ],
    hardwareMin: '1 vCPU / 512 MB RAM / Python 3.9+',
    hardwareRec: '2 vCPU / 1 GB RAM',
    difficulty: 'Muito fácil',
    targetAudience: 'Investigadores Digitais, Jornalistas e Analistas de Fraude/Marca',
    subcategories: ['SOCMINT', 'Usernames', 'CLI', 'Python'],
    repoUrl: 'https://github.com/sherlock-project/sherlock',
    downloadUrl: 'https://github.com/sherlock-project/sherlock/releases',
    docsUrl: 'https://sherlockproject.xyz/',
    installCommand: 'pipx install sherlock-project',
    commands: [
      { title: 'Buscar Username', description: 'Pesquisa handle e salva relatório CSV', command: 'sherlock usuario_exemplo --csv --timeout 5' }
    ],
    applicabilityMetrics: { enterpriseReady: 78, researchFocus: 95, personalUse: 95, edgeComputing: 95 },
    estimatedCost: 'Grátis',
    implementationGuide: 'Prefira instalar com `pipx` ou container oficial (`sherlock/sherlock`) e valide manualmente os URLs retornados para descartar falsos positivos de HTTP 200.'
  },
  {
    id: 'osint-maigret',
    position: 6,
    name: 'Maigret',
    focus: 'Sucessor avançado do Sherlock que coleta dossiês completos de usernames em mais de 3.000 sites com análise de tags e PDF/HTML',
    advantages: [
      { tag: '3.000+ Sites & Extração de Dados', explanation: 'Não apenas checa se a conta existe: extrai bio, links relacionados, IDs e outros apelidos encadeados.' },
      { tag: 'Relatórios em Grafo / PDF / HTML', explanation: 'Gera dossiês visuais completos e grafos XMind/HTML prontos para revisão analítica.' }
    ],
    examples: 'Construção de dossiês SOCMINT profundos, pivoteamento automático entre aliases e redes sociais',
    detailedExamples: [
      {
        title: 'Dossiê HTML Completo com Top 500 Sites',
        description: 'Use `maigret username --top-sites 500 --html` para obter um relatório navegável rápido evitando sites lentos ou obscuros.'
      }
    ],
    hardwareMin: '1 vCPU / 1 GB RAM / Python 3.10+',
    hardwareRec: '2 vCPU / 2 GB RAM',
    difficulty: 'Fácil',
    targetAudience: 'Analistas OSINT Avançados, Investigadores e Jornalistas',
    subcategories: ['SOCMINT', 'Dossiê', 'Usernames', 'Relatórios'],
    repoUrl: 'https://github.com/soxoj/maigret',
    downloadUrl: 'https://github.com/soxoj/maigret/releases',
    docsUrl: 'https://maigret.readthedocs.io/',
    installCommand: 'pipx install maigret',
    commands: [
      { title: 'Gerar Dossiê HTML', description: 'Analisa top 500 sites e gera relatório HTML', command: 'maigret usuario_exemplo --top-sites 500 --html' }
    ],
    applicabilityMetrics: { enterpriseReady: 82, researchFocus: 98, personalUse: 92, edgeComputing: 85 },
    estimatedCost: 'Grátis',
    implementationGuide: 'Utilize filtros por país/idioma (`--tags br,tech`) ou `--top-sites` para reduzir o tempo de varredura mantendo alta precisão.'
  },
  {
    id: 'osint-holehe',
    position: 7,
    name: 'Holehe',
    focus: 'Verifica de forma passiva em mais de 120 plataformas se um endereço de e-mail está cadastrado utilizando fluxos de recuperação sem notificar o dono',
    advantages: [
      { tag: 'Sem Notificação ao Alvo', explanation: 'Utiliza endpoints de validação de cadastro/esqueci-senha que não disparam e-mail de alerta quando configurados corretamente.' },
      { tag: 'Triagem de Fraude & Phishing', explanation: 'Permite checar rapidamente a maturidade e presença digital de um e-mail suspeito.' }
    ],
    examples: 'Prevenção a fraudes, verificação de contas corporativas expostas, pivoteamento de e-mail em investigações',
    detailedExamples: [
      {
        title: 'Auditoria Rápida de E-mail',
        description: 'Rode `holehe alvo@exemplo.com --only-used` para exibir apenas os serviços onde o e-mail possui conta registrada.'
      }
    ],
    hardwareMin: '1 vCPU / 512 MB RAM / Python 3',
    hardwareRec: '1 vCPU / 1 GB RAM',
    difficulty: 'Muito fácil',
    targetAudience: 'Analistas Antifraude, Blue Team e Investigadores OSINT',
    subcategories: ['SOCMINT', 'E-mails', 'Antifraude', 'CLI'],
    repoUrl: 'https://github.com/megadose/holehe',
    downloadUrl: 'https://github.com/megadose/holehe/releases',
    docsUrl: 'https://github.com/megadose/holehe#readme',
    installCommand: 'pipx install holehe',
    commands: [
      { title: 'Verificar E-mail (Apenas Usados)', description: 'Mostra somente plataformas com registro positivo', command: 'holehe exemplo@dominio.com --only-used' }
    ],
    applicabilityMetrics: { enterpriseReady: 84, researchFocus: 92, personalUse: 90, edgeComputing: 95 },
    estimatedCost: 'Grátis',
    implementationGuide: 'Execute sempre com `--only-used` e evite múltiplos disparos seguidos do mesmo IP para não acionar CAPTCHAs nos provedores consultados.'
  },
  {
    id: 'osint-blackbird',
    position: 8,
    name: 'Blackbird',
    focus: 'Ferramenta OSINT de alta velocidade para busca de usernames e e-mails em centenas de sites com suporte a Web UI e análise por IA',
    advantages: [
      { tag: 'Username + E-mail no Mesmo Motor', explanation: 'Suporta pesquisa em massa a partir de listas, filtros por categoria e exportação PDF/JSON.' },
      { tag: 'Enriquecimento WhatsMyName + IA', explanation: 'Integra listas atualizadas da comunidade e resumo opcional assistido por IA para perfis coletados.' }
    ],
    examples: 'Verificação rápida de pegada digital, busca em lote de handles corporativos',
    detailedExamples: [
      {
        title: 'Busca Híbrida Username + E-mail',
        description: 'Execute `python blackbird.py -u handle --pdf` para gerar relatório formatado pronto para arquivamento.'
      }
    ],
    hardwareMin: '1 vCPU / 1 GB RAM / Python 3.10+',
    hardwareRec: '2 vCPU / 2 GB RAM',
    difficulty: 'Fácil',
    targetAudience: 'Investigadores Digitais, Analistas SOC e Pesquisadores',
    subcategories: ['SOCMINT', 'Usernames', 'E-mails', 'Web UI'],
    repoUrl: 'https://github.com/p1ngul1n0/blackbird',
    downloadUrl: 'https://github.com/p1ngul1n0/blackbird/releases',
    docsUrl: 'https://github.com/p1ngul1n0/blackbird#readme',
    installCommand: 'git clone https://github.com/p1ngul1n0/blackbird.git && cd blackbird && pip install -r requirements.txt',
    applicabilityMetrics: { enterpriseReady: 76, researchFocus: 90, personalUse: 92, edgeComputing: 90 },
    estimatedCost: 'Grátis',
    implementationGuide: 'Atualize regularmente o arquivo de definição de sites (`--update`) para manter baixas taxas de falso positivo.'
  },
  {
    id: 'osint-ghunt',
    position: 9,
    name: 'GHunt',
    focus: 'Framework ofensivo/investigativo de OSINT focado em extrair dados públicos do ecossistema Google a partir de um Gmail ou Google ID',
    advantages: [
      { tag: 'Correlação Google Maps / Reviews / Drive', explanation: 'Descobre avaliações públicas no Google Maps, Gaia ID, fotos de perfil e arquivos públicos mal configurados.' },
      { tag: 'Arquitetura Assíncrona v2', explanation: 'Suporta CLI, exportação JSON e integração programática em fluxos Python.' }
    ],
    examples: 'Auditoria de permissões públicas do Google Workspace, investigações autorizadas de contas Gmail abusivas',
    detailedExamples: [
      {
        title: 'Checagem de Exposição Pública no Google',
        description: 'Autentique uma conta descartável via `ghunt login` e execute `ghunt email alvo@gmail.com` para verificar vínculos públicos.'
      }
    ],
    hardwareMin: '1 vCPU / 512 MB RAM / Python 3.10+',
    hardwareRec: '2 vCPU / 1 GB RAM',
    difficulty: 'Médio',
    targetAudience: 'Analistas OSINT, Segurança Corporativa Google Workspace e Jornalistas',
    subcategories: ['SOCMINT', 'Google', 'Workspace Audit', 'CLI'],
    repoUrl: 'https://github.com/mxrch/GHunt',
    downloadUrl: 'https://github.com/mxrch/GHunt/releases',
    docsUrl: 'https://github.com/mxrch/GHunt#readme',
    installCommand: 'pipx install ghunt',
    commands: [
      { title: 'Autenticar Conta Lab', description: 'Configura cookies de sessão para consulta', command: 'ghunt login' },
      { title: 'Investigar E-mail', description: 'Consulta informações públicas associadas', command: 'ghunt email usuario@gmail.com --json saida.json' }
    ],
    applicabilityMetrics: { enterpriseReady: 80, researchFocus: 95, personalUse: 85, edgeComputing: 90 },
    estimatedCost: 'Grátis',
    implementationGuide: 'Nunca use sua conta Google pessoal; crie uma conta dedicada de laboratório exclusivamente para autenticar o cliente.'
  },
  {
    id: 'osint-amass',
    position: 10,
    name: 'OWASP Amass',
    focus: 'Ferramenta padrão da indústria (OWASP) para mapeamento de superfície de ataque externa, DNS passivo/ativo e descoberta de ASNs',
    advantages: [
      { tag: 'Banco de Grafos de Ativos', explanation: 'Mapeia relações entre domínios, blocos IP/CIDR, ASNs, certificados TLS e organizações em banco persistente.' },
      { tag: 'Padrão Enterprise OWASP', explanation: 'Mantido pela OWASP Foundation e amplamente usado por programas de Bug Bounty e Red Teams.' }
    ],
    examples: 'Mapeamento completo de infraestrutura corporativa, inventário contínuo de ASNs e subdomínios',
    detailedExamples: [
      {
        title: 'Enumeração Passiva + Grafo de Ativos',
        description: 'Execute `amass enum -passive -d empresa.com` para cruzar dezenas de fontes DNS passivas sem enviar pacotes ao alvo.'
      }
    ],
    hardwareMin: '2 vCPU / 2 GB RAM / Go 1.21+ ou Docker',
    hardwareRec: '4 vCPU / 8 GB RAM / SSD para grandes organizações',
    difficulty: 'Médio-Difícil',
    targetAudience: 'AppSec, Red Team, Pentesters e Arquitetos de Segurança',
    subcategories: ['OWASP', 'DNS', 'ASN', 'Superfície de Ataque'],
    repoUrl: 'https://github.com/owasp-amass/amass',
    downloadUrl: 'https://github.com/owasp-amass/amass/releases',
    docsUrl: 'https://github.com/owasp-amass/amass/wiki',
    installCommand: 'go install -v github.com/owasp-amass/amass/v4/...@master',
    commands: [
      { title: 'Enumeração Passiva', description: 'Descobre subdomínios apenas em fontes externas', command: 'amass enum -passive -d example.com' },
      { title: 'Inteligência de ASN', description: 'Descobre domínios raiz pertencentes a um ASN ou organização', command: 'amass intel -org "Example Corp"' }
    ],
    applicabilityMetrics: { enterpriseReady: 98, researchFocus: 95, personalUse: 80, edgeComputing: 70 },
    estimatedCost: 'Grátis',
    implementationGuide: 'Configure o arquivo `datasources.yaml` com chaves gratuitas (Chaos, AlienVault OTX, GitHub, Censys) para multiplicar os resultados passivos.'
  },
  {
    id: 'osint-subfinder',
    position: 11,
    name: 'Subfinder',
    focus: 'Ferramenta ultrarrápida em Go da ProjectDiscovery para enumeração passiva de subdomínios via fontes públicas e APIs',
    advantages: [
      { tag: 'Velocidade Extrema em Go', explanation: 'Enumera milhares de subdomínios em segundos com baixo uso de memória e saída JSONL limpa para pipes Unix.' },
      { tag: 'Ecossistema ProjectDiscovery', explanation: 'Integra perfeitamente em cadeia (`subfinder | httpx | nuclei`) para automação contínua.' }
    ],
    examples: 'Pipelines de Attack Surface Management (ASM), Bug Bounty e auditorias de DNS',
    detailedExamples: [
      {
        title: 'Pipeline Unix de Enumeração',
        description: 'Rode `subfinder -d empresa.com -all -silent` e envie a lista para validação ou arquivo versionado.'
      }
    ],
    hardwareMin: '1 vCPU / 256 MB RAM / Binário Go único',
    hardwareRec: '2 vCPU / 1 GB RAM',
    difficulty: 'Muito fácil',
    targetAudience: 'Pentesters, Bug Bounty Hunters e Engenheiros DevSecOps',
    subcategories: ['DNS', 'Go', 'Passivo', 'Pipeline'],
    repoUrl: 'https://github.com/projectdiscovery/subfinder',
    downloadUrl: 'https://github.com/projectdiscovery/subfinder/releases',
    docsUrl: 'https://docs.projectdiscovery.io/tools/subfinder/overview',
    installCommand: 'go install -v github.com/projectdiscovery/subfinder/v2/cmd/subfinder@latest',
    commands: [
      { title: 'Enumeração Completa', description: 'Consulta todas as fontes passivas configuradas', command: 'subfinder -d example.com -all -o subs.txt' }
    ],
    applicabilityMetrics: { enterpriseReady: 96, researchFocus: 90, personalUse: 95, edgeComputing: 98 },
    estimatedCost: 'Grátis',
    implementationGuide: 'Edite `~/.config/subfinder/provider-config.yaml` com chaves gratuitas de Chaos, VirusTotal e SecurityTrails para máximo retorno.'
  },
  {
    id: 'osint-photon',
    position: 12,
    name: 'Photon',
    focus: 'Crawler web veloz projetado para OSINT capaz de extrair URLs, parâmetros, arquivos, e-mails, redes sociais e segredos expostos',
    advantages: [
      { tag: 'Extração Multi-Alvo', explanation: 'Classifica automaticamente endpoints com parâmetros, buckets S3, arquivos PDF/DOCX, contas sociais e chaves regex.' },
      { tag: 'Exportação Flexível', explanation: 'Salva achados organizados em pastas por categoria ou formato JSON.' }
    ],
    examples: 'Mapeamento de endpoints legados, auditoria de vazamento de tokens JS/HTML em sites próprios',
    detailedExamples: [
      {
        title: 'Auditoria de Secrets & Links Públicos',
        description: 'Execute `python3 photon.py -u https://exemplo.com -l 3 -t 10 --keys` em ambiente autorizado para localizar chaves acidentais em scripts públicos.'
      }
    ],
    hardwareMin: '1 vCPU / 512 MB RAM / Python 3',
    hardwareRec: '2 vCPU / 2 GB RAM',
    difficulty: 'Fácil',
    targetAudience: 'AppSec, Auditores Web e Analistas OSINT',
    subcategories: ['Web Crawler', 'OSINT', 'Python', 'Secrets'],
    repoUrl: 'https://github.com/s0md3v/Photon',
    downloadUrl: 'https://github.com/s0md3v/Photon/releases',
    docsUrl: 'https://github.com/s0md3v/Photon/wiki',
    installCommand: 'git clone https://github.com/s0md3v/Photon.git && cd Photon && pip install -r requirements.txt',
    applicabilityMetrics: { enterpriseReady: 75, researchFocus: 88, personalUse: 88, edgeComputing: 90 },
    estimatedCost: 'Grátis',
    implementationGuide: 'Por realizar requisições ativas ao site alvo, utilize apenas em domínios próprios ou explicitamente autorizados.'
  },
  {
    id: 'osint-waybackurls',
    position: 13,
    name: 'Waybackurls',
    focus: 'Utilitário minimalista em Go que consulta a Wayback Machine (Archive.org) para recuperar URLs históricas de um domínio sem tocar no servidor alvo',
    advantages: [
      { tag: '100% Passivo via Archive.org', explanation: 'Revela rotas antigas, APIs esquecidas, documentos indexados no passado e parâmetros ocultos sem gerar tráfego no alvo.' },
      { tag: 'Composabilidade Unix', explanation: 'Aceita domínios via `stdin` e integra com `grep`, `anew`, `qsreplace` e analisadores estáticos.' }
    ],
    examples: 'Investigações de conteúdo removido, descoberta de endpoints legados em auditorias',
    detailedExamples: [
      {
        title: 'Recuperar PDFs e Endpoints Históricos',
        description: 'Rode `echo "empresa.com" | waybackurls | grep -iE "\\.pdf|api|admin"` para encontrar documentos públicos antigos.'
      }
    ],
    hardwareMin: '1 vCPU / 128 MB RAM / Binário Go',
    hardwareRec: '1 vCPU / 512 MB RAM',
    difficulty: 'Muito fácil',
    targetAudience: 'Jornalistas, Pentesters e Pesquisadores OSINT',
    subcategories: ['Histórico Web', 'Passivo', 'Go', 'Archive.org'],
    repoUrl: 'https://github.com/tomnomnom/waybackurls',
    downloadUrl: 'https://github.com/tomnomnom/waybackurls/releases',
    docsUrl: 'https://github.com/tomnomnom/waybackurls#readme',
    installCommand: 'go install github.com/tomnomnom/waybackurls@latest',
    applicabilityMetrics: { enterpriseReady: 82, researchFocus: 95, personalUse: 95, edgeComputing: 98 },
    estimatedCost: 'Grátis',
    implementationGuide: 'Use `--no-subs` quando quiser restringir a consulta exatamente ao domínio raiz informado.'
  },
  {
    id: 'osint-nuclei',
    position: 14,
    name: 'Nuclei',
    focus: 'Scanner declarativo baseado em milhares de templates YAML da comunidade para detectar painéis expostos, misconfigs, CVEs e tecnologias',
    advantages: [
      { tag: 'Templates OSINT & Exposures', explanation: 'Possui tags dedicadas (`-tags osint,exposure,tech`) para identificar perfis públicos, painéis abertos e arquivos sensíveis.' },
      { tag: 'Motor Rápido & Determinístico', explanation: 'Reduz drasticamente falsos positivos com matchers HTTP/DNS/SSL/Network em YAML legível.' }
    ],
    examples: 'Verificação automatizada de superfícies próprias, inventário tecnológico, auditoria contínua em CI/CD',
    detailedExamples: [
      {
        title: 'Checagem Focada em Tecnologias & Exposições',
        description: 'Execute `nuclei -u https://seu-dominio.com -tags tech,exposure` para inventariar stacks e detectar exposições acidentais.'
      }
    ],
    hardwareMin: '2 vCPU / 2 GB RAM / Binário Go',
    hardwareRec: '4 vCPU / 4 GB RAM',
    difficulty: 'Médio',
    targetAudience: 'Engenheiros SecOps, AppSec e Blue Team',
    subcategories: ['Templates YAML', 'ASM', 'SecOps', 'Go'],
    repoUrl: 'https://github.com/projectdiscovery/nuclei',
    downloadUrl: 'https://github.com/projectdiscovery/nuclei/releases',
    docsUrl: 'https://docs.projectdiscovery.io/tools/nuclei/overview',
    installCommand: 'go install -v github.com/projectdiscovery/nuclei/v3/cmd/nuclei@latest',
    commands: [
      { title: 'Atualizar Templates', description: 'Baixa a biblioteca oficial de templates YAML', command: 'nuclei -update-templates' },
      { title: 'Scan Tags OSINT/Tech', description: 'Executa apenas templates passivos/tecnológicos', command: 'nuclei -l alvos.txt -tags osint,tech' }
    ],
    applicabilityMetrics: { enterpriseReady: 98, researchFocus: 85, personalUse: 80, edgeComputing: 85 },
    estimatedCost: 'Grátis',
    implementationGuide: 'Restrinja o uso ativo apenas a ativos de sua propriedade ou com autorização expressa; limite taxa com `-rl` para não sobrecarregar o alvo.'
  },
  {
    id: 'osint-shodan-cli',
    position: 15,
    name: 'Shodan CLI / InternetDB',
    focus: 'Interface de linha de comando e API passiva para consultar dispositivos conectados, portas abertas, banners TLS e vulnerabilidades sem varredura ativa',
    advantages: [
      { tag: 'Consulta 100% Passiva', explanation: 'Verifica banners históricos, certificados e portas abertas já indexados sem disparar um único pacote contra o host.' },
      { tag: 'InternetDB Gratuito', explanation: 'Consultas rápidas por IP via endpoint público sem necessidade de plano corporativo para triagens básicas.' }
    ],
    examples: 'Monitoramento de exposição externa de IPs da empresa, triagem rápida de IPs maliciosos em alertas SOC',
    detailedExamples: [
      {
        title: 'Triagem Instantânea de IP via InternetDB',
        description: 'Consulte `curl -s https://internetdb.shodan.io/1.1.1.1 | jq` para visualizar portas, hostnames, tags e CPEs conhecidos em milissegundos.'
      }
    ],
    hardwareMin: 'Qualquer terminal Linux/macOS/Windows + Python 3',
    hardwareRec: '1 vCPU / 512 MB RAM',
    difficulty: 'Fácil',
    targetAudience: 'Blue Team, Analistas SOC e Administradores de Rede',
    subcategories: ['IoT Search', 'Portas Passivas', 'CTI', 'CLI'],
    repoUrl: 'https://github.com/achillean/shodan-python',
    downloadUrl: 'https://github.com/achillean/shodan-python/releases',
    docsUrl: 'https://help.shodan.io/command-line-interface/0-installation',
    installCommand: 'pip install shodan',
    commands: [
      { title: 'Inicializar Chave', description: 'Configura API key local', command: 'shodan init SUA_API_KEY' },
      { title: 'Consultar Host', description: 'Exibe portas e serviços conhecidos do IP', command: 'shodan host 8.8.8.8' }
    ],
    applicabilityMetrics: { enterpriseReady: 95, researchFocus: 90, personalUse: 85, edgeComputing: 95 },
    estimatedCost: 'Freemium',
    implementationGuide: 'Para triagens pontuais sem chave paga, use a API gratuita `internetdb.shodan.io/<ip>` integrada em scripts de SOC.'
  },
  {
    id: 'osint-opencti',
    position: 16,
    name: 'OpenCTI',
    focus: 'Plataforma open-source líder de Cyber Threat Intelligence (CTI) baseada no padrão STIX 2.1 com grafos de conhecimento e conectores OSINT',
    advantages: [
      { tag: 'Padrão STIX 2.1 & Grafos', explanation: 'Estrutura atores de ameaça, campanhas, malwares, TTPs (MITRE ATT&CK) e IOCs em um grafo Neo4j/Elastic consultável.' },
      { tag: 'Ecossistema de Conectores', explanation: 'Sincroniza automaticamente MISP, AlienVault OTX, Abuse.ch, MITRE, VirusTotal, Shodan e feeds RSS.' }
    ],
    examples: 'Centro de Inteligência de Ameaças corporativo, correlação de campanhas APT, compartilhamento TLP entre times',
    detailedExamples: [
      {
        title: 'Hub Central de Feeds & Correlação ATT&CK',
        description: 'Suba a stack Docker Compose do OpenCTI com conectores MITRE ATT&CK + Abuse.ch para transformar alertas brutos em contexto estratégico.'
      }
    ],
    hardwareMin: '4 vCPU / 16 GB RAM / Docker Compose (Elastic + RabbitMQ + Redis)',
    hardwareRec: '8 vCPU / 32 GB RAM / 100 GB+ NVMe SSD',
    difficulty: 'Médio-Difícil',
    targetAudience: 'Equipes CTI, SOC Corporativos, CERTs e Empresas de Cibersegurança',
    subcategories: ['CTI', 'STIX 2.1', 'MITRE ATT&CK', 'Enterprise'],
    repoUrl: 'https://github.com/OpenCTI-Platform/opencti',
    downloadUrl: 'https://github.com/OpenCTI-Platform/opencti/releases',
    docsUrl: 'https://docs.opencti.io/',
    installCommand: 'git clone https://github.com/OpenCTI-Platform/docker.git && cd docker && docker compose up -d',
    applicabilityMetrics: { enterpriseReady: 100, researchFocus: 95, personalUse: 50, edgeComputing: 20 },
    estimatedCost: 'Grátis',
    implementationGuide: 'Ajuste `vm.max_map_count=1048575` no host Linux antes de iniciar o Elasticsearch do OpenCTI e habilite os conectores MITRE e AlienVault logo após o deploy.'
  },
  {
    id: 'osint-intelowl',
    position: 17,
    name: 'IntelOwl',
    focus: 'Orquestrador open-source de OSINT e análise de malware/IOCs que consulta mais de 200 analisadores externos e locais em uma única API',
    advantages: [
      { tag: '200+ Analyzers em Paralelo', explanation: 'Envia um IP, domínio, URL, hash ou binário e consulta simultaneamente YARA, ClamAV, VirusTotal, Shodan, GreyNoise e WHOIS.' },
      { tag: 'Django + Celery + UI', explanation: 'Interface web moderna, webhooks para SIEM/SOAR e sistema de conectores extensível em Python.' }
    ],
    examples: 'Enriquecimento automatizado de alertas no Wazuh/SIEM, triagem rápida de arquivos e links suspeitos',
    detailedExamples: [
      {
        title: 'Triagem Unificada de IOC via API',
        description: 'Integre o endpoint `/api/analyze_observable` ao seu SOAR/n8n para enriquecer IPs e hashes automaticamente antes da análise humana.'
      }
    ],
    hardwareMin: '4 vCPU / 8 GB RAM / Docker Compose',
    hardwareRec: '8 vCPU / 16 GB RAM / NVMe SSD',
    difficulty: 'Médio',
    targetAudience: 'Analistas SOC, Resposta a Incidentes (DFIR) e Threat Hunters',
    subcategories: ['CTI', 'SOAR', 'IOC Enrichment', 'Docker'],
    repoUrl: 'https://github.com/IntelOwlproject/IntelOwl',
    downloadUrl: 'https://github.com/IntelOwlproject/IntelOwl/releases',
    docsUrl: 'https://intelowlproject.github.io/',
    installCommand: 'git clone https://github.com/IntelOwlproject/IntelOwl.git && cd IntelOwl && ./start prod up',
    applicabilityMetrics: { enterpriseReady: 95, researchFocus: 92, personalUse: 70, edgeComputing: 40 },
    estimatedCost: 'Grátis',
    implementationGuide: 'Habilite os analisadores gratuitos (DNS, WHOIS, YARA, Flare, Tor) inicialmente e adicione APIs externas conforme necessidade.'
  },
  {
    id: 'osint-exiftool',
    position: 18,
    name: 'ExifTool',
    focus: 'Ferramenta forense referência mundial para leitura, escrita e análise profunda de metadados em imagens, vídeos, PDFs e documentos Office',
    advantages: [
      { tag: 'Cobertura Universal de Formatos', explanation: 'Lê tags EXIF, IPTC, XMP, GPS, MakerNotes, histórico de software de edição e metadados internos de PDF/DOCX.' },
      { tag: 'Precisão Forense', explanation: 'Padrão ouro usado por jornalistas de verificação, perícia digital e pesquisadores GEOINT.' }
    ],
    examples: 'Verificação de coordenadas GPS e modelo de câmera em mídias públicas, auditoria de documentos antes da publicação',
    detailedExamples: [
      {
        title: 'Extração Completa de Metadados + GPS',
        description: 'Rode `exiftool -a -u -g1 imagem.jpg` para exibir todos os grupos de tags, inclusive campos ocultos ou duplicados.'
      }
    ],
    hardwareMin: 'Qualquer CPU / Perl / Linux, macOS, Windows',
    hardwareRec: '1 vCPU / 256 MB RAM',
    difficulty: 'Muito fácil',
    targetAudience: 'Jornalistas Investigativos, Peritos Forenses, GEOINT e Equipes de Comunicação',
    subcategories: ['Metadados', 'GEOINT', 'Forense', 'CLI'],
    repoUrl: 'https://github.com/exiftool/exiftool',
    downloadUrl: 'https://github.com/exiftool/exiftool/releases',
    docsUrl: 'https://exiftool.org/',
    installCommand: 'sudo apt install libimage-exiftool-perl',
    commands: [
      { title: 'Inspecionar Tudo', description: 'Lista todos os metadados agrupados por categoria', command: 'exiftool -a -u -g1 arquivo.jpg' },
      { title: 'Limpar Metadados', description: 'Remove todos os metadados do arquivo', command: 'exiftool -all= arquivo.jpg' }
    ],
    applicabilityMetrics: { enterpriseReady: 95, researchFocus: 98, personalUse: 100, edgeComputing: 100 },
    estimatedCost: 'Grátis',
    implementationGuide: 'Para remoção forense garantida (inclusive estruturas complexas de PDF/Office), combine o ExifTool com o MAT2.'
  },
  {
    id: 'osint-mat2',
    position: 19,
    name: 'MAT2 (Metadata Anonymisation Toolkit)',
    focus: 'Kit defensivo/OpSec criado para remover irreversivelmente metadados identificadores de documentos, áudios, imagens e vídeos',
    advantages: [
      { tag: 'Sanitização Profunda & Segura', explanation: 'Remove autor, histórico de revisão, coordenadas GPS, impressora e thumbnails embutidos preservando legibilidade.' },
      { tag: 'Modo Inspeção (--show)', explanation: 'Permite auditar exatamente quais dados ocultos um documento vaza antes de enviá-lo.' }
    ],
    examples: 'Proteção de fontes jornalísticas, higienização de relatórios PDF internos antes de envio a clientes',
    detailedExamples: [
      {
        title: 'Auditar e Limpar PDF Corporativo',
        description: 'Execute `mat2 --show relatorio.pdf` para checar rastros de software/usuário e depois `mat2 relatorio.pdf` para gerar versão sanitizada.'
      }
    ],
    hardwareMin: '1 vCPU / 512 MB RAM / Python 3',
    hardwareRec: '2 vCPU / 1 GB RAM',
    difficulty: 'Muito fácil',
    targetAudience: 'Jornalistas, Advogados, OpSec e Equipes Corporativas',
    subcategories: ['OpSec', 'Privacidade', 'Metadados', 'Defensivo'],
    repoUrl: 'https://github.com/jvoisin/mat2',
    downloadUrl: 'https://github.com/jvoisin/mat2/releases',
    docsUrl: 'https://0xacab.org/jvoisin/mat2',
    installCommand: 'sudo apt install mat2',
    commands: [
      { title: 'Inspecionar Vazamentos', description: 'Mostra metadados presentes sem alterar o arquivo', command: 'mat2 --show documento.pdf' },
      { title: 'Anonimizar Arquivo', description: 'Cria cópia limpa sem metadados', command: 'mat2 documento.pdf' }
    ],
    applicabilityMetrics: { enterpriseReady: 90, researchFocus: 90, personalUse: 100, edgeComputing: 95 },
    estimatedCost: 'Grátis',
    implementationGuide: 'Adote `mat2` como etapa obrigatória no fluxo de OpSec antes de publicar documentos ou imagens em ambientes externos.'
  },
  {
    id: 'osint-auto-archiver',
    position: 20,
    name: 'Bellingcat Auto-Archiver',
    focus: 'Ferramenta de preservação digital desenvolvida pela Bellingcat para arquivar automaticamente posts sociais, vídeos e páginas web com hashes forenses',
    advantages: [
      { tag: 'Preservação Multi-Plataforma', explanation: 'Integra yt-dlp, Wayback Machine, capturas de tela completas e armazenamento em S3/Google Drive/local.' },
      { tag: 'Cadeia de Custódia', explanation: 'Calcula hashes criptográficos e timestamps imutáveis para preservar evidências públicas antes que sejam apagadas.' }
    ],
    examples: 'Jornalismo investigativo, documentação de evidências digitais, monitoramento de desinformação',
    detailedExamples: [
      {
        title: 'Arquivamento Automático a partir de Planilha/CSV',
        description: 'Aponte o Auto-Archiver para um CSV ou Google Sheet de URLs públicas para capturar mídia original, metadados e snapshot visual automaticamente.'
      }
    ],
    hardwareMin: '2 vCPU / 2 GB RAM / Python 3.10+ ou Docker',
    hardwareRec: '4 vCPU / 4 GB RAM / Armazenamento S3 ou NAS',
    difficulty: 'Médio',
    targetAudience: 'Jornalistas Investigativos, Pesquisadores de Direitos Humanos e Analistas OSINT',
    subcategories: ['Preservação', 'Bellingcat', 'Verificação', 'Docker'],
    repoUrl: 'https://github.com/bellingcat/auto-archiver',
    downloadUrl: 'https://github.com/bellingcat/auto-archiver/releases',
    docsUrl: 'https://auto-archiver.readthedocs.io/',
    installCommand: 'pip install auto-archiver',
    applicabilityMetrics: { enterpriseReady: 88, researchFocus: 100, personalUse: 85, edgeComputing: 65 },
    estimatedCost: 'Grátis',
    implementationGuide: 'Combine armazenamento local/MinIO S3 + enriquecimento Wayback + módulo de hash para manter um repositório auditável de fontes abertas.'
  },
  {
    id: 'osint-perplexica',
    position: 21,
    name: 'Perplexica',
    focus: 'Motor de busca e síntese investigativa com IA self-hosted (estilo Perplexity) alimentado por SearXNG + LLMs locais sem telemetria',
    advantages: [
      { tag: 'Pesquisa Web + Citações Verificáveis', explanation: 'Cruza múltiplas buscas no SearXNG privado e gera relatórios com links citados linha a linha.' },
      { tag: '100% Privado com Ollama/llama.cpp', explanation: 'Nenhuma consulta investigativa ou resumo é enviado para provedores comerciais.' }
    ],
    examples: 'Pesquisa OSINT assistida por IA, inteligência competitiva, investigação acadêmica e jornalística privada',
    detailedExamples: [
      {
        title: 'Estação de Deep Search Air-Gapped para Termos',
        description: 'Suba Perplexica + SearXNG via Docker apontando para seu servidor Ollama local e realize pesquisas multi-fonte com citações diretas.'
      }
    ],
    hardwareMin: '4 vCPU / 8 GB RAM + API ou GPU para LLM local',
    hardwareRec: '8 vCPU / 16 GB+ RAM / GPU 8–12GB VRAM para Ollama',
    difficulty: 'Fácil',
    targetAudience: 'Pesquisadores OSINT, Analistas de Inteligência e Profissionais de Privacidade',
    subcategories: ['IA OSINT', 'Deep Search', 'SearXNG', 'Self-Hosted'],
    repoUrl: 'https://github.com/ItzCrazyKns/Perplexica',
    downloadUrl: 'https://github.com/ItzCrazyKns/Perplexica/releases',
    docsUrl: 'https://github.com/ItzCrazyKns/Perplexica#readme',
    installCommand: 'git clone https://github.com/ItzCrazyKns/Perplexica.git && cd Perplexica && docker compose up -d',
    applicabilityMetrics: { enterpriseReady: 84, researchFocus: 96, personalUse: 96, edgeComputing: 60 },
    estimatedCost: 'Grátis',
    implementationGuide: 'No `config.toml`, configure a URL interna do Ollama (`http://host.docker.internal:11434`) e mantenha o SearXNG com formato JSON habilitado.'
  },
  {
    id: 'osint-robin',
    position: 22,
    name: 'Robin OSINT',
    focus: 'Ferramenta agêntica de IA para OSINT na Dark Web (.onion via Tor) que refina consultas, varre buscadores Tor e sintetiza relatórios de ameaças',
    advantages: [
      { tag: 'Agente Multi-Estágio via Tor', explanation: 'Refina termos investigativos com LLM, consulta buscadores .onion através do proxy Tor local e filtra resultados relevantes.' },
      { tag: 'Suporte a Modelos Locais (Ollama)', explanation: 'Permite investigar menções a vazamentos ou marca sem enviar termos sensíveis para nuvens externas.' }
    ],
    examples: 'Monitoramento defensivo de menções corporativas em fóruns .onion, pesquisa de Threat Intelligence',
    detailedExamples: [
      {
        title: 'Triagem Passiva de Vazamentos em Rede Tor',
        description: 'Com o serviço Tor local ativo na porta 9050, execute o container do Robin apontado para um modelo Ollama local para gerar um dossiê Markdown resumido.'
      }
    ],
    hardwareMin: '2 vCPU / 4 GB RAM + Daemon Tor + LLM (Ollama ou API)',
    hardwareRec: '4 vCPU / 16 GB RAM + GPU 8GB+ para inferência local',
    difficulty: 'Médio',
    targetAudience: 'Equipes CTI, Monitoramento de Marca e Pesquisadores de Segurança',
    subcategories: ['Dark Web OSINT', 'Tor', 'IA Agêntica', 'CTI'],
    repoUrl: 'https://github.com/apurvsinghgautam/robin',
    downloadUrl: 'https://github.com/apurvsinghgautam/robin/releases',
    docsUrl: 'https://github.com/apurvsinghgautam/robin#readme',
    installCommand: 'docker pull apurvsg/robin:latest',
    commands: [
      { title: 'Executar Web UI', description: 'Sobe painel Streamlit do Robin na porta 8501', command: 'docker run -p 8501:8501 apurvsg/robin:latest ui' }
    ],
    applicabilityMetrics: { enterpriseReady: 78, researchFocus: 95, personalUse: 80, edgeComputing: 55 },
    estimatedCost: 'Grátis',
    implementationGuide: 'Execute o Robin sempre dentro de container/VM isolada com Tor daemon dedicado e nunca baixe ou execute arquivos diretamente de endereços .onion.'
  },
  {
    id: 'osint-searxng',
    position: 23,
    name: 'SearXNG (OSINT Search Engine)',
    focus: 'Metabuscador open-source self-hosted que agrega resultados de +70 mecanismos sem rastreamento, cookies ou bolha de filtro',
    advantages: [
      { tag: 'OpSec de Pesquisa Real', explanation: 'Evita perfilamento pelo Google/Bing durante investigações sensíveis e suporta saída JSON para alimentar scripts OSINT e agentes.' },
      { tag: 'Operadores Avançados (Dorks)', explanation: 'Suporta `site:`, `filetype:`, busca por arquivos, notícias, código e integração direta com Tor/VPN.' }
    ],
    examples: 'Google Dorking privado sem bloqueio/CAPTCHA único, backend de busca para agentes e ferramentas OSINT',
    detailedExamples: [
      {
        title: 'API Privada de Busca para Workflows OSINT',
        description: 'Habilite `json` em `settings.yml` e use o SearXNG como motor de busca para Perplexica, n8n e scripts Python de dorking automatizado.'
      }
    ],
    hardwareMin: '1 vCPU / 512 MB RAM / Docker',
    hardwareRec: '2 vCPU / 2 GB RAM / Redis cache',
    difficulty: 'Fácil',
    targetAudience: 'Analistas OSINT, Engenheiros de IA e Usuários Focados em Privacidade',
    subcategories: ['Metabuscador', 'OpSec', 'Dorking', 'API JSON'],
    repoUrl: 'https://github.com/searxng/searxng',
    downloadUrl: 'https://github.com/searxng/searxng/releases',
    docsUrl: 'https://docs.searxng.org/',
    installCommand: 'docker run -d -p 8080:8080 searxng/searxng:latest',
    applicabilityMetrics: { enterpriseReady: 92, researchFocus: 96, personalUse: 100, edgeComputing: 90 },
    estimatedCost: 'Grátis',
    implementationGuide: 'Ative o formato `json` no `settings.yml` se for conectar o SearXNG a agentes de IA, e configure roteamento via VPN/Tor quando fizer dorking intensivo.'
  },
  {
    id: 'osint-cai',
    position: 24,
    name: 'CAI (Cybersecurity AI)',
    focus: 'Framework open-source de agentes de IA especializado em segurança ofensiva/defensiva, OSINT, reconhecimento e triagem autônoma em sandbox',
    advantages: [
      { tag: 'Agentes Especializados em Cibersegurança', explanation: 'Inclui personas prontas para recon, análise de vulnerabilidades, DFIR e OSINT com guardrails configuráveis.' },
      { tag: 'Agnóstico a Modelos', explanation: 'Compatível com modelos locais via Ollama/vLLM/LiteLLM ou provedores externos com rastreamento de custos.' }
    ],
    examples: 'Laboratórios de Purple Team, automação assistida de recon autorizado, treinamento e CTFs de segurança',
    detailedExamples: [
      {
        title: 'Assistente Agêntico em Lab Isolado',
        description: 'Instale via `pip install cai-framework` dentro de container Kali/Parrot ou sandbox e conecte seu modelo local para auxiliar no cruzamento de achados.'
      }
    ],
    hardwareMin: '2 vCPU / 4 GB RAM / Python 3.10+',
    hardwareRec: '4 vCPU / 8 GB RAM / Sandbox Docker + LLM',
    difficulty: 'Médio-Difícil',
    targetAudience: 'Pentesters, Purple Teams e Pesquisadores de Segurança em IA',
    subcategories: ['IA Agêntica', 'Cybersecurity', 'Purple Team', 'CLI'],
    repoUrl: 'https://github.com/aliasrobotics/cai',
    downloadUrl: 'https://github.com/aliasrobotics/cai/releases',
    docsUrl: 'https://aliasrobotics.github.io/cai/',
    installCommand: 'pip install cai-framework',
    applicabilityMetrics: { enterpriseReady: 80, researchFocus: 95, personalUse: 85, edgeComputing: 65 },
    estimatedCost: 'Grátis',
    implementationGuide: 'Rode exclusivamente em ambientes sandboxed/laboratório com alvos explicitamente autorizados.'
  },
  {
    id: 'osint-bbot',
    position: 25,
    name: 'BBOT (Black Lantern Security)',
    focus: 'Scanner OSINT recursivo event-driven da Black Lantern Security que encadeia subdomínios, cloud buckets, e-mails, portas e tecnologias automaticamente',
    advantages: [
      { tag: 'Pipeline Recursivo Event-Driven', explanation: 'Cada achado (domínio, IP, URL, e-mail, segredo) retroalimenta automaticamente dezenas de módulos sem scripts manuais.' },
      { tag: 'Modo Passivo Sem API Key', explanation: 'Entrega enumeração profunda com `-rf passive` usando fontes abertas e suporta chaves Shodan/SecurityTrails/VirusTotal opcionais.' },
      { tag: 'Nuvem, Segredos & Web Spider', explanation: 'Detecta buckets S3/Azure/GCP abertos, segredos em JS e integra Nmap, Gowitness e Nuclei.' }
    ],
    examples: 'Mapeamento contínuo de superfície de ataque externa, caça de subdomínios passivos e auditoria de exposição Cloud',
    detailedExamples: [
      {
        title: 'Enumeração Recursiva Passiva (Safe OpSec)',
        description: 'Execute `bbot -t dominio.com -f subdomain-enum -rf passive` para descobrir toda a árvore de domínios apenas via fontes passivas.'
      },
      {
        title: 'Auditoria Completa Autorizada (Nuvem + Web + Screenshots)',
        description: 'Combine flags `subdomain-enum cloud-enum web-basic` com módulo `gowitness` em laboratório autorizado.'
      }
    ],
    hardwareMin: '2 GB RAM / 2 vCPU / 5 GB SSD',
    hardwareRec: '8 GB RAM / 4 vCPU / 20 GB NVMe',
    difficulty: 'Fácil',
    targetAudience: 'Analistas OSINT, Bug Bounty Hunters, Red Teams e AppSec',
    audiences: [
      { title: 'Times de Segurança Defensiva & AppSec', description: 'Automação contínua para descobrir ativos esquecidos e buckets abertos antes de invasores.' },
      { title: 'Pentesters & Pesquisadores Autorizados', description: 'Substitui dezenas de scripts bash encadeados por um único motor Python assíncrono.' }
    ],
    subcategories: ['Recursivo', 'Attack Surface', 'Cloud Enum', 'CLI / Docker'],
    repoUrl: 'https://github.com/blacklanternsecurity/bbot',
    downloadUrl: 'https://github.com/blacklanternsecurity/bbot/releases',
    docsUrl: 'https://www.blacklanternsecurity.com/bbot/',
    installCommand: 'pipx install bbot',
    commands: [
      { title: 'Instalar via pipx', description: 'Instalação isolada recomendada', command: 'pipx install bbot' },
      { title: 'Recon Passivo de Subdomínios', description: 'Coleta apenas fontes passivas sem tocar o alvo', command: 'bbot -t exemplo.com -f subdomain-enum -rf passive' },
      { title: 'Executar via Docker', description: 'Container oficial estável da Black Lantern Security', command: 'docker run -it blacklanternsecurity/bbot:stable --help' }
    ],
    supportedStacks: [
      { name: 'Python Asyncio + Event Pipeline', description: 'Centenas de módulos reativos com deduplicação e escopo estrito.' },
      { name: 'Docker + Neo4j / JSON / CSV Export', description: 'Exportação pronta para grafos de ativos e relatórios.' }
    ],
    installationSteps: [
      { title: 'Instalar BBOT com pipx ou Docker', description: 'Use `pipx install bbot` (Python 3.10+) ou rode diretamente via `blacklanternsecurity/bbot:stable`.', command: 'pipx install bbot' }
    ],
    supportedDistros: [{ name: 'Linux / macOS / Kali / Docker', command: 'pipx install bbot' }],
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: false, cli: true },
    metrics: { tokensPerSec: 'Assíncrono alta concorrência', vramUsage: 'Nulo (CPU)', latency: 'Sub-segundo p/ eventos', efficiency: 'Líder em recon recursivo', scores: { 'Automação': 10, 'Passivo/OpSec': 9, 'Modularidade': 10 } },
    applicabilityMetrics: { enterpriseReady: 94, researchFocus: 96, personalUse: 92, edgeComputing: 75 },
    estimatedCost: 'Grátis',
    implementationGuide: 'Comece sempre com `-rf passive` para inventário silencioso e habilite flags ativas apenas com autorização formal e escopo travado (`-w` / `--blacklist`).'
  },
  {
    id: 'osint-maltego',
    position: 26,
    name: 'Maltego (Community Edition & TRX)',
    focus: 'Plataforma clássica de OSINT gráfico e análise de vínculos (Link Analysis) para correlacionar pessoas, domínios, empresas, IPs e redes via Transforms',
    advantages: [
      { tag: 'Grafos Interativos de Vínculos', explanation: 'Visualiza relações complexas entre entidades (pessoas, domínios, telefones, hashes, ASNs) em até 10.000 nós por grafo na CE.' },
      { tag: 'Transform Hub & Python `maltego-trx`', explanation: 'Conecta Shodan, VirusTotal, HaveIBeenPwned e permite escrever Transforms personalizados em Python 3 open-source.' },
      { tag: 'Padrão de Jornalismo Investigativo & CTI', explanation: 'Ferramenta referência mundial para investigações corporativas, fraude, atribuição e inteligência cibernética.' }
    ],
    examples: 'Investigação de infraestrutura de phishing, due diligence corporativa e mapeamento visual de relacionamentos OSINT',
    detailedExamples: [
      {
        title: 'Mapeamento Visual de Infraestrutura & Domínios',
        description: 'Arraste uma entidade `Domain` para o grafo do Maltego CE, execute Transforms de DNS/WHOIS/MX e identifique servidores compartilhados.'
      },
      {
        title: 'Transforms Customizados em Python (`maltego-trx`)',
        description: 'Crie servidores locais de Transform em Python usando `MaltegoTech/maltego-trx` para consultar suas próprias APIs ou bases OSINT internas.'
      }
    ],
    hardwareMin: '4 GB RAM / 2 vCPU / 4 GB SSD',
    hardwareRec: '8–16 GB RAM / 4 vCPU / 10 GB SSD',
    difficulty: 'Fácil',
    targetAudience: 'Analistas CTI, Jornalistas Investigativos, Peritos Forenses e SOC',
    audiences: [
      { title: 'Analistas CTI & Investigadores', description: 'Transforma listas textuais em grafos visuais fáceis de auditar e apresentar.' },
      { title: 'Desenvolvedores de Transforms Python', description: 'Biblioteca oficial open-source `maltego-trx` estende o desktop sem custos.' }
    ],
    subcategories: ['Link Analysis', 'Grafos Visuais', 'Transforms Python', 'CTI / SOCMINT'],
    repoUrl: 'https://github.com/MaltegoTech/maltego-trx',
    downloadUrl: 'https://www.maltego.com/downloads/',
    docsUrl: 'https://docs.maltego.com/',
    installCommand: 'sudo apt update && sudo apt install -y maltego',
    commands: [
      { title: 'Instalar no Kali / Debian', description: 'Instala cliente desktop Maltego CE via APT', command: 'sudo apt update && sudo apt install -y maltego' },
      { title: 'SDK Transforms Python (TRX)', description: 'Biblioteca oficial para criar Transforms locais customizados', command: 'pip install maltego-trx' }
    ],
    supportedStacks: [
      { name: 'Maltego Desktop CE (Java/Cross-Platform)', description: 'Plano gratuito Basic com Maltego ID (até 10.000 entidades/grafo).' },
      { name: 'Maltego TRX (Python 3 Open-Source)', description: 'Framework oficial MIT para hospedar Transforms locais ou remotos.' }
    ],
    installationSteps: [
      { title: 'Baixar Maltego Desktop & Criar Maltego ID', description: 'Baixe o pacote Windows/macOS/Linux em `maltego.com/downloads` (ou via `apt install maltego` no Kali) e registre seu Maltego ID gratuito.' },
      { title: 'Opcional: Instalar `maltego-trx`', description: 'Use `pip install maltego-trx` para desenvolver Transforms Python conectando fontes locais.', command: 'pip install maltego-trx' }
    ],
    supportedDistros: [{ name: 'Windows / macOS / Linux / Kali Linux', command: 'sudo apt install maltego' }],
    deployMethods: { dragNDrop: true, autoDeploy: false, ftp: false, upload: true, cli: false },
    metrics: { tokensPerSec: 'Grafos até 10k nós (CE)', vramUsage: 'Nulo (Java Desktop)', latency: 'Instantâneo local', efficiency: 'Referência em Link Analysis', scores: { 'Visualização': 10, 'Ecossistema': 10, 'Investigação': 10 } },
    applicabilityMetrics: { enterpriseReady: 98, researchFocus: 95, personalUse: 92, edgeComputing: 50 },
    estimatedCost: 'Freemium',
    implementationGuide: 'A Community Edition (Basic Plan) é gratuita para começar com limite de 24 resultados por Transform; combine com `maltego-trx` local para contornar limites usando suas próprias fontes.'
  },
  {
    id: 'osint-artex',
    position: 27,
    name: 'ARTEX (Audited Multi-Agent Recon)',
    focus: 'Framework multi-agente autônomo open-source (AGPL-3.0, edição auditada FailSafe) para decomposição de objetivos, mapeamento em grafo de ativos e recon autorizado via LLM',
    advantages: [
      { tag: 'Arquitetura Planner-Worker + Grafo de Ativos', explanation: 'Um agente planejador divide objetivos em tarefas paralelas para workers que orquestram `nmap`, `httpx`, `nuclei`, `ffuf` e Playwright.' },
      { tag: 'Console Web Next.js + Backend Go', explanation: 'Visualiza árvore de exploração em tempo real vinculando cada descoberta a evidências HTTP concretas armazenadas em PostgreSQL.' },
      { tag: 'Edição Auditada Build-From-Source', explanation: 'O fork `failsafe-security/artex` compila tudo direto do código auditado sem imagens Docker pré-construídas não confiáveis, suportando LLMs locais (Ollama).' }
    ],
    examples: 'Laboratórios isolados de validação automatizada de superfície exposta, Purple Team e pesquisa de segurança agêntica',
    detailedExamples: [
      {
        title: 'Build Auditado a Partir da Fonte (`failsafe-security/artex`)',
        description: 'Clone o fork auditado da FailSafe Security, configure chaves de LLM local (Ollama) ou API e suba a stack Go + Next.js + PostgreSQL apenas em ambiente de laboratório.'
      }
    ],
    hardwareMin: '8 GB RAM / 4 vCPU / 20 GB SSD',
    hardwareRec: '16 GB RAM / 8 vCPU / 40 GB NVMe + LLM dedicado',
    difficulty: 'Difícil',
    targetAudience: 'Pesquisadores Purple/Red Team, AppSec e Engenheiros de Segurança em IA',
    audiences: [
      { title: 'Times de Segurança & Lab Autorizado', description: 'Automação multi-agente de recon e validação restrita estritamente a escopos com autorização formal.' },
      { title: 'Pesquisadores de Segurança Agêntica', description: 'Estuda padrões planner/worker, grafos de exploração e detecção defensiva.' }
    ],
    subcategories: ['IA Agêntica', 'Multi-Agent Recon', 'Grafo de Ativos', 'Go + Next.js'],
    repoUrl: 'https://github.com/failsafe-security/artex',
    downloadUrl: 'https://github.com/failsafe-security/artex/releases',
    docsUrl: 'https://artex.sh/',
    installCommand: 'git clone https://github.com/failsafe-security/artex.git',
    commands: [
      { title: 'Clonar Edição Auditada', description: 'Baixa código-fonte auditado AGPL-3.0 sem imagens opacas', command: 'git clone https://github.com/failsafe-security/artex.git' }
    ],
    supportedStacks: [
      { name: 'Go Backend + Next.js Console + PostgreSQL', description: 'Orquestração concorrente de workers com registro em grafo de evidências.' },
      { name: 'Ollama / OpenAI-compat + Nmap / Nuclei / Playwright', description: 'Integra ferramentas clássicas de recon controladas por planejamento LLM.' }
    ],
    installationSteps: [
      { title: 'Auditar & Compilar da Fonte em VM Isolada', description: 'Como o repositório original (`Autumn-27`) foi encerrado, utilize sempre distribuições auditadas build-from-source (`failsafe-security/artex`) dentro de sandbox isolada.', command: 'git clone https://github.com/failsafe-security/artex.git' }
    ],
    supportedDistros: [{ name: 'Linux Docker / VM Isolada (Lab)', command: 'git clone https://github.com/failsafe-security/artex.git' }],
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: false, cli: true },
    metrics: { tokensPerSec: 'Multi-worker paralelo', vramUsage: 'Conforme LLM/Ollama acoplado', latency: 'Assíncrono em grafo', efficiency: 'Automação end-to-end em lab', scores: { 'Multi-Agent': 10, 'Grafo Evidências': 9, 'Exige Sandbox': 10 } },
    applicabilityMetrics: { enterpriseReady: 76, researchFocus: 96, personalUse: 70, edgeComputing: 40 },
    estimatedCost: 'Grátis',
    implementationGuide: 'AVISO OPSEC & ESCOPO: O upstream original foi descontinuado; use exclusivamente forks auditados compilados da fonte (`failsafe-security/artex`) e apenas contra alvos próprios ou sob contrato explícito de pentest.'
  },
  {
    id: 'osint-sn0int',
    position: 28,
    name: 'sn0int',
    focus: 'Framework OSINT semi-automático e gerenciador de módulos em Rust com sandbox estrita Lua e banco SQLite para correlação contínua de entidades',
    advantages: [
      { tag: 'Sandbox Segura em Rust', explanation: 'Cada módulo OSINT roda isolado sem privilégios desnecessários, reduzindo risco ao processar dados externos.' },
      { tag: 'Banco Local & Pivoteamento Contínuo', explanation: 'Armazena domínios, subdomínios, IPs, e-mails e brechas em workspace local para acompanhar mudanças ao longo do tempo.' }
    ],
    examples: 'Base local versionada de recon passivo, orquestração modular de fontes OSINT em laboratório',
    detailedExamples: [
      { title: 'Workspace OSINT Sandboxed', description: 'Crie um workspace `sn0int`, adicione um domínio inicial e execute módulos do registry oficial para expandir infraestrutura.' }
    ],
    hardwareMin: '1 GB RAM / 1 vCPU / 2 GB SSD',
    hardwareRec: '4 GB RAM / 2 vCPU / 10 GB SSD',
    difficulty: 'Médio',
    targetAudience: 'Analistas OSINT, Pesquisadores de Segurança e Usuários Linux/Rust',
    audiences: [
      { title: 'Investigadores Focados em OpSec & Isolamento', description: 'Executa scripts comunitários em sandbox Lua controlada pelo núcleo Rust.' }
    ],
    subcategories: ['Framework Rust', 'Sandbox Lua', 'Correlação SQLite'],
    repoUrl: 'https://github.com/kpcyrd/sn0int',
    downloadUrl: 'https://github.com/kpcyrd/sn0int/releases',
    docsUrl: 'https://sn0int.readthedocs.io/',
    installCommand: 'cargo install sn0int',
    commands: [
      { title: 'Instalar via Cargo', description: 'Compila e instala sn0int via Rust toolchain', command: 'cargo install sn0int' },
      { title: 'Rodar via Docker', description: 'Executa workspace sn0int em container isolado', command: 'docker run --rm -it ghcr.io/kpcyrd/sn0int' }
    ],
    supportedStacks: [
      { name: 'Rust Core + Sandbox Seccomp/Lua', description: 'Execução isolada de módulos OSINT da comunidade.' },
      { name: 'SQLite Graph Store', description: 'Persistência local de entidades e relacionamentos.' }
    ],
    installationSteps: [
      { title: 'Instalar Pacote ou Container', description: 'Instale via `apt install sn0int` (Debian/Arch/Kali), `cargo install sn0int` ou Docker.' }
    ],
    supportedDistros: [{ name: 'Debian / Arch / Kali / macOS / Docker', command: 'cargo install sn0int' }],
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: false, cli: true },
    metrics: { tokensPerSec: 'Binário nativo Rust', vramUsage: 'Nulo', latency: 'Baixa', efficiency: 'Isolamento exemplar', scores: { 'Segurança Sandbox': 10, 'Pivoteamento': 9, 'Automação': 9 } },
    applicabilityMetrics: { enterpriseReady: 84, researchFocus: 95, personalUse: 92, edgeComputing: 90 },
    estimatedCost: 'Grátis',
    implementationGuide: 'Atualize os módulos públicos com `sn0int pkg quickstart` e rode consultas sensíveis sempre atrás de Tor/VPN.'
  },
  {
    id: 'osint-trufflehog',
    position: 29,
    name: 'TruffleHog',
    focus: 'Motor OSINT de descoberta e validação ativa de credenciais, chaves de API e segredos vazados em Git, S3, Docker, GCS e organizações públicas',
    advantages: [
      { tag: 'Verificação Ativa de Chaves Vivas', explanation: 'Além de encontrar padrões, valida de forma não-destrutiva se um token AWS, GitHub, Stripe ou GCP encontrado ainda está ativo.' },
      { tag: '800+ Detectores & Histórico Completo', explanation: 'Inspeciona todo o histórico de commits Git, imagens Docker, buckets S3 e workspaces Postman.' }
    ],
    examples: 'Auditoria OSINT de exposição de chaves em repositórios públicos da empresa, validação pós-incidente',
    detailedExamples: [
      { title: 'Varredura de Organização GitHub por Segredos Ativos', description: 'Execute `trufflehog github --org=minha-org --only-verified` para listar apenas tokens confirmadamente ativos.' }
    ],
    hardwareMin: '2 GB RAM / 2 vCPU / 4 GB SSD',
    hardwareRec: '8 GB RAM / 4 vCPU / 20 GB NVMe',
    difficulty: 'Fácil',
    targetAudience: 'AppSec, Threat Intel, Blue/Purple Teams e Auditores OSINT',
    audiences: [
      { title: 'Times de Segurança Corporativa & AppSec', description: 'Descobre vazamentos públicos em GitHub/Docker antes que atacantes explorem.' }
    ],
    subcategories: ['Secret Scanning', 'Git OSINT', 'Validação Ativa', 'Go CLI'],
    repoUrl: 'https://github.com/trufflesecurity/trufflehog',
    downloadUrl: 'https://github.com/trufflesecurity/trufflehog/releases',
    docsUrl: 'https://github.com/trufflesecurity/trufflehog#readme',
    installCommand: 'brew install trufflehog',
    commands: [
      { title: 'Auditar Repositório Git', description: 'Busca segredos verificados em todo histórico de commits', command: 'trufflehog git https://github.com/org/repo.git --only-verified' },
      { title: 'Rodar via Docker', description: 'Container oficial TruffleSecurity', command: 'docker run --rm -it trufflesecurity/trufflehog:latest github --org=sua-org' }
    ],
    supportedStacks: [
      { name: 'Go Engine + 800+ Credential Detectors', description: 'Alta velocidade em múltiplos workers paralelos.' },
      { name: 'Git / S3 / Docker / Filesystem Scanners', description: 'Cobertura completa de artefatos públicos e locais.' }
    ],
    installationSteps: [
      { title: 'Instalar Binário ou Docker', description: 'Baixe o binário em Releases, use `brew install trufflehog` ou rode a imagem Docker oficial.' }
    ],
    supportedDistros: [{ name: 'Linux / macOS / Windows / Docker', command: 'docker pull trufflesecurity/trufflehog:latest' }],
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: false, cli: true },
    metrics: { tokensPerSec: 'Milhares de commits/s', vramUsage: 'Nulo', latency: 'Instantâneo local', efficiency: 'Baixíssimo falso positivo com --only-verified', scores: { 'Precisão': 10, 'Cobertura Git': 10, 'CI/CD & OSINT': 10 } },
    applicabilityMetrics: { enterpriseReady: 98, researchFocus: 92, personalUse: 90, edgeComputing: 80 },
    estimatedCost: 'Grátis',
    implementationGuide: 'Use `--no-verification` se precisar de auditoria 100% offline sem requisições de verificação para provedores externos.'
  },
  {
    id: 'osint-gitleaks',
    position: 30,
    name: 'Gitleaks',
    focus: 'Scanner ultraleve 100% offline baseado em Regex e entropia de Shannon para detectar senhas, tokens e chaves hardcoded em históricos Git',
    advantages: [
      { tag: 'Zero Chamadas Externas (100% Offline)', explanation: 'Ideal para auditorias air-gapped e pipelines onde nenhum metadado pode sair da máquina.' },
      { tag: 'Regras TOML Customizáveis', explanation: 'Permite escrever assinaturas específicas da empresa para identificar padrões internos de segredos.' }
    ],
    examples: 'Auditoria offline de repositórios clonados em investigação OSINT, prevenção em pre-commit e CI/CD',
    detailedExamples: [
      { title: 'Auditoria Completa de Histórico Git Offline', description: 'Rode `gitleaks git -v ./repo-clonado` e exporte achados em SARIF/JSON.' }
    ],
    hardwareMin: '512 MB RAM / 1 vCPU / 1 GB SSD',
    hardwareRec: '2 GB RAM / 2 vCPU / 5 GB SSD',
    difficulty: 'Muito fácil',
    targetAudience: 'Devs, Analistas OSINT, DevSecOps e Equipes de Resposta a Incidentes',
    audiences: [
      { title: 'Equipes Air-Gapped & DevSecOps', description: 'Execução instantânea sem dependências de rede.' }
    ],
    subcategories: ['Secret Scanning', 'Offline-First', 'Entropia', 'SAST/Git'],
    repoUrl: 'https://github.com/gitleaks/gitleaks',
    downloadUrl: 'https://github.com/gitleaks/gitleaks/releases',
    docsUrl: 'https://github.com/gitleaks/gitleaks#readme',
    installCommand: 'brew install gitleaks',
    commands: [
      { title: 'Escanear Repositório Local', description: 'Analisa histórico Git e gera relatório JSON', command: 'gitleaks git -v --report-path leaks.json .' }
    ],
    supportedStacks: [
      { name: 'Go Static Binary + Regex/Entropy Engine', description: 'Zero runtime externo e exportação SARIF/JSON/CSV.' }
    ],
    installationSteps: [
      { title: 'Baixar Release ou Instalar via Gerenciador', description: 'Disponível via Homebrew, Docker (`zricethezav/gitleaks`) ou binário estático.' }
    ],
    supportedDistros: [{ name: 'Linux / macOS / Windows / Docker', command: 'docker pull zricethezav/gitleaks:latest' }],
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: false, cli: true },
    metrics: { tokensPerSec: 'Binário Go instantâneo', vramUsage: 'Nulo', latency: 'Sub-segundo', efficiency: 'Mínimo overhead', scores: { 'Offline': 10, 'Velocidade': 10, 'Customização': 9 } },
    applicabilityMetrics: { enterpriseReady: 98, researchFocus: 90, personalUse: 96, edgeComputing: 95 },
    estimatedCost: 'Grátis',
    implementationGuide: 'Combine Gitleaks (triagem rápida offline) com TruffleHog para validar quais achados representam chaves ainda ativas.'
  },
  {
    id: 'osint-cloud-enum',
    position: 31,
    name: 'cloud_enum',
    focus: 'Ferramenta OSINT multi-cloud em Python para descobrir buckets AWS S3, Azure Blobs/Databases e recursos GCP/Firebase publicamente expostos por palavras-chave',
    advantages: [
      { tag: 'Cobertura AWS, Azure e GCP', explanation: 'Verifica simultaneamente endpoints públicos dos três maiores provedores sem exigir credenciais de nuvem.' },
      { tag: 'Permutações Inteligentes por Keyword', explanation: 'Gera variações corporativas (`empresa-dev`, `empresa-backup`) a partir de uma lista enxuta.' }
    ],
    examples: 'Auditoria OSINT de buckets S3 ou Firebase abertos em avaliação de superfície de ataque externa',
    detailedExamples: [
      { title: 'Descoberta Multi-Cloud Passiva', description: 'Execute `python3 cloud_enum.py -k nomeempresa` com lista de mutações para identificar storages públicos.' }
    ],
    hardwareMin: '1 GB RAM / 1 vCPU / 1 GB SSD',
    hardwareRec: '2 GB RAM / 2 vCPU / 2 GB SSD',
    difficulty: 'Fácil',
    targetAudience: 'Cloud Security, Red/Purple Teams e Analistas OSINT',
    audiences: [
      { title: 'Arquitetos Cloud & AppSec', description: 'Valida exposição acidental de buckets de staging, logs e backups.' }
    ],
    subcategories: ['Cloud OSINT', 'AWS S3', 'Azure / GCP', 'Python'],
    repoUrl: 'https://github.com/initstring/cloud_enum',
    downloadUrl: 'https://github.com/initstring/cloud_enum/releases',
    docsUrl: 'https://github.com/initstring/cloud_enum#readme',
    installCommand: 'git clone https://github.com/initstring/cloud_enum.git && pip install -r cloud_enum/requirements.txt',
    commands: [
      { title: 'Executar Enumeração Multi-Cloud', description: 'Testa buckets AWS/Azure/GCP a partir de keyword', command: 'python3 cloud_enum.py -k empresa-alvo -t 10' }
    ],
    supportedStacks: [
      { name: 'Python 3 + Multi-Thread HTTP/DNS Checks', description: 'Testa S3, Azure Blobs/Tables/VMs e GCP Storage/AppSpot.' }
    ],
    installationSteps: [
      { title: 'Clonar & Instalar Requisitos', description: 'Clone `initstring/cloud_enum` e instale `requirements.txt` em virtualenv.' }
    ],
    supportedDistros: [{ name: 'Linux / macOS / Kali Linux', command: 'git clone https://github.com/initstring/cloud_enum.git' }],
    deployMethods: { dragNDrop: false, autoDeploy: false, ftp: false, upload: false, cli: true },
    metrics: { tokensPerSec: 'Multi-thread configurável', vramUsage: 'Nulo', latency: 'Baixa', efficiency: 'Direto ao ponto em Multi-Cloud', scores: { 'Cloud Coverage': 10, 'Simplicidade': 9, 'Zero API Key': 10 } },
    applicabilityMetrics: { enterpriseReady: 90, researchFocus: 94, personalUse: 88, edgeComputing: 80 },
    estimatedCost: 'Grátis',
    implementationGuide: 'Limite a quantidade de threads (`-t`) e use apenas para inventário autorizado de ativos cloud da organização.'
  },
  {
    id: 'osint-httpx',
    position: 32,
    name: 'httpx (ProjectDiscovery)',
    focus: 'Toolkit HTTP ultrarrápido em Go para sondagem em massa de hosts vivos, extração de títulos, certificados TLS, tecnologias (Wappalyzer) e status codes',
    advantages: [
      { tag: 'Pipeline UNIX de Altíssima Vazão', explanation: 'Recebe milhares de subdomínios via pipe do Subfinder/Amass/dnsx e retorna apenas serviços HTTP/HTTPS responsivos.' },
      { tag: 'Telemetria Rica em JSON', explanation: 'Captura status code, hash de body, ASN, CDN, favicon hash (para pivotar no Shodan) e stack tecnológica.' }
    ],
    examples: 'Validação de superfície web viva em laboratório, triagem de subdomínios e detecção de stacks expostas',
    detailedExamples: [
      { title: 'Pipeline Subfinder + httpx com Tech Detect', description: 'Encadeie `subfinder -d alvo.lab -silent | httpx -title -tech-detect -status-code -json -o vivos.json`.' }
    ],
    hardwareMin: '1 GB RAM / 2 vCPU / 2 GB SSD',
    hardwareRec: '4 GB RAM / 4 vCPU / 10 GB SSD',
    difficulty: 'Fácil',
    targetAudience: 'Pentesters, Bug Bounty Hunters, AppSec e Engenheiros de Recon',
    audiences: [
      { title: 'Operadores de Pipelines Recon', description: 'Peça central que conecta enumeração DNS ao crawling e validação.' }
    ],
    subcategories: ['HTTP Probing', 'Fingerprinting', 'ProjectDiscovery', 'Go CLI'],
    repoUrl: 'https://github.com/projectdiscovery/httpx',
    downloadUrl: 'https://github.com/projectdiscovery/httpx/releases',
    docsUrl: 'https://docs.projectdiscovery.io/tools/httpx/overview',
    installCommand: 'go install -v github.com/projectdiscovery/httpx/cmd/httpx@latest',
    commands: [
      { title: 'Instalar via Go', description: 'Compila o binário Go oficial do ProjectDiscovery', command: 'go install -v github.com/projectdiscovery/httpx/cmd/httpx@latest' },
      { title: 'Sondar Lista com Tech Detect', description: 'Detecta títulos, tecnologias, CDN e status HTTP', command: 'cat hosts.txt | httpx -sc -title -td -cdn' }
    ],
    supportedStacks: [
      { name: 'Go RetryableHTTP + TLS Grabber + Wappalyzer', description: 'Lida com WAFs, fallbacks HTTP/HTTPS e múltiplas portas.' }
    ],
    installationSteps: [
      { title: 'Instalar via Go, Brew ou `pdtm`', description: 'Instale via `go install` ou usando o gerenciador oficial `pdtm -i httpx`.' }
    ],
    supportedDistros: [{ name: 'Linux / macOS / Windows / Kali / Docker', command: 'go install -v github.com/projectdiscovery/httpx/cmd/httpx@latest' }],
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: false, cli: true },
    metrics: { tokensPerSec: 'Milhares de probes/s', vramUsage: 'Nulo', latency: 'Ultrabaixa', efficiency: 'Padrão ouro em HTTP probing', scores: { 'Velocidade': 10, 'Pipeline UNIX': 10, 'Fingerprinting': 9 } },
    applicabilityMetrics: { enterpriseReady: 96, researchFocus: 96, personalUse: 92, edgeComputing: 90 },
    estimatedCost: 'Grátis',
    implementationGuide: 'Controle taxa com `-rl` (rate-limit) em laboratórios pequenos e combine `-favicon` para correlacionar infraestruturas no Shodan/Censys.'
  },
  {
    id: 'osint-katana',
    position: 33,
    name: 'Katana (ProjectDiscovery)',
    focus: 'Crawler e spider web de nova geração em Go com suporte a parsing estático ultrarrápido e renderização Headless Chrome para SPAs e rotas JS',
    advantages: [
      { tag: 'Crawling Híbrido (Standard + Headless)', explanation: 'Extrai endpoints de HTML tradicional e também executa JavaScript real via Chrome Headless para descobrir rotas em React/Vue/Next.' },
      { tag: 'Extração Automática de JS & Formulários', explanation: 'Encontra endpoints ocultos em bundles `.js`, mapas de site e formulários de entrada.' }
    ],
    examples: 'Mapeamento profundo de endpoints em aplicações web SPA durante testes em laboratório autorizado',
    detailedExamples: [
      { title: 'Spider com Parsing de JavaScript (-jc)', description: 'Rode `katana -u https://lab.local -jc -d 3 -o endpoints.txt` para mapear rotas de API em bundles JS.' }
    ],
    hardwareMin: '2 GB RAM / 2 vCPU / 4 GB SSD',
    hardwareRec: '4–8 GB RAM / 4 vCPU / 10 GB SSD (para modo -headless)',
    difficulty: 'Fácil',
    targetAudience: 'AppSec, Pentesters Web e Pesquisadores de Bug Bounty',
    audiences: [
      { title: 'Auditores de SPAs & APIs Web', description: 'Descobre rotas dinâmicas escondidas que crawlers tradicionais ignoram.' }
    ],
    subcategories: ['Web Crawler', 'JS Parsing', 'Headless', 'ProjectDiscovery'],
    repoUrl: 'https://github.com/projectdiscovery/katana',
    downloadUrl: 'https://github.com/projectdiscovery/katana/releases',
    docsUrl: 'https://docs.projectdiscovery.io/tools/katana/overview',
    installCommand: 'go install github.com/projectdiscovery/katana/cmd/katana@latest',
    commands: [
      { title: 'Instalar Katana', description: 'Instala última versão via Go', command: 'go install github.com/projectdiscovery/katana/cmd/katana@latest' },
      { title: 'Crawl com Extração JS', description: 'Rastreia aplicação até profundidade 3 analisando scripts', command: 'katana -u https://lab.local -jc -d 3' }
    ],
    supportedStacks: [
      { name: 'Go Fast HTTP + Chrome Headless (Rod)', description: 'Alterna entre modo estático rápido e navegador real.' }
    ],
    installationSteps: [
      { title: 'Instalar via Go ou Docker', description: 'Instale via `go install` ou `docker pull projectdiscovery/katana:latest`.' }
    ],
    supportedDistros: [{ name: 'Linux / macOS / Kali / Docker', command: 'go install github.com/projectdiscovery/katana/cmd/katana@latest' }],
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: false, cli: true },
    metrics: { tokensPerSec: 'Altíssima concorrência Go', vramUsage: 'Nulo', latency: 'Baixa', efficiency: 'Líder em spidering moderno', scores: { 'JS Discovery': 10, 'Velocidade': 10, 'Escopo Seguro': 9 } },
    applicabilityMetrics: { enterpriseReady: 94, researchFocus: 96, personalUse: 90, edgeComputing: 75 },
    estimatedCost: 'Grátis',
    implementationGuide: 'Restrinja sempre o escopo com `-fs dn` (mesmo domínio) para evitar que o crawler saia para links externos durante testes de laboratório.'
  },
  {
    id: 'osint-dnsx',
    position: 34,
    name: 'dnsx (ProjectDiscovery)',
    focus: 'Toolkit DNS multifuncional em Go para resolução em massa de subdomínios, consulta de registros (A, AAAA, CNAME, MX, TXT, PTR) e filtragem de wildcards',
    advantages: [
      { tag: 'Anti-Wildcard Automático', explanation: 'Identifica e descarta domínios coringa falsos que poluem relatórios de enumeração.' },
      { tag: 'Consultas TXT/SPF/DMARC & PTR Reverso', explanation: 'Extrai blocos IP, provedores terceiros (TXT) e registros reversos em pipelines UNIX.' }
    ],
    examples: 'Validação de milhares de subdomínios gerados por fontes passivas, auditoria DNS/SPF/DKIM corporativa',
    detailedExamples: [
      { title: 'Resolução & Extração de Registros CNAME/A', description: 'Execute `subfinder -d alvo.lab -silent | dnsx -a -cname -resp -silent` para validar apontamentos reais.' }
    ],
    hardwareMin: '512 MB RAM / 1 vCPU / 1 GB SSD',
    hardwareRec: '2 GB RAM / 2 vCPU / 4 GB SSD',
    difficulty: 'Fácil',
    targetAudience: 'Analistas de Infraestrutura, Blue/Red Teams e AppSec',
    audiences: [
      { title: 'Times de DNS & Superfície Exposta', description: 'Valida registros reais e identifica CNAMEs apontando para serviços desativados.' }
    ],
    subcategories: ['DNS Toolkit', 'Anti-Wildcard', 'ProjectDiscovery', 'Go CLI'],
    repoUrl: 'https://github.com/projectdiscovery/dnsx',
    downloadUrl: 'https://github.com/projectdiscovery/dnsx/releases',
    docsUrl: 'https://docs.projectdiscovery.io/tools/dnsx/overview',
    installCommand: 'go install -v github.com/projectdiscovery/dnsx/cmd/dnsx@latest',
    commands: [
      { title: 'Resolver Lista com Wildcard Filter', description: 'Resolve apenas hosts válidos filtrando wildcards', command: 'cat subs.txt | dnsx -a -cname -resp' }
    ],
    supportedStacks: [
      { name: 'Go Mass DNS Resolver + Retries', description: 'Suporta resolvers customizados (`-r`) e saída JSON.' }
    ],
    installationSteps: [
      { title: 'Instalar via Go, Brew ou APT', description: 'Disponível no Kali (`apt install dnsx`), Homebrew ou `go install`.' }
    ],
    supportedDistros: [{ name: 'Linux / macOS / Kali / Docker', command: 'go install -v github.com/projectdiscovery/dnsx/cmd/dnsx@latest' }],
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: false, cli: true },
    metrics: { tokensPerSec: 'Dezenas de milhares DNS/s', vramUsage: 'Nulo', latency: 'Ultrabaixa', efficiency: 'Essencial antes de httpx', scores: { 'Velocidade DNS': 10, 'Precisão Wildcard': 10, 'Pipeline': 10 } },
    applicabilityMetrics: { enterpriseReady: 96, researchFocus: 95, personalUse: 92, edgeComputing: 95 },
    estimatedCost: 'Grátis',
    implementationGuide: 'Sempre passe a saída do Subfinder/Amass pelo `dnsx` antes de rodar `httpx` ou scanners para trabalhar apenas com IPs/hosts válidos.'
  },
  {
    id: 'osint-ffuf',
    position: 35,
    name: 'ffuf (Fuzz Faster U Fool)',
    focus: 'Fuzzer web de altíssima velocidade em Go para descoberta de rotas ocultas, arquivos de backup, virtual hosts (vhosts) e parâmetros em laboratórios autorizados',
    advantages: [
      { tag: 'Auto-Calibração Anti-Ruído (`-ac`)', explanation: 'Detecta automaticamente páginas de erro customizadas (soft-404) evitando milhares de falsos positivos.' },
      { tag: 'Multi-Uso: Diretórios, VHosts & Parâmetros', explanation: 'Substitui a palavra-chave `FUZZ` na URL, headers (`Host: FUZZ.lab`) ou corpo HTTP.' }
    ],
    examples: 'Mapeamento de rotas de API não documentadas e virtual hosts internos em ambiente de testes/pentest autorizado',
    detailedExamples: [
      { title: 'Descoberta de Diretórios com Auto-Calibração', description: 'Rode `ffuf -u https://lab.local/FUZZ -w wordlist.txt -ac -mc 200,301,302,403` em servidor de laboratório.' }
    ],
    hardwareMin: '1 GB RAM / 2 vCPU / 2 GB SSD',
    hardwareRec: '4 GB RAM / 4 vCPU / 5 GB SSD',
    difficulty: 'Fácil',
    targetAudience: 'Pentesters, AppSec, Bug Bounty Hunters e Estudantes de CTF',
    audiences: [
      { title: 'Laboratórios de Pentest & AppSec', description: 'Ferramenta padrão mundial para enumerar superfície web oculta em ambientes autorizados.' }
    ],
    subcategories: ['Web Fuzzing', 'VHost Discovery', 'Content Discovery', 'Go CLI'],
    repoUrl: 'https://github.com/ffuf/ffuf',
    downloadUrl: 'https://github.com/ffuf/ffuf/releases',
    docsUrl: 'https://github.com/ffuf/ffuf/wiki',
    installCommand: 'go install github.com/ffuf/ffuf/v2@latest',
    commands: [
      { title: 'Fuzzing de Rotas com Auto-Calibração', description: 'Descobre diretórios filtrando respostas repetitivas', command: 'ffuf -u https://lab.local/FUZZ -w SecLists/Discovery/Web-Content/common.txt -ac' }
    ],
    supportedStacks: [
      { name: 'Go Fast HTTP Fuzzer + JSON/HTML Output', description: 'Suporta proxies HTTP (Burp/Caido), replay e filtros avançados.' }
    ],
    installationSteps: [
      { title: 'Instalar via Go ou APT (Kali)', description: 'Instale via `sudo apt install ffuf` no Kali/Debian ou `go install github.com/ffuf/ffuf/v2@latest`.' }
    ],
    supportedDistros: [{ name: 'Linux / macOS / Windows / Kali Linux', command: 'sudo apt install ffuf' }],
    deployMethods: { dragNDrop: false, autoDeploy: false, ftp: false, upload: false, cli: true },
    metrics: { tokensPerSec: 'Altíssima taxa req/s Go', vramUsage: 'Nulo', latency: 'Ultrabaixa', efficiency: 'Líder em content discovery', scores: { 'Velocidade': 10, 'Auto-Calibração': 10, 'Flexibilidade': 10 } },
    applicabilityMetrics: { enterpriseReady: 92, researchFocus: 95, personalUse: 94, edgeComputing: 90 },
    estimatedCost: 'Grátis',
    implementationGuide: 'ATENÇÃO: O `ffuf` gera tráfego ativo intenso. Use exclusivamente em laboratórios próprios ou alvos com autorização explícita e limite `-rate` quando necessário.'
  },
  {
    id: 'osint-whatweb',
    position: 36,
    name: 'WhatWeb',
    focus: 'Scanner clássico de fingerprinting web com mais de 1.800 plugins para identificar CMS, frameworks, servidores web, bibliotecas JS e cabeçalhos',
    advantages: [
      { tag: '1.800+ Assinaturas & Plugins', explanation: 'Reconhece WordPress, Drupal, frameworks, proxies reversos, WAFs, analytics e versões de software.' },
      { tag: 'Níveis de Agressividade Configuráveis', explanation: 'Permite rodar em modo `stealthy` (1 requisição passiva) ou modo agressivo em laboratório autorizado.' }
    ],
    examples: 'Identificação rápida de stack tecnológica e CMS legado durante inventário de ativos em testes',
    detailedExamples: [
      { title: 'Fingerprinting Discreto (-a 1)', description: 'Execute `whatweb -a 1 https://lab.local` para identificar tecnologias em apenas uma única requisição.' }
    ],
    hardwareMin: '512 MB RAM / 1 vCPU / 1 GB SSD',
    hardwareRec: '2 GB RAM / 2 vCPU / 2 GB SSD',
    difficulty: 'Muito fácil',
    targetAudience: 'Analistas OSINT, Pentesters e Inventariantes de Ativos Web',
    audiences: [
      { title: 'Auditores Web & Inventário TI', description: 'Mapeia rapidamente versões de CMS e servidores expostos.' }
    ],
    subcategories: ['Fingerprinting', 'CMS Detection', '1800+ Plugins', 'Ruby CLI'],
    repoUrl: 'https://github.com/urbanadventurer/WhatWeb',
    downloadUrl: 'https://github.com/urbanadventurer/WhatWeb/releases',
    docsUrl: 'https://github.com/urbanadventurer/WhatWeb/wiki',
    installCommand: 'sudo apt install -y whatweb',
    commands: [
      { title: 'Scan Discreto (Nível 1)', description: 'Analisa apenas a página inicial sem requisições extras', command: 'whatweb -a 1 https://lab.local' }
    ],
    supportedStacks: [
      { name: 'Ruby Engine + 1.800 Assinaturas', description: 'Exportação para JSON, XML, CSV e SQLite.' }
    ],
    installationSteps: [
      { title: 'Instalar via APT ou Brew', description: 'Disponível nativamente no Kali/Ubuntu (`sudo apt install whatweb`) e Homebrew.' }
    ],
    supportedDistros: [{ name: 'Kali / Ubuntu / Debian / macOS', command: 'sudo apt install -y whatweb' }],
    deployMethods: { dragNDrop: false, autoDeploy: false, ftp: false, upload: false, cli: true },
    metrics: { tokensPerSec: 'Baixo consumo, multi-target', vramUsage: 'Nulo', latency: 'Baixa', efficiency: 'Base de plugins gigante', scores: { 'Plugins': 10, 'Facilidade': 10, 'Controle Ruído': 9 } },
    applicabilityMetrics: { enterpriseReady: 88, researchFocus: 90, personalUse: 94, edgeComputing: 90 },
    estimatedCost: 'Grátis',
    implementationGuide: 'Prefira o modo `-a 1` (stealthy) ao inventariar servidores externos sensíveis; só eleve para `-a 3` ou `-a 4` em escopos de laboratório autorizados.'
  },
  {
    id: 'osint-gowitness',
    position: 37,
    name: 'Gowitness',
    focus: 'Utilitário visual em Go usando Chrome Headless para capturar screenshots em massa de aplicações web e servir galeria SQLite navegável com API',
    advantages: [
      { tag: 'Triagem Visual de Grandes Superfícies', explanation: 'Em vez de abrir 500 URLs manualmente, navegue pelos thumbnails agrupados por similaridade visual no painel web embutido.' },
      { tag: 'Relatórios SQLite + Console Web Integrado', explanation: 'Salva capturas, headers HTTP, DOM e tecnologias em banco SQLite pronto para inspeção.' }
    ],
    examples: 'Triagem visual rápida de centenas de subdomínios descobertos pelo Subfinder/BBOT em auditorias',
    detailedExamples: [
      { title: 'Capturar Lista de URLs & Abrir Galeria Local', description: 'Rode `gowitness scan file -f urls.txt --write-db` e depois `gowitness report server` para visualizar no navegador.' }
    ],
    hardwareMin: '2 GB RAM / 2 vCPU / 4 GB SSD',
    hardwareRec: '4–8 GB RAM / 4 vCPU / 15 GB SSD',
    difficulty: 'Fácil',
    targetAudience: 'AppSec, Bug Bounty Hunters e Red/Blue Teams',
    audiences: [
      { title: 'Equipes de Attack Surface Management', description: 'Identifica visualmente painéis admin expostos, páginas default e interfaces legadas.' }
    ],
    subcategories: ['Screenshots Web', 'Chrome Headless', 'SQLite UI', 'Go CLI'],
    repoUrl: 'https://github.com/sensepost/gowitness',
    downloadUrl: 'https://github.com/sensepost/gowitness/releases',
    docsUrl: 'https://github.com/sensepost/gowitness/wiki',
    installCommand: 'go install github.com/sensepost/gowitness@latest',
    commands: [
      { title: 'Capturar Screenshot Única', description: 'Salva captura e metadados no SQLite', command: 'gowitness scan single --url "https://lab.local" --write-db' },
      { title: 'Abrir Servidor Visual', description: 'Inicia painel web para inspecionar capturas', command: 'gowitness report server' }
    ],
    supportedStacks: [
      { name: 'Go + Chrome DevTools Protocol + SQLite', description: 'Sem necessidade de Selenium pesado; usa Chrome/Chromium local.' }
    ],
    installationSteps: [
      { title: 'Instalar Binário & Chromium', description: 'Instale via `go install github.com/sensepost/gowitness@latest` e garanta Chromium no PATH.' }
    ],
    supportedDistros: [{ name: 'Linux / macOS / Kali / Docker', command: 'go install github.com/sensepost/gowitness@latest' }],
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: false, cli: true },
    metrics: { tokensPerSec: 'Workers Headless paralelos', vramUsage: 'Nulo', latency: 'Conforme renderização Chrome', efficiency: 'Indispensável em grandes escopos', scores: { 'Triagem Visual': 10, 'Relatórios UI': 10, 'Integração BBOT': 10 } },
    applicabilityMetrics: { enterpriseReady: 94, researchFocus: 92, personalUse: 90, edgeComputing: 70 },
    estimatedCost: 'Grátis',
    implementationGuide: 'Ajuste `--threads` (ex: 4–6) conforme a memória RAM disponível para instâncias do Chromium Headless.'
  },
  {
    id: 'osint-social-analyzer',
    position: 38,
    name: 'Social-Analyzer',
    focus: 'Plataforma SOCMINT (API, CLI e Web App) para localizar e pontuar perfis em +1.000 redes sociais e fóruns com detecção avançada antifalso-positivo',
    advantages: [
      { tag: 'Pontuação de Confiança (0–100%)', explanation: 'Combina múltiplas técnicas de OCR/metadata/string matching para reduzir falsos positivos comuns em checadores simples.' },
      { tag: 'Web UI Visual + API REST + Docker', explanation: 'Permite análise gráfica em navegador local ou integração em pipelines automatizados.' }
    ],
    examples: 'Verificação abrangente de presença social pública, auditoria de marca e correlação de handles',
    detailedExamples: [
      { title: 'Subir Interface Web Local via Docker', description: 'Execute o container oficial para pesquisar perfis e visualizar o grafo de conexões no navegador.' }
    ],
    hardwareMin: '2 GB RAM / 2 vCPU / 4 GB SSD',
    hardwareRec: '4 GB RAM / 4 vCPU / 10 GB SSD',
    difficulty: 'Fácil',
    targetAudience: 'Investigadores SOCMINT, Analistas OSINT e Jornalistas',
    audiences: [
      { title: 'Analistas de Mídias Sociais (SOCMINT)', description: 'Vai além de checar HTTP 200 analisando conteúdo real da página.' }
    ],
    subcategories: ['SOCMINT', '1000+ Plataformas', 'Web UI & API', 'Scoring'],
    repoUrl: 'https://github.com/qeeqbox/social-analyzer',
    downloadUrl: 'https://github.com/qeeqbox/social-analyzer/releases',
    docsUrl: 'https://github.com/qeeqbox/social-analyzer#readme',
    installCommand: 'pip install social-analyzer',
    commands: [
      { title: 'Buscar Username (Modo Rápido)', description: 'Analisa presença pública nas principais redes', command: 'social-analyzer --username "handle_teste" --metadata' }
    ],
    supportedStacks: [
      { name: 'Python / Node.js + Express Web UI', description: 'Suporta CLI enxuta ou Web App completa com grafo.' }
    ],
    installationSteps: [
      { title: 'Instalar via pip ou Docker', description: 'Use `pip install social-analyzer` para CLI Python ou suba o container Docker para a Web App.' }
    ],
    supportedDistros: [{ name: 'Linux / macOS / Windows / Docker', command: 'pip install social-analyzer' }],
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: false, cli: true },
    metrics: { tokensPerSec: 'Assíncrono multi-plataforma', vramUsage: 'Nulo', latency: 'Moderada (1000+ sites)', efficiency: 'Excelente filtro de falsos positivos', scores: { 'Cobertura': 10, 'Anti-Falso-Positivo': 9, 'Web UI': 9 } },
    applicabilityMetrics: { enterpriseReady: 84, researchFocus: 96, personalUse: 92, edgeComputing: 70 },
    estimatedCost: 'Grátis',
    implementationGuide: 'Execute dentro de VPN/container e ajuste `--top` (ex: `--top 100`) para consultas mais rápidas quando não precisar varrer todos os 1.000 sites.'
  },
  {
    id: 'osint-phoneinfoga',
    position: 39,
    name: 'PhoneInfoga',
    focus: 'Framework OSINT em Go dedicado a footprinting de números telefônicos internacionais (operadora, país, tipo de linha e dorks públicos)',
    advantages: [
      { tag: 'Análise Estrutural + Gerador de Dorks', explanation: 'Extrai metadados numéricos locais (E.164, operadora, tipo fixo/móvel/VoIP) e monta consultas automáticas para buscar menções públicas.' },
      { tag: 'Binário Go + Web UI Opcional', explanation: 'Leve, sem APIs pagas obrigatórias no modo padrão e pronto para rodar via Docker.' }
    ],
    examples: 'Triagem inicial de números suspeitos em fraudes/phishing, verificação de linhas VoIP descartáveis em investigações abertas',
    detailedExamples: [
      { title: 'Análise CLI de Número E.164', description: 'Rode `phoneinfoga scan -n "+5511999999999"` para checar metadados de operadora e footprints públicos.' }
    ],
    hardwareMin: '512 MB RAM / 1 vCPU / 1 GB SSD',
    hardwareRec: '2 GB RAM / 2 vCPU / 2 GB SSD',
    difficulty: 'Muito fácil',
    targetAudience: 'Analistas Antifraude, Investigadores OSINT e SOC',
    audiences: [
      { title: 'Times Antifraude & Triagem OSINT', description: 'Valida formato, operadora original e presença pública em segundos.' }
    ],
    subcategories: ['Telefonia OSINT', 'SOCMINT', 'Google Dorks', 'Go / Docker'],
    repoUrl: 'https://github.com/sundowndev/phoneinfoga',
    downloadUrl: 'https://github.com/sundowndev/phoneinfoga/releases',
    docsUrl: 'https://sundowndev.github.io/phoneinfoga/',
    installCommand: 'docker pull sundowndev/phoneinfoga:latest',
    commands: [
      { title: 'Escanear Número via Docker', description: 'Executa scanner em número formato E.164', command: 'docker run --rm -it sundowndev/phoneinfoga scan -n "+15551234567"' }
    ],
    supportedStacks: [
      { name: 'Go + libphonenumber + Scanners Modulares', description: 'Suporta Google CSE, Numverify e OVH como extensões opcionais.' }
    ],
    installationSteps: [
      { title: 'Instalar via Docker, Brew ou Go', description: 'Use a imagem Docker oficial `sundowndev/phoneinfoga:latest` ou `brew install phoneinfoga`.' }
    ],
    supportedDistros: [{ name: 'Linux / macOS / Docker', command: 'docker pull sundowndev/phoneinfoga:latest' }],
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: false, cli: true },
    metrics: { tokensPerSec: 'Binário Go instantâneo', vramUsage: 'Nulo', latency: 'Baixa', efficiency: 'Referência OSINT telefônica', scores: { 'Simplicidade': 10, 'Privacidade Local': 9, 'Portabilidade': 10 } },
    applicabilityMetrics: { enterpriseReady: 82, researchFocus: 90, personalUse: 94, edgeComputing: 95 },
    estimatedCost: 'Grátis',
    implementationGuide: 'Informe sempre o número completo no formato internacional E.164 (`+DDI...`); mantenha conformidade estrita com leis locais de privacidade.'
  },
  {
    id: 'osint-h8mail',
    position: 40,
    name: 'h8mail',
    focus: 'Ferramenta CLI OSINT de auditoria de exposição de credenciais e vazamentos históricos em APIs públicas (HIBP, Dehashed) e arquivos locais',
    advantages: [
      { tag: 'Correlação Local & APIs de Leaks', explanation: 'Consulta APIs autorizadas de inteligência de vazamentos ou varre dumps históricos locais já indexados para auditar exposição.' },
      { tag: 'Modo Chase / Expansão de Contas', explanation: 'Apoia equipes defensivas na identificação de usuários que precisam rotacionar senhas corporativas comprometidas.' }
    ],
    examples: 'Auditoria defensiva de e-mails corporativos expostos em vazamentos antigos, resposta a incidentes (DFIR)',
    detailedExamples: [
      { title: 'Auditoria Defensiva de Domínio/E-mail Corporativo', description: 'Execute `h8mail -t usuario@empresa.com -c config.ini` usando suas chaves oficiais HIBP/Dehashed para notificar rotação de senha.' }
    ],
    hardwareMin: '1 GB RAM / 1 vCPU / 2 GB SSD',
    hardwareRec: '4 GB RAM / 2 vCPU / 10 GB SSD',
    difficulty: 'Fácil',
    targetAudience: 'Equipes Blue Team, DFIR, CISO & Gestão de Identidade',
    audiences: [
      { title: 'Times de Segurança Corporativa & Blue Team', description: 'Identifica colaboradores com credenciais vazadas em incidentes de terceiros para forçar reset e MFA.' }
    ],
    subcategories: ['Breach Intelligence', 'Auditoria Defensiva', 'DFIR', 'Python CLI'],
    repoUrl: 'https://github.com/khast3x/h8mail',
    downloadUrl: 'https://github.com/khast3x/h8mail/releases',
    docsUrl: 'https://h8mail.readthedocs.io/',
    installCommand: 'pip install h8mail',
    commands: [
      { title: 'Instalar via pip', description: 'Instala h8mail CLI em Python', command: 'pip install h8mail' },
      { title: 'Auditar Alvo Único', description: 'Consulta fontes configuradas para o e-mail alvo', command: 'h8mail -t alvo@empresa.com' }
    ],
    supportedStacks: [
      { name: 'Python 3 + API Connectors (HIBP / Dehashed / Snusbase)', description: 'Exportação limpa em CSV/JSON para times de resposta a incidentes.' }
    ],
    installationSteps: [
      { title: 'Instalar via pip & Configurar Chaves', description: 'Instale com `pip install h8mail` e gere um arquivo modelo com `h8mail -g`.' }
    ],
    supportedDistros: [{ name: 'Linux / macOS / Kali Linux', command: 'pip install h8mail' }],
    deployMethods: { dragNDrop: false, autoDeploy: false, ftp: false, upload: false, cli: true },
    metrics: { tokensPerSec: 'Multi-processo para arquivos locais', vramUsage: 'Nulo', latency: 'Conforme APIs consultadas', efficiency: 'Padrão defensivo para triage de leaks', scores: { 'Triagem Leaks': 10, 'Integração DFIR': 9, 'Automação CSV': 9 } },
    applicabilityMetrics: { enterpriseReady: 88, researchFocus: 92, personalUse: 85, edgeComputing: 80 },
    estimatedCost: 'Grátis',
    implementationGuide: 'Uso estritamente defensivo/autorizado para auditoria de exposição de identidade corporativa; proteja relatórios CSV gerados com criptografia.'
  },
  {
    id: 'osint-torbot',
    position: 41,
    name: 'TorBot',
    focus: 'Crawler e ferramenta de inteligência OSINT em Python para mapear árvores de links, metadados e estrutura de serviços ocultos (.onion) na rede Tor',
    advantages: [
      { tag: 'Grafo de Links .onion via Tor', explanation: 'Rastreia páginas .onion através do proxy SOCKS5 local do Tor gerando mapas estruturais (JSON/árvore) sem navegador interativo.' },
      { tag: 'Extração Estruturada para CTI', explanation: 'Coleta links ativos/inativos, títulos, e-mails citados e referências para monitoramento de ameaças.' }
    ],
    examples: 'Monitoramento passivo de menções a marca em Dark Web, pesquisa acadêmica de grafos .onion',
    detailedExamples: [
      { title: 'Crawl Controlado em Container com Tor Daemon', description: 'Com Tor ativo na porta 9050, execute o TorBot com profundidade limitada (`--depth 2`) para mapear conexões.' }
    ],
    hardwareMin: '2 GB RAM / 2 vCPU / 4 GB SSD',
    hardwareRec: '4 GB RAM / 2 vCPU / 10 GB SSD',
    difficulty: 'Médio',
    targetAudience: 'Analistas CTI, Pesquisadores Dark Web e Threat Intelligence',
    audiences: [
      { title: 'Equipes de Threat Intelligence (CTI)', description: 'Mapeia relacionamentos entre serviços .onion mantendo o analista isolado via CLI.' }
    ],
    subcategories: ['Dark Web OSINT', 'Tor .onion', 'Link Tree', 'Python'],
    repoUrl: 'https://github.com/DedSecInside/TorBot',
    downloadUrl: 'https://github.com/DedSecInside/TorBot/releases',
    docsUrl: 'https://github.com/DedSecInside/TorBot#readme',
    installCommand: 'git clone https://github.com/DedSecInside/TorBot.git && pip install -r TorBot/requirements.txt',
    commands: [
      { title: 'Mapear Árvore .onion', description: 'Crawleia endereço .onion com profundidade limitada via Tor local', command: 'poetry run python main.py -u http://exemplo.onion --depth 2' }
    ],
    supportedStacks: [
      { name: 'Python + Tor SOCKS5 Proxy + Graph Export', description: 'Operação exclusivamente via daemon Tor isolado.' }
    ],
    installationSteps: [
      { title: 'Subir Tor Daemon & Instalar TorBot', description: 'Execute em container/VM isolada com `tor` ativo na porta 9050 antes de rodar o crawler.' }
    ],
    supportedDistros: [{ name: 'Linux / Kali / Docker (c/ Tor)', command: 'git clone https://github.com/DedSecInside/TorBot.git' }],
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: false, cli: true },
    metrics: { tokensPerSec: 'Limitado pela latência da rede Tor', vramUsage: 'Nulo', latency: 'Latência Tor', efficiency: 'Automação segura via CLI', scores: { 'Dark Web': 10, 'Isolamento': 9, 'Exportação': 8 } },
    applicabilityMetrics: { enterpriseReady: 76, researchFocus: 95, personalUse: 80, edgeComputing: 55 },
    estimatedCost: 'Grátis',
    implementationGuide: 'OPSEC OBRIGATÓRIO: Execute sempre dentro de container descartável ou VM isolada sem acesso à rede interna; nunca execute arquivos obtidos da rede Tor.'
  },
  {
    id: 'osint-censys-cli',
    position: 42,
    name: 'Censys CLI & Python SDK',
    focus: 'Cliente e SDK oficial em Python da Censys para busca passiva global de hosts IPv4/IPv6, certificados X.509/TLS, serviços expostos e subdomínios',
    advantages: [
      { tag: 'Complemento Perfeito ao Shodan (Foco em Certs TLS)', explanation: 'Indexa cadeias completas de certificados TLS, permitindo descobrir servidores reais ocultos atrás de CDNs e domínios irmãos.' },
      { tag: 'CLI + SDK Python Oficial', explanation: 'Permite consultar hosts e certificados diretamente em scripts de inventário contínuo e Threat Intel.' }
    ],
    examples: 'Descoberta passiva de IPs origin por certificado TLS, inventário de exposição global e caça de infraestrutura C2 em CTI',
    detailedExamples: [
      { title: 'Buscar Hosts por Certificado/Domínio via CLI', description: 'Configure `censys config` com suas credenciais e execute buscas `censys search "services.tls.certificates.leaf_data.names: exemplo.com"`.' }
    ],
    hardwareMin: '512 MB RAM / 1 vCPU / 1 GB SSD',
    hardwareRec: '2 GB RAM / 2 vCPU / 2 GB SSD',
    difficulty: 'Fácil',
    targetAudience: 'Threat Intel, AppSec, Pentesters e Engenheiros de Rede',
    audiences: [
      { title: 'Analistas CTI & Blue Teams', description: 'Encontra certificados e portas abertas na internet inteira sem enviar um único pacote ao alvo.' }
    ],
    subcategories: ['TLS Certificates', 'Internet Search', 'Passivo 100%', 'Python SDK'],
    repoUrl: 'https://github.com/censys/censys-python',
    downloadUrl: 'https://github.com/censys/censys-python/releases',
    docsUrl: 'https://censys-python.readthedocs.io/',
    installCommand: 'pip install censys',
    commands: [
      { title: 'Instalar & Configurar CLI', description: 'Instala SDK oficial Censys e configura API ID/Secret', command: 'pip install censys && censys config' },
      { title: 'Buscar Serviços Expostos', description: 'Consulta passiva no índice global Censys', command: 'censys search "services.port: 443 and labels: c2" --index-type hosts' }
    ],
    supportedStacks: [
      { name: 'Python 3 + Censys Search API v2', description: 'Consultas estruturadas em CenQL para hosts e certificados.' }
    ],
    installationSteps: [
      { title: 'Instalar Pacote & Autenticar', description: 'Rode `pip install censys` e informe sua chave gratuita/comunitária em `censys config`.' }
    ],
    supportedDistros: [{ name: 'Linux / macOS / Windows / Kali Linux', command: 'pip install censys' }],
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: false, cli: true },
    metrics: { tokensPerSec: 'Consulta API instantânea', vramUsage: 'Nulo', latency: 'Baixa', efficiency: '100% passivo sem tocar o alvo', scores: { 'OpSec Passivo': 10, 'Certificados TLS': 10, 'Automação Python': 9 } },
    applicabilityMetrics: { enterpriseReady: 96, researchFocus: 96, personalUse: 90, edgeComputing: 90 },
    estimatedCost: 'Freemium',
    implementationGuide: 'Consulte o plano gratuito de pesquisador da Censys e combine os resultados de certificados TLS com Shodan e Amass para cobertura máxima.'
  }
];
