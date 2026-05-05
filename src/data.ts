import { Platform, SummaryGroup } from './types';

export const PLATFORMS: Platform[] = [
  {
    id: 'coolify',
    position: 1,
    name: 'Coolify',
    focus: 'Hospedar sites/apps como Vercel, mas grátis',
    advantages: [
      { tag: 'Painel bonito', explanation: 'Uma interface visual intuitiva que permite gerenciar seus servidores sem precisar digitar comandos complexos no terminal.', youtubeUrl: 'https://www.youtube.com/results?search_query=coolify+dashboard+tour' },
      { tag: 'Git auto-deploy', explanation: 'Sempre que você envia uma atualização para o GitHub, o Coolify percebe e atualiza seu site automaticamente.', youtubeUrl: 'https://www.youtube.com/results?search_query=coolify+git+autodeploy' },
      { tag: 'Templates prontos', explanation: 'Instale WordPress, bancos de dados e ferramentas famosas com apenas um clique, sem configurações manuais.', youtubeUrl: 'https://www.youtube.com/results?search_query=coolify+one+click+apps' },
      { tag: 'Monitoramento fácil', explanation: 'Gráficos simples que mostram quanto de memória e processamento seus aplicativos estão usando em tempo real.' }
    ],
    examples: 'SaaS completo com Next.js e PostgreSQL, Hub de Automação para Marketing, Homelab com monitoramento centralizado',
    detailedExamples: [
      { 
        title: 'SaaS Indie Escalável', 
        description: 'Configure um ambiente de produção profissional com deploy automático via GitHub. Benefícios: Economia de centenas de dólares em taxas de PaaS (como Vercel), isolamento total de dados e certificados SSL automáticos para todos os seus subdomínios.' 
      },
      { 
        title: 'Infraestrutura de Marketing Self-Hosted', 
        description: 'Hospede ferramentas como Mautic (e-mail marketing) e Plausible (analytics) em um único servidor. Benefícios: Privacidade total dos dados dos seus clientes, sem limites de rastreamento e custo fixo independente do volume de tráfego.' 
      },
      { 
        title: 'Ambiente de Desenvolvimento Colaborativo', 
        description: 'Crie ambientes de "Preview" automáticos para cada Pull Request da sua equipe. Benefícios: Agilidade no review de código, testes em ambiente real antes do merge e feedback visual imediato para designers e stakeholders.' 
      }
    ],
    hardwareMin: '2 GB / 2 núcleos / 30 GB',
    hardwareRec: '4–8 GB / 4 núcleos / 50–100 GB SSD',
    difficulty: 'Fácil',
    targetAudience: 'Quem quer Vercel-like sem pagar caro',
    audiences: [
      { title: 'Devs Indie / freelancers', description: 'Substitui Vercel/Railway/Render completamente. Pague 1x pelo VPS, hospede projetos ilimitados.' },
      { title: 'Homelabbers', description: 'Dashboard bonito para gerenciar todos os serviços do homelab com auto-update e monitoramento.' },
      { title: 'Pequenas agências', description: 'Multi-servidor: gerencie VPS de múltiplos clientes de um painel central com controle de acesso por time.' }
    ],
    subcategories: ['Desenvolvedores Indie', 'Pequenas Agências', 'Homelab Enthusiasts'],
    repoUrl: 'https://github.com/coollabsio/coolify',
    downloadUrl: 'https://github.com/coollabsio/coolify/releases',
    zipUrl: 'https://github.com/coollabsio/coolify/archive/refs/heads/main.zip',
    installCommand: 'curl -fsSL https://cdn.coollabs.io/coolify/install.sh | bash',
    installGuide: 'Interface disponível em http://localhost:8000 após instalação.',
    commands: [
      { title: 'Instalar Coolify', description: 'Script oficial de instalação em 1 linha', command: 'curl -fsSL https://cdn.coollabs.io/coolify/install.sh | bash' },
      { title: 'Ver logs do serviço', description: 'Acompanha logs em tempo real', command: 'sudo journalctl -u coolify -f' },
      { title: 'Reiniciar Coolify', description: 'Reinicia o serviço principal', command: 'sudo systemctl restart coolify' },
      { title: 'Atualizar Coolify', description: 'Re-executa o installer para atualizar', command: 'curl -fsSL https://cdn.coollabs.io/coolify/install.sh | bash' },
      { title: 'Verificar status', description: 'Checa se o serviço está rodando', command: 'sudo systemctl status coolify' },
      { title: 'Ver uso de disco', description: 'Checa espaço livre no servidor', command: 'df -h' },
      { title: 'Ver containers ativos', description: 'Lista todos os apps rodando', command: 'docker ps' },
      { title: 'Backup manual', description: 'Cria backup compactado dos dados', command: 'docker exec coolify tar -czf /data/backup-$(date +%Y%m%d).tar.gz /data' }
    ],
    supportedStacks: [
      { name: 'Sites WordPress', description: 'Blogs e sites institucionais prontos em segundos.' },
      { name: 'Apps Modernos (Node.js/Next.js)', description: 'Sistemas web atuais com deploy automático.' },
      { name: 'Bancos de Dados', description: 'PostgreSQL, MySQL, MongoDB e Redis para guardar seus dados.' },
      { name: 'Linguagens de Programação', description: 'Python, PHP, Go, Rust e muito mais.' },
      { name: 'Ferramentas de Marketing', description: 'Mautic, Plausible e outras para crescer seu negócio.' }
    ],
    installationSteps: [
      { title: 'Acesso SSH', description: 'Conecte-se ao seu servidor via terminal usando SSH.' },
      { title: 'Atualização do Sistema', description: 'Garanta que seu servidor esteja atualizado.', command: 'sudo apt update && sudo apt upgrade -y' },
      { title: 'Executar Instalador', description: 'Rode o script oficial que configura Docker e Coolify automaticamente.', command: 'curl -fsSL https://cdn.coollabs.io/coolify/install.sh | bash' },
      { title: 'Acesso Web', description: 'Aguarde alguns minutos e acesse o painel pelo navegador.', command: 'http://seu-ip:8000' }
    ],
    supportedDistros: [
      { name: 'Ubuntu 22.04+', command: 'curl -fsSL https://cdn.coollabs.io/coolify/install.sh | bash' },
      { name: 'Debian 11+', command: 'curl -fsSL https://cdn.coollabs.io/coolify/install.sh | bash' },
      { name: 'CentOS/RHEL', command: 'curl -fsSL https://cdn.coollabs.io/coolify/install.sh | bash' },
      { name: 'Alpine Linux 3.16+', command: 'apk add curl bash && curl -fsSL https://cdn.coollabs.io/coolify/install.sh | bash' }
    ],
    deployMethods: { 
      dragNDrop: false, 
      autoDeploy: true, 
      ftp: false, 
      upload: true, 
      cli: true 
    },
    deployDetails: {
      autoDeploy: {
        description: 'Sincroniza com seu GitHub/GitLab. Ao fazer um "push", o Coolify reconstrói e publica sua aplicação automaticamente.',
        script: 'git push origin main'
      },
      upload: {
        description: 'Permite subir arquivos Docker Compose ou arquivos estáticos diretamente pela interface web.',
        script: '# No painel: New Resource -> Docker Compose -> Cole seu código'
      },
      cli: {
        description: 'Controle total via terminal para automações e gerenciamento remoto avançado.',
        script: 'coolify resource create --type docker-compose'
      }
    },
    deployDescription: 'Conecte seu GitHub para deploy automático no push, suba um arquivo Docker Compose via painel ou use a CLI para gerenciar seus serviços remotamente.',
    metrics: {
      tokensPerSec: 'N/A',
      vramUsage: 'N/A',
      latency: 'Baixa (Node.js)',
      efficiency: 'Alta (Docker-based)',
      scores: { 'Facilidade': 10, 'Performance': 9, 'Versatilidade': 10 }
    },
    applicabilityMetrics: { enterpriseReady: 85, researchFocus: 20, personalUse: 100, edgeComputing: 40 }
  },
  {
    id: 'dokploy',
    position: 2,
    name: 'Dokploy',
    focus: 'Apps e bancos organizados com Docker',
    advantages: [
      { tag: 'Backup auto', explanation: 'Cria cópias de segurança dos seus dados automaticamente, garantindo que você não perca nada se algo der errado.', youtubeUrl: 'https://www.youtube.com/results?search_query=dokploy+backup+setup' },
      { tag: 'Previews', explanation: 'Cria uma versão temporária do seu site para cada alteração que você faz, permitindo testar antes de publicar para todos.' },
      { tag: 'Leve', explanation: 'Consome pouquíssimos recursos do servidor, sendo ideal para máquinas menores e mais baratas.' },
      { tag: 'Cluster pequeno', explanation: 'Permite conectar alguns servidores juntos para aumentar a capacidade de forma simples.' }
    ],
    examples: 'Cluster de APIs em Node.js, Hospedagem de Bancos de Dados Isolados, Microserviços com Docker Compose',
    detailedExamples: [
      { 
        title: 'Gestão de Microserviços Corporativos', 
        description: 'Organize dezenas de containers Docker em um único painel intuitivo e centralizado. Benefícios: Redução drástica na complexidade de gerenciamento de rede Docker, monitoramento em tempo real de CPU/RAM por container e facilidade para escalar serviços individualmente sem downtime.' 
      },
      { 
        title: 'Central de Bancos de Dados com Backups', 
        description: 'Hospede instâncias isoladas de PostgreSQL, Redis e MongoDB para diferentes projetos com facilidade. Benefícios: Backups automáticos configuráveis para S3 ou local, isolamento total de segurança entre aplicações e economia de recursos ao compartilhar o mesmo kernel do servidor.' 
      },
      { 
        title: 'Ambientes de Staging para QA', 
        description: 'Crie clones rápidos da sua infraestrutura de produção para testes de qualidade. Benefícios: Garantia de que o código funcionará em produção, facilidade para compartilhar URLs de teste com stakeholders e destruição automática de ambientes após o uso.' 
      }
    ],
    hardwareMin: '2 GB / 1–2 núcleos / 30 GB',
    hardwareRec: '4 GB / 2–4 núcleos / 40–80 GB SSD',
    difficulty: 'Fácil',
    targetAudience: 'Docker users querendo PaaS gratuito bonito',
    audiences: [
      { title: 'DevOps Engineers', description: 'Gerenciamento simplificado de stacks Docker.' },
      { title: 'Full Stack Devs', description: 'Deploy rápido de aplicações sem configurar Nginx manualmente.' },
      { title: 'Startups', description: 'Infraestrutura escalável com custo zero de licença.' }
    ],
    subcategories: ['DevOps Engineers', 'Full Stack Devs', 'Startups'],
    repoUrl: 'https://github.com/Dokploy/dokploy',
    downloadUrl: 'https://dokploy.com/docs/introduction',
    zipUrl: 'https://github.com/Dokploy/dokploy/archive/refs/heads/main.zip',
    installCommand: 'curl -sSL https://dokploy.com/install.sh | sh',
    installGuide: 'Acesse o painel via porta 3000 após a instalação.',
    commands: [
      { title: 'Instalar Dokploy', description: 'Script oficial', command: 'curl -sSL https://dokploy.com/install.sh | sh' },
      { title: 'Ver logs do Dokploy', description: 'Logs do painel de controle', command: 'docker logs dokploy' },
      { title: 'Ver uso de recursos', description: 'Monitora CPU e RAM dos containers', command: 'docker stats' },
      { title: 'Atualizar Dokploy', description: 'Baixa a versão mais recente', command: 'curl -sSL https://dokploy.com/install.sh | sh' }
    ],
    supportedStacks: [
      { name: 'Docker Compose', description: 'Roda qualquer conjunto de containers que você já tenha.' },
      { name: 'Apps Node.js/PHP', description: 'Ideal para APIs e sites dinâmicos.' },
      { name: 'Bancos de Dados Isolados', description: 'PostgreSQL e MongoDB com backups automáticos.' },
      { name: 'Ambientes de Teste', description: 'Crie versões de teste do seu app em segundos.' }
    ],
    installationSteps: [
      { title: 'Preparação', description: 'Certifique-se de que o Docker está instalado no seu servidor.' },
      { title: 'Instalação', description: 'Execute o script de instalação oficial para configurar o Dokploy.', command: 'curl -sSL https://dokploy.com/install.sh | sh' },
      { title: 'Configuração Inicial', description: 'Acesse o painel para criar seu primeiro usuário administrador.', command: 'http://seu-ip:3000' }
    ],
    supportedDistros: [
      { name: 'Ubuntu 20.04+', command: 'curl -sSL https://dokploy.com/install.sh | sh' },
      { name: 'Debian 10+', command: 'curl -sSL https://dokploy.com/install.sh | sh' },
      { name: 'Alpine Linux 3.18+', command: 'apk add curl && curl -sSL https://dokploy.com/install.sh | sh' }
    ],
    deployMethods: { 
      dragNDrop: false, 
      autoDeploy: true, 
      ftp: false, 
      upload: false, 
      cli: true 
    },
    deployDetails: {
      autoDeploy: {
        description: 'Focado em GitOps. Conecte seu repositório e defina a branch. O Dokploy cuida do build e deploy.',
        script: 'git commit -m "update" && git push'
      },
      cli: {
        description: 'Interface de linha de comando para gerenciar containers, volumes e redes Docker de forma remota.',
        script: 'dokploy deploy --app my-cool-app'
      }
    },
    deployDescription: 'Focado em GitOps: basta configurar seu repositório e o Dokploy cuida do resto. Também oferece uma CLI poderosa para automações.',
    metrics: {
      tokensPerSec: 'N/A',
      vramUsage: 'N/A',
      latency: 'Mínima (Go/Rust)',
      efficiency: 'Máxima (Otimizado)',
      scores: { 'Facilidade': 9, 'Performance': 10, 'Versatilidade': 8 }
    },
    applicabilityMetrics: { enterpriseReady: 75, researchFocus: 15, personalUse: 90, edgeComputing: 30 }
  },
  {
    id: 'caprover',
    position: 3,
    name: 'CapRover',
    focus: 'Hospedar vários apps com painel clássico',
    advantages: [
      { tag: 'Zero downtime', explanation: 'Atualiza seus aplicativos sem que eles fiquem fora do ar por nem um segundo durante o processo.' },
      { tag: 'Domínio fácil', explanation: 'Configura endereços personalizados (como www.seusite.com) e certificados de segurança HTTPS de forma automática.' },
      { tag: 'Apps prontos', explanation: 'Uma biblioteca gigante de aplicativos que podem ser instalados instantaneamente.', youtubeUrl: 'https://www.youtube.com/results?search_query=caprover+one+click+apps' },
      { tag: 'Estável', explanation: 'Uma das ferramentas mais antigas e confiáveis do mercado, com poucos erros e bugs.' }
    ],
    examples: 'Clusters de Microserviços Ruby on Rails, Sites WordPress com Cache Avançado, APIs Python/Django',
    detailedExamples: [
      { 
        title: 'Alternativa ao Heroku para Rails/Node', 
        description: 'Migre suas aplicações Ruby on Rails ou Node.js para seu próprio VPS com a mesma facilidade do Heroku. Benefícios: Custo zero de plataforma, suporte nativo a workers (Sidekiq/Redis) e controle total sobre as variáveis de ambiente e segredos com certificados SSL automáticos.' 
      },
      { 
        title: 'Hospedagem de One-Click Apps', 
        description: 'Instale ferramentas como Ghost, Meilisearch ou WordPress em segundos através da biblioteca integrada. Benefícios: Configuração automática de Nginx e SSL, otimização de performance pré-configurada e interface extremamente simples para quem não quer lidar com terminal.' 
      },
      { 
        title: 'Cluster de APIs com Balanceamento', 
        description: 'Distribua o tráfego entre múltiplas instâncias da sua API para garantir alta disponibilidade. Benefícios: Tolerância a falhas (se uma instância cai, as outras assumem), facilidade para realizar atualizações sem tirar o serviço do ar e escalabilidade horizontal simplificada.' 
      }
    ],
    hardwareMin: '1–2 GB / 1–2 núcleos / 20–30 GB',
    hardwareRec: '4 GB / 2–4 núcleos / 50 GB+ SSD',
    difficulty: 'Fácil',
    targetAudience: 'Estilo Heroku clássico',
    audiences: [
      { title: 'SysAdmins', description: 'Controle total sobre o servidor com interface amigável.' },
      { title: 'Heroku Refugees', description: 'Experiência similar ao Heroku sem os custos proibitivos.' }
    ],
    subcategories: ['SysAdmins', 'Webmasters', 'Heroku Refugees'],
    repoUrl: 'https://github.com/caprover/caprover',
    downloadUrl: 'https://caprover.com/docs/get-started.html',
    zipUrl: 'https://github.com/caprover/caprover/archive/refs/heads/master.zip',
    installCommand: 'docker run -p 80:80 -p 443:443 -p 3000:3000 caprover/caprover',
    installGuide: 'Use a CLI local para configurar o servidor após o deploy do container.',
    commands: [
      { title: 'Rodar CapRover', description: 'Inicia o container principal', command: 'docker run -p 80:80 -p 443:443 -p 3000:3000 caprover/caprover' },
      { title: 'Instalar CLI Local', description: 'Ferramenta para comandar do seu PC', command: 'npm install -g caprover' },
      { title: 'Configurar Servidor', description: 'Primeiro setup via terminal', command: 'caprover setup' },
      { title: 'Fazer Deploy', description: 'Envia seu código para o servidor', command: 'caprover deploy' }
    ],
    supportedStacks: [
      { name: 'One-Click Apps', description: 'Mais de 100 apps como Ghost, WordPress e Meilisearch.' },
      { name: 'Sites PHP/Node.js', description: 'Suporte clássico para as linguagens mais usadas.' },
      { name: 'Apps Ruby on Rails', description: 'Excelente alternativa ao Heroku.' },
      { name: 'Bancos de Dados', description: 'MySQL, PostgreSQL e MongoDB integrados.' }
    ],
    installationSteps: [
      { title: 'Instalar Docker', description: 'O CapRover exige o Docker instalado no servidor.' },
      { title: 'Executar CapRover', description: 'Inicie o container principal do CapRover.', command: 'docker run -p 80:80 -p 443:443 -p 3000:3000 -v /var/run/docker.sock:/var/run/docker.sock -v /captain:/captain caprover/caprover' },
      { title: 'Configuração via CLI', description: 'Use a ferramenta de linha de comando para finalizar o setup.', command: 'npm install -g caprover && caprover setup' }
    ],
    supportedDistros: [
      { name: 'Ubuntu 18.04+', command: 'docker run ... (ver comando acima)' },
      { name: 'Debian 9+', command: 'docker run ... (ver comando acima)' },
      { name: 'CentOS 7+', command: 'docker run ... (ver comando acima)' },
      { name: 'Alpine Linux 3.15+', command: 'apk add docker && docker run ...' }
    ],
    deployMethods: { 
      dragNDrop: false, 
      autoDeploy: true, 
      ftp: false, 
      upload: true, 
      cli: true 
    },
    deployDetails: {
      autoDeploy: {
        description: 'Configure um Webhook no seu GitHub. O CapRover receberá o sinal e atualizará o app instantaneamente.',
        script: '# No GitHub: Settings -> Webhooks -> Add webhook (URL do CapRover)'
      },
      upload: {
        description: 'Suba um arquivo compactado (.tar) contendo seu código e o arquivo captain-definition.',
        script: 'tar -cvf deploy.tar . && # Suba via painel'
      },
      cli: {
        description: 'O método preferido dos profissionais. Envie seu código direto do terminal do seu computador.',
        script: 'caprover deploy'
      }
    },
    deployDescription: 'Suporta deploy via Git (Webhooks), upload de arquivos .tar ou via CLI oficial (caprover deploy).',
    metrics: {
      tokensPerSec: 'N/A',
      vramUsage: 'N/A',
      latency: 'Baixa (Nginx Proxy)',
      efficiency: 'Média (Docker Swarm)',
      scores: { 'Facilidade': 8, 'Performance': 7, 'Versatilidade': 9 }
    },
    applicabilityMetrics: { enterpriseReady: 70, researchFocus: 10, personalUse: 95, edgeComputing: 50 }
  },
  {
    id: 'portainer',
    position: 4,
    name: 'Portainer',
    focus: 'Controlar containers num painel só',
    advantages: [
      { tag: 'Painel bonito', explanation: 'Interface visual moderna para gerenciar containers Docker sem precisar de linha de comando.', youtubeUrl: 'https://www.youtube.com/results?search_query=portainer+walkthrough' },
      { tag: 'Logs centralizados', explanation: 'Veja o que está acontecendo dentro de todos os seus aplicativos em uma única tela de texto.' },
      { tag: 'Seguro', explanation: 'Controle quem pode acessar e modificar cada parte do seu servidor com permissões detalhadas.' },
      { tag: 'Times organizados', explanation: 'Ideal para empresas, permitindo dividir o acesso entre diferentes equipes de desenvolvedores.' }
    ],
    examples: 'Gestão de Containers em Homelab, Monitoramento de Clusters Docker, Administração de Servidores Remotos',
    detailedExamples: [
      { 
        title: 'Painel de Controle para Homelab', 
        description: 'Visualize e gerencie todos os seus serviços domésticos (Plex, Pi-hole, Home Assistant) em uma interface web profissional. Benefícios: Facilidade para reiniciar containers travados, visualização gráfica do consumo de recursos e edição rápida de volumes e redes sem digitar uma única linha de comando.' 
      },
      { 
        title: 'Administração de Múltiplos Servidores', 
        description: 'Conecte diferentes servidores Docker (Edge Nodes) a um único painel central do Portainer. Benefícios: Visão consolidada de toda a sua infraestrutura distribuída, facilidade para mover stacks entre servidores e controle de acesso granular (RBAC) para diferentes membros da equipe de TI.' 
      },
      { 
        title: 'Ambiente de Treinamento Docker', 
        description: 'Use o Portainer como ferramenta educacional para ensinar conceitos de containers para novos desenvolvedores. Benefícios: Abstração visual de conceitos complexos (redes, volumes, imagens), interface segura que evita erros catastróficos no terminal e facilidade para auditar ações dos alunos.' 
      }
    ],
    hardwareMin: '1–2 GB / 1–2 núcleos / 20 GB',
    hardwareRec: '4 GB / 2 núcleos / 50 GB SSD',
    difficulty: 'Fácil',
    targetAudience: 'Quem tem containers e quer dashboard unificado',
    audiences: [
      { title: 'Homelabers', description: 'Organize todos os seus serviços de casa em um só lugar.' },
      { title: 'Docker Beginners', description: 'Aprenda Docker sem precisar decorar todos os comandos CLI.' }
    ],
    subcategories: ['Homelabers', 'IT Managers', 'Docker Beginners'],
    repoUrl: 'https://github.com/portainer/portainer',
    downloadUrl: 'https://www.portainer.io/install',
    zipUrl: 'https://github.com/portainer/portainer/archive/refs/heads/develop.zip',
    installCommand: 'docker run -d -p 9443:9443 -v /var/run/docker.sock:/var/run/docker.sock portainer/portainer-ce',
    installGuide: 'Acesse via HTTPS na porta 9443.',
    commands: [
      { title: 'Instalar CE', description: 'Roda a Community Edition', command: 'docker run -d -p 9443:9443 -v /var/run/docker.sock:/var/run/docker.sock portainer/portainer-ce' },
      { title: 'Ver logs do Portainer', description: 'Logs do sistema', command: 'docker logs portainer' },
      { title: 'Parar Portainer', description: 'Para o painel sem apagar dados', command: 'docker stop portainer' },
      { title: 'Reiniciar Portainer', description: 'Reinicia o serviço', command: 'docker start portainer' }
    ],
    supportedStacks: [
      { name: 'Qualquer Container Docker', description: 'Se existe no Docker Hub, o Portainer roda.' },
      { name: 'Stacks Docker Compose', description: 'Gerencie múltiplos serviços de uma vez.' },
      { name: 'Serviços de Homelab', description: 'Plex, Pi-hole, Home Assistant e outros.' },
      { name: 'Ambientes de Desenvolvimento', description: 'Bancos de dados e APIs para programadores.' }
    ],
    installationSteps: [
      { title: 'Criar Volume', description: 'Crie um volume para persistir os dados do Portainer.', command: 'docker volume create portainer_data' },
      { title: 'Rodar Container', description: 'Inicie o Portainer Community Edition.', command: 'docker run -d -p 8000:8000 -p 9443:9443 --name portainer --restart=always -v /var/run/docker.sock:/var/run/docker.sock -v portainer_data:/data portainer/portainer-ce:latest' },
      { title: 'Acesso Seguro', description: 'Acesse via HTTPS para configurar a senha do admin.', command: 'https://seu-ip:9443' }
    ],
    supportedDistros: [
      { name: 'Qualquer Linux com Docker', command: 'docker run ... (ver comando acima)' },
      { name: 'Windows/Mac (Docker Desktop)', command: 'docker run ... (ver comando acima)' },
      { name: 'Alpine Linux (com Docker)', command: 'apk add docker && docker run ...' }
    ],
    deployMethods: { 
      dragNDrop: false, 
      autoDeploy: false, 
      ftp: false, 
      upload: true, 
      cli: true 
    },
    deployDetails: {
      upload: {
        description: 'Copie e cole seu código Docker Compose diretamente no editor web do Portainer para criar "Stacks".',
        script: '# No painel: Stacks -> Add stack -> Web editor'
      },
      cli: {
        description: 'Gerencie containers remotamente via API ou conectando o Portainer a outros agentes Docker.',
        script: 'docker stack deploy -c docker-compose.yml my-stack'
      }
    },
    deployDescription: 'Crie containers colando o código do Docker Compose no editor web ou subindo arquivos .yaml diretamente.',
    metrics: {
      tokensPerSec: 'N/A',
      vramUsage: 'N/A',
      latency: 'Baixa (Go backend)',
      efficiency: 'Alta (Resource monitoring)',
      scores: { 'Facilidade': 9, 'Performance': 8, 'Versatilidade': 10 }
    },
    applicabilityMetrics: { enterpriseReady: 85, researchFocus: 30, personalUse: 90, edgeComputing: 80 }
  },
  {
    id: 'casaos',
    position: 5,
    name: 'CasaOS',
    focus: 'Sistema simples pra NAS/homelab com loja',
    advantages: [
      { tag: 'Fácil', explanation: 'Interface que lembra a área de trabalho de um computador, feita para quem não entende nada de programação.' },
      { tag: 'Loja de apps', explanation: 'Uma "App Store" para o seu servidor. Clique em instalar e o aplicativo aparece na sua tela.', youtubeUrl: 'https://www.youtube.com/results?search_query=casaos+app+store' },
      { tag: 'Arquivos bonitos', explanation: 'Gerenciador de arquivos visual que permite arrastar e soltar documentos como se fosse o Windows ou Mac.' }
    ],
    examples: 'Nuvem Pessoal de Arquivos, Central de Mídia Doméstica, Servidor de Backup Automatizado',
    detailedExamples: [
      { 
        title: 'Substituição Completa do Google Drive/Photos', 
        description: 'Hospede o Nextcloud ou Immich para gerenciar seus arquivos e fotos com segurança. Benefícios: Privacidade absoluta (seus dados não saem da sua casa), sem taxas mensais de armazenamento e sincronização automática entre todos os seus dispositivos móveis e desktops.' 
      },
      { 
        title: 'Central de Entretenimento Familiar', 
        description: 'Instale Plex ou Jellyfin para organizar sua biblioteca de filmes e séries de forma profissional. Benefícios: Interface estilo Netflix para seus próprios arquivos, streaming fluido para smart TVs e dispositivos móveis, e organização automática de metadados, capas e legendas.' 
      },
      { 
        title: 'Segurança e Privacidade na Rede Doméstica', 
        description: 'Rode o AdGuard Home ou Pi-hole para bloquear anúncios e rastreadores em toda a sua rede. Benefícios: Navegação mais rápida, proteção contra sites maliciosos e bloqueio de propagandas em smart TVs e dispositivos IoT que não aceitam extensões de browser.' 
      }
    ],
    hardwareMin: '2 GB / 1–2 núcleos / 20 GB',
    hardwareRec: '4–8 GB / 2–4 núcleos / 100 GB+',
    difficulty: 'Muito fácil',
    targetAudience: 'Iniciante, família, Raspberry Pi/mini PC',
    audiences: [
      { title: 'Casual Users', description: 'Interface intuitiva que qualquer um pode usar.' },
      { title: 'Privacy Advocates', description: 'Mantenha seus dados sob seu controle total.' }
    ],
    subcategories: ['Casual Users', 'Privacy Advocates', 'Media Collectors'],
    repoUrl: 'https://github.com/IceWhaleTech/CasaOS',
    downloadUrl: 'https://casaos.io/',
    zipUrl: 'https://github.com/IceWhaleTech/CasaOS/archive/refs/heads/main.zip',
    installCommand: 'curl -fsSL https://get.casaos.io | bash',
    installGuide: 'Acesse o IP do servidor no seu navegador.',
    commands: [
      { title: 'Instalação Rápida', description: 'Script de um clique', command: 'curl -fsSL https://get.casaos.io | bash' },
      { title: 'Verificar Status', description: 'Checa se o sistema está ok', command: 'systemctl status casaos' },
      { title: 'Reiniciar CasaOS', description: 'Reinicia a interface', command: 'systemctl restart casaos' },
      { title: 'Atualizar via Terminal', description: 'Força atualização do sistema', command: 'curl -fsSL https://get.casaos.io | bash' }
    ],
    supportedStacks: [
      { name: 'Cinema em Casa (Plex/Jellyfin)', description: 'Organize seus filmes e séries como um Netflix próprio.' },
      { name: 'Nuvem de Arquivos (Nextcloud)', description: 'Seu próprio Google Drive sem mensalidade.' },
      { name: 'Bloqueador de Anúncios (AdGuard)', description: 'Navegue sem propagandas em todos os aparelhos da casa.' },
      { name: 'Download de Arquivos', description: 'Transmission e qBittorrent para baixar arquivos.' }
    ],
    installationSteps: [
      { title: 'Script de Instalação', description: 'Rode o comando oficial de instalação automática.', command: 'curl -fsSL https://get.casaos.io | bash' },
      { title: 'Aguardar Finalização', description: 'O script instalará todas as dependências necessárias.' },
      { title: 'Primeiro Acesso', description: 'Acesse o painel web para criar sua conta local.', command: 'http://seu-ip' }
    ],
    supportedDistros: [
      { name: 'Ubuntu 20.04+', command: 'curl -fsSL https://get.casaos.io | bash' },
      { name: 'Debian 11+', command: 'curl -fsSL https://get.casaos.io | bash' },
      { name: 'Raspberry Pi OS', command: 'curl -fsSL https://get.casaos.io | bash' },
      { name: 'Alpine Linux 3.17+', command: 'apk add curl bash && curl -fsSL https://get.casaos.io | bash' }
    ],
    deployMethods: { 
      dragNDrop: true, 
      autoDeploy: false, 
      ftp: true, 
      upload: true, 
      cli: true 
    },
    deployDetails: {
      dragNDrop: {
        description: 'Arraste arquivos do seu computador diretamente para as pastas do servidor como se fosse um HD externo.',
        script: '# Basta arrastar o arquivo para a janela do navegador no Files app'
      },
      ftp: {
        description: 'Conecte via FileZilla ou WinSCP para transferir grandes volumes de dados de forma estável.',
        script: 'sftp://seu-ip (porta 22)'
      },
      upload: {
        description: 'Instale novos aplicativos subindo arquivos Docker Compose ou selecionando na App Store integrada.',
        script: '# App Store -> Custom Install -> Import Docker Compose'
      },
      cli: {
        description: 'Acesse o terminal integrado para rodar comandos Docker manualmente se necessário.',
        script: 'casaos-cli app install my-app'
      }
    },
    deployDescription: 'Gerencie arquivos arrastando para o navegador, use FTP para transferências pesadas ou suba arquivos via interface web.',
    metrics: {
      tokensPerSec: 'N/A',
      vramUsage: 'N/A',
      latency: 'Baixa (Go/Vue)',
      efficiency: 'Alta (NAS optimized)',
      scores: { 'Facilidade': 10, 'Performance': 7, 'Versatilidade': 8 }
    },
    applicabilityMetrics: { enterpriseReady: 40, researchFocus: 20, personalUse: 100, edgeComputing: 90 }
  },
  {
    id: 'runtipi',
    position: 6,
    name: 'Tipi (RunTipi)',
    focus: 'Loja de apps com 1 clique',
    advantages: [
      { tag: '+200 apps', explanation: 'Uma biblioteca vasta de aplicativos prontos para uso imediato.' },
      { tag: 'Painel limpo', explanation: 'Design focado na simplicidade, sem poluição visual ou menus complicados.' },
      { tag: 'Atualiza fácil', explanation: 'Mantenha todos os seus aplicativos na versão mais recente com apenas um clique.' }
    ],
    examples: 'Central de Backup de Fotos com Immich, Gerenciador de Senhas Seguro com Vaultwarden, Dashboard de Monitoramento Pessoal',
    detailedExamples: [
      { 
        title: 'Nuvem de Fotos Familiar Privada', 
        description: 'Instale o Immich para fazer backup automático das fotos do celular de toda a família com facilidade. Benefícios: Interface moderna idêntica ao Google Photos, reconhecimento facial processado localmente (privacidade total) e economia vitalícia de planos de armazenamento em nuvem paga.' 
      },
      { 
        title: 'Cofre de Senhas Corporativo/Familiar', 
        description: 'Hospede o Vaultwarden para gerenciar as senhas da sua equipe ou família de forma centralizada. Benefícios: Sincronização segura entre todos os dispositivos, preenchimento automático em browsers e controle total sobre a criptografia e localização dos seus dados sensíveis.' 
      },
      { 
        title: 'Hub de Automação Residencial', 
        description: 'Rode o Home Assistant para controlar luzes, câmeras e sensores da sua casa inteligente. Benefícios: Independência de nuvens de fabricantes (funciona offline), automações complexas e personalizadas e integração de dispositivos de diferentes marcas em um só lugar.' 
      }
    ],
    hardwareMin: '4 GB / 2 núcleos / 10–20 GB',
    hardwareRec: '8 GB+ / 4 núcleos / 40 GB+ SSD',
    difficulty: 'Fácil',
    targetAudience: 'Instalar serviços sem config',
    subcategories: ['App Store Users', 'Homelab Beginners'],
    repoUrl: 'https://github.com/runtipi/runtipi',
    downloadUrl: 'https://github.com/runtipi/runtipi/releases',
    zipUrl: 'https://github.com/runtipi/runtipi/archive/refs/heads/master.zip',
    installCommand: 'curl -L https://setup.runtipi.io | bash',
    installGuide: '1. Execute o script. 2. Siga as instruções no terminal.',
    supportedStacks: [
      { name: 'Loja de Apps Pronta', description: 'Mais de 200 aplicativos que você instala com um clique.' },
      { name: 'Fotos e Arquivos', description: 'Immich e Nextcloud para guardar suas memórias.' },
      { name: 'Segurança de Senhas', description: 'Vaultwarden para nunca mais esquecer uma senha.' }
    ],
    installationSteps: [
      { title: 'Script de Instalação', description: 'Execute o comando de instalação automática.', command: 'curl -L https://setup.runtipi.io | bash' },
      { title: 'Configuração', description: 'Siga as instruções no terminal para finalizar o setup.' },
      { title: 'Acesso', description: 'Acesse o painel web pelo IP do servidor.', command: 'http://seu-ip' }
    ],
    supportedDistros: [
      { name: 'Ubuntu 20.04+', command: 'curl -L https://setup.runtipi.io | bash' },
      { name: 'Debian 11+', command: 'curl -L https://setup.runtipi.io | bash' },
      { name: 'Alpine Linux 3.16+', command: 'apk add curl bash && curl -L https://setup.runtipi.io | bash' }
    ],
    deployMethods: { 
      dragNDrop: false, 
      autoDeploy: false, 
      ftp: false, 
      upload: true, 
      cli: true 
    },
    deployDetails: {
      upload: {
        description: 'Instale qualquer app da loja com um clique ou suba seus próprios arquivos Docker Compose.',
        script: '# No painel: App Store -> Custom App'
      },
      cli: {
        description: 'Use a CLI do Tipi para gerenciar o estado do servidor e dos aplicativos instalados.',
        script: './runtipi-cli restart'
      }
    },
    deployDescription: 'A instalação é feita quase inteiramente pela loja de apps interna. Você também pode subir arquivos de configuração via painel.',
    applicabilityMetrics: { enterpriseReady: 30, researchFocus: 10, personalUse: 95, edgeComputing: 85 }
  },
  {
    id: 'easypanel',
    position: 7,
    name: 'EasyPanel',
    focus: 'Painel leve pra VPS pequeno',
    advantages: [
      { tag: 'Roda em máquina fraca', explanation: 'Otimizado para funcionar até em servidores com pouca memória (1GB RAM).', youtubeUrl: 'https://www.youtube.com/results?search_query=easypanel+setup' },
      { tag: 'Git + SSL auto', explanation: 'Conecta ao seu código e gera cadeados de segurança (HTTPS) automaticamente.' },
      { tag: 'Rápido', explanation: 'Interface veloz e deploys que terminam em poucos segundos.' }
    ],
    examples: 'Landing Pages de Alta Performance, APIs em Micro-VPS, Sites Estáticos com SSL Automático',
    detailedExamples: [
      { 
        title: 'Hospedagem de Landing Pages de Conversão', 
        description: 'Suba sites estáticos ou em PHP em servidores de baixo custo com performance otimizada. Benefícios: Carregamento ultra-rápido para melhor SEO, certificados SSL renovados automaticamente e interface extremamente leve que não consome a RAM preciosa do seu servidor de entrada.' 
      },
      { 
        title: 'Micro-APIs Escaláveis para Startups', 
        description: 'Deploy de pequenas APIs em Node.js, Python ou Go com isolamento Docker simplificado. Benefícios: Facilidade para gerenciar variáveis de ambiente, logs em tempo real integrados no painel e deploy via Git que economiza horas de configuração manual.' 
      },
      { 
        title: 'Ambiente de Desenvolvimento Remoto', 
        description: 'Configure um servidor de desenvolvimento acessível de qualquer lugar para codar fora de casa. Benefícios: Consistência de ambiente entre diferentes máquinas, facilidade para compartilhar demos ao vivo e segurança de dados ao manter o código em seu próprio servidor.' 
      }
    ],
    hardwareMin: '1–2 GB / 1 núcleo / 20 GB',
    hardwareRec: '2–4 GB / 2 núcleos / 40 GB SSD',
    difficulty: 'Muito fácil',
    targetAudience: 'VPS barato, projetos minimalistas',
    subcategories: ['Budget Devs', 'Minimalists'],
    repoUrl: 'https://github.com/easypanel-io/easypanel',
    downloadUrl: 'https://get.easypanel.io',
    installCommand: 'curl -sSL https://get.easypanel.io | sh',
    installGuide: '1. Execute o script. 2. Acesse a porta 8800.',
    supportedStacks: [
      { name: 'Sites Leves', description: 'Perfeito para blogs e sites que não precisam de muita potência.' },
      { name: 'Pequenos Sistemas', description: 'APIs e ferramentas internas para sua empresa.' },
      { name: 'Certificados Grátis', description: 'HTTPS automático para todos os seus sites.' }
    ],
    installationSteps: [
      { title: 'Instalação', description: 'Execute o script de instalação oficial.', command: 'curl -sSL https://easypanel.io/install.sh | sh' },
      { title: 'Acesso', description: 'Acesse o painel web para configuração inicial.', command: 'http://seu-ip:3000' }
    ],
    supportedDistros: [
      { name: 'Ubuntu 20.04+', command: 'curl -sSL https://get.easypanel.io | sh' },
      { name: 'Debian 10+', command: 'curl -sSL https://get.easypanel.io | sh' },
      { name: 'Alpine Linux 3.18+', command: 'apk add curl bash && curl -sSL https://get.easypanel.io | sh' }
    ],
    deployMethods: { 
      dragNDrop: false, 
      autoDeploy: true, 
      ftp: false, 
      upload: false, 
      cli: true 
    },
    deployDetails: {
      autoDeploy: {
        description: 'Conecte seu GitHub e o Easypanel fará o deploy automático a cada novo commit.',
        script: 'git push origin main'
      },
      cli: {
        description: 'Gerencie seus projetos e serviços diretamente pelo terminal usando a CLI oficial.',
        script: 'easypanel deploy'
      }
    },
    deployDescription: 'Conecte seu repositório Git para deploys automáticos ou use a CLI para gerenciar seus projetos.',
    applicabilityMetrics: { enterpriseReady: 60, researchFocus: 20, personalUse: 90, edgeComputing: 70 }
  },
  {
    id: 'yunohost',
    position: 8,
    name: 'YunoHost',
    focus: 'Servidor completo pronto',
    advantages: [
      { tag: '+400 apps', explanation: 'Uma das maiores lojas de aplicativos self-hosted do mundo.' },
      { tag: 'Domínio/email/SSL fácil', explanation: 'Gerencie seu próprio servidor de e-mail e endereços web sem dor de cabeça.' },
      { tag: 'Maduro', explanation: 'Projeto com anos de estrada, extremamente estável e com grande comunidade.' }
    ],
    examples: 'Servidor de E-mail Profissional, Nuvem Colaborativa com Nextcloud, Chat Privado com Matrix',
    detailedExamples: [
      { 
        title: 'Servidor de E-mail Profissional Independente', 
        description: 'Configure seu próprio servidor de e-mail com suporte a IMAP, SMTP e webmail moderno. Benefícios: Fim das taxas mensais por usuário, privacidade total das suas mensagens e ferramentas antispam de nível corporativo integradas nativamente.' 
      },
      { 
        title: 'Escritório Digital Colaborativo Self-Hosted', 
        description: 'Hospede Nextcloud para arquivos, OnlyOffice para edição de documentos e Matrix para chat em tempo real. Benefícios: Alternativa soberana ao Google Workspace/Microsoft 365, controle total sobre permissões de dados e sem limites artificiais de armazenamento.' 
      },
      { 
        title: 'Plataforma de Blog e Conteúdo', 
        description: 'Instale WordPress, Ghost ou WriteFreely para publicar seus pensamentos sem censura. Benefícios: Propriedade total do seu conteúdo, facilidade de backup e uma vasta seleção de plugins e temas instaláveis com um clique.' 
      }
    ],
    hardwareMin: '2 GB / 1–2 núcleos / 20–30 GB',
    hardwareRec: '4–8 GB / 2–4 núcleos / 100 GB+',
    difficulty: 'Fácil',
    targetAudience: 'Não-programador querendo tudo rápido',
    subcategories: ['Non-Tech Users', 'Self-Hosting Advocates'],
    repoUrl: 'https://github.com/YunoHost/yunohost',
    downloadUrl: 'https://yunohost.org/en/install',
    installCommand: 'Follow official ISO installation guide',
    installGuide: '1. Baixe a ISO. 2. Grave no pendrive. 3. Siga o instalador.',
    supportedStacks: [
      { name: 'E-mail Próprio', description: 'Tenha seu e-mail profissional sem depender de grandes empresas.' },
      { name: 'Chat e Mensagens', description: 'XMPP e Matrix para conversar com privacidade.' },
      { name: 'Nuvem Completa', description: 'Arquivos, contatos e calendários sincronizados.' }
    ],
    installationSteps: [
      { title: 'Instalação', description: 'Execute o script de instalação oficial.', command: 'curl https://install.yunohost.org | bash' },
      { title: 'Pós-Instalação', description: 'Siga o guia de configuração inicial via web ou terminal.', command: 'yunohost tools postinstall' }
    ],
    supportedDistros: [
      { name: 'Debian 11/12 (Recomendado)', command: 'curl https://install.yunohost.org | bash' },
      { name: 'Raspberry Pi OS', command: 'curl https://install.yunohost.org | bash' },
      { name: 'Alpine Linux 3.19+', command: 'apk add curl bash && curl https://install.yunohost.org | bash' }
    ],
    deployMethods: { 
      dragNDrop: false, 
      autoDeploy: false, 
      ftp: true, 
      upload: true, 
      cli: true 
    },
    deployDetails: {
      ftp: {
        description: 'Cada usuário tem seu próprio espaço SFTP para gerenciar arquivos de sites e apps.',
        script: 'sftp usuario@seu-dominio.com'
      },
      upload: {
        description: 'Instale centenas de apps empacotados pela comunidade diretamente pelo painel web.',
        script: '# Painel -> Aplicações -> Instalar'
      },
      cli: {
        description: 'Comande todo o servidor, usuários e domínios através de uma CLI extremamente completa.',
        script: 'yunohost app install wordpress'
      }
    },
    deployDescription: 'Focado em uma interface web onde você escolhe o app e ele é instalado. Suporta upload de scripts de instalação customizados.',
    applicabilityMetrics: { enterpriseReady: 50, researchFocus: 20, personalUse: 95, edgeComputing: 60 }
  },
  {
    id: 'kamal',
    position: 9,
    name: 'Kamal',
    focus: 'Deploy simples via SSH',
    advantages: [
      { tag: 'YAML fácil', explanation: 'Configuração simples através de um único arquivo de texto que qualquer um pode ler.' },
      { tag: 'Zero downtime', explanation: 'Atualize seu aplicativo sem que ele fique fora do ar nem por um milissegundo.' },
      { tag: 'Qualquer VPS', explanation: 'Funciona em qualquer servidor que tenha acesso via SSH, sem depender de painéis complexos.' }
    ],
    examples: 'Deploy de Aplicações Ruby on Rails, Sites Laravel com Zero Downtime, Microserviços Python',
    detailedExamples: [
      { 
        title: 'Deploy de App Rails em Produção Real', 
        description: 'Gerencie o deploy de uma aplicação Ruby on Rails complexa em múltiplos servidores via SSH de forma automatizada. Benefícios: Processo de deploy extremamente rápido, rollback instantâneo se algo der errado e configuração via YAML que facilita o versionamento da infraestrutura como código.' 
      },
      { 
        title: 'Infraestrutura de Microserviços de Alta Performance', 
        description: 'Use o Kamal para orquestrar diferentes serviços Docker em servidores distintos sem o overhead de um painel pesado. Benefícios: Independência total de provedores de nuvem específicos, custo fixo de VPS e controle absoluto sobre o ciclo de vida dos containers.' 
      },
      { 
        title: 'Hospedagem de APIs em Go/Rust', 
        description: 'Deploy de binários de alta performance com gerenciamento de tráfego integrado. Benefícios: Latência mínima, facilidade para gerenciar múltiplas versões da mesma API e segurança robusta através de comunicação SSH direta.' 
      }
    ],
    hardwareMin: '1–2 GB / 1 núcleo / 20 GB',
    hardwareRec: '4 GB / 2 núcleos / 40 GB SSD',
    difficulty: 'Fácil',
    targetAudience: 'Dev que quer controle total sem PaaS',
    subcategories: ['Ruby on Rails Devs', 'Laravel Devs'],
    repoUrl: 'https://github.com/basecamp/kamal',
    downloadUrl: 'https://rubygems.org/gems/kamal',
    installCommand: 'gem install kamal',
    installGuide: '1. Instale a gem. 2. Configure o deploy.yml.',
    supportedStacks: [
      { name: 'Apps Ruby on Rails', description: 'Otimizado para a stack favorita da Basecamp.' },
      { name: 'Apps Node.js/Python', description: 'Funciona com qualquer aplicação Dockerizada.' },
      { name: 'Bancos de Dados', description: 'Gerencie acessórios como Postgres e Redis via Docker.' }
    ],
    installationSteps: [
      { title: 'Instalar Ruby', description: 'O Kamal é uma Gem do Ruby, então você precisa do Ruby instalado localmente.' },
      { title: 'Instalar Kamal', description: 'Instale a gem do Kamal.', command: 'gem install kamal' },
      { title: 'Inicializar Projeto', description: 'Crie os arquivos de configuração iniciais.', command: 'kamal init' },
      { title: 'Configurar Servidores', description: 'Edite o arquivo config/deploy.yml com os IPs dos seus servidores.' },
      { title: 'Deploy', description: 'Execute o comando de deploy para subir sua aplicação.', command: 'kamal deploy' }
    ],
    supportedDistros: [
      { name: 'Qualquer Linux com Docker & SSH', command: 'kamal setup (após configurar deploy.yml)' },
      { name: 'Alpine Linux 3.16+', command: 'apk add docker ruby && gem install kamal' }
    ],
    deployMethods: { 
      dragNDrop: false, 
      autoDeploy: false, 
      ftp: false, 
      upload: false, 
      cli: true 
    },
    deployDetails: {
      cli: {
        description: 'Todo o processo é via CLI: você configura um arquivo YAML local e roda "kamal deploy" para subir seu app via SSH.',
        script: 'kamal deploy'
      }
    },
    deployDescription: 'Todo o processo é via CLI: você configura um arquivo YAML local e roda "kamal deploy" para subir seu app via SSH.',
    applicabilityMetrics: { enterpriseReady: 75, researchFocus: 20, personalUse: 60, edgeComputing: 50 }
  },
  {
    id: 'podman',
    position: 10,
    name: 'Podman + Desktop',
    focus: 'Containers mais seguros (sem root)',
    advantages: [
      { tag: 'Seguro', explanation: 'Arquitetura focada em segurança, rodando containers sem privilégios desnecessários.' },
      { tag: 'Interface desktop', explanation: 'Um aplicativo visual para Windows, Mac e Linux para gerenciar tudo localmente.' },
      { tag: 'Kubernetes compatível', explanation: 'Perfeito para quem quer começar pequeno e depois crescer para clusters gigantes.' }
    ],
    examples: 'Desenvolvimento Local Seguro, Servidor de Containers sem Root, Alternativa Leve ao Docker Desktop',
    detailedExamples: [
      { 
        title: 'Ambiente de Dev Seguro e sem Privilégios', 
        description: 'Rode seus containers de desenvolvimento sem precisar de acesso root no seu sistema operacional principal. Benefícios: Segurança superior para o sistema hospedeiro, isolamento total de processos e facilidade para rodar em ambientes corporativos com políticas restritivas.' 
      },
      { 
        title: 'Alternativa FOSS ao Docker Desktop', 
        description: 'Use o Podman Desktop como uma interface visual gratuita, leve e de código aberto para gerenciar containers. Benefícios: Compatibilidade total com comandos Docker, menor consumo de recursos em repouso e suporte nativo para exportar pods para o Kubernetes.' 
      },
      { 
        title: 'Laboratório Kubernetes Local (Kind/Minikube)', 
        description: 'Use o Podman como backend para rodar clusters Kubernetes locais para testes de arquitetura. Benefícios: Rapidez no ciclo de feedback, facilidade para simular ambientes complexos de nuvem e baixo overhead de rede comparado a máquinas virtuais.' 
      }
    ],
    hardwareMin: '2 GB / 2 núcleos / 20 GB',
    hardwareRec: '4–8 GB / 4 núcleos / 50 GB SSD',
    difficulty: 'Médio',
    targetAudience: 'Segurança alta, alternativa Docker',
    subcategories: ['Security Focused', 'Enterprise Devs'],
    repoUrl: 'https://github.com/containers/podman',
    downloadUrl: 'https://podman-desktop.io/',
    installCommand: 'sudo apt install podman',
    installGuide: '1. Instale via gerenciador de pacotes. 2. Baixe o Podman Desktop.',
    supportedStacks: [
      { name: 'Containers OCI', description: 'Compatibilidade total com imagens Docker.' },
      { name: 'Pods Kubernetes', description: 'Agrupe containers como se estivessem no K8s.' },
      { name: 'Ambientes de Dev', description: 'Ideal para substituir o Docker Desktop.' }
    ],
    installationSteps: [
      { title: 'Instalação Linux', description: 'Instale o Podman usando o gerenciador de pacotes da sua distro.', command: 'sudo apt install podman' },
      { title: 'Podman Desktop', description: 'Baixe e instale o Podman Desktop para uma interface visual.' },
      { title: 'Verificar Instalação', description: 'Confira se o Podman está funcionando corretamente.', command: 'podman --version' }
    ],
    supportedDistros: [
      { name: 'Fedora/RHEL (Nativo)', command: 'sudo dnf install podman' },
      { name: 'Ubuntu 22.04+', command: 'sudo apt update && sudo apt install podman' },
      { name: 'Debian 11+', command: 'sudo apt update && sudo apt install podman' },
      { name: 'Alpine Linux 3.16+', command: 'apk add podman' }
    ],
    deployMethods: { 
      dragNDrop: false, 
      autoDeploy: false, 
      ftp: false, 
      upload: false, 
      cli: true 
    },
    deployDetails: {
      cli: {
        description: 'Gerenciamento via terminal (CLI) ou através do aplicativo Podman Desktop para uma experiência visual.',
        script: 'podman run -d --name my-app my-image'
      }
    },
    deployDescription: 'Gerenciamento via terminal (CLI) ou através do aplicativo Podman Desktop para uma experiência visual.',
    applicabilityMetrics: { enterpriseReady: 80, researchFocus: 60, personalUse: 85, edgeComputing: 75 }
  },
  {
    id: 'rancher',
    position: 11,
    name: 'Rancher',
    focus: 'Gerenciar Kubernetes profissional',
    advantages: [
      { tag: 'Painel completo', explanation: 'A ferramenta definitiva para gerenciar múltiplos clusters de servidores de uma vez.' },
      { tag: 'Multi-cluster', explanation: 'Controle servidores em diferentes nuvens (AWS, Google, DigitalOcean) de um só lugar.' },
      { tag: 'Alertas prontos', explanation: 'Sistema de avisos que te notifica se algo parar de funcionar ou se o servidor estiver cheio.' }
    ],
    examples: 'Gestão de Clusters Kubernetes Multi-Cloud, Governança de TI Corporativa, Automação de Infraestrutura',
    detailedExamples: [
      { 
        title: 'Central de Comando Kubernetes Multi-Cloud', 
        description: 'Gerencie clusters na AWS, Google Cloud e servidores locais em um único painel Rancher unificado. Benefícios: Padronização total de segurança em toda a empresa, facilidade para provisionar novos clusters em minutos e visão unificada de custos e consumo de recursos.' 
      },
      { 
        title: 'Self-Service para Equipes de Desenvolvimento', 
        description: 'Permita que times criem seus próprios namespaces e deploys com limites de recursos pré-definidos. Benefícios: Agilidade extrema para o time de desenvolvimento, controle total para o time de infraestrutura e redução drástica de tickets de suporte manual.' 
      },
      { 
        title: 'Segurança e Conformidade Corporativa', 
        description: 'Implemente políticas de segurança (Network Policies) e controle de acesso (RBAC) em todos os seus clusters. Benefícios: Garantia de conformidade com normas de auditoria, isolamento de rede entre diferentes departamentos e proteção contra acessos não autorizados.' 
      }
    ],
    hardwareMin: '4–8 GB / 4 núcleos / 50 GB',
    hardwareRec: '16 GB+ / 8 núcleos / 100 GB+ SSD',
    difficulty: 'Difícil',
    targetAudience: 'Time DevOps Kubernetes enterprise',
    subcategories: ['DevOps Teams', 'Enterprise Architects'],
    repoUrl: 'https://github.com/rancher/rancher',
    downloadUrl: 'https://hub.docker.com/r/rancher/rancher',
    installCommand: 'docker run -d --restart=unless-stopped -p 80:80 -p 443:443 rancher/rancher',
    installGuide: '1. Execute o container Rancher. 2. Acesse via HTTPS.',
    supportedStacks: [
      { name: 'Clusters Kubernetes (K8s)', description: 'Gestão profissional de orquestração.' },
      { name: 'Helm Charts', description: 'Instale aplicações complexas com um clique.' },
      { name: 'Segurança RBAC', description: 'Controle fino de quem acessa o quê.' }
    ],
    installationSteps: [
      { title: 'Docker', description: 'O Rancher roda como um container Docker.' },
      { title: 'Instalação', description: 'Rode o comando Docker para iniciar o servidor do Rancher.', command: 'docker run -d --restart=unless-stopped -p 80:80 -p 443:443 --privileged rancher/rancher' },
      { title: 'Acesso Web', description: 'Acesse o painel via HTTPS para configurar a senha inicial.', command: 'https://seu-ip' }
    ],
    supportedDistros: [
      { name: 'Ubuntu 20.04/22.04 (Docker)', command: 'docker run -d --restart=unless-stopped -p 80:80 -p 443:443 --privileged rancher/rancher' },
      { name: 'RHEL/CentOS (Docker)', command: 'docker run -d --restart=unless-stopped -p 80:80 -p 443:443 --privileged rancher/rancher' },
      { name: 'Alpine Linux (com Docker)', command: 'apk add docker && docker run ...' }
    ],
    deployMethods: { 
      dragNDrop: false, 
      autoDeploy: true, 
      ftp: false, 
      upload: true, 
      cli: true 
    },
    deployDetails: {
      autoDeploy: {
        description: 'Integração nativa com repositórios Git para Continuous Delivery via Fleet.',
        script: '# No painel: Continuous Delivery -> Git Repos'
      },
      upload: {
        description: 'Importe arquivos YAML do Kubernetes ou Helm Charts diretamente pelo painel.',
        script: '# No painel: Import YAML'
      },
      cli: {
        description: 'Use a CLI do Rancher ou kubectl para gerenciar seus clusters remotamente.',
        script: 'rancher up'
      }
    },
    deployDescription: 'Gerencie clusters Kubernetes através do painel web (upload de YAML) ou via CLI (kubectl/rancher cli).',
    applicabilityMetrics: { enterpriseReady: 100, researchFocus: 50, personalUse: 30, edgeComputing: 60 }
  },
  {
    id: 'kubesphere',
    position: 12,
    name: 'KubeSphere',
    focus: 'Kubernetes tudo-em-um amigável',
    advantages: [
      { tag: 'Pipeline CI/CD', explanation: 'Automatize o ciclo de vida das suas aplicações do código ao deploy.' },
      { tag: 'Monitoramento', explanation: 'Dashboards integrados para observar a saúde do seu cluster em tempo real.' },
      { tag: 'Loja de Apps', explanation: 'Instale serviços complexos com apenas um clique através de Helm.' }
    ],
    examples: 'Plataforma de Microserviços para Agências, Pipeline CI/CD Moderno, Loja de Apps Interna',
    detailedExamples: [
      { 
        title: 'Plataforma de Desenvolvimento Cloud-Native Unificada', 
        description: 'Ofereça aos seus desenvolvedores um ambiente K8s completo com monitoramento, logging e service mesh inclusos. Benefícios: Redução massiva do tempo de setup de novos projetos, visibilidade total da saúde das aplicações e ferramentas de debugging visual integradas.' 
      },
      { 
        title: 'Modernização de Aplicações Monolíticas Legadas', 
        description: 'Migre apps antigos para containers com orquestração KubeSphere de forma simplificada. Benefícios: Facilidade para implementar estratégias de deploy avançadas (Canary, Blue-Green), auto-scaling inteligente baseado em tráfego e alta disponibilidade nativa.' 
      },
      { 
        title: 'Loja de Aplicativos Interna Corporativa', 
        description: 'Crie um catálogo de serviços pré-aprovados que seus times podem instalar com um clique. Benefícios: Padronização de versões de software, facilidade para distribuir ferramentas internas e governança sobre o que é rodado no cluster.' 
      }
    ],
    hardwareMin: '8 GB / 4 núcleos / 50 GB',
    hardwareRec: '16–32 GB / 8 núcleos / 100 GB+',
    difficulty: 'Difícil',
    targetAudience: 'Kubernetes completo com painel fácil',
    subcategories: ['Cloud Native Devs', 'K8s Operators'],
    repoUrl: 'https://github.com/kubesphere/kubesphere',
    downloadUrl: 'https://kubesphere.io/docs/quickstart/introduction/',
    installCommand: './kk create cluster --name demo',
    installGuide: '1. Baixe o KubeKey. 2. Execute o comando de criação.',
    supportedStacks: [
      { name: 'Clusters Kubernetes', description: 'Gestão completa de orquestração cloud-native.' },
      { name: 'Microserviços Java/Go', description: 'Ideal para arquiteturas corporativas modernas.' },
      { name: 'DevOps Tools', description: 'Jenkins, SonarQube e outras ferramentas integradas.' }
    ],
    installationSteps: [
      { title: 'Baixar KubeKey', description: 'Baixe o binário do KubeKey no seu servidor.', command: 'curl -L https://github.com/kubesphere/kubekey/releases/download/v3.0.13/kubekey-v3.0.13-linux-amd64.tar.gz | tar -xz' },
      { title: 'Criar Cluster', description: 'Inicie a criação do cluster Kubernetes.', command: './kk create cluster --with-kubernetes v1.22.12 --with-kubesphere v3.3.1' },
      { title: 'Acompanhar', description: 'Aguarde a finalização e anote os dados de acesso.' }
    ],
    supportedDistros: [
      { name: 'Ubuntu 20.04/22.04', command: './kk create cluster ...' },
      { name: 'Debian 10/11', command: './kk create cluster ...' },
      { name: 'CentOS 7/8', command: './kk create cluster ...' },
      { name: 'Alpine Linux (Experimental)', command: 'apk add curl bash && ./kk create cluster ...' }
    ],
    deployMethods: { 
      dragNDrop: false, 
      autoDeploy: true, 
      ftp: false, 
      upload: true, 
      cli: true 
    },
    deployDetails: {
      autoDeploy: {
        description: 'Pipelines CI/CD integrados que buscam seu código no Git e fazem o deploy automático no cluster.',
        script: '# No painel: DevOps Projects -> Create Pipeline'
      },
      upload: {
        description: 'Suba manifestos Kubernetes (YAML) ou Helm Charts através da interface visual.',
        script: '# No painel: Application Workloads -> Create'
      },
      cli: {
        description: 'Controle total do cluster via kubectl ou através da CLI do KubeSphere.',
        script: 'kubectl apply -f deployment.yaml'
      }
    },
    deployDescription: 'Suporta GitOps para deploy automático, upload de manifestos YAML no painel ou uso da CLI para controle total.',
    applicabilityMetrics: { enterpriseReady: 95, researchFocus: 40, personalUse: 20, edgeComputing: 50 }
  },
  {
    id: 'openfaas',
    position: 13,
    name: 'OpenFaaS',
    focus: 'Funções serverless sob demanda',
    advantages: [
      { tag: 'Escala auto', explanation: 'Suas funções crescem automaticamente conforme a demanda e diminuem para economizar.' },
      { tag: 'Painel dedicado', explanation: 'Interface simples para gerenciar e testar suas funções serverless.' },
      { tag: 'Multi-linguagem', explanation: 'Escreva funções em Python, Node.js, Go, Ruby e muito mais.' }
    ],
    examples: 'Processamento de Webhooks em Tempo Real, Redimensionamento de Imagens On-the-Fly, Tarefas Agendadas Serverless',
    detailedExamples: [
      { 
        title: 'Backend Serverless de Altíssima Eficiência', 
        description: 'Rode funções Python, Go ou Node.js que escalam automaticamente apenas quando recebem tráfego real. Benefícios: Economia extrema de recursos do servidor (paga apenas pelo tempo de execução), facilidade para criar APIs rápidas e integração nativa com o ecossistema Kubernetes.' 
      },
      { 
        title: 'Automação de Fluxos de Dados Orientada a Eventos', 
        description: 'Crie funções disparadas por eventos externos como uploads de arquivos, webhooks ou mensagens em filas. Benefícios: Desacoplamento total de sistemas, facilidade para manter e testar funções isoladas e suporte a múltiplas linguagens no mesmo cluster.' 
      },
      { 
        title: 'Processamento de Imagens e Vídeos On-Demand', 
        description: 'Use funções serverless para redimensionar imagens ou processar vídeos assim que são enviados. Benefícios: Escalabilidade instantânea para picos de carga, redução de latência para o usuário final e simplicidade no gerenciamento de tarefas pesadas.' 
      }
    ],
    hardwareMin: '2–4 GB / 2 núcleos / 20 GB',
    hardwareRec: '8 GB / 4 núcleos / 50 GB SSD',
    difficulty: 'Médio',
    targetAudience: 'Funções pequenas sem cloud pago',
    subcategories: ['Serverless Devs', 'Automation Engineers'],
    repoUrl: 'https://github.com/openfaas/faas',
    downloadUrl: 'https://www.openfaas.com/',
    installCommand: 'arkade get faas-cli',
    installGuide: '1. Instale a CLI. 2. Deploy via Helm ou arkade.',
    supportedStacks: [
      { name: 'Funções Serverless', description: 'Pequenos pedaços de código que rodam sob demanda.' },
      { name: 'APIs de Eventos', description: 'Responda a webhooks e mensagens em filas.' },
      { name: 'Processamento de Dados', description: 'Ideal para tarefas rápidas e isoladas.' }
    ],
    installationSteps: [
      { title: 'Instalar CLI', description: 'Use o arkade para baixar a CLI do OpenFaaS.', command: 'arkade get faas-cli' },
      { title: 'Instalar OpenFaaS', description: 'Instale o OpenFaaS no seu cluster Kubernetes.', command: 'arkade install openfaas' },
      { title: 'Login', description: 'Siga as instruções para obter a senha do admin e fazer login.', command: 'faas-cli login' }
    ],
    supportedDistros: [
      { name: 'Qualquer K8s (Ubuntu/Debian)', command: 'arkade install openfaas' },
      { name: 'Alpine Linux (com K8s)', command: 'apk add curl && arkade install openfaas' }
    ],
    deployMethods: { 
      dragNDrop: false, 
      autoDeploy: false, 
      ftp: false, 
      upload: false, 
      cli: true 
    },
    deployDetails: {
      cli: {
        description: 'O deploy de funções é feito via CLI (faas-cli deploy) ou através do dashboard web colando o código da função.',
        script: 'faas-cli up -f my-function.yml'
      }
    },
    deployDescription: 'O deploy de funções é feito via CLI (faas-cli deploy) ou através do dashboard web colando o código da função.',
    applicabilityMetrics: { enterpriseReady: 85, researchFocus: 70, personalUse: 40, edgeComputing: 90 }
  },
  {
    id: 'swiftwave',
    position: 14,
    name: 'Swiftwave',
    focus: 'Hospedar apps leve',
    advantages: [
      { tag: 'Pouca memória', explanation: 'Otimizado para rodar em servidores pequenos com recursos limitados.' },
      { tag: 'Fácil', explanation: 'Interface intuitiva que simplifica o gerenciamento de containers Docker.' },
      { tag: 'Bom pra VPS pequeno', explanation: 'Ideal para quem quer economizar e rodar vários apps em uma única máquina.' }
    ],
    examples: 'Deploy de MVPs Rápidos, Hospedagem de Blogs Pessoais, APIs Leves para Projetos Indie',
    detailedExamples: [
      { 
        title: 'Hospedagem de MVP de Baixíssimo Custo', 
        description: 'Suba sua aplicação web em um VPS de entrada com performance surpreendente e painel leve. Benefícios: Interface simplificada para quem não quer lidar com Docker puro, SSL automático via Let\'s Encrypt e deploy via Git que agiliza o lançamento do seu produto.' 
      },
      { 
        title: 'Central de Projetos Pessoais e Portfólio', 
        description: 'Gerencie múltiplos sites pequenos e experimentos em um único servidor de forma organizada. Benefícios: Baixíssimo consumo de recursos do painel administrativo, facilidade para monitorar logs de erro e custo fixo mensal sem surpresas na fatura.' 
      },
      { 
        title: 'Hospedagem de Bots e Automações', 
        description: 'Rode bots de Telegram, Discord ou scripts de automação de forma estável e isolada. Benefícios: Reinicialização automática em caso de falha, gerenciamento fácil de variáveis de ambiente e baixo overhead de sistema.' 
      }
    ],
    hardwareMin: '2 GB / 1–2 núcleos / 20 GB',
    hardwareRec: '4 GB / 2 núcleos / 40 GB SSD',
    difficulty: 'Fácil',
    targetAudience: 'Hardware limitado, alternativa leve',
    subcategories: ['MVP Builders', 'Resource Conscious'],
    repoUrl: 'https://github.com/swiftwave/swiftwave',
    downloadUrl: 'https://swiftwave.org/',
    installCommand: 'curl -sSL https://swiftwave.org/install.sh | sh',
    installGuide: '1. Execute o script. 2. Siga as instruções.',
    supportedStacks: [
      { name: 'Apps Docker', description: 'Qualquer aplicação que possa ser empacotada em um container.' },
      { name: 'Sites Estáticos', description: 'Hospede seus portfólios e landing pages com facilidade.' },
      { name: 'Bancos de Dados Leves', description: 'SQLite, Redis e outros serviços essenciais.' }
    ],
    installationSteps: [
      { title: 'Instalação', description: 'Rode o script de instalação oficial.', command: 'curl -sSL https://swiftwave.org/install.sh | sh' },
      { title: 'Configuração', description: 'Siga o assistente no terminal para configurar o domínio e SSL.' },
      { title: 'Acesso', description: 'Acesse o painel web para começar a criar seus apps.', command: 'http://seu-ip:3000' }
    ],
    supportedDistros: [
      { name: 'Ubuntu 20.04+', command: 'curl -sSL https://swiftwave.org/install.sh | sh' },
      { name: 'Debian 11+', command: 'curl -sSL https://swiftwave.org/install.sh | sh' },
      { name: 'Alpine Linux 3.17+', command: 'apk add curl bash && curl -sSL https://swiftwave.org/install.sh | sh' }
    ],
    deployMethods: { 
      dragNDrop: false, 
      autoDeploy: true, 
      ftp: false, 
      upload: false, 
      cli: true 
    },
    deployDetails: {
      autoDeploy: {
        description: 'Conecte seu repositório Git e o Swiftwave fará o deploy automático a cada novo commit.',
        script: 'git push origin main'
      },
      cli: {
        description: 'Gerencie seus aplicativos e serviços diretamente pelo terminal usando a CLI oficial.',
        script: 'swiftwave deploy'
      }
    },
    deployDescription: 'Conecte seu Git para deploy automático ou use a CLI para gerenciar seus aplicativos de forma leve.',
    applicabilityMetrics: { enterpriseReady: 55, researchFocus: 20, personalUse: 85, edgeComputing: 75 }
  },
  {
    id: 'zimaos',
    position: 15,
    name: 'Zima OS',
    focus: 'Sistema pra hardware Zima (NAS)',
    advantages: [
      { tag: 'Perfeito no ZimaBoard', explanation: 'Otimizado para tirar o máximo proveito do hardware Zima.' },
      { tag: 'Migra CasaOS fácil', explanation: 'Transição suave para quem já usa o ecossistema CasaOS.' },
      { tag: 'Focado em NAS', explanation: 'Ferramentas robustas para gerenciar seus arquivos e backups domésticos.' }
    ],
    examples: 'Sistema Operacional para NAS Doméstico, Central de Mídia com ZimaBoard, Servidor de Arquivos de Alta Performance',
    detailedExamples: [
      { 
        title: 'NAS Doméstico Inteligente e Centralizado', 
        description: 'Transforme seu hardware Zima em um servidor de arquivos robusto para toda a sua família. Benefícios: Interface otimizada para o hardware específico, facilidade para gerenciar múltiplos discos em RAID e aplicativos de backup integrados para fotos e documentos.' 
      },
      { 
        title: 'Laboratório de Virtualização e Containers Portátil', 
        description: 'Rode máquinas virtuais e containers Docker no seu ZimaBoard com facilidade e baixo consumo. Benefícios: Isolamento total de ambientes de teste, portabilidade para levar seu laboratório para qualquer lugar e suporte nativo a apps do CasaOS.' 
      },
      { 
        title: 'Servidor de Automação Industrial/IoT', 
        description: 'Use o ZimaBoard como gateway para coletar dados de sensores e controlar dispositivos IoT. Benefícios: Estabilidade de hardware industrial, facilidade para rodar Node-RED ou Home Assistant e conectividade robusta.' 
      }
    ],
    hardwareMin: '4 GB / 2 núcleos / 20–50 GB',
    hardwareRec: '8 GB / 4 núcleos / 100 GB+',
    difficulty: 'Fácil',
    targetAudience: 'Donos de hardware Zima',
    subcategories: ['ZimaBoard Owners', 'NAS Enthusiasts'],
    repoUrl: 'https://github.com/IceWhaleTech/ZimaOS',
    downloadUrl: 'https://www.zimaspace.com/zimaos',
    installCommand: 'Flash to ZimaBoard/ZimaBlade',
    installGuide: '1. Baixe a imagem. 2. Grave no disco do Zima.',
    supportedStacks: [
      { name: 'Armazenamento em Rede (NAS)', description: 'Gerencie seus discos e arquivos com segurança.' },
      { name: 'Apps de Mídia', description: 'Plex, Jellyfin e outras ferramentas de entretenimento.' },
      { name: 'Backups Pessoais', description: 'Proteja suas fotos e documentos automaticamente.' }
    ],
    installationSteps: [
      { title: 'Baixar Imagem', description: 'Baixe a versão mais recente do ZimaOS no site oficial.' },
      { title: 'Gravar no Disco', description: 'Use uma ferramenta como BalenaEtcher para gravar a imagem no drive do ZimaBoard.' },
      { title: 'Boot', description: 'Inicie o hardware com o drive gravado e acesse via rede local.' }
    ],
    supportedDistros: [
      { name: 'ZimaBoard/ZimaBlade (Nativo)', command: 'Flash image to drive' },
      { name: 'x86_64 Generic', command: 'Flash image to drive' },
      { name: 'Alpine Linux (com Docker)', command: 'apk add docker && docker run ...' }
    ],
    deployMethods: { 
      dragNDrop: true, 
      autoDeploy: false, 
      ftp: true, 
      upload: true, 
      cli: true 
    },
    deployDetails: {
      dragNDrop: {
        description: 'Gerenciamento de arquivos ultra-rápido via interface web, ideal para grandes bibliotecas de mídia.',
        script: '# Arraste arquivos para o Zima Files'
      },
      ftp: {
        description: 'Suporte nativo a protocolos de rede para montagem de drives remotos.',
        script: 'smb://zimaos-ip'
      },
      upload: {
        description: 'Instale apps da loja Zima ou suba seus próprios containers personalizados.',
        script: '# App Store -> Custom'
      },
      cli: {
        description: 'Acesse o terminal integrado para rodar comandos Docker manualmente se necessário.',
        script: 'zima-cli status'
      }
    },
    deployDescription: 'Otimizado para hardware ZimaBoard, com foco em armazenamento e performance de rede.',
    applicabilityMetrics: { enterpriseReady: 45, researchFocus: 20, personalUse: 100, edgeComputing: 85 }
  },
  {
    id: 'gitea-actions',
    position: 16,
    name: 'Gitea + Actions',
    focus: 'Git privado + CI/CD',
    advantages: [
      { tag: 'Leve', explanation: 'Consome pouquíssimos recursos, rodando até em um Raspberry Pi com folga.' },
      { tag: 'GitHub Actions-like', explanation: 'Automatize seus testes e deploys com uma sintaxe familiar.' },
      { tag: 'Ilimitado', explanation: 'Crie quantos repositórios e usuários quiser sem pagar taxas extras.' }
    ],
    examples: 'Hospedagem de Código Privado para Equipes, Pipeline CI/CD com Gitea Actions, Espelhamento de Repositórios GitHub',
    detailedExamples: [
      { 
        title: 'Servidor Git Privado para Equipes de Desenvolvimento', 
        description: 'Mantenha todo o código-fonte da sua empresa em um servidor interno seguro e ultra-rápido. Benefícios: Privacidade total dos seus repositórios, sem custos por usuário e performance superior em rede local comparado a serviços na nuvem.' 
      },
      { 
        title: 'Automação de Testes e Deploys (CI/CD)', 
        description: 'Use o Gitea Actions para rodar testes automáticos e deploys a cada commit enviado. Benefícios: Fluxo de trabalho idêntico ao GitHub Actions, facilidade para configurar runners próprios e integração total com o repositório sem sair do painel.' 
      },
      { 
        title: 'Espelhamento de Segurança de Repositórios Externos', 
        description: 'Crie cópias automáticas de seus repositórios do GitHub ou GitLab para backup local. Benefícios: Garantia de acesso ao código mesmo se o serviço externo cair, facilidade para migrar entre plataformas e histórico completo preservado.' 
      }
    ],
    hardwareMin: '1–2 GB / 1–2 núcleos / 20 GB',
    hardwareRec: '4 GB / 2 núcleos / 50 GB SSD',
    difficulty: 'Médio',
    targetAudience: 'Git + CI/CD 100% próprio',
    subcategories: ['Self-Hosted Git Users', 'Privacy Conscious Teams'],
    repoUrl: 'https://github.com/go-gitea/gitea',
    downloadUrl: 'https://dl.gitea.com/',
    installCommand: 'docker run -d --name=gitea -p 3000:3000 gitea/gitea:latest',
    installGuide: '1. Execute o container. 2. Configure via web.',
    supportedStacks: [
      { name: 'Repositórios Git', description: 'Hospedagem de código segura e privada.' },
      { name: 'Gitea Actions', description: 'Pipelines de CI/CD integrados ao seu repositório.' },
      { name: 'Wikis e Issues', description: 'Gerencie a documentação e bugs do seu projeto.' }
    ],
    installationSteps: [
      { title: 'Docker', description: 'O Gitea pode ser rodado facilmente via Docker.' },
      { title: 'Executar', description: 'Rode o container oficial do Gitea.', command: 'docker run -d --name=gitea -p 3000:3000 -v gitea_data:/data gitea/gitea:latest' },
      { title: 'Setup Web', description: 'Acesse o painel web para configurar o banco de dados e o admin.', command: 'http://seu-ip:3000' }
    ],
    supportedDistros: [
      { name: 'Qualquer Linux com Docker', command: 'docker run -d --name=gitea -p 3000:3000 gitea/gitea:latest' },
      { name: 'Ubuntu/Debian (Binário)', command: 'wget https://dl.gitea.com/gitea/v1.21.0/gitea-1.21.0-linux-amd64 && chmod +x gitea' },
      { name: 'Alpine Linux 3.16+', command: 'apk add gitea' }
    ],
    deployMethods: { 
      dragNDrop: false, 
      autoDeploy: true, 
      ftp: false, 
      upload: true, 
      cli: true 
    },
    deployDetails: {
      autoDeploy: {
        description: 'Crie pipelines CI/CD usando Gitea Actions para testar e publicar seu código automaticamente.',
        script: '# No repositório: .gitea/workflows/deploy.yml'
      },
      upload: {
        description: 'Suba arquivos diretamente pelo navegador para criar ou atualizar repositórios.',
        script: '# No repositório: Add file -> Upload file'
      },
      cli: {
        description: 'Interaja com o Gitea via Git CLI ou através da API REST para automações.',
        script: 'git push origin main'
      }
    },
    deployDescription: 'Deploy automático via Gitea Actions (similar ao GitHub Actions) ou através da CLI do Git.',
    applicabilityMetrics: { enterpriseReady: 80, researchFocus: 40, personalUse: 95, edgeComputing: 70 }
  },
  {
    id: 'k3s',
    position: 17,
    name: 'K3s + Rancher Desktop',
    focus: 'Kubernetes leve + testes locais',
    advantages: [
      { tag: 'Roda fácil', explanation: 'Kubernetes simplificado que instala em segundos com um único comando.' },
      { tag: 'Interface desktop', explanation: 'Use o Rancher Desktop para gerenciar seu cluster local visualmente.' },
      { tag: 'Baixo consumo', explanation: 'Ideal para dispositivos de borda (Edge) e hardware limitado.' }
    ],
    examples: 'Ambiente de Desenvolvimento Kubernetes Local, Testes de Manifestos YAML, Cluster K8s para Raspberry Pi',
    detailedExamples: [
      { 
        title: 'Cluster Kubernetes de Baixíssimo Consumo', 
        description: 'Rode um cluster Kubernetes completo em um Raspberry Pi ou mini-PC antigo com eficiência máxima. Benefícios: Baixíssimo consumo de RAM (menos de 512MB para o server), compatibilidade total com ferramentas K8s e facilidade para aprender orquestração real.' 
      },
      { 
        title: 'Laboratório de Testes de Deploy e Arquitetura', 
        description: 'Use o Rancher Desktop com K3s para testar seus manifestos YAML localmente antes de subir para a nuvem. Benefícios: Feedback imediato no desenvolvimento, ambiente isolado do sistema hospedeiro e facilidade para resetar o cluster em segundos.' 
      },
      { 
        title: 'Edge Computing e IoT Industrial', 
        description: 'Implemente o K3s em dispositivos de borda para processamento local de dados. Benefícios: Alta disponibilidade em hardware limitado, facilidade para gerenciar milhares de dispositivos remotamente e segurança robusta.' 
      }
    ],
    hardwareMin: '4 GB / 2 núcleos / 20 GB',
    hardwareRec: '8–16 GB / 4 núcleos / 50 GB SSD',
    difficulty: 'Médio',
    targetAudience: 'Aprendendo/testando Kubernetes local',
    subcategories: ['K8s Learners', 'Local Devs'],
    repoUrl: 'https://github.com/k3s-io/k3s',
    downloadUrl: 'https://rancherdesktop.io/',
    installCommand: 'curl -sfL https://get.k3s.io | sh -',
    installGuide: '1. Execute o script. 2. Configure o kubeconfig.',
    supportedStacks: [
      { name: 'Kubernetes Leve', description: 'Orquestração completa com pegada mínima de memória.' },
      { name: 'Apps Cloud-Native', description: 'Rode qualquer container compatível com K8s.' },
      { name: 'IoT e Edge', description: 'Perfeito para automação industrial e dispositivos remotos.' }
    ],
    installationSteps: [
      { title: 'Instalação', description: 'Rode o script de instalação oficial.', command: 'curl -sfL https://get.k3s.io | sh -' },
      { title: 'Permissões', description: 'Configure o acesso ao arquivo kubeconfig.', command: 'sudo chmod 644 /etc/rancher/k3s/k3s.yaml' },
      { title: 'Verificar', description: 'Confira se o nó está pronto.', command: 'kubectl get nodes' }
    ],
    supportedDistros: [
      { name: 'Ubuntu 20.04/22.04', command: 'curl -sfL https://get.k3s.io | sh -' },
      { name: 'Debian 10/11', command: 'curl -sfL https://get.k3s.io | sh -' },
      { name: 'Raspberry Pi OS', command: 'curl -sfL https://get.k3s.io | sh -' },
      { name: 'Alpine Linux 3.16+', command: 'apk add curl bash && curl -sfL https://get.k3s.io | sh -' }
    ],
    deployMethods: { 
      dragNDrop: false, 
      autoDeploy: false, 
      ftp: false, 
      upload: false, 
      cli: true 
    },
    deployDetails: {
      cli: {
        description: 'Gerenciamento focado em CLI (kubectl) para rodar containers e serviços em um cluster Kubernetes leve.',
        script: 'kubectl apply -f deployment.yaml'
      }
    },
    deployDescription: 'Gerenciamento focado em CLI (kubectl) para rodar containers e serviços em um cluster Kubernetes leve.',
    applicabilityMetrics: { enterpriseReady: 85, researchFocus: 60, personalUse: 70, edgeComputing: 100 }
  },
  {
    id: 'nomad',
    position: 18,
    name: 'Nomad (HashiCorp)',
    focus: 'Rodar jobs variados (containers + outros)',
    advantages: [
      { tag: 'Aceita tudo', explanation: 'Roda containers Docker, binários isolados, máquinas virtuais e mais.' },
      { tag: 'Integra HashiCorp', explanation: 'Conexão nativa com Consul (rede) e Vault (segredos).' },
      { tag: 'Simples escalar', explanation: 'Adicione novos servidores ao cluster de forma rápida e descomplicada.' }
    ],
    examples: 'Orquestração de Aplicações Legadas (Binários), Cluster de Microserviços Híbrido, Gestão de Tarefas em Lote',
    detailedExamples: [
      { 
        title: 'Modernização Gradual de Infraestrutura Híbrida', 
        description: 'Rode binários Java/Go legados e novos containers Docker no mesmo cluster Nomad de forma unificada. Benefícios: Transição suave para containers, gerenciamento simplificado de diferentes tipos de carga e facilidade para escalar serviços sob demanda.' 
      },
      { 
        title: 'Cluster de Alta Disponibilidade Simples e Robusto', 
        description: 'Configure um cluster Nomad em poucos minutos para garantir que seus aplicativos nunca parem de rodar. Benefícios: Recuperação automática de falhas, integração nativa com Consul para service discovery e Vault para gerenciamento de segredos.' 
      },
      { 
        title: 'Processamento de Jobs em Lote (Batch Processing)', 
        description: 'Use o Nomad para gerenciar tarefas pesadas que rodam periodicamente ou sob demanda. Benefícios: Escalonamento inteligente de recursos, priorização de tarefas e visibilidade total do progresso dos jobs.' 
      }
    ],
    hardwareMin: '4 GB / 2–4 núcleos / 50 GB',
    hardwareRec: '8–16 GB / 4–8 núcleos / 100 GB+',
    difficulty: 'Difícil',
    targetAudience: 'Stack HashiCorp ou workloads variados',
    subcategories: ['HashiCorp Users', 'Mixed Workload Operators'],
    repoUrl: 'https://github.com/hashicorp/nomad',
    downloadUrl: 'https://www.nomadproject.io/downloads',
    installCommand: 'sudo apt install nomad',
    installGuide: '1. Instale o pacote. 2. Configure o agente.',
    supportedStacks: [
      { name: 'Workloads Híbridos', description: 'Misture containers e apps legados no mesmo cluster.' },
      { name: 'Microserviços', description: 'Orquestração robusta para sistemas distribuídos.' },
      { name: 'Jobs em Lote', description: 'Excelente para processamento de dados e tarefas agendadas.' }
    ],
    installationSteps: [
      { title: 'Instalar Nomad', description: 'Adicione o repositório da HashiCorp e instale o Nomad.', command: 'sudo apt install nomad' },
      { title: 'Iniciar Agente', description: 'Inicie o Nomad em modo de desenvolvimento para testes.', command: 'nomad agent -dev' },
      { title: 'Acesso UI', description: 'Acesse a interface web do Nomad.', command: 'http://localhost:4646' }
    ],
    supportedDistros: [
      { name: 'Ubuntu/Debian', command: 'sudo apt update && sudo apt install nomad' },
      { name: 'RHEL/CentOS', command: 'sudo dnf install nomad' },
      { name: 'Alpine Linux 3.16+', command: 'apk add nomad' }
    ],
    deployMethods: { 
      dragNDrop: false, 
      autoDeploy: false, 
      ftp: false, 
      upload: false, 
      cli: true 
    },
    deployDetails: {
      cli: {
        description: 'O deploy é feito através de arquivos de job (.nomad) enviados via CLI para o servidor Nomad.',
        script: 'nomad job run my-app.nomad'
      }
    },
    deployDescription: 'O deploy é feito através de arquivos de job (.nomad) enviados via CLI para o servidor Nomad.',
    applicabilityMetrics: { enterpriseReady: 95, researchFocus: 50, personalUse: 40, edgeComputing: 80 }
  },
  {
    id: 'octelium',
    position: 19,
    name: 'Octelium',
    focus: 'Acesso zero trust unificado (VPN/ZTNA/PaaS)',
    advantages: [
      { tag: 'Zero-config', explanation: 'Configure redes seguras e acesso remoto sem mexer no roteador.' },
      { tag: 'VPN + Gateway', explanation: 'Proteja sua infraestrutura com túneis criptografados de ponta a ponta.' },
      { tag: 'Escalável', explanation: 'Cresça de um único servidor para uma rede global com facilidade.' }
    ],
    examples: 'Acesso Remoto Seguro a Homelab, Alternativa ao ngrok para Desenvolvedores, Gateway de Rede Zero Trust',
    detailedExamples: [
      { 
        title: 'Acesso Seguro ao Homelab sem Port-Forwarding', 
        description: 'Acesse seu Home Assistant, Plex ou arquivos de qualquer lugar do mundo sem abrir portas perigosas no roteador. Benefícios: Segurança total contra ataques externos, facilidade extrema de configuração e túneis criptografados de ponta a ponta.' 
      },
      { 
        title: 'Exposição de Localhost para Clientes e Demos', 
        description: 'Mostre o progresso de um site rodando no seu PC local para um cliente remoto com uma URL pública segura. Benefícios: Alternativa gratuita e soberana ao ngrok, controle total sobre os domínios e sem limites artificiais de banda.' 
      },
      { 
        title: 'Rede Privada Virtual (VPN) para Equipes', 
        description: 'Crie uma rede segura para que seus colaboradores acessem recursos internos de forma protegida. Benefícios: Autenticação forte, facilidade para gerenciar membros e performance otimizada para trabalho remoto.' 
      }
    ],
    hardwareMin: '4 GB / 2 núcleos / 30 GB',
    hardwareRec: '8–16 GB / 4 núcleos / 80 GB+ SSD',
    difficulty: 'Médio',
    targetAudience: 'Quem quer ZTNA/VPN/PaaS tudo junto open-source',
    subcategories: ['Security Enthusiasts', 'Remote Workers'],
    repoUrl: 'https://github.com/octelium/octelium',
    downloadUrl: 'https://octelium.com/',
    installCommand: 'curl -sSL https://octelium.com/install | bash',
    installGuide: '1. Execute o script. 2. Configure o gateway.',
    supportedStacks: [
      { name: 'Redes Zero Trust', description: 'Acesso seguro baseado em identidade, não em IP.' },
      { name: 'Túneis VPN', description: 'Conecte seus dispositivos de forma privada pela internet.' },
      { name: 'Apps Self-Hosted', description: 'Exponha seus serviços internos com segurança total.' }
    ],
    installationSteps: [
      { title: 'Instalação', description: 'Execute o script de instalação oficial.', command: 'curl -sSL https://octelium.com/install | bash' },
      { title: 'Configuração', description: 'Siga o guia de configuração do gateway de rede.' }
    ],
    supportedDistros: [
      { name: 'Ubuntu 20.04+', command: 'curl -sSL https://octelium.com/install | bash' },
      { name: 'Debian 11+', command: 'curl -sSL https://octelium.com/install | bash' },
      { name: 'Alpine Linux 3.16+', command: 'apk add curl bash && curl -sSL https://octelium.com/install | bash' }
    ],
    deployMethods: { 
      dragNDrop: false, 
      autoDeploy: false, 
      ftp: false, 
      upload: false, 
      cli: true 
    },
    deployDetails: {
      cli: {
        description: 'Configuração e deploy de serviços através da CLI do Octelium, with foco em redes seguras.',
        script: 'octelium service create --name my-app'
      }
    },
    deployDescription: 'Configuração e deploy de serviços através da CLI do Octelium, com foco em redes seguras.',
    applicabilityMetrics: { enterpriseReady: 85, researchFocus: 40, personalUse: 80, edgeComputing: 90 }
  },
  {
    id: 'haloy',
    position: 20,
    name: 'Haloy',
    focus: 'Deploy CLI leve com zero downtime',
    advantages: [
      { tag: 'Upload direto', explanation: 'Suba seu código sem precisar de um registro de containers externo.' },
      { tag: 'Rápido', explanation: 'Deploys que terminam em segundos através de uma CLI eficiente.' },
      { tag: 'HTTPS auto', explanation: 'Certificados de segurança automáticos para todos os seus domínios.' }
    ],
    examples: 'Deploy de Apps Docker via CLI, Hospedagem de Microserviços Rápida, Alternativa Leve para Deploys em VPS',
    detailedExamples: [
      { 
        title: 'Deploy de Microserviço em Segundos via CLI', 
        description: 'Suba sua aplicação Docker para o servidor usando apenas um comando simples no seu terminal. Benefícios: Processo de deploy extremamente ágil, sem necessidade de registry de containers externo e configuração automática de HTTPS via Let\'s Encrypt.' 
      },
      { 
        title: 'Ambiente de Homelab Minimalista e Eficiente', 
        description: 'Gerencie seus serviços pessoais em um VPS pequeno com a leveza e simplicidade do Haloy. Benefícios: Baixíssimo consumo de recursos no servidor, facilidade para atualizar aplicativos e controle total através de linha de comando.' 
      },
      { 
        title: 'Pipeline de CI/CD Simplificado', 
        description: 'Integre o Haloy em seus scripts de automação para deploys contínuos sem complexidade. Benefícios: Facilidade de integração, deploys rápidos e previsíveis e baixo custo de manutenção da infraestrutura.' 
      }
    ],
    hardwareMin: '1–2 GB / 1 núcleo / 20 GB',
    hardwareRec: '4 GB / 2 núcleos / 40 GB SSD',
    difficulty: 'Médio',
    targetAudience: 'Devs que preferem CLI leve e eficiente',
    subcategories: ['CLI Lovers', 'Fast Iterators'],
    repoUrl: 'https://github.com/haloy-io/haloy',
    downloadUrl: 'https://haloy.io/',
    installCommand: 'curl -sSL https://haloy.io/install | sh',
    installGuide: '1. Instale a CLI. 2. Execute haloy init.',
    supportedStacks: [
      { name: 'Apps Docker', description: 'Deploy simplificado de containers via linha de comando.' },
      { name: 'Microserviços', description: 'Ideal para arquiteturas de pequenos serviços independentes.' },
      { name: 'APIs Web', description: 'Hospedagem rápida para backends em qualquer linguagem.' }
    ],
    installationSteps: [
      { title: 'Instalar CLI', description: 'Baixe e instale a ferramenta de linha de comando do Haloy.', command: 'curl -sSL https://haloy.io/install | sh' },
      { title: 'Inicializar', description: 'Crie a configuração inicial do seu projeto.', command: 'haloy init' },
      { title: 'Deploy', description: 'Suba sua aplicação para o servidor.', command: 'haloy deploy' }
    ],
    supportedDistros: [
      { name: 'Ubuntu 20.04+', command: 'curl -sSL https://haloy.io/install | sh' },
      { name: 'Debian 11+', command: 'curl -sSL https://haloy.io/install | sh' },
      { name: 'Alpine Linux 3.16+', command: 'apk add curl bash && curl -sSL https://haloy.io/install | sh' }
    ],
    deployMethods: { 
      dragNDrop: false, 
      autoDeploy: false, 
      ftp: false, 
      upload: true, 
      cli: true 
    },
    deployDetails: {
      upload: {
        description: 'Suba seu código diretamente para o servidor sem precisar de um registro de containers externo.',
        script: 'haloy deploy'
      },
      cli: {
        description: 'Gerencie todo o ciclo de vida do seu app (build, deploy, logs) através da CLI do Haloy.',
        script: 'haloy status'
      }
    },
    deployDescription: 'Upload direto de arquivos via CLI (haloy deploy), sem necessidade de um registro de containers externo.',
    applicabilityMetrics: { enterpriseReady: 50, researchFocus: 20, personalUse: 85, edgeComputing: 65 }
  },
  {
    id: 'justdeploy',
    position: 21,
    name: 'JustDeploy',
    focus: 'Deploy fácil de GitHub/Docker no VPS',
    advantages: [
      { tag: '1 clique GitHub', explanation: 'Conecte seu repositório e tenha deploy automático em segundos.' },
      { tag: 'Suporta Compose', explanation: 'Gerencie stacks complexas com múltiplos containers de forma visual.' },
      { tag: 'Sem lock-in', explanation: 'Seus dados e containers são seus, mude de servidor quando quiser.' }
    ],
    examples: 'Deploy Automático de Repositórios GitHub, Hospedagem de Stacks Docker Compose, Alternativa ao Heroku em VPS Próprio',
    detailedExamples: [
      { 
        title: 'Fluxo de Trabalho Estilo Heroku em VPS Próprio', 
        description: 'Conecte seu repositório GitHub e tenha deploy automático a cada push sem custos de plataforma. Benefícios: Facilidade extrema de uso, sem necessidade de configurar pipelines complexos e custo fixo previsível do seu VPS.' 
      },
      { 
        title: 'Hospedagem de Aplicações Multi-Container Complexas', 
        description: 'Suba projetos que utilizam Docker Compose com múltiplos serviços de forma simplificada. Benefícios: Gerenciamento visual de stacks, logs integrados diretamente no painel e facilidade para escalar serviços individualmente.' 
      },
      { 
        title: 'Ambiente de Homelab com Deploy Contínuo', 
        description: 'Mantenha seus serviços pessoais sempre atualizados com o código mais recente do seu repositório. Benefícios: Automação total do ciclo de vida dos apps, facilidade para testar novas versões e organização centralizada.' 
      }
    ],
    hardwareMin: '2 GB / 1–2 núcleos / 20 GB',
    hardwareRec: '4 GB / 2 núcleos / 40 GB SSD',
    difficulty: 'Fácil',
    targetAudience: 'Push-to-deploy simples em VPS próprio',
    subcategories: ['GitHub Users', 'Simple Deployers'],
    repoUrl: 'https://github.com/justdeploy/justdeploy',
    downloadUrl: 'https://justdeploy.tech/',
    installCommand: 'curl -sSL https://justdeploy.tech/install | sh',
    installGuide: '1. Execute o script. 2. Conecte o GitHub.',
    supportedStacks: [
      { name: 'Apps Node.js/PHP', description: 'Suporte a linguagens web populares.' },
      { name: 'Containers Docker', description: 'Qualquer app Dockerizado de forma simples.' },
      { name: 'Sites Estáticos', description: 'Ideal para landing pages e documentações.' }
    ],
    installationSteps: [
      { title: 'Instalação', description: 'Execute o script de instalação oficial.', command: 'curl -sSL https://justdeploy.tech/install | sh' },
      { title: 'Conectar GitHub', description: 'Acesse o painel e conecte sua conta do GitHub para começar.' }
    ],
    supportedDistros: [
      { name: 'Ubuntu 20.04+', command: 'curl -sSL https://justdeploy.tech/install | sh' },
      { name: 'Debian 11+', command: 'curl -sSL https://justdeploy.tech/install | sh' },
      { name: 'Alpine Linux 3.16+', command: 'apk add curl bash && curl -sSL https://justdeploy.tech/install | sh' }
    ],
    deployMethods: { 
      dragNDrop: false, 
      autoDeploy: true, 
      ftp: false, 
      upload: false, 
      cli: false 
    },
    deployDetails: {
      autoDeploy: {
        description: 'Conecte sua conta do GitHub e selecione o repositório para deploy automático a cada novo commit.',
        script: 'git push origin main'
      }
    },
    deployDescription: 'Conecte sua conta do GitHub e selecione o repositório para deploy automático a cada novo commit.',
    applicabilityMetrics: { enterpriseReady: 40, researchFocus: 10, personalUse: 90, edgeComputing: 50 }
  },
  {
    id: 'kubero',
    position: 22,
    name: 'Kubero',
    focus: 'Heroku-like em Kubernetes',
    advantages: [
      { tag: 'Git push', explanation: 'Deploy estilo Heroku usando apenas o comando "git push".' },
      { tag: 'Addons fáceis', explanation: 'Instale bancos de dados e outros serviços com um clique.' },
      { tag: 'K8s por baixo', explanation: 'Aproveite todo o poder do Kubernetes sem a complexidade.' }
    ],
    examples: 'PaaS Estilo Heroku em Kubernetes, Deploy de Aplicações Web Escaláveis, Gestão de Addons (Bancos de Dados) em K8s',
    detailedExamples: [
      { 
        title: 'Plataforma de Aplicações para Desenvolvedores (PaaS)', 
        description: 'Ofereça uma experiência de deploy simplificada sobre um cluster Kubernetes para seu time. Benefícios: Abstração total da complexidade do K8s, facilidade para adicionar bancos de dados e outros serviços e escalabilidade automática nativa.' 
      },
      { 
        title: 'Migração de Heroku para Kubernetes Soberano', 
        description: 'Mantenha o fluxo de trabalho que você ama enquanto aproveita o poder e a economia do Kubernetes. Benefícios: Redução drástica de custos de plataforma, controle total sobre a infraestrutura e suporte a addons personalizados.' 
      },
      { 
        title: 'Gerenciamento de Microserviços em Larga Escala', 
        description: 'Use o Kubero para orquestrar dezenas de microserviços com facilidade visual. Benefícios: Visibilidade clara das dependências, facilidade para gerenciar segredos e variáveis de ambiente e deploys rápidos via Git.' 
      }
    ],
    hardwareMin: '4 GB / 2 núcleos / 30 GB',
    hardwareRec: '8 GB / 4 núcleos / 60 GB+',
    difficulty: 'Médio-Difícil',
    targetAudience: 'Heroku em Kubernetes próprio',
    subcategories: ['K8s Devs', 'Heroku Fans'],
    repoUrl: 'https://github.com/kubero-dev/kubero',
    downloadUrl: 'https://kubero.dev/',
    installCommand: 'kubectl apply -f https://raw.githubusercontent.com/kubero-dev/kubero/main/install.yaml',
    installGuide: '1. Aplique o manifesto. 2. Acesse o dashboard.',
    supportedStacks: [
      { name: 'Apps Cloud-Native', description: 'Otimizado para rodar em clusters Kubernetes.' },
      { name: 'Pipelines CI/CD', description: 'Automação de build e deploy integrada.' },
      { name: 'Add-ons', description: 'Instale bancos de dados e serviços auxiliares facilmente.' }
    ],
    installationSteps: [
      { title: 'Kubernetes', description: 'Certifique-se de ter um cluster Kubernetes rodando.' },
      { title: 'Instalação', description: 'Aplique o manifesto oficial do Kubero.', command: 'kubectl apply -f https://raw.githubusercontent.com/kubero-dev/kubero/main/install.yaml' },
      { title: 'Acesso', description: 'Acesse o dashboard web para gerenciar seus apps.' }
    ],
    supportedDistros: [
      { name: 'Qualquer Cluster K8s', command: 'kubectl apply -f ...' },
      { name: 'Alpine Linux (com K8s)', command: 'apk add curl && kubectl apply -f ...' }
    ],
    deployMethods: { 
      dragNDrop: false, 
      autoDeploy: true, 
      ftp: false, 
      upload: false, 
      cli: false 
    },
    deployDetails: {
      autoDeploy: {
        description: 'Experiência estilo Heroku: conecte seu Git e o Kubero cuida do deploy automático em seu cluster Kubernetes.',
        script: 'git push kubero master'
      }
    },
    deployDescription: 'Experiência estilo Heroku: conecte seu Git e o Kubero cuida do deploy automático em seu cluster Kubernetes.',
    applicabilityMetrics: { enterpriseReady: 80, researchFocus: 30, personalUse: 60, edgeComputing: 70 }
  },
  {
    id: 'piku',
    position: 23,
    name: 'Piku',
    focus: 'PaaS minimalista git-push (sem Docker pesado)',
    advantages: [
      { tag: 'Ultra-leve', explanation: 'Escrito em Python, consome quase zero recursos do servidor.' },
      { tag: 'Sem containers', explanation: 'Roda processos diretamente no sistema, ideal para VPS minúsculos.' },
      { tag: 'Roda em qualquer lugar', explanation: 'Funciona em qualquer Linux, até nos mais antigos.' }
    ],
    examples: 'Hospedagem de Micro-Apps Python/Node, PaaS Ultra-Leve para Raspberry Pi, Deploy via Git Push sem Docker',
    detailedExamples: [
      { 
        title: 'Servidor de Aplicações para Hardware Legado/Limitado', 
        description: 'Rode múltiplos aplicativos pequenos em um servidor com apenas 512MB de RAM com eficiência total. Benefícios: Eficiência extrema de recursos, sem o overhead do Docker e facilidade de deploy via Git push.' 
      },
      { 
        title: 'Plataforma de Testes Rápidos para Desenvolvedores', 
        description: 'Crie um ambiente de deploy instantâneo para seus projetos pessoais e experimentos. Benefícios: Setup em segundos, controle total via SSH e simplicidade absoluta no gerenciamento de processos e logs.' 
      },
      { 
        title: 'Hospedagem de Scripts e Bots Leves', 
        description: 'Rode scripts Python ou Node.js de forma contínua em hardware de baixo custo. Benefícios: Baixíssimo consumo de energia, facilidade para atualizar o código e estabilidade de execução.' 
      }
    ],
    hardwareMin: '512 MB–1 GB / 1 núcleo / 10 GB',
    hardwareRec: '2 GB / 1–2 núcleos / 20 GB',
    difficulty: 'Fácil',
    targetAudience: 'Projetos minimalistas em hardware muito limitado',
    subcategories: ['Minimalist Devs', 'Legacy Hardware Users'],
    repoUrl: 'https://github.com/piku/piku',
    downloadUrl: 'https://piku.github.io/',
    installCommand: 'curl https://raw.githubusercontent.com/piku/piku/master/piku.py > piku.py',
    installGuide: '1. Baixe o script. 2. Configure o git remote.',
    supportedStacks: [
      { name: 'Apps Python/Node.js/Ruby', description: 'Suporte a múltiplas linguagens via buildpacks.' },
      { name: 'Scripts de Automação', description: 'Execute tarefas em background de forma simples.' },
      { name: 'Web APIs', description: 'Hospedagem minimalista para backends leves.' }
    ],
    installationSteps: [
      { title: 'Baixar Script', description: 'Baixe o script principal do Piku.', command: 'curl https://raw.githubusercontent.com/piku/piku/master/piku.py > piku.py' },
      { title: 'Configurar SSH', description: 'Adicione sua chave pública SSH ao servidor.' },
      { title: 'Git Remote', description: 'Adicione o Piku como um remote no seu repositório local.', command: 'git remote add piku piku@seu-ip:app-name' },
      { title: 'Deploy', description: 'Faça o push do seu código.', command: 'git push piku master' }
    ],
    supportedDistros: [
      { name: 'Ubuntu/Debian', command: 'curl https://raw.githubusercontent.com/piku/piku/master/piku.py > piku.py' },
      { name: 'Raspberry Pi OS', command: 'curl https://raw.githubusercontent.com/piku/piku/master/piku.py > piku.py' },
      { name: 'Alpine Linux 3.16+', command: 'apk add python3 git && curl ...' }
    ],
    deployMethods: { 
      dragNDrop: false, 
      autoDeploy: true, 
      ftp: false, 
      upload: false, 
      cli: true 
    },
    deployDetails: {
      autoDeploy: {
        description: 'Deploy ultra-leve via Git push: o Piku recebe seu código e inicia os processos automaticamente.',
        script: 'git push piku master'
      },
      cli: {
        description: 'Gerencie seus aplicativos e logs remotamente através de comandos SSH simples.',
        script: 'ssh piku@seu-ip help'
      }
    },
    deployDescription: 'Deploy via Git push (estilo Heroku) mas sem a necessidade de Docker, rodando processos diretamente no servidor.',
    applicabilityMetrics: { enterpriseReady: 30, researchFocus: 20, personalUse: 95, edgeComputing: 90 }
  },
  {
    id: 'tsuru',
    position: 24,
    name: 'Tsuru',
    focus: 'PaaS git-push estilo antigo',
    advantages: [
      { tag: 'Várias linguagens', explanation: 'Suporte nativo a Python, Ruby, Go, Node.js e muito mais.' },
      { tag: 'Escalável', explanation: 'Projetado para crescer junto com a sua aplicação e tráfego.' },
      { tag: 'PaaS maduro', explanation: 'Plataforma robusta e testada em larga escala por grandes empresas.' }
    ],
    examples: 'PaaS Corporativo para Grandes Equipes, Hospedagem de Aplicações Críticas, Infraestrutura de Deploy Escalável',
    detailedExamples: [
      { 
        title: 'Plataforma de Deploy Corporativa para Grandes Equipes', 
        description: 'Gerencie centenas de aplicações em um cluster robusto, escalável e seguro. Benefícios: Isolamento total entre aplicativos, suporte a múltiplas linguagens e integração profunda com ferramentas de monitoramento corporativas.' 
      },
      { 
        title: 'Modernização de Workflow de Desenvolvimento Ágil', 
        description: 'Implemente um fluxo de deploy estilo Heroku em sua própria infraestrutura com total controle. Benefícios: Padronização de processos de build e deploy, facilidade para gerenciar segredos e alta disponibilidade nativa.' 
      },
      { 
        title: 'Hospedagem de Aplicações Críticas com Alta Carga', 
        description: 'Use o Tsuru para rodar serviços que exigem alta performance e estabilidade. Benefícios: Auto-scaling inteligente, gerenciamento eficiente de recursos e facilidade para realizar deploys sem downtime.' 
      }
    ],
    hardwareMin: '4 GB / 2 núcleos / 40 GB',
    hardwareRec: '8 GB / 4 núcleos / 80 GB+',
    difficulty: 'Médio',
    targetAudience: 'Empresas BR ou Tsuru antigo',
    subcategories: ['Corporate Devs', 'Brazilian Tech Teams'],
    repoUrl: 'https://github.com/tsuru/tsuru',
    downloadUrl: 'https://tsuru.io/',
    installCommand: 'curl -sSL https://tsuru.io/get | bash',
    installGuide: '1. Execute o script. 2. Configure o cluster.',
    supportedStacks: [
      { name: 'Aplicações Corporativas', description: 'Ideal para sistemas complexos e distribuídos.' },
      { name: 'Microserviços', description: 'Gestão avançada de múltiplos serviços independentes.' },
      { name: 'Databases as a Service', description: 'Provisionamento fácil de bancos de dados.' }
    ],
    installationSteps: [
      { title: 'Instalar CLI', description: 'Baixe a ferramenta de linha de comando do Tsuru.', command: 'curl -sSL https://tsuru.io/get | bash' },
      { title: 'Configurar Target', description: 'Aponte a CLI para o seu servidor Tsuru.', command: 'tsuru target-add default http://seu-ip:8080' },
      { title: 'Criar App', description: 'Crie seu primeiro aplicativo.', command: 'tsuru app-create my-app python' }
    ],
    supportedDistros: [
      { name: 'Ubuntu 20.04+', command: 'curl -sSL https://tsuru.io/get | bash' },
      { name: 'Debian 11+', command: 'curl -sSL https://tsuru.io/get | bash' },
      { name: 'Alpine Linux 3.16+', command: 'apk add curl bash && curl -sSL https://tsuru.io/get | bash' }
    ],
    deployMethods: { 
      dragNDrop: false, 
      autoDeploy: false, 
      ftp: false, 
      upload: false, 
      cli: true 
    },
    deployDetails: {
      cli: {
        description: 'Plataforma PaaS completa onde o deploy é feito via CLI oficial através do comando "tsuru app-deploy".',
        script: 'tsuru app-deploy -a my-app .'
      }
    },
    deployDescription: 'Plataforma PaaS completa onde o deploy é feito via CLI oficial através do comando "tsuru app-deploy".',
    applicabilityMetrics: { enterpriseReady: 90, researchFocus: 30, personalUse: 40, edgeComputing: 60 }
  },
  {
    id: 'hephy',
    position: 25,
    name: 'Hephy Workflow',
    focus: 'PaaS antigo fork Deis pra K8s',
    advantages: [
      { tag: 'Git push', explanation: 'Deploy estilo PaaS clássico usando apenas o comando "git push".' },
      { tag: 'Simples pra K8s', explanation: 'Abstração poderosa que simplifica o uso do Kubernetes para desenvolvedores.' },
      { tag: 'Open-source antigo', explanation: 'Projeto maduro e testado, mantido pela comunidade com foco em estabilidade.' }
    ],
    examples: 'Hospedagem de Apps Legados em K8s, Workflow de Deploy estilo Deis, Plataforma de Microserviços para Equipes de TI',
    detailedExamples: [
      { 
        title: 'Manutenção de Aplicações Deis Workflow Legadas', 
        description: 'Continue rodando seus aplicativos no estilo Deis clássico sobre clusters Kubernetes modernos. Benefícios: Preservação de fluxos de trabalho familiares para a equipe, estabilidade para apps legados e orquestração K8s robusta por baixo.' 
      },
      { 
        title: 'PaaS Interno Simplificado para Desenvolvedores', 
        description: 'Ofereça um ambiente de deploy via Git push para seus desenvolvedores sem a complexidade do K8s puro. Benefícios: Agilidade extrema no ciclo de desenvolvimento, padronização de deploys e facilidade para gerenciar múltiplos aplicativos.' 
      },
      { 
        title: 'Ambiente de Staging e Homologação Rápido', 
        description: 'Crie ambientes de teste idênticos à produção com facilidade. Benefícios: Redução de erros em produção, facilidade para validar novas funcionalidades e isolamento de recursos.' 
      }
    ],
    hardwareMin: '4 GB / 2 núcleos / 30 GB',
    hardwareRec: '8 GB / 4 núcleos / 50 GB+',
    difficulty: 'Médio-Difícil',
    targetAudience: 'Quem mantém Deis-like antigo',
    subcategories: ['Deis Users', 'Legacy K8s Operators'],
    repoUrl: 'https://github.com/teamhephy/workflow',
    downloadUrl: 'https://teamhephy.com/',
    installCommand: 'helm install hephy/workflow',
    installGuide: '1. Adicione o repo helm. 2. Instale o workflow.',
    supportedStacks: [
      { name: 'Apps Kubernetes', description: 'Orquestração profissional de containers.' },
      { name: 'Buildpacks', description: 'Detecção automática de linguagem e build do container.' },
      { name: 'Router Integrado', description: 'Gerenciamento de tráfego e domínios.' }
    ],
    installationSteps: [
      { title: 'Helm Repo', description: 'Adicione o repositório do Hephy ao Helm.', command: 'helm repo add hephy https://charts.teamhephy.com' },
      { title: 'Instalação', description: 'Instale o workflow do Hephy no seu cluster.', command: 'helm install hephy hephy/workflow' },
      { title: 'CLI', description: 'Instale a CLI do Deis para gerenciar os deploys.' }
    ],
    supportedDistros: [
      { name: 'Qualquer Cluster K8s', command: 'helm install hephy/workflow' },
      { name: 'Alpine Linux (com Helm)', command: 'apk add helm && helm install hephy/workflow' }
    ],
    deployMethods: { 
      dragNDrop: false, 
      autoDeploy: true, 
      ftp: false, 
      upload: false, 
      cli: true 
    },
    deployDetails: {
      autoDeploy: {
        description: 'Deploy estilo PaaS clássico via Git push, enviando seu código diretamente para o cluster Kubernetes.',
        script: 'git push hephy master'
      },
      cli: {
        description: 'Gerencie seus aplicativos e logs remotamente através da CLI do Deis/Hephy.',
        script: 'deis apps:list'
      }
    },
    deployDescription: 'Deploy estilo PaaS clássico via CLI, enviando seu código diretamente para o cluster Kubernetes.',
    applicabilityMetrics: { enterpriseReady: 70, researchFocus: 30, personalUse: 50, edgeComputing: 60 }
  },
  {
    id: 'cosmos',
    position: 26,
    name: 'Cosmos Cloud',
    focus: 'Gerenciador serviços com segurança',
    advantages: [
      { tag: 'Segurança alta', explanation: 'All-in-one: VPN, Gateway, Autenticação e PaaS em um único pacote.' },
      { tag: 'Integra apps', explanation: 'Focado em privacidade: Ferramentas integradas para proteger seus dados e identidade.' },
      { tag: 'Painel moderno', explanation: 'Interface moderna: Painel visual elegante e fácil de usar para gerenciar tudo.' }
    ],
    examples: 'Homelab Seguro com Autenticação 2FA, Gateway de Acesso Unificado para Serviços Docker, Servidor de Aplicativos com Foco em Privacidade',
    detailedExamples: [
      { 
        title: 'Central de Serviços Pessoais Protegida e Unificada', 
        description: 'Gerencie seu Nextcloud, Plex e Home Assistant com uma camada extra de segurança robusta. Benefícios: Autenticação 2FA nativa para todos os serviços, gerenciamento automático de certificados SSL e isolamento total de rede entre aplicativos.' 
      },
      { 
        title: 'Gateway de Acesso Seguro para Equipes Remotas', 
        description: 'Ofereça acesso protegido a ferramentas internas para seus colaboradores sem a complexidade de uma VPN. Benefícios: Interface moderna e intuitiva, facilidade para gerenciar permissões de usuário e auditoria detalhada de acessos.' 
      },
      { 
        title: 'Hospedagem de Apps com Foco em Privacidade Total', 
        description: 'Rode aplicativos sensíveis em um ambiente controlado e auditável. Benefícios: Controle total sobre os dados, criptografia de ponta a ponta e facilidade para monitorar atividades suspeitas.' 
      }
    ],
    hardwareMin: '2–4 GB / 2 núcleos / 30 GB',
    hardwareRec: '8 GB / 4 núcleos / 60 GB SSD',
    difficulty: 'Médio',
    targetAudience: 'Privacidade alta em homelab',
    subcategories: ['Security Conscious', 'Modern Homelabers'],
    repoUrl: 'https://github.com/azukaar/Cosmos-Cloud',
    downloadUrl: 'https://cosmos-cloud.io/',
    installCommand: 'docker run -d --name cosmos-server -p 80:80 -p 443:443 azukaar/cosmos-server',
    installGuide: '1. Execute o container. 2. Siga o setup wizard.',
    supportedStacks: [
      { name: 'Apps Self-Hosted', description: 'Proteja seus serviços com autenticação centralizada.' },
      { name: 'Redes Privadas', description: 'Crie túneis seguros para seus dispositivos.' },
      { name: 'Containers Docker', description: 'Gerenciamento simplificado de aplicações isoladas.' }
    ],
    installationSteps: [
      { title: 'Docker', description: 'O Cosmos roda como um container Docker.' },
      { title: 'Instalação', description: 'Rode o comando Docker para iniciar o servidor.', command: 'docker run -d --name cosmos-server -p 80:80 -p 443:443 --privileged -v /var/run/docker.sock:/var/run/docker.sock -v /var/lib/cosmos:/var/lib/cosmos azukaar/cosmos-server:latest' },
      { title: 'Setup Wizard', description: 'Acesse o painel web para configurar o domínio e SSL.', command: 'http://seu-ip' }
    ],
    supportedDistros: [
      { name: 'Ubuntu 20.04+ (Docker)', command: 'docker run -d --name cosmos-server ...' },
      { name: 'Debian 11+ (Docker)', command: 'docker run -d --name cosmos-server ...' },
      { name: 'Alpine Linux (com Docker)', command: 'apk add docker && docker run ...' }
    ],
    deployMethods: { 
      dragNDrop: false, 
      autoDeploy: false, 
      ftp: false, 
      upload: true, 
      cli: true 
    },
    deployDetails: {
      upload: {
        description: 'Instale aplicativos através da loja interna ou suba seus próprios manifestos Docker Compose.',
        script: '# No painel: App Store -> Custom App'
      },
      cli: {
        description: 'Acesse o terminal integrado para gerenciar containers Docker manualmente se necessário.',
        script: 'docker ps'
      }
    },
    deployDescription: 'Instale aplicativos através da loja interna ou suba arquivos de configuração Docker Compose via painel.',
    applicabilityMetrics: { enterpriseReady: 65, researchFocus: 40, personalUse: 95, edgeComputing: 85 }
  },
  {
    id: 'cycle',
    position: 27,
    name: 'Cycle.io (Self-Hosted Core)',
    focus: 'Orquestração híbrida (self + cloud)',
    advantages: [
      { tag: 'Low-ops', explanation: 'Plataforma que cuida de toda a infraestrutura para você focar no código.' },
      { tag: 'Containers nativos', explanation: 'Orquestração de containers sem a complexidade do Kubernetes.' },
      { tag: 'Multi-infra', explanation: 'Deploy em múltiplos provedores de nuvem a partir de um só lugar.' }
    ],
    examples: 'Orquestração de Infraestrutura Híbrida, Gestão de Containers em Data Centers Próprios, Plataforma de Deploy Corporativa Escalável',
    detailedExamples: [
      { 
        title: 'Gestão Unificada de Nuvem Híbrida Corporativa', 
        description: 'Gerencie servidores locais e instâncias em nuvens públicas a partir de uma única interface centralizada. Benefícios: Visibilidade total da infraestrutura distribuída, facilidade para mover cargas de trabalho e otimização inteligente de custos.' 
      },
      { 
        title: 'Plataforma de Deploy para Ambientes de Missão Crítica', 
        description: 'Implemente um sistema de orquestração robusto em seus próprios servidores com foco total em segurança. Benefícios: Controle absoluto sobre os dados, alta disponibilidade nativa e suporte a fluxos de trabalho empresariais complexos.' 
      },
      { 
        title: 'Automação de Infraestrutura em Larga Escala', 
        description: 'Use o Cycle.io para automatizar o provisionamento e gerenciamento de centenas de containers. Benefícios: Redução de erros operacionais, agilidade na entrega de novos serviços e escalabilidade simplificada.' 
      }
    ],
    hardwareMin: '4–8 GB / 4 núcleos / 50 GB',
    hardwareRec: '16 GB+ / 8 núcleos / 100 GB+',
    difficulty: 'Difícil',
    targetAudience: 'Empresas híbridas',
    subcategories: ['Hybrid Cloud Architects', 'Enterprise Ops'],
    repoUrl: 'https://github.com/cycleplatform/core',
    downloadUrl: 'https://cycle.io/',
    installCommand: 'Contact Cycle.io for self-hosted core setup',
    installGuide: '1. Entre em contato com o suporte. 2. Siga o guia personalizado.',
    supportedStacks: [
      { name: 'Aplicações em Containers', description: 'Foco total em workloads Dockerizados.' },
      { name: 'Microserviços', description: 'Escalabilidade e gerenciamento de rede simplificados.' },
      { name: 'APIs de Alta Disponibilidade', description: 'Infraestrutura robusta para serviços críticos.' }
    ],
    installationSteps: [
      { title: 'Contato', description: 'O Cycle.io exige contato com o suporte para setup self-hosted.' },
      { title: 'Infraestrutura', description: 'Prepare os servidores conforme as especificações fornecidas.' },
      { title: 'Agente', description: 'Instale o agente do Cycle nos seus servidores.' }
    ],
    supportedDistros: [
      { name: 'Ubuntu 20.04/22.04', command: 'Contact Cycle.io for agent script' },
      { name: 'RHEL/CentOS 8+', command: 'Contact Cycle.io for agent script' },
      { name: 'Alpine Linux (Experimental)', command: 'Contact Cycle.io for agent script' }
    ],
    deployMethods: { 
      dragNDrop: false, 
      autoDeploy: true, 
      ftp: false, 
      upload: false, 
      cli: true 
    },
    deployDetails: {
      autoDeploy: {
        description: 'Integração nativa com pipelines de CI/CD para orquestração híbrida automatizada.',
        script: '# No painel: Environments -> Deployments'
      },
      cli: {
        description: 'Gerencie sua infraestrutura e containers através da CLI oficial do Cycle.',
        script: 'cycle deploy'
      }
    },
    deployDescription: 'Orquestração avançada via CLI e API para ambientes corporativos e híbridos.',
    applicabilityMetrics: { enterpriseReady: 95, researchFocus: 30, personalUse: 20, edgeComputing: 70 }
  },
  {
    id: 'dyrector',
    position: 28,
    name: 'Dyrector.io',
    focus: 'CI/CD + deploy self-hosted',
    advantages: [
      { tag: 'Gestão visual', explanation: 'Interface poderosa para gerenciar deploys em múltiplos ambientes.' },
      { tag: 'Multi-node', explanation: 'Controle containers em diferentes servidores de um painel central.' },
      { tag: 'Versão de deploy', explanation: 'Histórico e controle total sobre as versões de cada app.' }
    ],
    examples: 'Pipeline de Deploy Contínuo com Ambientes de Preview, Gestão de Deploys Multi-Cloud, Automação de Infraestrutura para Equipes de Dev',
    detailedExamples: [
      { 
        title: 'Ambientes de Preview Automáticos para QA e Dev', 
        description: 'Crie ambientes de teste temporários e isolados para cada Pull Request no seu repositório Git. Benefícios: Feedback ultra-rápido para desenvolvedores, facilidade para revisar mudanças visualmente e redução drástica de bugs em produção.' 
      },
      { 
        title: 'Central de Deploy para Múltiplos Clusters Kubernetes', 
        description: 'Gerencie deploys em diferentes clusters K8s a partir de um único painel Dyrector.io intuitivo. Benefícios: Padronização de processos de CI/CD, visibilidade total do estado dos deploys e facilidade para gerenciar variáveis de ambiente complexas.' 
      },
      { 
        title: 'Automação de Infraestrutura para Equipes Ágeis', 
        description: 'Implemente pipelines de deploy contínuo que escalam com o seu time. Benefícios: Redução do trabalho manual, maior previsibilidade nos deploys e facilidade para integrar novas ferramentas.' 
      }
    ],
    hardwareMin: '2–4 GB / 2 núcleos / 30 GB',
    hardwareRec: '8 GB / 4 núcleos / 50 GB SSD',
    difficulty: 'Médio',
    targetAudience: 'CI/CD simples em casa',
    subcategories: ['CI/CD Enthusiasts', 'Automation Fans'],
    repoUrl: 'https://github.com/dyrector-io/dyrectorio',
    downloadUrl: 'https://dyrector.io/',
    installCommand: 'docker-compose up -d',
    installGuide: '1. Baixe o docker-compose. 2. Execute o up.',
    supportedStacks: [
      { name: 'Clusters Docker/K8s', description: 'Suporte a diferentes tipos de orquestração.' },
      { name: 'Ambientes de Teste', description: 'Ideal para gerenciar QA, Staging e Produção.' },
      { name: 'Apps Complexos', description: 'Orquestração de múltiplos containers interligados.' }
    ],
    installationSteps: [
      { title: 'Baixar Config', description: 'Baixe o arquivo docker-compose.yaml oficial.' },
      { title: 'Instalação', description: 'Rode o Docker Compose para subir o painel.', command: 'docker-compose up -d' },
      { title: 'Acesso', description: 'Acesse o painel web para configurar seu cluster.', command: 'http://seu-ip:8000' }
    ],
    supportedDistros: [
      { name: 'Ubuntu/Debian (Docker Compose)', command: 'docker-compose up -d' },
      { name: 'RHEL/CentOS (Docker Compose)', command: 'docker-compose up -d' },
      { name: 'Alpine Linux (com Docker Compose)', command: 'apk add docker-compose && docker-compose up -d' }
    ],
    deployMethods: { 
      dragNDrop: false, 
      autoDeploy: true, 
      ftp: false, 
      upload: false, 
      cli: true 
    },
    deployDetails: {
      autoDeploy: {
        description: 'Configure pipelines de deploy automático integrados ao seu Git para Continuous Delivery.',
        script: '# No painel: Projects -> Deployments'
      },
      cli: {
        description: 'Gerencie seus ambientes e deploys diretamente pelo terminal usando a CLI do Dyrector.',
        script: 'dyrectorio deploy'
      }
    },
    deployDescription: 'Configure pipelines de deploy automático integrados ao seu Git ou use a CLI para gerenciar ambientes.',
    applicabilityMetrics: { enterpriseReady: 75, researchFocus: 40, personalUse: 60, edgeComputing: 50 }
  },
  {
    id: 'porter',
    position: 29,
    name: 'Porter (Open Source)',
    focus: 'Bundles de apps pra deploy',
    advantages: [
      { tag: 'Bundling simples', explanation: 'Empacote app e infraestrutura em um único bundle CNAB.' },
      { tag: 'Portabilidade', explanation: 'Mova suas aplicações entre nuvens sem mudar o código de deploy.' },
      { tag: 'Padronização', explanation: 'Garanta que todos os deploys sigam as mesmas regras e versões.' }
    ],
    examples: 'Empacotamento de Aplicações para Deploy Multi-Cloud, Criação de Bundles de Infraestrutura Reutilizáveis, Padronização de Deploys Complexos',
    detailedExamples: [
      { 
        title: 'Criação de Pacotes de Aplicação Portáteis e Seguros', 
        description: 'Empacote sua aplicação junto com todas as dependências de infraestrutura em um único bundle CNAB padronizado. Benefícios: Facilidade extrema para mover apps entre diferentes provedores de nuvem, garantia de paridade entre ambientes e simplificação do processo de instalação.' 
      },
      { 
        title: 'Catálogo de Infraestrutura como Código Reutilizável', 
        description: 'Crie bundles reutilizáveis para serviços comuns como bancos de dados ou sistemas de mensageria complexos. Benefícios: Padronização de configurações em toda a organização, redução de erros manuais e agilidade instantânea para novos projetos.' 
      },
      { 
        title: 'Padronização de Deploys Multi-Cloud Complexos', 
        description: 'Use o Porter para garantir que seus deploys sejam idênticos em qualquer nuvem. Benefícios: Redução de lock-in de fornecedor, facilidade de manutenção e conformidade técnica simplificada.' 
      }
    ],
    hardwareMin: '4 GB / 2 núcleos / 40 GB',
    hardwareRec: '8 GB / 4 núcleos / 80 GB+',
    difficulty: 'Médio',
    targetAudience: 'Bundles CNAB/portabilidade',
    subcategories: ['Package Maintainers', 'Cloud Portability Experts'],
    repoUrl: 'https://github.com/getporter/porter',
    downloadUrl: 'https://porter.sh/install/',
    installCommand: 'curl -L https://porter.sh/install.sh | bash',
    installGuide: '1. Execute o script. 2. Instale os mixins.',
    supportedStacks: [
      { name: 'Bundles CNAB', description: 'Pacotes de aplicação portáteis e padronizados.' },
      { name: 'Infraestrutura como Código', description: 'Terraform, Helm e Docker integrados.' },
      { name: 'Apps Multi-Cloud', description: 'Deploy consistente em qualquer provedor.' }
    ],
    installationSteps: [
      { title: 'Instalar CLI', description: 'Baixe e instale a CLI do Porter.', command: 'curl -L https://porter.sh/install.sh | bash' },
      { title: 'Mixins', description: 'Instale os mixins necessários para seus pacotes.', command: 'porter mixins install docker' },
      { title: 'Verificar', description: 'Confira se a instalação foi bem sucedida.', command: 'porter version' }
    ],
    supportedDistros: [
      { name: 'Ubuntu/Debian', command: 'curl -L https://porter.sh/install.sh | bash' },
      { name: 'macOS/Linux (Binary)', command: 'curl -L https://porter.sh/install.sh | bash' },
      { name: 'Alpine Linux 3.16+', command: 'apk add curl bash && curl -L https://porter.sh/install.sh | bash' }
    ],
    deployMethods: { 
      dragNDrop: false, 
      autoDeploy: false, 
      ftp: false, 
      upload: false, 
      cli: true 
    },
    deployDetails: {
      cli: {
        description: 'Deploy focado em pacotes (bundles) CNAB que são gerenciados e publicados através da CLI oficial.',
        script: 'porter publish'
      }
    },
    deployDescription: 'Deploy focado em pacotes (bundles) CNAB que são gerenciados e publicados através da CLI oficial.',
    applicabilityMetrics: { enterpriseReady: 85, researchFocus: 50, personalUse: 30, edgeComputing: 60 }
  },
  {
    id: 'openshift',
    position: 30,
    name: 'OpenShift (OKD)',
    focus: 'Kubernetes enterprise open-source',
    advantages: [
      { tag: 'Segurança alta', explanation: 'Foco em conformidade e isolamento para ambientes corporativos.' },
      { tag: 'Builds auto', explanation: 'Source-to-Image (S2I) cria containers direto do seu código Git.' },
      { tag: 'Rotas', explanation: 'Gerenciamento avançado de tráfego e domínios integrado.' }
    ],
    examples: 'Plataforma Kubernetes Corporativa Open-Source, Gestão de Aplicações Críticas em Larga Escala, Ambiente de Desenvolvimento Cloud-Native',
    detailedExamples: [
      { 
        title: 'Infraestrutura de TI para Organizações de Larga Escala', 
        description: 'Implemente uma plataforma Kubernetes robusta com segurança, governança e monitoramento integrados nativamente. Benefícios: Padronização total de processos de desenvolvimento, conformidade com normas rígidas de segurança e escalabilidade para milhares de usuários.' 
      },
      { 
        title: 'Automação Completa do Ciclo de Vida de Aplicações', 
        description: 'Use as ferramentas integradas do OpenShift para automatizar desde o build do código até o deploy final. Benefícios: Redução drástica do time-to-market, facilidade para implementar CI/CD avançado e monitoramento proativo da saúde dos aplicativos.' 
      },
      { 
        title: 'Ambiente de Desenvolvimento Cloud-Native Moderno', 
        description: 'Ofereça aos seus desenvolvedores as melhores ferramentas para criar apps modernos em containers. Benefícios: Agilidade no desenvolvimento, suporte a microserviços e integração com tecnologias de ponta.' 
      }
    ],
    hardwareMin: '8–16 GB / 4–8 núcleos / 100 GB',
    hardwareRec: '32 GB+ / 8+ núcleos / 200 GB+',
    difficulty: 'Difícil',
    targetAudience: 'Empresas grandes K8s open',
    subcategories: ['Enterprise DevOps', 'Red Hat Users'],
    repoUrl: 'https://github.com/okd-project/okd',
    downloadUrl: 'https://www.okd.io/download/',
    installCommand: 'Follow OKD installation guide for your infrastructure',
    installGuide: '1. Prepare a infra. 2. Use o instalador okd.',
    supportedStacks: [
      { name: 'Kubernetes Enterprise', description: 'A versão mais robusta e segura do Kubernetes.' },
      { name: 'Apps Java/Spring', description: 'Otimizado para stacks corporativas tradicionais.' },
      { name: 'Microserviços Modernos', description: 'Suporte total a service mesh e serverless.' }
    ],
    installationSteps: [
      { title: 'Infraestrutura', description: 'Prepare os servidores (nós mestres e trabalhadores) conforme os requisitos.' },
      { title: 'Instalador', description: 'Baixe o instalador do OKD.', command: 'openshift-install create cluster' },
      { title: 'CLI', description: 'Instale a ferramenta de linha de comando oc.', command: 'oc login' }
    ],
    supportedDistros: [
      { name: 'Fedora CoreOS (Nativo)', command: 'Use openshift-install' },
      { name: 'RHEL (Nativo)', command: 'Use openshift-install' },
      { name: 'Alpine Linux (Experimental)', command: 'Use openshift-install' }
    ],
    deployMethods: { 
      dragNDrop: false, 
      autoDeploy: true, 
      ftp: false, 
      upload: true, 
      cli: true 
    },
    deployDetails: {
      autoDeploy: {
        description: 'Source-to-Image (S2I) cria containers automaticamente a partir do seu código fonte no Git.',
        script: 'oc new-app https://github.com/user/repo'
      },
      upload: {
        description: 'Suba manifestos Kubernetes (YAML) ou Helm Charts através do console web do OpenShift.',
        script: '# No console: Add -> YAML'
      },
      cli: {
        description: 'Controle total do cluster e aplicações através da ferramenta de linha de comando oc.',
        script: 'oc apply -f deployment.yaml'
      }
    },
    deployDescription: 'Plataforma robusta com builds automáticos integrados (Source-to-Image) e gerenciamento via CLI (oc).',
    applicabilityMetrics: { enterpriseReady: 100, researchFocus: 40, personalUse: 10, edgeComputing: 50 }
  },
  {
    id: 'cloudfoundry',
    position: 31,
    name: 'Cloud Foundry',
    focus: 'PaaS multi-linguagem clássica',
    advantages: [
      { tag: 'cf push simples', explanation: 'A experiência de deploy mais famosa e simples do mercado.' },
      { tag: 'Escalável', explanation: 'Projetado para rodar milhares de instâncias de apps simultaneamente.' },
      { tag: 'Legado estável', explanation: 'Ideal para manter aplicações Java e Ruby de grande porte.' }
    ],
    examples: 'PaaS Corporativo para Aplicações Java e Ruby, Gestão de Ciclo de Vida de Apps em Larga Escala, Infraestrutura de Nuvem Privada para Desenvolvedores',
    detailedExamples: [
      { 
        title: 'Manutenção de Aplicações Corporativas Legadas Estáveis', 
        description: 'Continue rodando seus aplicativos Java/Spring ou Ruby on Rails em uma plataforma PaaS madura, estável e confiável. Benefícios: Abstração total da infraestrutura para os desenvolvedores, escalabilidade horizontal simplificada e ecossistema rico de serviços integrados.' 
      },
      { 
        title: 'Plataforma de Desenvolvimento para Equipes Globais', 
        description: 'Ofereça um ambiente de deploy padronizado para centenas de desenvolvedores em diferentes localizações. Benefícios: Governança centralizada, facilidade para gerenciar recursos em larga escala e isolamento total entre diferentes projetos e unidades de negócio.' 
      },
      { 
        title: 'Infraestrutura de Nuvem Privada Soberana', 
        description: 'Implemente sua própria nuvem PaaS para garantir total controle sobre os dados e processos. Benefícios: Independência de provedores públicos, redução de custos em escala e segurança personalizada.' 
      }
    ],
    hardwareMin: '8 GB / 4 núcleos / 50 GB',
    hardwareRec: '16–32 GB / 8 núcleos / 100 GB+',
    difficulty: 'Difícil',
    targetAudience: 'Stack Cloud Foundry antigo',
    subcategories: ['Legacy PaaS Operators', 'Java Enterprise Devs'],
    repoUrl: 'https://github.com/cloudfoundry/cf-deployment',
    downloadUrl: 'https://www.cloudfoundry.org/',
    installCommand: 'bosh deploy -d cf cf-deployment.yml',
    installGuide: '1. Instale o BOSH. 2. Execute o deploy.',
    supportedStacks: [
      { name: 'Apps Java/Spring', description: 'A plataforma de referência para o ecossistema Spring.' },
      { name: 'Apps Ruby on Rails', description: 'Suporte histórico e robusto para Rails.' },
      { name: 'Serviços Gerenciados', description: 'Integração fácil com bancos de dados via Service Broker.' }
    ],
    installationSteps: [
      { title: 'BOSH', description: 'O Cloud Foundry é gerenciado pelo BOSH.' },
      { title: 'Instalação', description: 'Execute o deploy usando o manifesto oficial.', command: 'bosh deploy -d cf cf-deployment.yml' },
      { title: 'CLI', description: 'Instale a CLI do Cloud Foundry para gerenciar seus apps.', command: 'cf login' }
    ],
    supportedDistros: [
      { name: 'Ubuntu (BOSH Stemcell)', command: 'bosh deploy -d cf ...' },
      { name: 'Alpine Linux (Experimental)', command: 'bosh deploy -d cf ...' }
    ],
    deployMethods: { 
      dragNDrop: false, 
      autoDeploy: true, 
      ftp: false, 
      upload: false, 
      cli: true 
    },
    deployDetails: {
      autoDeploy: {
        description: 'Experiência de deploy clássica: o Cloud Foundry detecta a linguagem e faz o deploy automático via Git push.',
        script: 'cf push my-app'
      },
      cli: {
        description: 'Gerencie todo o ciclo de vida da sua aplicação (escala, logs, serviços) através da CLI oficial.',
        script: 'cf logs my-app'
      }
    },
    deployDescription: 'Deploy clássico via CLI através do comando "cf push", que automatiza todo o ciclo de vida do app.',
    applicabilityMetrics: { enterpriseReady: 95, researchFocus: 20, personalUse: 10, edgeComputing: 40 }
  },
  {
    id: 'northflank',
    position: 32,
    name: 'Northflank (Self/Hybrid)',
    focus: 'Plataforma moderna com self-hosted híbrido',
    advantages: [
      { tag: 'UI bonita', explanation: 'Uma das interfaces mais modernas e intuitivas do mercado.' },
      { tag: 'CI/CD nativo', explanation: 'Pipelines de build e deploy automáticos sem configuração.' },
      { tag: 'Databases prontos', explanation: 'Suba bancos de dados gerenciados em segundos.' },
      { tag: 'Híbrido fácil', explanation: 'Gerencie servidores locais e nuvem pública no mesmo painel.' }
    ],
    examples: 'Gestão Híbrida de Aplicações e Bancos de Dados, Plataforma de Deploy Moderna para Startups, Automação de Infraestrutura Multi-Cloud',
    detailedExamples: [
      { 
        title: 'Infraestrutura Híbrida para Startups em Rápido Crescimento', 
        description: 'Gerencie seus aplicativos em servidores próprios e escale para a nuvem pública de forma transparente quando necessário. Benefícios: Otimização inteligente de custos, flexibilidade total para escolher onde rodar cada serviço e interface de gerenciamento moderna e intuitiva.' 
      },
      { 
        title: 'Central de Bancos de Dados Gerenciados Self-Hosted', 
        description: 'Suba e gerencie bancos de dados (PostgreSQL, Redis, MongoDB) com a facilidade de uma nuvem pública em seu próprio hardware. Benefícios: Redução drástica de custos com DBaaS, controle total sobre a localização dos dados e backups automáticos configuráveis.' 
      },
      { 
        title: 'Automação de Infraestrutura Multi-Cloud Simplificada', 
        description: 'Use o Northflank para orquestrar serviços em diferentes provedores a partir de um único lugar. Benefícios: Redução da complexidade operacional, agilidade nos deploys e visão unificada de toda a sua stack tecnológica.' 
      }
    ],
    hardwareMin: '4–8 GB / 4 núcleos / 50 GB',
    hardwareRec: '16 GB+ / 8 núcleos / 100 GB+',
    difficulty: 'Médio-Difícil',
    targetAudience: 'UI moderna + self-hosted parcial',
    subcategories: ['Modern Full Stack Devs', 'Hybrid Cloud Users'],
    repoUrl: 'https://github.com/northflank',
    downloadUrl: 'https://northflank.com/',
    installCommand: 'Connect your infrastructure in Northflank dashboard',
    installGuide: '1. Crie conta. 2. Conecte seu cluster.',
    supportedStacks: [
      { name: 'Full Stack Apps', description: 'Ideal para projetos modernos com frontend e backend.' },
      { name: 'Bancos de Dados', description: 'PostgreSQL, Redis, MongoDB e MySQL prontos.' },
      { name: 'Microserviços', description: 'Orquestração visual de sistemas distribuídos.' }
    ],
    installationSteps: [
      { title: 'Conta', description: 'Crie uma conta no Northflank.' },
      { title: 'Infraestrutura', description: 'Conecte seu provedor de nuvem ou cluster Kubernetes próprio.' },
      { title: 'Deploy', description: 'Crie um novo serviço e selecione seu repositório Git.' }
    ],
    supportedDistros: [
      { name: 'Qualquer Cluster K8s', command: 'Connect via Northflank agent' },
      { name: 'Alpine Linux (com K8s)', command: 'apk add curl && connect via agent' }
    ],
    deployMethods: { 
      dragNDrop: false, 
      autoDeploy: true, 
      ftp: false, 
      upload: true, 
      cli: true 
    },
    deployDetails: {
      autoDeploy: {
        description: 'Conecte seu repositório Git e o Northflank fará o build e deploy automático a cada commit.',
        script: '# No painel: Services -> Create -> Git'
      },
      upload: {
        description: 'Suba imagens Docker diretamente para o registro do Northflank ou use imagens externas.',
        script: '# No painel: Services -> Create -> Image'
      },
      cli: {
        description: 'Gerencie seus serviços e infraestrutura através da CLI moderna do Northflank.',
        script: 'nf deploy'
      }
    },
    deployDescription: 'Plataforma moderna com interface intuitiva para deploy automático via Git ou gerenciamento via CLI.',
    applicabilityMetrics: { enterpriseReady: 85, researchFocus: 30, personalUse: 70, edgeComputing: 60 }
  },
  {
    id: 'turuhost',
    position: 33,
    name: 'Turu Host',
    focus: 'Hosting simples (pouca info recente)',
    advantages: [
      { tag: 'Simples', explanation: 'Ideal para quem não quer lidar com servidores e quer apenas hospedar um site.' },
      { tag: 'Low-cost', explanation: 'Uma das opções mais acessíveis para pequenos projetos e estudantes.' },
      { tag: 'Painel web', explanation: 'Gerencie seus arquivos e domínios sem precisar de terminal.' }
    ],
    examples: 'Hospedagem de Sites Estáticos Simples, Servidor de Arquivos Básico para Web, Alternativa de Baixo Custo para Pequenos Projetos',
    detailedExamples: [
      { 
        title: 'Hospedagem de Landing Pages e Sites Institucionais', 
        description: 'Suba sites estáticos de forma rápida, barata e estável para seus projetos iniciais ou de clientes. Benefícios: Simplicidade absoluta no gerenciamento, custo extremamente competitivo e facilidade para gerenciar arquivos diretamente via painel web.' 
      },
      { 
        title: 'Pequeno Repositório de Arquivos Web Privado', 
        description: 'Mantenha arquivos importantes acessíveis via web de forma organizada, simples e segura. Benefícios: Interface amigável para upload e download, gerenciamento básico de diretórios e rapidez total no setup inicial.' 
      },
      { 
        title: 'Hospedagem de Projetos de Estudantes e Portfólios', 
        description: 'Um ambiente ideal para quem está começando e precisa de um lugar simples para mostrar seu trabalho. Benefícios: Baixo custo, facilidade de aprendizado e suporte a tecnologias web básicas.' 
      }
    ],
    hardwareMin: '1–2 GB / 1 núcleo / 20 GB',
    hardwareRec: '4 GB / 2 núcleos / 40 GB SSD',
    difficulty: 'Fácil',
    targetAudience: 'Projetos muito básicos (verificar atualizações)',
    subcategories: ['Static Site Owners', 'Minimalist Hosts'],
    repoUrl: 'https://github.com/turuhost',
    downloadUrl: 'https://turuhost.com/',
    installCommand: 'Check official website for latest info',
    installGuide: '1. Siga o guia no site oficial.',
    supportedStacks: [
      { name: 'Sites Estáticos', description: 'HTML, CSS e JavaScript simples.' },
      { name: 'Apps PHP Básicos', description: 'Suporte a scripts web tradicionais.' },
      { name: 'Portfólios', description: 'O lugar perfeito para mostrar seus primeiros projetos.' }
    ],
    installationSteps: [
      { title: 'Hospedagem', description: 'Contrate um plano de hospedagem no Turu Host.' },
      { title: 'Painel', description: 'Acesse o painel de controle fornecido.' },
      { title: 'Upload', description: 'Suba seus arquivos via Gerenciador de Arquivos ou FTP.' }
    ],
    supportedDistros: [
      { name: 'Hospedagem Compartilhada (Nativo)', command: 'Use o painel web' },
      { name: 'Alpine Linux (Experimental)', command: 'apk add curl bash && use web panel' }
    ],
    deployMethods: { 
      dragNDrop: true, 
      autoDeploy: false, 
      ftp: true, 
      upload: true, 
      cli: false 
    },
    deployDetails: {
      dragNDrop: {
        description: 'Gerencie seus arquivos estáticos de forma visual arrastando-os para o navegador.',
        script: '# Arraste arquivos para o Gerenciador de Arquivos'
      },
      ftp: {
        description: 'Conecte-se via FTP para subir grandes volumes de arquivos de forma estável.',
        script: 'ftp://turuhost-ip'
      },
      upload: {
        description: 'Suba seus arquivos estáticos diretamente através do painel de controle web.',
        script: '# No painel: Gerenciador de Arquivos -> Upload'
      }
    },
    deployDescription: 'Hospedagem simples onde você sobe seus arquivos estáticos diretamente através do painel de controle.',
    applicabilityMetrics: { enterpriseReady: 10, researchFocus: 5, personalUse: 100, edgeComputing: 20 }
  },
  {
    id: 'home-assistant',
    position: 34,
    name: 'Home Assistant',
    focus: 'Automação Residencial e IoT',
    advantages: [
      { tag: 'Privacidade Total', explanation: 'Seus dados de automação nunca saem da sua rede local.' },
      { tag: 'Compatibilidade', explanation: 'Suporte a milhares de dispositivos de diferentes marcas.' },
      { tag: 'Automações Poderosas', explanation: 'Crie regras complexas para sua casa de forma visual ou via código.' }
    ],
    examples: 'Controle de Iluminação Inteligente, Dashboard de Energia, Segurança Residencial Automatizada',
    detailedExamples: [
      { title: 'Smart Home Dashboard', description: 'Centralize o controle de toda a sua casa em um único lugar.' },
      { title: 'Automações de Segurança', description: 'Receba alertas e execute ações automáticas em caso de intrusão.' }
    ],
    hardwareMin: 'Raspberry Pi 3 / 2GB RAM',
    hardwareRec: 'Raspberry Pi 4/5 / 4GB RAM / SSD',
    difficulty: 'Médio',
    targetAudience: 'Entusiastas de Automação e Homelab',
    subcategories: ['IoT', 'Automação', 'Smart Home'],
    repoUrl: 'https://github.com/home-assistant/core',
    applicabilityMetrics: { enterpriseReady: 40, researchFocus: 30, personalUse: 100, edgeComputing: 90 }
  },
  {
    id: 'plex',
    position: 35,
    name: 'Plex',
    focus: 'Streaming de Mídia Pessoal',
    advantages: [
      { tag: 'Interface Netflix', explanation: 'Organização automática e visualmente atraente da sua biblioteca.' },
      { tag: 'Transcodificação', explanation: 'Assista seus vídeos em qualquer dispositivo, independente do formato original.' },
      { tag: 'Acesso Remoto', explanation: 'Sua mídia disponível em qualquer lugar do mundo com facilidade.' }
    ],
    examples: 'Streaming de Filmes e Séries, Servidor de Música Pessoal (Plexamp), Organização de Fotos',
    detailedExamples: [
      { title: 'Personal Netflix', description: 'Assista sua coleção de filmes em qualquer dispositivo.' },
      { title: 'Music Server', description: 'Sua biblioteca de música disponível via Plexamp.' }
    ],
    hardwareMin: 'Dual Core / 2GB RAM',
    hardwareRec: 'Intel com QuickSync / 8GB RAM',
    difficulty: 'Fácil',
    targetAudience: 'Usuários Domésticos e Colecionadores de Mídia',
    subcategories: ['Mídia', 'Streaming', 'Entretenimento'],
    applicabilityMetrics: { enterpriseReady: 20, researchFocus: 10, personalUse: 100, edgeComputing: 60 }
  },
  {
    id: 'tig-stack',
    position: 36,
    name: 'TIG Stack',
    focus: 'Monitoramento e Observabilidade Completa',
    advantages: [
      { tag: 'Telegraf', explanation: 'Agente leve para coletar e reportar métricas de sistemas, bancos de dados e sensores IoT.' },
      { tag: 'InfluxDB', explanation: 'Banco de dados de séries temporais otimizado para alta velocidade de gravação e consulta.' },
      { tag: 'Grafana', explanation: 'A melhor ferramenta do mundo para visualização de dados e criação de dashboards profissionais.' },
      { tag: 'Alertas em Tempo Real', explanation: 'Configure notificações para Telegram, Discord ou E-mail quando algo sair do normal.' }
    ],
    examples: 'Monitoramento de Homelab, Dashboards de sensores IoT, Observabilidade de servidores de produção',
    detailedExamples: [
      { title: 'Painel de Controle de Homelab', description: 'Visualize o uso de CPU, RAM, Temperatura e Tráfego de Rede de todos os seus servidores em uma única tela elegante.' },
      { title: 'Monitoramento de Estufa Inteligente', description: 'Acompanhe umidade, temperatura e luminosidade ao longo do tempo com alertas automáticos para irrigação.' }
    ],
    hardwareMin: '2GB RAM / 2 núcleos CPU / 20GB SSD',
    hardwareRec: '8GB RAM / 4 núcleos CPU / 100GB NVMe (para retenção longa)',
    difficulty: 'Médio',
    targetAudience: 'SysAdmins e Entusiastas de Monitoramento',
    subcategories: ['Monitoramento', 'Observabilidade', 'IoT'],
    repoUrl: 'https://github.com/influxdata/telegraf',
    downloadUrl: 'https://www.influxdata.com/time-series-platform/',
    installCommand: 'docker-compose up -d',
    commands: [
      { title: 'Iniciar Stack', description: 'Sobe todos os serviços via Docker Compose', command: 'docker-compose up -d' },
      { title: 'Testar Telegraf', description: 'Verifica se a coleta está funcionando', command: 'telegraf --test' },
      { title: 'Logs do InfluxDB', description: 'Verifica saúde do banco de dados', command: 'docker logs influxdb -f' },
      { title: 'Resetar Senha Grafana', description: 'Comando para emergências', command: 'grafana-cli admin reset-admin-password admin' }
    ],
    installationSteps: [
      { title: 'Criar docker-compose.yml', description: 'Defina os serviços telegraf, influxdb e grafana.' },
      { title: 'Configurar Telegraf', description: 'Ajuste o arquivo telegraf.conf para apontar para o InfluxDB.' },
      { title: 'Subir Serviços', description: 'Execute o comando de deploy.', command: 'docker-compose up -d' },
      { title: 'Configurar Grafana', description: 'Acesse a porta 3000 e adicione o InfluxDB como Data Source.' }
    ],
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: true, upload: true, cli: true },
    deployDetails: {
      autoDeploy: {
        description: 'Deploy via Docker Compose para orquestração simples.',
        script: 'docker-compose up -d'
      },
      ftp: {
        description: 'Envio de arquivos de configuração via SFTP para o servidor.',
        script: 'sftp user@server:/etc/telegraf/'
      }
    },
    applicabilityMetrics: { enterpriseReady: 100, researchFocus: 60, personalUse: 90, edgeComputing: 80 },
    zipUrl: 'https://github.com/influxdata/telegraf/archive/refs/heads/master.zip'
  },
  {
    id: 'elk-stack',
    position: 37,
    name: 'ELK Stack',
    focus: 'Análise de Logs e Busca em Larga Escala',
    advantages: [
      { tag: 'Elasticsearch', explanation: 'Motor de busca e análise distribuído, capaz de processar petabytes de dados.' },
      { tag: 'Logstash', explanation: 'Pipeline de processamento de dados que coleta, transforma e envia logs para o destino.' },
      { tag: 'Kibana', explanation: 'Interface visual para explorar logs e criar visualizações complexas de segurança e eventos.' }
    ],
    examples: 'Centralização de logs de servidores, Análise de segurança (SIEM), Busca em grandes bases de dados',
    detailedExamples: [
      { title: 'Central de Logs de Microserviços', description: 'Colete logs de centenas de containers Docker e encontre erros em segundos usando a busca poderosa do Elasticsearch.' },
      { title: 'Monitoramento de Segurança', description: 'Identifique tentativas de invasão e padrões suspeitos em logs de firewall e acesso SSH.' }
    ],
    hardwareMin: '8GB RAM / 4 núcleos CPU / 50GB SSD',
    hardwareRec: '32GB+ RAM / 8+ núcleos CPU / SSD NVMe Rápido',
    difficulty: 'Difícil',
    targetAudience: 'Engenheiros de Dados e DevOps',
    subcategories: ['Logs', 'Big Data', 'Segurança'],
    repoUrl: 'https://github.com/elastic/elasticsearch',
    downloadUrl: 'https://www.elastic.co/downloads/',
    zipUrl: 'https://github.com/elastic/elasticsearch/archive/refs/heads/master.zip',
    installCommand: 'docker pull docker.elastic.co/elasticsearch/elasticsearch:8.12.0',
    commands: [
      { title: 'Verificar Saúde', description: 'Checa status do cluster Elasticsearch', command: 'curl -X GET "localhost:9200/_cluster/health?pretty"' },
      { title: 'Listar Índices', description: 'Mostra todos os bancos de logs', command: 'curl -X GET "localhost:9200/_cat/indices?v"' },
      { title: 'Logs do Logstash', description: 'Debug de ingestão de dados', command: 'docker logs logstash -f' }
    ],
    installationSteps: [
      { title: 'Ajustar Memória Virtual', description: 'Necessário para o Elasticsearch rodar no Linux.', command: 'sysctl -w vm.max_map_count=262144' },
      { title: 'Configurar Docker', description: 'Use um arquivo compose com limites de memória definidos.' },
      { title: 'Subir Stack', description: 'Inicie os serviços.', command: 'docker-compose up -d' }
    ],
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: true, upload: false, cli: true },
    deployDetails: {
      autoDeploy: {
        description: 'Deploy em cluster via Docker Swarm ou Kubernetes.',
        script: 'kubectl apply -f elk-deployment.yaml'
      }
    },
    applicabilityMetrics: { enterpriseReady: 100, researchFocus: 80, personalUse: 40, edgeComputing: 30 }
  },
  {
    id: 'docker-traefik-stack',
    position: 38,
    name: 'Docker + Traefik + Portainer',
    focus: 'Orquestração e Proxy Reverso Moderno',
    advantages: [
      { tag: 'Traefik', explanation: 'Proxy reverso moderno que configura SSL (Let\'s Encrypt) automaticamente para todos os seus apps.' },
      { tag: 'Portainer', explanation: 'Interface visual poderosa para gerenciar containers, imagens e volumes sem tocar no terminal.' },
      { tag: 'Auto-Discovery', explanation: 'O Traefik detecta novos containers e cria as rotas de rede automaticamente.' }
    ],
    examples: 'Hospedagem de múltiplos sites em um VPS, Gestão visual de containers, Automação de certificados SSL',
    detailedExamples: [
      { title: 'Servidor de Apps Pessoal', description: 'Rode WordPress, Nextcloud e Ghost no mesmo servidor, cada um com seu domínio .com e SSL automático.' }
    ],
    hardwareMin: '2GB RAM / 2 núcleos CPU / 20GB Disco',
    hardwareRec: '4GB RAM / 4 núcleos CPU / 40GB SSD',
    difficulty: 'Médio',
    targetAudience: 'Homelabbers e Desenvolvedores Web',
    subcategories: ['Orquestração', 'Proxy', 'DevOps'],
    repoUrl: 'https://github.com/traefik/traefik',
    downloadUrl: 'https://portainer.io/install',
    zipUrl: 'https://github.com/traefik/traefik/archive/refs/heads/master.zip',
    installCommand: 'docker run -d -p 9000:9000 --name portainer --restart=always -v /var/run/docker.sock:/var/run/docker.sock -v portainer_data:/data portainer/portainer-ce',
    commands: [
      { title: 'Instalar Portainer', description: 'Inicia o painel visual', command: 'docker run -d -p 9000:9000 --name portainer -v /var/run/docker.sock:/var/run/docker.sock portainer/portainer-ce' },
      { title: 'Verificar Traefik', description: 'Checa logs do proxy', command: 'docker logs traefik -f' },
      { title: 'Limpar Docker', description: 'Remove containers/imagens inúteis', command: 'docker system prune -a --volumes' }
    ],
    installationSteps: [
      { title: 'Instalar Docker', description: 'Base para toda a stack.', command: 'curl -sSL https://get.docker.com | sh' },
      { title: 'Configurar Rede', description: 'Crie uma rede externa para o Traefik.', command: 'docker network create traefik-public' },
      { title: 'Deploy Traefik', description: 'Use um compose para o proxy com seus dados de e-mail para o SSL.' },
      { title: 'Deploy Portainer', description: 'Adicione a interface de gestão.' }
    ],
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: true, upload: true, cli: true },
    applicabilityMetrics: { enterpriseReady: 90, researchFocus: 40, personalUse: 100, edgeComputing: 70 }
  },
  {
    id: 'k3s-stack',
    position: 39,
    name: 'K3s (Lightweight Kubernetes)',
    focus: 'Orquestração de Containers de Nível Enterprise para Homelab',
    advantages: [
      { tag: 'Leveza', explanation: 'Consome menos de 512MB de RAM, ideal para Raspberry Pi e VPS pequenos.' },
      { tag: 'Tudo-em-Um', explanation: 'Vem com Traefik, Helm e Local Storage prontos para uso.' },
      { tag: 'Alta Disponibilidade', explanation: 'Fácil de configurar em cluster para que seus apps nunca fiquem offline.' }
    ],
    examples: 'Cluster de Homelab, Hosting de Microserviços, Ambiente de Testes K8s',
    detailedExamples: [
      { title: 'Cluster de Raspberry Pi', description: 'Transforme 3 ou mais Raspberry Pis em um supercomputador de containers com gestão centralizada.' }
    ],
    hardwareMin: '1GB RAM / 1 núcleo CPU / 10GB Disco',
    hardwareRec: '4GB RAM / 2 núcleos CPU / 20GB SSD',
    difficulty: 'Médio-Difícil',
    targetAudience: 'DevOps e Entusiastas de Cloud-Native',
    subcategories: ['Kubernetes', 'Orquestração', 'Enterprise'],
    repoUrl: 'https://github.com/k3s-io/k3s',
    downloadUrl: 'https://k3s.io/',
    zipUrl: 'https://github.com/k3s-io/k3s/archive/refs/heads/master.zip',
    installCommand: 'curl -sfL https://get.k3s.io | sh -',
    commands: [
      { title: 'Instalar K3s', description: 'Instalação rápida', command: 'curl -sfL https://get.k3s.io | sh -' },
      { title: 'Verificar Nós', description: 'Lista servidores no cluster', command: 'kubectl get nodes' },
      { title: 'Verificar Pods', description: 'Lista apps rodando', command: 'kubectl get pods -A' }
    ],
    installationSteps: [
      { title: 'Executar Script', description: 'Instala o K3s como serviço.', command: 'curl -sfL https://get.k3s.io | sh -' },
      { title: 'Aguardar Inicialização', description: 'O K3s configura o kubeconfig automaticamente.' },
      { title: 'Testar Acesso', description: 'Verifique se o cluster está pronto.', command: 'sudo k3s kubectl get node' }
    ],
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: true, upload: false, cli: true },
    applicabilityMetrics: { enterpriseReady: 100, researchFocus: 70, personalUse: 80, edgeComputing: 100 }
  },
  {
    id: 'nextcloud-stack',
    position: 40,
    name: 'Nextcloud Hub',
    focus: 'Nuvem Pessoal e Colaboração Total',
    advantages: [
      { tag: 'Soberania', explanation: 'Seus arquivos, contatos e calendários em seu próprio hardware, sem espionagem.' },
      { tag: 'Office Online', explanation: 'Edição de documentos em tempo real com Collabora ou OnlyOffice.' },
      { tag: 'Ecossistema', explanation: 'Centenas de apps para notas, tarefas, mapas e até chat de vídeo.' }
    ],
    examples: 'Substituto do Google Drive/Dropbox, Gestão de equipes remotas, Backup de fotos móvel',
    detailedExamples: [
      { title: 'Escritório Digital Privado', description: 'Gerencie sua empresa com arquivos compartilhados, chat integrado e calendários sincronizados sem mensalidades por usuário.' }
    ],
    hardwareMin: '2GB RAM / 2 núcleos CPU / 100GB Disco',
    hardwareRec: '8GB RAM / 4 núcleos CPU / 1TB+ SSD/HDD',
    difficulty: 'Médio',
    targetAudience: 'Famílias, Profissionais Liberais e Pequenas Empresas',
    subcategories: ['Cloud', 'Colaboração', 'Produtividade'],
    repoUrl: 'https://github.com/nextcloud/server',
    downloadUrl: 'https://nextcloud.com/install/',
    zipUrl: 'https://download.nextcloud.com/server/releases/latest.zip',
    installCommand: 'docker run -d -p 8080:80 nextcloud',
    commands: [
      { title: 'Comando OCC', description: 'Ferramenta de linha de comando do Nextcloud', command: 'docker exec -u www-data nextcloud-app php occ status' },
      { title: 'Verificar Logs', description: 'Logs de erro do servidor', command: 'docker logs nextcloud-app' },
      { title: 'Atualizar App', description: 'Atualiza via OCC', command: 'php occ upgrade' }
    ],
    installationSteps: [
      { title: 'Preparar Banco', description: 'Recomendado MariaDB ou PostgreSQL para performance.' },
      { title: 'Configurar Redis', description: 'Essencial para cache de arquivos e performance de UI.' },
      { title: 'Deploy Docker', description: 'Use o Nextcloud AIO (All-in-One) para facilitar a gestão.' }
    ],
    deployMethods: { dragNDrop: true, autoDeploy: true, ftp: true, upload: true, cli: true },
    applicabilityMetrics: { enterpriseReady: 90, researchFocus: 30, personalUse: 100, edgeComputing: 50 }
  },
  {
    id: 'home-assistant-stack',
    position: 41,
    name: 'Home Assistant Stack',
    focus: 'Automação Residencial Privada e Local',
    advantages: [
      { tag: 'Privacidade', explanation: 'Nenhum dado de sua casa sai para a nuvem. Tudo é processado localmente.' },
      { tag: 'Interoperabilidade', explanation: 'Conecta milhares de dispositivos de marcas diferentes (IKEA, Philips, Xiaomi, etc).' },
      { tag: 'Poderoso', explanation: 'Automações complexas baseadas em presença, horário, clima e sensores.' }
    ],
    examples: 'Controle de iluminação, Segurança residencial, Gestão de energia solar',
    detailedExamples: [
      { title: 'Casa Inteligente Autônoma', description: 'Luzes que acendem sozinhas ao detectar movimento, ar-condicionado que desliga se a janela abrir e alertas de vazamento de água.' }
    ],
    hardwareMin: '1GB RAM / 2 núcleos CPU (Raspberry Pi 3+)',
    hardwareRec: '4GB RAM / 4 núcleos CPU (Raspberry Pi 5 ou Mini PC)',
    difficulty: 'Médio',
    targetAudience: 'Entusiastas de Automação e IoT',
    subcategories: ['IoT', 'Smart Home', 'Automação'],
    repoUrl: 'https://github.com/home-assistant/core',
    downloadUrl: 'https://www.home-assistant.io/installation/',
    zipUrl: 'https://github.com/home-assistant/core/archive/refs/heads/dev.zip',
    installCommand: 'docker run -d --name homeassistant --privileged --restart=unless-stopped -v /config:/config --network=host ghcr.io/home-assistant/home-assistant:stable',
    commands: [
      { title: 'Verificar Config', description: 'Valida arquivos YAML', command: 'ha core check' },
      { title: 'Reiniciar Core', description: 'Aplica mudanças', command: 'ha core restart' },
      { title: 'Logs do Supervisor', description: 'Debug de addons', command: 'ha supervisor logs' }
    ],
    installationSteps: [
      { title: 'Escolher Método', description: 'HAOS (Sistema Operacional) é o mais recomendado para iniciantes.' },
      { title: 'Instalar MQTT', description: 'Mosquitto é a base para comunicação com sensores Zigbee/Tasmota.' },
      { title: 'Configurar Zigbee', description: 'Use Zigbee2MQTT para a melhor compatibilidade de dispositivos.' }
    ],
    deployMethods: { dragNDrop: false, autoDeploy: false, ftp: true, upload: true, cli: true },
    applicabilityMetrics: { enterpriseReady: 40, researchFocus: 70, personalUse: 100, edgeComputing: 90 }
  },
  {
    id: 'media-server-stack',
    position: 42,
    name: 'Media Server (*arr Stack)',
    focus: 'Gestão e Streaming de Mídia Pessoal',
    advantages: [
      { tag: 'Jellyfin/Plex', explanation: 'Interface estilo Netflix para sua própria coleção de filmes e séries.' },
      { tag: 'Automação *arr', explanation: 'Sonarr, Radarr e Bazarr automatizam a busca, download e legendas.' },
      { tag: 'Transcodificação', explanation: 'Assista em qualquer dispositivo, adaptando a qualidade à sua conexão.' }
    ],
    examples: 'Streaming de filmes 4K, Organização de biblioteca de música, Servidor de fotos familiar',
    detailedExamples: [
      { title: 'Cinema em Casa', description: 'Acesse toda sua biblioteca de mídia em qualquer TV ou dispositivo móvel com capas, sinopses e trailers automáticos.' }
    ],
    hardwareMin: '4GB RAM / 4 núcleos CPU / 1TB Disco',
    hardwareRec: '16GB RAM / CPU com Intel QuickSync / 10TB+ Storage',
    difficulty: 'Médio',
    targetAudience: 'Colecionadores de Mídia e Famílias',
    subcategories: ['Mídia', 'Streaming', 'Entretenimento'],
    repoUrl: 'https://github.com/jellyfin/jellyfin',
    downloadUrl: 'https://jellyfin.org/downloads/',
    zipUrl: 'https://github.com/jellyfin/jellyfin/archive/refs/heads/master.zip',
    installCommand: 'docker-compose up -d # Requer arquivo com Sonarr/Radarr/Jellyfin',
    commands: [
      { title: 'Limpar Cache', description: 'Libera espaço em disco', command: 'rm -rf /config/cache/*' },
      { title: 'Verificar GPU', description: 'Checa se o QuickSync está ativo', command: 'intel_gpu_top' },
      { title: 'Logs do Sonarr', description: 'Debug de downloads', command: 'docker logs sonarr' }
    ],
    installationSteps: [
      { title: 'Configurar Storage', description: 'Monte seus HDs em caminhos consistentes (ex: /data/media).' },
      { title: 'Deploy Jellyfin', description: 'O coração do streaming de vídeo open-source.' },
      { title: 'Adicionar Radarr/Sonarr', description: 'Para automação de filmes e séries respectivamente.' }
    ],
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: true, upload: false, cli: true },
    applicabilityMetrics: { enterpriseReady: 20, researchFocus: 10, personalUse: 100, edgeComputing: 40 }
  },
  {
    id: 'network-security-stack',
    position: 43,
    name: 'Network Security Stack',
    focus: 'Bloqueio de Anúncios e VPN Segura',
    advantages: [
      { tag: 'Pi-hole', explanation: 'Bloqueia anúncios e rastreadores em nível de rede para todos os dispositivos.' },
      { tag: 'WireGuard', explanation: 'VPN moderna, rápida e segura para acessar sua rede de qualquer lugar.' },
      { tag: 'Unbound', explanation: 'Seu próprio servidor DNS recursivo, eliminando a dependência do Google/Cloudflare.' }
    ],
    examples: 'Navegação sem anúncios na Smart TV, Acesso remoto seguro ao Homelab, Privacidade DNS total',
    detailedExamples: [
      { title: 'Escudo Digital Doméstico', description: 'Proteja sua família de sites maliciosos e anúncios invasivos enquanto mantém um túnel seguro para seus dados quando estiver fora.' }
    ],
    hardwareMin: '512MB RAM / 1 núcleo CPU (Raspberry Pi Zero W)',
    hardwareRec: '2GB RAM / 2 núcleos CPU / 16GB SD/SSD',
    difficulty: 'Fácil',
    targetAudience: 'Todos os usuários preocupados com privacidade',
    subcategories: ['Segurança', 'Rede', 'Privacidade'],
    repoUrl: 'https://github.com/pi-hole/pi-hole',
    downloadUrl: 'https://pi-hole.net/',
    zipUrl: 'https://github.com/pi-hole/pi-hole/archive/refs/heads/master.zip',
    installCommand: 'curl -sSL https://install.pi-hole.net | bash',
    commands: [
      { title: 'Status Pi-hole', description: 'Verifica se o bloqueio está ativo', command: 'pihole status' },
      { title: 'Atualizar Listas', description: 'Baixa novas listas de bloqueio', command: 'pihole -g' },
      { title: 'Config WireGuard', description: 'Gera QR Code para novo cliente', command: 'pivpn -a' }
    ],
    installationSteps: [
      { title: 'Instalar Pi-hole', description: 'Configure um IP estático no seu servidor primeiro.' },
      { title: 'Configurar Unbound', description: 'Para que o Pi-hole consulte seu próprio servidor DNS.' },
      { title: 'Instalar WireGuard', description: 'Use o script PiVPN para uma configuração simplificada.' }
    ],
    deployMethods: { dragNDrop: false, autoDeploy: false, ftp: true, upload: false, cli: true },
    applicabilityMetrics: { enterpriseReady: 70, researchFocus: 50, personalUse: 100, edgeComputing: 80 }
  },
  {
    id: 'vaultwarden-stack',
    position: 44,
    name: 'Vaultwarden Stack',
    focus: 'Gestão de Senhas Segura e Auto-Hospedada',
    advantages: [
      { tag: 'Bitwarden API', explanation: 'Compatível com todos os apps oficiais do Bitwarden (Mobile, Browser, Desktop).' },
      { tag: 'Leveza', explanation: 'Escrito em Rust, consome pouquíssima memória comparado ao Bitwarden oficial.' },
      { tag: 'Segurança', explanation: 'Criptografia ponta-a-ponta. Suas senhas nunca saem do seu servidor descriptografadas.' }
    ],
    examples: 'Substituto do LastPass/1Password, Cofre de senhas familiar, Gestão de segredos de equipe',
    detailedExamples: [
      { title: 'Cofre de Segurança Máxima', description: 'Armazene senhas, cartões e notas seguras com 2FA (TOTP) integrado e sincronização instantânea.' }
    ],
    hardwareMin: '256MB RAM / 1 núcleo CPU / 2GB Disco',
    hardwareRec: '1GB RAM / 1 núcleo CPU / 10GB SSD',
    difficulty: 'Fácil',
    targetAudience: 'Usuários Conscientes de Segurança',
    subcategories: ['Segurança', 'Privacidade', 'Utilitário'],
    repoUrl: 'https://github.com/dani-garcia/vaultwarden',
    downloadUrl: 'https://github.com/dani-garcia/vaultwarden/releases',
    zipUrl: 'https://github.com/dani-garcia/vaultwarden/archive/refs/heads/main.zip',
    installCommand: 'docker run -d --name vaultwarden -v /vw-data:/data -p 80:80 vaultwarden/server:latest',
    commands: [
      { title: 'Backup de Dados', description: 'Copia o banco SQLite', command: 'cp /vw-data/db.sqlite3 /backup/' },
      { title: 'Verificar Versão', description: 'Checa build atual', command: 'docker exec vaultwarden /vaultwarden --version' },
      { title: 'Logs de Acesso', description: 'Monitora tentativas de login', command: 'docker logs vaultwarden' }
    ],
    installationSteps: [
      { title: 'Deploy Docker', description: 'Simples e direto. Recomenda-se usar volumes persistentes.' },
      { title: 'Configurar HTTPS', description: 'Obrigatório para o funcionamento das extensões de browser.' },
      { title: 'Desativar Registro', description: 'Após criar sua conta, desative novos registros por segurança.' }
    ],
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: true, upload: true, cli: true },
    applicabilityMetrics: { enterpriseReady: 80, researchFocus: 20, personalUse: 100, edgeComputing: 60 }
  },
  {
    id: 'ghost-publishing-stack',
    position: 45,
    name: 'Ghost Publishing Stack',
    focus: 'Publicação Profissional e Newsletters',
    advantages: [
      { tag: 'Performance', explanation: 'Extremamente rápido, focado em SEO e experiência de leitura limpa.' },
      { tag: 'Monetização', explanation: 'Sistema nativo de assinaturas e newsletters pagas integrado.' },
      { tag: 'Editor Moderno', explanation: 'Interface de escrita rica e intuitiva baseada em blocos.' }
    ],
    examples: 'Blog profissional, Newsletter paga, Site de portfólio',
    detailedExamples: [
      { title: 'Plataforma de Conteúdo Independente', description: 'Crie sua própria audiência sem depender de algoritmos de redes sociais, com controle total sobre seus dados e membros.' }
    ],
    hardwareMin: '1GB RAM / 1 núcleo CPU / 10GB Disco',
    hardwareRec: '2GB RAM / 2 núcleos CPU / 20GB SSD',
    difficulty: 'Médio',
    targetAudience: 'Escritores, Jornalistas e Criadores de Conteúdo',
    subcategories: ['CMS', 'Blog', 'Marketing'],
    repoUrl: 'https://github.com/TryGhost/Ghost',
    downloadUrl: 'https://ghost.org/docs/install/',
    zipUrl: 'https://github.com/TryGhost/Ghost/archive/refs/heads/main.zip',
    installCommand: 'npm install ghost-cli@latest -g && ghost install',
    commands: [
      { title: 'Status do Ghost', description: 'Verifica se o site está online', command: 'ghost status' },
      { title: 'Reiniciar Site', description: 'Aplica mudanças de tema/config', command: 'ghost restart' },
      { title: 'Verificar Logs', description: 'Logs de erro do Node.js', command: 'ghost log' }
    ],
    installationSteps: [
      { title: 'Instalar CLI', description: 'Ferramenta oficial para gestão do Ghost.', command: 'npm install ghost-cli@latest -g' },
      { title: 'Configurar MySQL', description: 'O Ghost requer MySQL 8 para produção.' },
      { title: 'Executar Install', description: 'O CLI configura Nginx e SSL automaticamente.' }
    ],
    deployMethods: { dragNDrop: false, autoDeploy: false, ftp: true, upload: true, cli: true },
    applicabilityMetrics: { enterpriseReady: 80, researchFocus: 30, personalUse: 90, edgeComputing: 40 }
  },
  {
    id: 'prometheus-stack',
    position: 46,
    name: 'Prometheus & Grafana',
    focus: 'Monitoramento de Infraestrutura Cloud-Native',
    advantages: [
      { tag: 'Time-Series', explanation: 'Otimizado para métricas que mudam com o tempo, com consultas poderosas (PromQL).' },
      { tag: 'Alertas', explanation: 'Alertmanager envia notificações para Slack, Discord ou E-mail quando algo falha.' },
      { tag: 'Visualização', explanation: 'Grafana cria dashboards impressionantes para CPU, RAM, Tráfego e muito mais.' }
    ],
    examples: 'Monitoramento de clusters K8s, Dashboard de saúde do servidor, Alertas de uptime',
    detailedExamples: [
      { title: 'Observabilidade Enterprise', description: 'Tenha visão total de cada container e servidor em sua rede, com alertas inteligentes antes que os problemas afetem os usuários.' }
    ],
    hardwareMin: '2GB RAM / 2 núcleos CPU / 20GB Disco',
    hardwareRec: '8GB RAM / 4 núcleos CPU / 100GB SSD (Retenção de dados)',
    difficulty: 'Médio-Difícil',
    targetAudience: 'SREs e Administradores de Sistemas',
    subcategories: ['Monitoramento', 'DevOps', 'Métricas'],
    repoUrl: 'https://github.com/prometheus/prometheus',
    downloadUrl: 'https://prometheus.io/download/',
    zipUrl: 'https://github.com/prometheus/prometheus/archive/refs/heads/master.zip',
    installCommand: 'docker run -p 9090:9090 prom/prometheus',
    commands: [
      { title: 'Checar Config', description: 'Valida prometheus.yml', command: 'promtool check config prometheus.yml' },
      { title: 'Query de Teste', description: 'Verifica se há dados', command: 'up' },
      { title: 'Status dos Targets', description: 'Mostra o que está sendo monitorado', command: 'curl localhost:9090/api/v1/targets' }
    ],
    installationSteps: [
      { title: 'Instalar Prometheus', description: 'O coletor central de métricas.' },
      { title: 'Adicionar Exporters', description: 'Node Exporter para o host, cAdvisor para containers.' },
      { title: 'Configurar Grafana', description: 'Conecte o Prometheus como Data Source e importe dashboards prontos.' }
    ],
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: true, upload: false, cli: true },
    applicabilityMetrics: { enterpriseReady: 100, researchFocus: 90, personalUse: 60, edgeComputing: 70 }
  },
  {
    id: 'mailcow-stack',
    position: 47,
    name: 'Mailcow: dockerized',
    focus: 'Servidor de E-mail Completo e Seguro',
    advantages: [
      { tag: 'Tudo-em-Um', explanation: 'Postfix, Dovecot, Rspamd, ClamAV, SOGo e Solr integrados em containers.' },
      { tag: 'Segurança', explanation: 'DKIM, SPF, DMARC e ARC configurados facilmente para evitar spam.' },
      { tag: 'Painel Web', explanation: 'Interface administrativa moderna para gerenciar domínios, caixas e aliases.' }
    ],
    examples: 'Hospedagem de e-mail própria, Substituto do GSuite/Outlook, Servidor de SMTP transacional',
    detailedExamples: [
      { title: 'Infraestrutura de E-mail Soberana', description: 'Assuma o controle total de suas comunicações empresariais com um servidor de e-mail robusto, com antispam de elite e webmail moderno.' }
    ],
    hardwareMin: '6GB RAM / 2 núcleos CPU / 40GB Disco',
    hardwareRec: '12GB+ RAM / 4 núcleos CPU / SSD Rápido',
    difficulty: 'Difícil',
    targetAudience: 'Administradores de TI e Empresas',
    subcategories: ['E-mail', 'Comunicação', 'Enterprise'],
    repoUrl: 'https://github.com/mailcow/mailcow-dockerized',
    downloadUrl: 'https://mailcow.github.io/mailcow-dockerized-docs/i_install/',
    zipUrl: 'https://github.com/mailcow/mailcow-dockerized/archive/refs/heads/master.zip',
    installCommand: 'git clone https://github.com/mailcow/mailcow-dockerized && cd mailcow-dockerized && ./generate_config.sh',
    commands: [
      { title: 'Subir Mailcow', description: 'Inicia todos os containers', command: 'docker-compose up -d' },
      { title: 'Verificar Rspamd', description: 'Status do antispam', command: 'docker-compose exec rspamd-mailcow rspamc stat' },
      { title: 'Logs do Postfix', description: 'Monitora envio/recebimento', command: 'docker-compose logs postfix-mailcow' }
    ],
    installationSteps: [
      { title: 'Configurar DNS', description: 'Passo mais crítico. Configure registros A, MX, TXT (SPF, DKIM) corretamente.' },
      { title: 'Gerar Config', description: 'Define o hostname e fuso horário.', command: './generate_config.sh' },
      { title: 'Deploy', description: 'Inicie a stack e aguarde a inicialização do banco de dados e antivírus.' }
    ],
    deployMethods: { dragNDrop: false, autoDeploy: false, ftp: true, upload: false, cli: true },
    applicabilityMetrics: { enterpriseReady: 100, researchFocus: 40, personalUse: 50, edgeComputing: 20 }
  },
  {
    id: 'uptime-kuma-stack',
    position: 48,
    name: 'Uptime Kuma Stack',
    focus: 'Monitoramento de Uptime e Status Pages',
    advantages: [
      { tag: 'Fácil', explanation: 'Interface moderna e intuitiva para monitorar sites, APIs e serviços.' },
      { tag: 'Status Pages', explanation: 'Crie páginas públicas para mostrar a saúde dos seus serviços aos usuários.' },
      { tag: 'Notificações', explanation: 'Suporte a mais de 90 serviços de notificação (Telegram, Discord, etc).' }
    ],
    examples: 'Monitoramento de sites pessoais, Status page para clientes, Alertas de queda de servidor',
    detailedExamples: [
      { title: 'Sentinela de Serviços', description: 'Monitore todos os seus apps self-hosted e receba alertas imediatos se algum deles ficar offline.' }
    ],
    hardwareMin: '512MB RAM / 1 núcleo CPU / 5GB Disco',
    hardwareRec: '1GB RAM / 1 núcleo CPU / 10GB SSD',
    difficulty: 'Muito fácil',
    targetAudience: 'Todos os usuários de Homelab',
    subcategories: ['Monitoramento', 'Uptime', 'DevOps'],
    repoUrl: 'https://github.com/louislam/uptime-kuma',
    downloadUrl: 'https://github.com/louislam/uptime-kuma/releases',
    zipUrl: 'https://github.com/louislam/uptime-kuma/archive/refs/heads/master.zip',
    installCommand: 'docker run -d --restart=always -p 3001:3001 -v uptime-kuma:/app/data --name uptime-kuma louislam/uptime-kuma:1',
    commands: [
      { title: 'Rodar Container', description: 'Inicia o Uptime Kuma', command: 'docker run -d -p 3001:3001 -v uptime-kuma:/app/data louislam/uptime-kuma:1' },
      { title: 'Ver Logs', description: 'Logs de monitoramento', command: 'docker logs uptime-kuma -f' }
    ],
    installationSteps: [
      { title: 'Deploy Docker', description: 'Rode o comando oficial para iniciar o serviço.', command: 'docker run -d -p 3001:3001 -v uptime-kuma:/app/data louislam/uptime-kuma:1' },
      { title: 'Acesso Web', description: 'Acesse o painel para configurar seus monitores.', command: 'http://seu-ip:3001' }
    ],
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: true, upload: false, cli: true },
    applicabilityMetrics: { enterpriseReady: 60, researchFocus: 10, personalUse: 100, edgeComputing: 90 }
  },
  {
    id: 'n8n-stack',
    position: 49,
    name: 'n8n Automation Stack',
    focus: 'Automação de Workflow Low-Code',
    advantages: [
      { tag: 'Visual', explanation: 'Crie automações complexas conectando nós em um canvas infinito.' },
      { tag: '+400 Integrações', explanation: 'Conecte Google Sheets, Telegram, Slack, OpenAI e muito mais.' },
      { tag: 'Self-Hosted', explanation: 'Mantenha seus dados de automação privados e sem limites de execução.' }
    ],
    examples: 'Automação de marketing, Sincronização de dados, Chatbots inteligentes',
    detailedExamples: [
      { title: 'Cérebro Digital da Empresa', description: 'Automatize processos repetitivos entre diferentes ferramentas SaaS e bancos de dados locais.' }
    ],
    hardwareMin: '2GB RAM / 2 núcleos CPU / 10GB Disco',
    hardwareRec: '4GB RAM / 4 núcleos CPU / 20GB SSD',
    difficulty: 'Médio',
    targetAudience: 'Desenvolvedores e Growth Hackers',
    subcategories: ['Automação', 'Workflow', 'Low-Code'],
    repoUrl: 'https://github.com/n8n-io/n8n',
    downloadUrl: 'https://docs.n8n.io/hosting/installation/',
    zipUrl: 'https://github.com/n8n-io/n8n/archive/refs/heads/master.zip',
    installCommand: 'docker run -it --rm --name n8n -p 5678:5678 -v ~/.n8n:/home/node/.n8n n8nio/n8n',
    commands: [
      { title: 'Rodar n8n', description: 'Inicia the container', command: 'docker run -d -p 5678:5678 n8nio/n8n' },
      { title: 'Verificar Status', description: 'Checa se está rodando', command: 'docker ps | grep n8n' }
    ],
    installationSteps: [
      { title: 'Deploy Docker', description: 'Use o comando oficial para subir o n8n.', command: 'docker run -d -p 5678:5678 -v n8n_data:/home/node/.n8n n8nio/n8n' },
      { title: 'Configuração', description: 'Acesse o painel e configure seu primeiro workflow.', command: 'http://seu-ip:5678' }
    ],
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: true, upload: true, cli: true },
    applicabilityMetrics: { enterpriseReady: 85, researchFocus: 40, personalUse: 90, edgeComputing: 30 }
  }
];

export const STACK_PLATFORMS: Platform[] = [
  {
    id: 'appwrite-stack',
    position: 50,
    name: 'Appwrite Stack',
    focus: 'Backend as a Service (BaaS) Unificado',
    advantages: [
      { tag: 'Completo', explanation: 'Autenticação, Banco de Dados, Storage e Functions em uma única plataforma.' },
      { tag: 'Seguro', explanation: 'Criptografia em repouso e em trânsito, com controle de acesso granular.' },
      { tag: 'Multi-Plataforma', explanation: 'SDKs para Web, Flutter, Android, iOS e mais.' }
    ],
    examples: 'Backend para Apps Mobile, SaaS Multi-tenant, Prototipagem Rápida',
    detailedExamples: [
      { title: 'Infraestrutura de App Moderna', description: 'Substitua o Firebase por uma solução open-source e self-hosted que escala com seu negócio.' }
    ],
    hardwareMin: '4GB RAM / 2 núcleos CPU / 20GB Disco',
    hardwareRec: '8GB RAM / 4 núcleos CPU / 50GB SSD',
    difficulty: 'Médio',
    targetAudience: 'Desenvolvedores Full-stack',
    subcategories: ['Backend', 'BaaS', 'DevOps'],
    repoUrl: 'https://github.com/appwrite/appwrite',
    downloadUrl: 'https://appwrite.io/docs/installation',
    zipUrl: 'https://github.com/appwrite/appwrite/archive/refs/heads/master.zip',
    installCommand: 'docker run -it --rm --volume /var/run/docker.sock:/var/run/docker.sock --volume "$(pwd)"/appwrite:/usr/src/code/appwrite:rw --entrypoint="install" appwrite/appwrite:latest',
    commands: [
      { title: 'Instalar Appwrite', description: 'Inicia o instalador interativo', command: 'docker run -it --rm --volume /var/run/docker.sock:/var/run/docker.sock --volume "$(pwd)"/appwrite:/usr/src/code/appwrite:rw --entrypoint="install" appwrite/appwrite:latest' },
      { title: 'Verificar Saúde', description: 'Checa os serviços do Appwrite', command: 'docker compose ps' }
    ],
    installationSteps: [
      { title: 'Preparar Docker', description: 'Certifique-se de que o Docker e Docker Compose estão instalados.' },
      { title: 'Rodar Instalador', description: 'Siga as instruções no terminal para configurar domínio e chaves.' },
      { title: 'Acessar Console', description: 'Acesse o dashboard via navegador para criar seu primeiro projeto.' }
    ],
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: true, upload: false, cli: true },
    applicabilityMetrics: { enterpriseReady: 90, researchFocus: 30, personalUse: 80, edgeComputing: 40 }
  },
  {
    id: 'ghost-cms-stack',
    position: 51,
    name: 'Ghost CMS Stack',
    focus: 'Plataforma de Publicação e Newsletter',
    advantages: [
      { tag: 'Performance', explanation: 'Node.js stack extremamente rápida para SEO e experiência do usuário.' },
      { tag: 'Newsletter', explanation: 'Sistema de membros e assinaturas nativo para monetização de conteúdo.' },
      { tag: 'Editor Moderno', explanation: 'Experiência de escrita focada e limpa com suporte a Markdown e cards.' }
    ],
    examples: 'Blogs profissionais, Newsletters pagas, Portfólios de conteúdo',
    detailedExamples: [
      { title: 'Publicação Independente', description: 'Crie sua própria plataforma de mídia sem depender de algoritmos de terceiros.' }
    ],
    hardwareMin: '1GB RAM / 1 núcleo CPU / 10GB Disco',
    hardwareRec: '2GB RAM / 2 núcleos CPU / 20GB SSD',
    difficulty: 'Médio',
    targetAudience: 'Criadores e Jornalistas',
    subcategories: ['CMS', 'Blog', 'Publishing'],
    repoUrl: 'https://github.com/TryGhost/Ghost',
    downloadUrl: 'https://ghost.org/docs/install/ubuntu/',
    zipUrl: 'https://github.com/TryGhost/Ghost/archive/refs/heads/main.zip',
    installCommand: 'docker run -d --name ghost -p 2368:2368 -e url=http://localhost:2368 ghost',
    commands: [
      { title: 'Rodar Ghost', description: 'Inicia o container Ghost', command: 'docker run -d --name ghost -p 2368:2368 ghost' },
      { title: 'Logs do Ghost', description: 'Monitora o processo do Ghost', command: 'docker logs ghost -f' }
    ],
    installationSteps: [
      { title: 'Deploy Docker', description: 'Suba o container oficial do Ghost.' },
      { title: 'Configurar URL', description: 'Defina a URL base para que os links e e-mails funcionem corretamente.' },
      { title: 'Setup Inicial', description: 'Acesse /ghost para criar a conta de administrador.' }
    ],
    deployMethods: { dragNDrop: true, autoDeploy: true, ftp: true, upload: true, cli: true },
    applicabilityMetrics: { enterpriseReady: 75, researchFocus: 20, personalUse: 100, edgeComputing: 60 }
  }
];

export const SUMMARY_GROUPS: SummaryGroup[] = [
  {
    category: 'Iniciante / simples em casa',
    suggestions: ['CasaOS', 'Tipi', 'EasyPanel', 'YunoHost', 'Nextcloud Hub', 'Home Assistant Stack', 'Uptime Kuma Stack', 'Vaultwarden Stack']
  },
  {
    category: 'Hospedar como Vercel/Railway grátis',
    suggestions: ['Coolify', 'Dokploy', 'CapRover', 'Swiftwave', 'Appwrite Stack']
  },
  {
    category: 'VPS pequeno/barato (≤4 GB RAM)',
    suggestions: ['EasyPanel', 'Swiftwave', 'Kamal', 'Piku']
  },
  {
    category: 'Containers organizados',
    suggestions: ['Portainer', 'Coolify', 'Dokploy', 'Docker + Traefik + Portainer']
  },
  {
    category: 'Kubernetes sem complicar muito',
    suggestions: ['K3s + Rancher Desktop', 'KubeSphere', 'Rancher', 'K3s (Lightweight Kubernetes)']
  },
  {
    category: 'Monitoramento e Observabilidade',
    suggestions: ['TIG Stack', 'Prometheus & Grafana', 'Uptime Kuma Stack']
  },
  {
    category: 'Funções serverless pequenas',
    suggestions: ['OpenFaaS']
  },
  {
    category: 'Git + CI/CD tudo em casa',
    suggestions: ['Gitea + Actions', 'Coolify', 'Dokploy', 'n8n Automation Stack']
  },
  {
    category: 'Acesso zero trust/VPN/PaaS unificado',
    suggestions: ['Octelium', 'Cosmos Cloud']
  },
  {
    category: 'Empresa grande / privacidade total',
    suggestions: ['Rancher', 'KubeSphere', 'OpenShift (OKD)', 'Northflank', 'ELK Stack', 'Prometheus & Grafana', 'Mailcow: dockerized']
  },
  {
    category: 'Deploy CLI leve / minimalista',
    suggestions: ['Haloy', 'Kamal', 'JustDeploy']
  },
  {
    category: 'Projetos legados/antigos',
    suggestions: ['Tsuru', 'Hephy Workflow', 'Cloud Foundry']
  }
];

export const WHITE_LABEL_PLATFORMS: Platform[] = [
  {
    id: 'typebot',
    position: 1,
    name: 'Typebot',
    focus: 'Construtor visual de chatbots estilo Typeform',
    advantages: [
      { tag: 'Visual Builder', explanation: 'Crie fluxos de conversa complexos arrastando e soltando blocos, sem escrever código.' },
      { tag: 'Integrações nativas', explanation: 'Conecte facilmente com Google Sheets, Webhooks, WhatsApp e muito mais.' },
      { tag: 'White Label total', explanation: 'Remova a marca do Typebot e use sua própria identidade visual para clientes.' }
    ],
    examples: 'Chatbots de Qualificação de Leads, Pesquisas de Satisfação Interativas, Sistemas de Agendamento Automático',
    detailedExamples: [
      { 
        title: 'Funil de Vendas Automatizado', 
        description: 'Crie uma experiência de conversação que qualifica leads em tempo real e os envia diretamente para o seu CRM. Benefícios: Aumento na taxa de conversão, dados estruturados e atendimento 24/7.' 
      },
      { 
        title: 'Suporte ao Cliente Nível 1', 
        description: 'Responda perguntas frequentes e trie problemas antes de passar para um atendente humano. Benefícios: Redução de carga na equipe de suporte e resolução imediata para o cliente.' 
      }
    ],
    hardwareMin: '2 GB / 2 núcleos / 20 GB',
    hardwareRec: '4 GB / 4 núcleos / 40 GB SSD',
    difficulty: 'Fácil',
    targetAudience: 'Agências de marketing e automação',
    subcategories: ['Chatbots', 'Marketing Automation', 'Lead Gen'],
    repoUrl: 'https://github.com/baptisteArno/typebot.io',
    installCommand: 'docker-compose up -d',
    commands: [
      { title: 'Iniciar Typebot', description: 'Levanta todos os containers via Docker Compose', command: 'docker-compose up -d' },
      { title: 'Ver Logs', description: 'Acompanha logs do builder e viewer', command: 'docker-compose logs -f' },
      { title: 'Parar Serviço', description: 'Derruba os containers sem apagar volumes', command: 'docker-compose down' },
      { title: 'Atualizar Imagens', description: 'Baixa as versões mais recentes das imagens', command: 'docker-compose pull' },
      { title: 'Resetar Banco', description: 'CUIDADO: Apaga volumes de dados', command: 'docker-compose down -v' },
      { title: 'Migrar Banco', description: 'Executa migrações manuais do Prisma', command: 'docker-compose exec typebot-builder npx prisma migrate deploy' },
      { title: 'Verificar Saúde', description: 'Checa status dos containers', command: 'docker ps --filter name=typebot' }
    ],
    installationSteps: [
      { title: 'Clonar Repositório', description: 'Baixe os arquivos de configuração oficiais.', command: 'git clone https://github.com/baptisteArno/typebot.io.git' },
      { title: 'Configurar .env', description: 'Edite as variáveis de ambiente (DB, SMTP, S3).', command: 'cp .env.example .env && nano .env' },
      { title: 'Deploy Docker', description: 'Inicie a stack completa.', command: 'docker-compose up -d' },
      { title: 'Configurar Nginx', description: 'Configure o proxy reverso para os domínios do builder e viewer.' }
    ],
    supportedDistros: [
      { name: 'Ubuntu 22.04+', command: 'sudo apt update && sudo apt install docker-compose-plugin' },
      { name: 'Debian 11+', command: 'sudo apt update && sudo apt install docker-compose-plugin' }
    ],
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: true, cli: true },
    deployDetails: {
      autoDeploy: {
        description: 'Deploy automatizado via Docker Compose. Ideal para servidores VPS com Ubuntu.',
        script: 'git clone https://github.com/baptisteArno/typebot.io.git && cd typebot.io && docker-compose up -d'
      },
      upload: {
        description: 'Upload manual do arquivo .env e docker-compose.yml para o servidor.',
        script: 'scp .env docker-compose.yml user@ip:/opt/typebot && ssh user@ip "cd /opt/typebot && docker-compose up -d"'
      },
      cli: {
        description: 'Controle total via CLI para atualizações e manutenção do banco de dados.',
        script: 'docker-compose exec typebot-builder npx prisma migrate deploy'
      }
    },
    applicabilityMetrics: { enterpriseReady: 95, researchFocus: 30, personalUse: 80, edgeComputing: 20 }
  },
  {
    id: 'botpress',
    position: 2,
    name: 'Botpress',
    focus: 'Plataforma de IA conversacional para empresas',
    advantages: [
      { tag: 'IA Generativa', explanation: 'Integração profunda com LLMs (GPT-4) para respostas naturais e inteligentes.' },
      { tag: 'Multi-canal', explanation: 'Publique seu bot no WhatsApp, Telegram, Slack, Web e muito mais simultaneamente.' },
      { tag: 'Escalabilidade', explanation: 'Arquitetura robusta pronta para lidar com milhares de conversas simultâneas.' }
    ],
    examples: 'Assistentes Virtuais com IA, Bots de Atendimento Enterprise, Automação de Processos Internos',
    detailedExamples: [
      { 
        title: 'Assistente de RH com IA', 
        description: 'Um bot que responde dúvidas sobre políticas da empresa consultando documentos internos via RAG. Benefícios: Respostas precisas baseadas em documentos reais e economia de tempo para o RH.' 
      },
      { 
        title: 'Concierge de E-commerce', 
        description: 'Ajuda clientes a encontrar produtos e rastrear pedidos usando linguagem natural. Benefícios: Experiência de compra personalizada e redução de abandono de carrinho.' 
      }
    ],
    hardwareMin: '4 GB / 2 núcleos / 40 GB',
    hardwareRec: '8 GB / 4 núcleos / 80 GB SSD',
    difficulty: 'Médio',
    targetAudience: 'Empresas e desenvolvedores de IA',
    subcategories: ['Conversational AI', 'Enterprise', 'LLM Integration'],
    repoUrl: 'https://github.com/botpress/botpress',
    installCommand: 'docker run -d -p 3000:3000 botpress/server',
    commands: [
      { title: 'Rodar Servidor', description: 'Inicia o container oficial do Botpress', command: 'docker run -d -p 3000:3000 botpress/server' },
      { title: 'Logs do Bot', description: 'Verifica logs de execução da IA', command: 'docker logs -f botpress' },
      { title: 'Shell Interno', description: 'Acessa o terminal dentro do container', command: 'docker exec -it botpress sh' },
      { title: 'Backup de Dados', description: 'Copia a pasta de dados para o host', command: 'docker cp botpress:/botpress/data ./backup_data' },
      { title: 'Reiniciar IA', description: 'Reinicia o container para aplicar mudanças de config', command: 'docker restart botpress' }
    ],
    installationSteps: [
      { title: 'Puxar Imagem', description: 'Baixe a imagem oficial do Docker Hub.', command: 'docker pull botpress/server' },
      { title: 'Executar', description: 'Rode o container mapeando as portas necessárias.', command: 'docker run -d --name botpress -p 3000:3000 botpress/server' },
      { title: 'Configurar Admin', description: 'Acesse o painel e crie sua conta de administrador.', command: 'http://localhost:3000/admin' }
    ],
    supportedDistros: [
      { name: 'Qualquer Linux com Docker', command: 'docker run -d -p 3000:3000 botpress/server' },
      { name: 'Windows/Mac (Docker Desktop)', command: 'docker run -d -p 3000:3000 botpress/server' }
    ],
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: true, cli: true },
    deployDetails: {
      autoDeploy: {
        description: 'Deploy via Docker Hub. Rápido e isolado.',
        script: 'docker run -d --name botpress -p 3000:3000 botpress/server'
      },
      upload: {
        description: 'Deploy usando Docker Compose para persistência de dados em volumes externos.',
        script: 'docker-compose up -d'
      },
      cli: {
        description: 'Acesso ao shell do container para configurações avançadas de IA.',
        script: 'docker exec -it botpress sh'
      }
    },
    applicabilityMetrics: { enterpriseReady: 90, researchFocus: 40, personalUse: 70, edgeComputing: 30 }
  },
  {
    id: 'evolution-api',
    position: 3,
    name: 'Evolution API',
    focus: 'API REST para WhatsApp com múltiplas instâncias',
    advantages: [
      { tag: 'RESTful API', explanation: 'Controle o WhatsApp via requisições HTTP simples de qualquer linguagem de programação.' },
      { tag: 'Multi-instância', explanation: 'Gerencie centenas de números de WhatsApp em um único servidor de forma eficiente.' },
      { tag: 'Webhooks estáveis', explanation: 'Receba notificações em tempo real sobre mensagens recebidas, status de envio e muito mais.' }
    ],
    examples: 'Integração de WhatsApp em CRMs, Sistemas de Notificação em Massa, Gateways de Mensageria',
    detailedExamples: [
      { 
        title: 'Gateway de Notificações ERP', 
        description: 'Envie boletos, confirmações de pedido e alertas de estoque via WhatsApp automaticamente. Benefícios: Maior taxa de abertura que e-mail e redução de inadimplência.' 
      },
      { 
        title: 'Centralizador de Atendimento', 
        description: 'Conecte múltiplos números de WhatsApp a um único painel de atendimento customizado. Benefícios: Organização de múltiplos canais em uma única interface técnica.' 
      }
    ],
    hardwareMin: '2 GB / 2 núcleos / 20 GB',
    hardwareRec: '4 GB / 4 núcleos / 40 GB SSD',
    difficulty: 'Médio',
    targetAudience: 'Desenvolvedores e integradores de sistemas',
    subcategories: ['WhatsApp API', 'Messaging', 'Backend'],
    repoUrl: 'https://github.com/EvolutionAPI/evolution-api',
    installCommand: 'docker-compose up -d',
    commands: [
      { title: 'Subir API', description: 'Inicia a Evolution API via Docker', command: 'docker-compose up -d' },
      { title: 'Logs da API', description: 'Monitora requisições e status do WhatsApp', command: 'docker-compose logs -f' },
      { title: 'Reiniciar Instância', description: 'Reinicia o container da API', command: 'docker-compose restart' },
      { title: 'Limpar Cache', description: 'Remove arquivos temporários de sessões', command: 'docker-compose exec evolution rm -rf ./dist/sessions/*' },
      { title: 'Verificar Redis', description: 'Checa se o Redis está ativo (se usado)', command: 'docker-compose exec redis redis-cli ping' }
    ],
    installationSteps: [
      { title: 'Configurar Docker', description: 'Prepare o arquivo docker-compose.yml com sua API_KEY.' },
      { title: 'Deploy', description: 'Inicie o serviço.', command: 'docker-compose up -d' },
      { title: 'Testar Health', description: 'Verifique se a API está respondendo.', command: 'curl http://localhost:8080/health' },
      { title: 'Conectar Instância', description: 'Use o Swagger ou Postman para criar sua primeira instância.' }
    ],
    supportedDistros: [
      { name: 'Ubuntu/Debian', command: 'docker-compose up -d' },
      { name: 'CentOS/RHEL', command: 'docker-compose up -d' }
    ],
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: true, cli: true },
    deployDetails: {
      autoDeploy: {
        description: 'Deploy de API REST via Docker Compose com suporte a Redis para cache.',
        script: 'docker-compose up -d'
      },
      upload: {
        description: 'Configuração via upload de arquivo .env customizado.',
        script: 'nano .env && docker-compose restart'
      },
      cli: {
        description: 'Monitoramento de instâncias e logs de conexão via terminal.',
        script: 'docker-compose logs -f evolution'
      }
    },
    applicabilityMetrics: { enterpriseReady: 100, researchFocus: 20, personalUse: 70, edgeComputing: 40 }
  },
  {
    id: 'whaticket',
    position: 4,
    name: 'Whaticket',
    focus: 'Sistema de tickets multi-atendimento para WhatsApp',
    advantages: [
      { tag: 'Multi-atendente', explanation: 'Vários atendentes usando o mesmo número de WhatsApp com filas e setores.' },
      { tag: 'CRM Integrado', explanation: 'Gerencie contatos, notas e histórico de conversas em um só lugar.' },
      { tag: 'Open Source', explanation: 'Código aberto que permite total customização e instalação em servidor próprio.' }
    ],
    examples: 'Central de Vendas via WhatsApp, Suporte Técnico Multi-nível, Atendimento de Clínicas e Consultórios',
    detailedExamples: [
      { 
        title: 'Central de Vendas Imobiliária', 
        description: 'Distribua leads de WhatsApp entre corretores de forma organizada e monitore o atendimento. Benefícios: Transparência no atendimento e aumento na velocidade de resposta.' 
      },
      { 
        title: 'Suporte de Provedor de Internet', 
        description: 'Organize o atendimento técnico por departamentos (Financeiro, Suporte, Vendas). Benefícios: Melhor experiência do cliente e organização interna da equipe.' 
      }
    ],
    hardwareMin: '4 GB / 2 núcleos / 40 GB',
    hardwareRec: '8 GB / 4 núcleos / 80 GB SSD',
    difficulty: 'Médio-Difícil',
    targetAudience: 'Pequenas e médias empresas',
    subcategories: ['Customer Support', 'WhatsApp CRM', 'Team Collaboration'],
    repoUrl: 'https://github.com/canove/whaticket',
    installCommand: 'git clone && npm install && npm run build',
    commands: [
      { title: 'Instalar Backend', description: 'Instala dependências do servidor', command: 'cd backend && npm install' },
      { title: 'Rodar Migrations', description: 'Configura o banco de dados', command: 'npx sequelize db:migrate' },
      { title: 'Build Frontend', description: 'Gera os arquivos estáticos do painel', command: 'cd frontend && npm install && npm run build' },
      { title: 'Iniciar PM2', description: 'Mantém o processo rodando em background', command: 'pm2 start server.js --name whaticket-backend' },
      { title: 'Status PM2', description: 'Verifica se os processos estão online', command: 'pm2 status' },
      { title: 'Logs PM2', description: 'Verifica erros em tempo real', command: 'pm2 logs whaticket-backend' }
    ],
    installationSteps: [
      { title: 'Clone e Deps', description: 'Baixe o código e instale as dependências.', command: 'git clone https://github.com/canove/whaticket.git && npm install' },
      { title: 'Banco de Dados', description: 'Configure o MySQL e rode as migrations.', command: 'npx sequelize db:migrate' },
      { title: 'Configurar .env', description: 'Defina URLs e chaves de API no backend.', command: 'nano backend/.env' },
      { title: 'Start', description: 'Inicie o backend e frontend.', command: 'npm start' }
    ],
    supportedDistros: [
      { name: 'Ubuntu 20.04+ (Node.js 16+)', command: 'npm install && npm start' },
      { name: 'Debian 11+ (Node.js 16+)', command: 'npm install && npm start' }
    ],
    deployMethods: { dragNDrop: false, autoDeploy: false, ftp: false, upload: true, cli: true },
    deployDetails: {
      upload: {
        description: 'Deploy via Git e NPM. Requer Node.js instalado no host.',
        script: 'git clone https://github.com/canove/whaticket.git && cd whaticket && npm install && npm run build'
      },
      cli: {
        description: 'Gerenciamento de processos via PM2 para alta disponibilidade.',
        script: 'pm2 start server.js --name whaticket'
      }
    },
    applicabilityMetrics: { enterpriseReady: 60, researchFocus: 10, personalUse: 100, edgeComputing: 30 }
  },
  {
    id: 'venom-bot',
    position: 5,
    name: 'Venom Bot',
    focus: 'Biblioteca JavaScript de alto desempenho para WhatsApp',
    advantages: [
      { tag: 'High Performance', explanation: 'Capaz de lidar com grandes volumes de mensagens com baixo consumo de memória.' },
      { tag: 'Browserless', explanation: 'Funciona sem a necessidade de um navegador visível, ideal para servidores Linux.' },
      { tag: 'Extensível', explanation: 'Crie qualquer tipo de automação, desde bots simples até sistemas complexos.' }
    ],
    examples: 'Bots de Automação de Tarefas, Scrapers de Dados de WhatsApp, Ferramentas de Auditoria de Mensagens',
    detailedExamples: [
      { 
        title: 'Bot de Agendamento de Consultas', 
        description: 'Automatize a marcação de horários integrada com calendários externos via WhatsApp. Benefícios: Redução de faltas e otimização da agenda da clínica.' 
      },
      { 
        title: 'Sistema de Alerta de Servidores', 
        description: 'Receba alertas críticos de infraestrutura diretamente no seu WhatsApp pessoal. Benefícios: Resposta rápida a incidentes e monitoramento móvel.' 
      }
    ],
    hardwareMin: '1 GB / 1 núcleo / 10 GB',
    hardwareRec: '2 GB / 2 núcleos / 20 GB SSD',
    difficulty: 'Médio',
    targetAudience: 'Desenvolvedores Node.js',
    subcategories: ['WhatsApp Library', 'Automation', 'Node.js'],
    repoUrl: 'https://github.com/orkestral/venom',
    installCommand: 'npm install @orkestral/venom',
    commands: [
      { title: 'Instalar Lib', description: 'Adiciona Venom ao seu projeto Node.js', command: 'npm install @orkestral/venom' },
      { title: 'Rodar Script', description: 'Executa seu bot principal', command: 'node index.js' },
      { title: 'Limpar Sessão', description: 'Apaga tokens de autenticação antigos', command: 'rm -rf tokens/' },
      { title: 'Debug Mode', description: 'Roda o bot com logs detalhados', command: 'DEBUG=venom* node index.js' }
    ],
    installationSteps: [
      { title: 'Init Project', description: 'Crie um novo projeto Node.js.', command: 'npm init -y' },
      { title: 'Install Venom', description: 'Instale a biblioteca.', command: 'npm install @orkestral/venom' },
      { title: 'Create Bot', description: 'Crie seu arquivo index.js com o código básico.' },
      { title: 'QR Code', description: 'Execute o script e escaneie o QR Code no terminal.' }
    ],
    supportedDistros: [
      { name: 'Qualquer OS com Node.js', command: 'npm install @orkestral/venom' },
      { name: 'Raspberry Pi OS', command: 'npm install @orkestral/venom' }
    ],
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: true, cli: true },
    deployDetails: {
      autoDeploy: {
        description: 'Instalação como dependência NPM em projetos Node.js.',
        script: 'npm install @orkestral/venom'
      },
      upload: {
        description: 'Upload de scripts de automação para o servidor via SFTP/FTP.',
        script: 'scp bot.js user@server:/app/'
      },
      cli: {
        description: 'Execução e debug do bot via linha de comando.',
        script: 'DEBUG=venom* node bot.js'
      }
    },
    applicabilityMetrics: { enterpriseReady: 50, researchFocus: 20, personalUse: 100, edgeComputing: 60 }
  },
  {
    id: 'chatwoot',
    position: 6,
    name: 'Chatwoot',
    focus: 'Plataforma de atendimento ao cliente omnichannel',
    advantages: [
      { tag: 'Omnichannel', explanation: 'Centralize mensagens do WhatsApp, Facebook, Instagram, E-mail e Chat Web em um só lugar.' },
      { tag: 'White Label', explanation: 'Personalize a interface com suas cores e logo para oferecer como serviço.' },
      { tag: 'Mobile App', explanation: 'Aplicativos nativos para iOS e Android para atender de qualquer lugar.' }
    ],
    examples: 'Central de Atendimento Omnichannel, Suporte via Chat Web, Gestão de Redes Sociais',
    detailedExamples: [
      { 
        title: 'Central de Suporte SaaS', 
        description: 'Integre o chatwoot no seu produto para oferecer suporte em tempo real com histórico unificado. Benefícios: Melhor experiência do usuário e maior retenção.' 
      },
      { 
        title: 'Gestão de Vendas via Instagram/WhatsApp', 
        description: 'Organize as conversas de vendas vindas de redes sociais em filas de atendimento. Benefícios: Nenhum lead perdido e métricas de tempo de resposta.' 
      }
    ],
    hardwareMin: '4 GB / 2 núcleos / 40 GB',
    hardwareRec: '8 GB / 4 núcleos / 80 GB SSD',
    difficulty: 'Médio',
    targetAudience: 'Empresas de atendimento e Agências',
    subcategories: ['Customer Support', 'Omnichannel', 'Live Chat'],
    repoUrl: 'https://github.com/chatwoot/chatwoot',
    installCommand: 'wget https://get.chatwoot.app/setup.sh && chmod +x setup.sh && ./setup.sh',
    commands: [
      { title: 'Instalação Rápida', description: 'Script oficial de instalação para Ubuntu', command: 'bash setup.sh' },
      { title: 'Logs do Rails', description: 'Verifica logs do backend', command: 'journalctl -u chatwoot.target -f' },
      { title: 'Reiniciar Tudo', description: 'Reinicia todos os serviços do Chatwoot', command: 'sudo systemctl restart chatwoot.target' }
    ],
    installationSteps: [
      { title: 'Preparar Servidor', description: 'Ubuntu 20.04 limpo é recomendado.', command: 'sudo apt update' },
      { title: 'Rodar Script', description: 'Execute o instalador automático.', command: 'wget https://get.chatwoot.app/setup.sh && ./setup.sh' },
      { title: 'Configurar Domínio', description: 'Siga as instruções para configurar o Nginx e SSL.' }
    ],
    supportedDistros: [
      { name: 'Ubuntu 20.04 LTS', command: './setup.sh' }
    ],
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: true, cli: true },
    deployDetails: {
      autoDeploy: {
        description: 'Instalação via script oficial em Ubuntu 20.04.',
        script: 'wget https://get.chatwoot.app/setup.sh && chmod +x setup.sh && ./setup.sh'
      },
      upload: {
        description: 'Deploy via Docker Compose para ambientes conteinerizados.',
        script: 'docker-compose up -d'
      },
      cli: {
        description: 'Gerenciamento de serviços via systemd e logs via journalctl.',
        script: 'sudo systemctl restart chatwoot.target && journalctl -u chatwoot.target -f'
      }
    },
    applicabilityMetrics: { enterpriseReady: 95, researchFocus: 30, personalUse: 80, edgeComputing: 40 }
  },
  {
    id: 'mautic',
    position: 7,
    name: 'Mautic',
    focus: 'Automação de marketing open-source',
    advantages: [
      { tag: 'Automação de Fluxos', explanation: 'Crie réguas de relacionamento complexas baseadas no comportamento do usuário.' },
      { tag: 'E-mail Marketing', explanation: 'Envie campanhas personalizadas com alta taxa de entrega usando SMTP próprio.' },
      { tag: 'Rastreamento', explanation: 'Monitore cada interação do lead no seu site para pontuação (Lead Scoring).' }
    ],
    examples: 'Automação de E-mail Marketing, Nutrição de Leads, Campanhas de SMS e Notificações Push',
    detailedExamples: [
      { 
        title: 'Nutrição de Leads B2B', 
        description: 'Envie uma sequência de e-mails educativos após o download de um ebook. Benefícios: Educação do mercado e leads mais qualificados para vendas.' 
      },
      { 
        title: 'Recuperação de Carrinho Abandonado', 
        description: 'Envie mensagens automáticas para usuários que não finalizaram a compra. Benefícios: Recuperação imediata de receita e personalização da oferta.' 
      }
    ],
    hardwareMin: '2 GB / 2 núcleos / 20 GB',
    hardwareRec: '4 GB / 4 núcleos / 40 GB SSD',
    difficulty: 'Médio',
    targetAudience: 'Profissionais de Marketing e Agências',
    subcategories: ['Marketing Automation', 'Email Marketing', 'Lead Scoring'],
    repoUrl: 'https://github.com/mautic/mautic',
    installCommand: 'docker run -d --name mautic -p 8080:80 mautic/mautic:v4',
    commands: [
      { title: 'Rodar Docker', description: 'Inicia o Mautic via Docker', command: 'docker run -d -p 8080:80 mautic/mautic' },
      { title: 'Limpar Cache', description: 'Limpa o cache do Symfony', command: 'php bin/console cache:clear' },
      { title: 'Rodar Cron', description: 'Executa as tarefas agendadas (essencial)', command: 'php bin/console mautic:segments:update' }
    ],
    installationSteps: [
      { title: 'Download', description: 'Baixe a última versão estável.', command: 'wget https://github.com/mautic/mautic/releases/download/...' },
      { title: 'Extrair', description: 'Extraia no diretório do servidor web.', command: 'unzip mautic.zip -d /var/www/html' },
      { title: 'Configurar Cron', description: 'Adicione as tarefas no crontab do Linux.' }
    ],
    supportedDistros: [
      { name: 'Ubuntu/Debian (PHP 8.0+)', command: 'composer install' }
    ],
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: true, cli: true },
    deployDetails: {
      autoDeploy: {
        description: 'Deploy via Docker para isolamento de dependências PHP.',
        script: 'docker run -d --name mautic -p 8080:80 mautic/mautic'
      },
      upload: {
        description: 'Upload de arquivos via FTP/SFTP para servidores Apache/Nginx convencionais.',
        script: 'unzip mautic.zip -d /var/www/html && chown -R www-data:www-data /var/www/html'
      },
      cli: {
        description: 'Execução de comandos de console do Mautic e gerenciamento de Cron jobs.',
        script: 'php bin/console mautic:segments:update'
      }
    },
    applicabilityMetrics: { enterpriseReady: 90, researchFocus: 20, personalUse: 85, edgeComputing: 30 }
  },
  {
    id: 'baserow',
    position: 8,
    name: 'Baserow',
    focus: 'Banco de dados no-code estilo Airtable',
    advantages: [
      { tag: 'No-Code', explanation: 'Crie bancos de dados complexos sem escrever uma linha de SQL.' },
      { tag: 'API First', explanation: 'Cada tabela gera automaticamente uma documentação de API REST.' },
      { tag: 'Self-Hosted', explanation: 'Mantenha total controle sobre seus dados hospedando em seu próprio servidor.' }
    ],
    examples: 'Gestão de Inventário, CRM Customizado, Banco de Dados para Apps Mobile',
    detailedExamples: [
      { 
        title: 'Gestão de Ativos de TI', 
        description: 'Controle todos os equipamentos da empresa com campos personalizados e fotos. Benefícios: Organização centralizada e histórico de manutenção.' 
      },
      { 
        title: 'Backend para App de Delivery', 
        description: 'Use o Baserow como banco de dados e API para um aplicativo de entregas. Benefícios: Desenvolvimento rápido e facilidade de edição dos dados.' 
      }
    ],
    hardwareMin: '2 GB / 2 núcleos / 20 GB',
    hardwareRec: '4 GB / 4 núcleos / 40 GB SSD',
    difficulty: 'Fácil',
    targetAudience: 'Empreendedores e Desenvolvedores Low-code',
    subcategories: ['No-code', 'Database', 'API'],
    repoUrl: 'https://github.com/bramw/baserow',
    installCommand: 'docker run -d --name baserow -p 80:80 -v baserow_data:/baserow/data baserow/baserow:1.24.2',
    commands: [
      { title: 'Iniciar Baserow', description: 'Roda a imagem completa (All-in-one)', command: 'docker run -d -p 80:80 baserow/baserow' },
      { title: 'Ver Logs', description: 'Monitora o backend e o worker', command: 'docker logs -f baserow' },
      { title: 'Backup Volume', description: 'Cria um backup dos dados', command: 'docker run --rm -v baserow_data:/data -v $(pwd):/backup alpine tar cvf /backup/baserow_backup.tar /data' }
    ],
    installationSteps: [
      { title: 'Docker Run', description: 'Execute o comando All-in-one para teste rápido.', command: 'docker run -d -p 80:80 baserow/baserow' },
      { title: 'Configurar Domínio', description: 'Aponte seu subdomínio para o IP do servidor.' },
      { title: 'Primeiro Acesso', description: 'Crie sua conta e comece a criar tabelas.' }
    ],
    supportedDistros: [
      { name: 'Qualquer Linux com Docker', command: 'docker run baserow/baserow' }
    ],
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: true, cli: true },
    deployDetails: {
      autoDeploy: {
        description: 'Deploy All-in-one via Docker. Simples e rápido.',
        script: 'docker run -d --name baserow -p 80:80 baserow/baserow'
      },
      upload: {
        description: 'Deploy via Docker Compose para separar banco de dados e backend.',
        script: 'docker-compose up -d'
      },
      cli: {
        description: 'Backup e restauração de volumes de dados via terminal.',
        script: 'docker exec baserow backup'
      }
    },
    applicabilityMetrics: { enterpriseReady: 85, researchFocus: 30, personalUse: 95, edgeComputing: 40 }
  },
  {
    id: 'appsmith',
    position: 9,
    name: 'Appsmith',
    focus: 'Framework para construção de ferramentas internas',
    advantages: [
      { tag: 'Drag & Drop', explanation: 'Construa painéis administrativos e dashboards arrastando componentes prontos.' },
      { tag: 'Conectores', explanation: 'Conecte nativamente com PostgreSQL, MongoDB, REST APIs e Google Sheets.' },
      { tag: 'JS Everywhere', explanation: 'Use JavaScript para criar lógicas complexas e transformações de dados.' }
    ],
    examples: 'Painéis Administrativos, Dashboards de Vendas, Ferramentas de Suporte ao Cliente',
    detailedExamples: [
      { 
        title: 'Portal do Parceiro', 
        description: 'Crie uma interface para seus parceiros consultarem vendas e comissões. Benefícios: Transparência e redução de solicitações manuais.' 
      },
      { 
        title: 'Ferramenta de Moderação', 
        description: 'Dashboard para equipe interna aprovar ou rejeitar conteúdos de usuários. Benefícios: Agilidade operacional e segurança nos dados.' 
      }
    ],
    hardwareMin: '4 GB / 2 núcleos / 40 GB',
    hardwareRec: '8 GB / 4 núcleos / 80 GB SSD',
    difficulty: 'Médio',
    targetAudience: 'Desenvolvedores e Equipes de Operações',
    subcategories: ['Internal Tools', 'Low-code', 'Dashboard'],
    repoUrl: 'https://github.com/appsmithorg/appsmith',
    installCommand: 'docker run -d --name appsmith -p 80:80 -p 443:443 -v "$PWD/stacks:/appsmith-stacks" appsmith/appsmith-ce',
    commands: [
      { title: 'Instalar CE', description: 'Roda a Community Edition via Docker', command: 'docker run -d --name appsmith -p 80:80 appsmith/appsmith-ce' },
      { title: 'Logs Appsmith', description: 'Verifica logs do servidor e cliente', command: 'docker logs -f appsmith' },
      { title: 'Atualizar', description: 'Atualiza para a versão mais recente', command: 'docker pull appsmith/appsmith-ce && docker restart appsmith' }
    ],
    installationSteps: [
      { title: 'Docker Setup', description: 'Crie o diretório de stacks e rode o container.', command: 'docker run -d --name appsmith -p 80:80 appsmith/appsmith-ce' },
      { title: 'Setup Wizard', description: 'Siga o assistente no navegador para configurar o admin.' },
      { title: 'Conectar DB', description: 'Adicione sua primeira fonte de dados (ex: Postgres).' }
    ],
    supportedDistros: [
      { name: 'Ubuntu/Debian/CentOS', command: 'docker run appsmith/appsmith-ce' }
    ],
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: true, cli: true },
    deployDetails: {
      autoDeploy: {
        description: 'Deploy via Docker Compose com gerenciamento automático de SSL.',
        script: 'docker run -d --name appsmith -p 80:80 appsmith/appsmith-ce'
      },
      upload: {
        description: 'Importação de aplicações via arquivos JSON exportados.',
        script: 'Upload via interface administrativa'
      },
      cli: {
        description: 'Atualização de imagem e logs de execução via SSH.',
        script: 'docker pull appsmith/appsmith-ce && docker restart appsmith'
      }
    },
    applicabilityMetrics: { enterpriseReady: 95, researchFocus: 40, personalUse: 80, edgeComputing: 20 }
  },
  {
    id: 'n8n',
    position: 10,
    name: 'n8n',
    focus: 'Automação de fluxo de trabalho baseada em nós',
    advantages: [
      { tag: 'Fair-Code', explanation: 'Poderosa ferramenta de automação com centenas de integrações gratuitas.' },
      { tag: 'Visual Workflow', explanation: 'Desenhe seus fluxos de automação de forma visual e intuitiva.' },
      { tag: 'Custom Nodes', explanation: 'Crie seus próprios nós em JavaScript para integrações específicas.' }
    ],
    examples: 'Sincronização de Dados entre Apps, Automação de Redes Sociais, Processamento de Webhooks',
    detailedExamples: [
      { 
        title: 'Sincronização CRM -> Planilha', 
        description: 'Sempre que um novo lead entrar no CRM, salve uma cópia no Google Sheets. Benefícios: Backup automático e facilidade de análise.' 
      },
      { 
        title: 'Bot de Notificação Slack', 
        description: 'Envie alertas para o Slack quando houver erros em APIs externas. Benefícios: Monitoramento proativo e resposta rápida.' 
      }
    ],
    hardwareMin: '1 GB / 1 núcleo / 10 GB',
    hardwareRec: '2 GB / 2 núcleos / 20 GB SSD',
    difficulty: 'Médio',
    targetAudience: 'Desenvolvedores e Profissionais de Automação',
    subcategories: ['Automation', 'Workflow', 'Integration'],
    repoUrl: 'https://github.com/n8n-io/n8n',
    installCommand: 'docker run -it --rm --name n8n -p 5678:5678 -v ~/.n8n:/home/node/.n8n n8nio/n8n',
    commands: [
      { title: 'Iniciar n8n', description: 'Roda o n8n via Docker com persistência', command: 'docker run -d -p 5678:5678 n8nio/n8n' },
      { title: 'Executar Workflow', description: 'Roda um workflow via CLI (avançado)', command: 'n8n execute --file workflow.json' },
      { title: 'Verificar Versão', description: 'Checa versão instalada', command: 'n8n --version' }
    ],
    installationSteps: [
      { title: 'Docker Run', description: 'Inicie o container mapeando a porta 5678.', command: 'docker run -d -p 5678:5678 n8nio/n8n' },
      { title: 'Configurar Túnel', description: 'Use o túnel do n8n ou Nginx para acesso externo.' },
      { title: 'Importar Nós', description: 'Instale nós da comunidade se necessário.' }
    ],
    supportedDistros: [
      { name: 'Qualquer Linux/Mac/Windows', command: 'docker run n8nio/n8n' }
    ],
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: true, cli: true },
    deployDetails: {
      autoDeploy: {
        description: 'Deploy via Docker com persistência em volume local.',
        script: 'docker run -d -p 5678:5678 n8nio/n8n'
      },
      upload: {
        description: 'Importação de workflows via arquivos JSON.',
        script: 'n8n import:workflow --file workflow.json'
      },
      cli: {
        description: 'Execução de comandos de manutenção e exportação de dados.',
        script: 'n8n export:workflow --all'
      }
    },
    applicabilityMetrics: { enterpriseReady: 90, researchFocus: 50, personalUse: 95, edgeComputing: 50 }
  },
  {
    id: 'ghost',
    position: 11,
    name: 'Ghost',
    focus: 'Plataforma profissional para publicações e newsletters',
    advantages: [
      { tag: 'SEO Nativo', explanation: 'Otimização extrema para buscadores sem necessidade de plugins extras.' },
      { tag: 'Newsletters', explanation: 'Envie newsletters diretamente para seus inscritos com design impecável.' },
      { tag: 'Membership', explanation: 'Sistema de assinaturas e conteúdo pago integrado nativamente.' }
    ],
    examples: 'Blogs Corporativos, Newsletters Pagas, Portais de Notícias Especializados',
    detailedExamples: [
      { 
        title: 'Newsletter de Investimentos', 
        description: 'Envie análises diárias para assinantes premium com checkout integrado. Benefícios: Monetização direta de conteúdo e controle total da audiência.' 
      },
      { 
        title: 'Blog de Tecnologia', 
        description: 'Publique artigos com alta performance e design focado em leitura. Benefícios: Melhor experiência de leitura e carregamento instantâneo.' 
      }
    ],
    hardwareMin: '1 GB / 1 núcleo / 10 GB',
    hardwareRec: '2 GB / 2 núcleos / 20 GB SSD',
    difficulty: 'Médio',
    targetAudience: 'Criadores de Conteúdo e Jornalistas',
    subcategories: ['Publishing', 'Newsletter', 'CMS'],
    repoUrl: 'https://github.com/TryGhost/Ghost',
    installCommand: 'docker run -d --name ghost -p 2368:2368 -e url=http://localhost:2368 ghost',
    commands: [
      { title: 'Ghost CLI', description: 'Instala a ferramenta de linha de comando', command: 'npm install -g ghost-cli' },
      { title: 'Instalação Local', description: 'Instala versão de desenvolvimento', command: 'ghost install local' },
      { title: 'Logs do Ghost', description: 'Verifica logs de erro e acesso', command: 'ghost log' }
    ],
    installationSteps: [
      { title: 'Instalar CLI', description: 'Instale o ghost-cli globalmente.', command: 'npm install -g ghost-cli@latest' },
      { title: 'Ghost Install', description: 'Execute a instalação em um diretório vazio.', command: 'ghost install' },
      { title: 'Configurar SSL', description: 'O CLI configura o Let\'s Encrypt automaticamente.' }
    ],
    supportedDistros: [
      { name: 'Ubuntu 20.04/22.04 (Recomendado)', command: 'ghost install' }
    ],
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: true, cli: true },
    deployDetails: {
      autoDeploy: {
        description: 'Deploy via Ghost CLI. Otimizado para Ubuntu.',
        script: 'ghost install'
      },
      upload: {
        description: 'Deploy via Docker para ambientes conteinerizados.',
        script: 'docker run -d --name ghost -p 2368:2368 ghost'
      },
      cli: {
        description: 'Gerenciamento de posts, temas e membros via Ghost CLI.',
        script: 'ghost log && ghost restart'
      }
    },
    applicabilityMetrics: { enterpriseReady: 80, researchFocus: 10, personalUse: 100, edgeComputing: 20 }
  },
  {
    id: 'metabase',
    position: 12,
    name: 'Metabase',
    focus: 'Business Intelligence e visualização de dados simplificada',
    advantages: [
      { tag: 'Visual Query', explanation: 'Faça perguntas aos seus dados sem precisar saber SQL.' },
      { tag: 'Dashboards', explanation: 'Crie painéis interativos e compartilhe com sua equipe em minutos.' },
      { tag: 'Alertas', explanation: 'Configure notificações via Slack ou E-mail quando métricas atingirem certos valores.' }
    ],
    examples: 'Dashboards de KPIs, Relatórios de Vendas, Monitoramento de Métricas de Produto',
    detailedExamples: [
      { 
        title: 'Dashboard de Vendas E-commerce', 
        description: 'Visualize vendas por região, ticket médio e produtos mais vendidos em tempo real. Benefícios: Tomada de decisão baseada em dados reais.' 
      },
      { 
        title: 'Monitoramento de Erros de App', 
        description: 'Conecte ao banco do app para ver picos de erros ou novos usuários. Benefícios: Visibilidade técnica para toda a empresa.' 
      }
    ],
    hardwareMin: '2 GB / 2 núcleos / 20 GB',
    hardwareRec: '4 GB / 4 núcleos / 40 GB SSD',
    difficulty: 'Fácil',
    targetAudience: 'Analistas de Dados e Gestores',
    subcategories: ['BI', 'Analytics', 'Dashboard'],
    repoUrl: 'https://github.com/metabase/metabase',
    installCommand: 'docker run -d -p 3000:3000 --name metabase metabase/metabase',
    commands: [
      { title: 'Rodar Metabase', description: 'Inicia o Metabase via Docker', command: 'docker run -d -p 3000:3000 metabase/metabase' },
      { title: 'Migrar H2 para Postgres', description: 'Migra o banco interno para um externo (Produção)', command: 'java -jar metabase.jar load-from-h2' },
      { title: 'Logs Metabase', description: 'Verifica logs de inicialização', command: 'docker logs -f metabase' }
    ],
    installationSteps: [
      { title: 'Docker Run', description: 'Inicie o container na porta 3000.', command: 'docker run -d -p 3000:3000 metabase/metabase' },
      { title: 'Conectar Banco', description: 'Adicione suas credenciais de banco de dados no painel.' },
      { title: 'Criar Perguntas', description: 'Comece a explorar seus dados visualmente.' }
    ],
    supportedDistros: [
      { name: 'Qualquer OS com Java ou Docker', command: 'docker run metabase/metabase' }
    ],
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: true, cli: true },
    deployDetails: {
      autoDeploy: {
        description: 'Deploy via Docker. Pronto para uso imediato.',
        script: 'docker run -d -p 3000:3000 --name metabase metabase/metabase'
      },
      upload: {
        description: 'Deploy via arquivo JAR em qualquer servidor com Java.',
        script: 'java -jar metabase.jar'
      },
      cli: {
        description: 'Migração de banco de dados e logs de auditoria via terminal.',
        script: 'docker logs -f metabase'
      }
    },
    applicabilityMetrics: { enterpriseReady: 95, researchFocus: 30, personalUse: 70, edgeComputing: 20 }
  },
  {
    id: 'directus',
    position: 13,
    name: 'Directus',
    focus: 'Data Engine que transforma qualquer SQL em uma API e Painel Admin',
    advantages: [
      { tag: 'Database First', explanation: 'Conecte ao seu banco de dados existente e tenha uma API REST/GraphQL instantânea.' },
      { tag: 'No-Code Studio', explanation: 'Configure permissões, modelos de dados e fluxos de automação visualmente.' },
      { tag: 'Extensível', explanation: 'Crie seus próprios painéis, interfaces e endpoints usando Vue.js ou Node.js.' }
    ],
    examples: 'Backend para Apps Mobile, CMS Headless, Painéis de Gestão de Dados',
    detailedExamples: [
      { 
        title: 'Backend de App de Finanças', 
        description: 'Gerencie transações, usuários e categorias com segurança e logs de auditoria automáticos. Benefícios: Segurança de nível enterprise e rapidez no desenvolvimento.' 
      },
      { 
        title: 'Gestão de Conteúdo Multi-site', 
        description: 'Centralize o conteúdo de vários sites e distribua via API para diferentes frontends. Benefícios: Consistência de dados e facilidade de atualização.' 
      }
    ],
    hardwareMin: '2 GB / 1 núcleo / 20 GB',
    hardwareRec: '4 GB / 2 núcleos / 40 GB SSD',
    difficulty: 'Fácil',
    targetAudience: 'Desenvolvedores e Gestores de Dados',
    subcategories: ['Headless CMS', 'Backend', 'API'],
    repoUrl: 'https://github.com/directus/directus',
    installCommand: 'npm init directus-project my-project',
    commands: [
      { title: 'Iniciar Projeto', description: 'Cria um novo projeto Directus localmente', command: 'npm init directus-project my-project' },
      { title: 'Rodar via Docker', description: 'Inicia a stack completa via Docker Compose', command: 'docker-compose up -d' },
      { title: 'Bootstrap', description: 'Instala o banco e cria o admin inicial', command: 'npx directus bootstrap' }
    ],
    installationSteps: [
      { title: 'Init', description: 'Inicie o instalador interativo.', command: 'npm init directus-project' },
      { title: 'Database', description: 'Configure a conexão com Postgres, MySQL ou SQLite.' },
      { title: 'Start', description: 'Inicie o servidor e acesse o painel.', command: 'npx directus start' }
    ],
    supportedDistros: [
      { name: 'Qualquer Linux com Node.js 18+', command: 'npx directus start' }
    ],
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: true, cli: true },
    deployDetails: {
      autoDeploy: {
        description: 'Deploy via Docker Compose com suporte a múltiplos bancos SQL.',
        script: 'docker-compose up -d'
      },
      upload: {
        description: 'Instalação via NPM para projetos Node.js customizados.',
        script: 'npm init directus-project my-project'
      },
      cli: {
        description: 'Gerenciamento de extensões e migrações de esquema via CLI.',
        script: 'npx directus bootstrap'
      }
    },
    applicabilityMetrics: { enterpriseReady: 95, researchFocus: 40, personalUse: 85, edgeComputing: 30 }
  },
  {
    id: 'supabase',
    position: 14,
    name: 'Supabase',
    focus: 'A alternativa open-source ao Firebase (Backend-as-a-Service)',
    advantages: [
      { tag: 'PostgreSQL Realtime', explanation: 'Banco de dados relacional completo com escuta de mudanças em tempo real.' },
      { tag: 'Auth & Storage', explanation: 'Sistema de autenticação completo e armazenamento de arquivos integrado.' },
      { tag: 'Edge Functions', explanation: 'Execute lógica de backend em TypeScript na borda para baixa latência.' }
    ],
    examples: 'Aplicações Real-time, Apps com Autenticação Social, Backends Escaláveis',
    detailedExamples: [
      { 
        title: 'Chat em Tempo Real', 
        description: 'Construa um chat com mensagens instantâneas e presença de usuários usando as capacidades nativas. Benefícios: Baixíssima latência e escalabilidade horizontal.' 
      },
      { 
        title: 'SaaS com Assinaturas', 
        description: 'Gerencie usuários e integre com Stripe usando Edge Functions. Benefícios: Menos código de infraestrutura e foco no produto.' 
      }
    ],
    hardwareMin: '4 GB / 2 núcleos / 40 GB',
    hardwareRec: '8 GB / 4 núcleos / 80 GB SSD',
    difficulty: 'Médio-Difícil',
    targetAudience: 'Desenvolvedores Full-stack',
    subcategories: ['BaaS', 'Realtime', 'Database'],
    repoUrl: 'https://github.com/supabase/supabase',
    installCommand: 'git clone https://github.com/supabase/supabase && cd docker && docker-compose up -d',
    commands: [
      { title: 'Subir Stack', description: 'Inicia todos os serviços (Postgres, GoTrue, PostgREST, etc)', command: 'docker-compose up -d' },
      { title: 'Logs do Auth', description: 'Verifica logs do serviço de autenticação', command: 'docker-compose logs -f auth' },
      { title: 'Parar Tudo', description: 'Derruba a stack completa', command: 'docker-compose down' }
    ],
    installationSteps: [
      { title: 'Clone', description: 'Baixe o repositório oficial.', command: 'git clone --depth 1 https://github.com/supabase/supabase' },
      { title: 'Config .env', description: 'Copie e edite as chaves de API.', command: 'cp .env.example .env' },
      { title: 'Docker Up', description: 'Inicie os containers.', command: 'docker-compose up -d' }
    ],
    supportedDistros: [
      { name: 'Ubuntu 20.04+ com Docker', command: 'docker-compose up -d' }
    ],
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: true, cli: true },
    deployDetails: {
      autoDeploy: {
        description: 'Deploy da stack completa via Docker Compose (Postgres, Auth, Realtime).',
        script: 'git clone https://github.com/supabase/supabase && cd docker && docker-compose up -d'
      },
      upload: {
        description: 'Deploy de Edge Functions via Supabase CLI.',
        script: 'supabase functions deploy'
      },
      cli: {
        description: 'Gerenciamento de migrações de banco de dados e configurações de Auth.',
        script: 'supabase db push'
      }
    },
    applicabilityMetrics: { enterpriseReady: 95, researchFocus: 50, personalUse: 80, edgeComputing: 60 }
  },
  {
    id: 'rocket-chat',
    position: 15,
    name: 'Rocket.Chat',
    focus: 'Plataforma de comunicação e colaboração em equipe',
    advantages: [
      { tag: 'Segurança Máxima', explanation: 'Controle total sobre seus dados e comunicações internas com criptografia.' },
      { tag: 'Omnichannel', explanation: 'Integre com WhatsApp, Telegram e Chat Web para suporte ao cliente.' },
      { tag: 'Customizável', explanation: 'Altere o visual e adicione funcionalidades via apps e integrações.' }
    ],
    examples: 'Comunicação Interna Corporativa, Comunidades Online, Suporte ao Cliente',
    detailedExamples: [
      { 
        title: 'Slack Interno Privado', 
        description: 'Substitua o Slack por uma solução hospedada internamente para maior privacidade. Benefícios: Economia de custos e soberania de dados.' 
      },
      { 
        title: 'Atendimento via Site', 
        description: 'Use o widget de chat no seu site para falar com clientes diretamente do Rocket.Chat. Benefícios: Centralização de canais e histórico unificado.' 
      }
    ],
    hardwareMin: '2 GB / 2 núcleos / 20 GB',
    hardwareRec: '4 GB / 4 núcleos / 40 GB SSD',
    difficulty: 'Médio',
    targetAudience: 'Empresas e Comunidades',
    subcategories: ['Messaging', 'Collaboration', 'Omnichannel'],
    repoUrl: 'https://github.com/RocketChat/Rocket.Chat',
    installCommand: 'docker run -d --name rocketchat -p 3000:3000 rocketchat/rocket.chat',
    commands: [
      { title: 'Rodar Docker', description: 'Inicia o Rocket.Chat com MongoDB', command: 'docker-compose up -d' },
      { title: 'Ver Logs', description: 'Acompanha logs do servidor Node.js', command: 'docker logs -f rocketchat' },
      { title: 'Backup Mongo', description: 'Faz dump do banco de dados', command: 'docker exec mongo mongodump --archive > backup.archive' }
    ],
    installationSteps: [
      { title: 'Docker Compose', description: 'Use o arquivo oficial para subir App + DB.', command: 'docker-compose up -d' },
      { title: 'Setup Wizard', description: 'Acesse a porta 3000 e configure sua organização.' },
      { title: 'Mobile App', description: 'Conecte os apps oficiais ao seu servidor.' }
    ],
    supportedDistros: [
      { name: 'Ubuntu/Debian com Docker', command: 'docker-compose up -d' }
    ],
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: true, cli: true },
    deployDetails: {
      autoDeploy: {
        description: 'Deploy via Docker Compose com suporte a MongoDB.',
        script: 'docker-compose up -d'
      },
      upload: {
        description: 'Upload de pacotes de apps customizados para o marketplace interno.',
        script: 'Upload via painel administrativo'
      },
      cli: {
        description: 'Gerenciamento de usuários e configurações de rede via terminal.',
        script: 'docker logs -f rocketchat'
      }
    },
    applicabilityMetrics: { enterpriseReady: 95, researchFocus: 30, personalUse: 90, edgeComputing: 30 }
  },
  {
    id: 'matomo',
    position: 16,
    name: 'Matomo',
    focus: 'A alternativa ética e poderosa ao Google Analytics',
    advantages: [
      { tag: 'Privacidade', explanation: '100% de propriedade dos dados e conformidade com GDPR/LGPD.' },
      { tag: 'Sem Limites', explanation: 'Analise todos os seus dados sem amostragem (sampling) ou limites artificiais.' },
      { tag: 'Heatmaps', explanation: 'Veja onde seus usuários clicam e como rolam as páginas nativamente.' }
    ],
    examples: 'Análise de Tráfego Web, Monitoramento de Conversões, Mapas de Calor',
    detailedExamples: [
      { 
        title: 'Analytics para E-commerce', 
        description: 'Acompanhe vendas, carrinhos abandonados e ROI de campanhas sem enviar dados ao Google. Benefícios: Dados precisos e privacidade do cliente.' 
      },
      { 
        title: 'Otimização de UX', 
        description: 'Use gravações de sessão e heatmaps para entender onde os usuários travam. Benefícios: Melhoria contínua baseada em comportamento real.' 
      }
    ],
    hardwareMin: '1 GB / 1 núcleo / 10 GB',
    hardwareRec: '2 GB / 2 núcleos / 20 GB SSD',
    difficulty: 'Fácil',
    targetAudience: 'Profissionais de Marketing e Analistas',
    subcategories: ['Analytics', 'Privacy', 'UX'],
    repoUrl: 'https://github.com/matomo-org/matomo',
    installCommand: 'docker run -d --name matomo -p 8080:80 matomo',
    commands: [
      { title: 'Rodar Matomo', description: 'Inicia o container oficial', command: 'docker run -d -p 8080:80 matomo' },
      { title: 'Console Matomo', description: 'Executa comandos internos do PHP', command: 'docker exec -it matomo php console list' },
      { title: 'Limpar Cache', description: 'Limpa arquivos temporários', command: 'docker exec -it matomo php console cache:clear' }
    ],
    installationSteps: [
      { title: 'Docker Setup', description: 'Inicie o container mapeando a porta 8080.', command: 'docker run -d -p 8080:80 matomo' },
      { title: 'Web Setup', description: 'Siga o instalador web para configurar o banco de dados.' },
      { title: 'Tracking Code', description: 'Adicione o script de rastreio no seu site.' }
    ],
    supportedDistros: [
      { name: 'Qualquer Linux com Docker', command: 'docker run matomo' }
    ],
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: true, cli: true },
    deployDetails: {
      autoDeploy: {
        description: 'Deploy via Docker Hub. Inclui servidor web e PHP otimizado.',
        script: 'docker run -d --name matomo -p 8080:80 matomo'
      },
      upload: {
        description: 'Upload de arquivos via FTP para hospedagens PHP comuns.',
        script: 'unzip matomo.zip -d /var/www/html'
      },
      cli: {
        description: 'Execução de tarefas de manutenção e limpeza de cache via console PHP.',
        script: 'php console cache:clear'
      }
    },
    applicabilityMetrics: { enterpriseReady: 95, researchFocus: 40, personalUse: 85, edgeComputing: 40 }
  },
  {
    id: 'listmonk',
    position: 17,
    name: 'Listmonk',
    focus: 'Gerenciador de newsletters e listas de e-mail de alta performance',
    advantages: [
      { tag: 'Velocidade', explanation: 'Capaz de enviar milhares de e-mails por minuto com baixo consumo de recursos.' },
      { tag: 'Privacidade', explanation: 'Gerencie seus próprios inscritos e campanhas sem depender de terceiros.' },
      { tag: 'Templating', explanation: 'Crie e-mails dinâmicos usando Go templates para personalização avançada.' }
    ],
    examples: 'Envio de Newsletters, Campanhas de E-mail Marketing, Notificações Transacionais',
    detailedExamples: [
      { 
        title: 'Newsletter Semanal de Notícias', 
        description: 'Envie resumos semanais para 50k+ inscritos em poucos minutos. Benefícios: Alta taxa de entrega e baixo custo operacional.' 
      },
      { 
        title: 'Sistema de Alertas de Preço', 
        description: 'Envie e-mails automáticos quando um produto baixar de preço. Benefícios: Engajamento imediato e automação eficiente.' 
      }
    ],
    hardwareMin: '512 MB / 1 núcleo / 5 GB',
    hardwareRec: '1 GB / 2 núcleos / 10 GB SSD',
    difficulty: 'Fácil',
    targetAudience: 'Criadores de Conteúdo e Desenvolvedores',
    subcategories: ['Email Marketing', 'Newsletter', 'Go'],
    repoUrl: 'https://github.com/knadh/listmonk',
    installCommand: 'docker run -d --name listmonk -p 9000:9000 listmonk/listmonk:latest',
    commands: [
      { title: 'Iniciar Listmonk', description: 'Roda o binário via Docker', command: 'docker run -d -p 9000:9000 listmonk/listmonk' },
      { title: 'Instalar DB', description: 'Cria as tabelas iniciais no Postgres', command: 'docker run --rm listmonk/listmonk ./listmonk --install' },
      { title: 'Ver Logs', description: 'Monitora o envio de e-mails', command: 'docker logs -f listmonk' }
    ],
    installationSteps: [
      { title: 'Postgres', description: 'Inicie um banco de dados PostgreSQL.', command: 'docker run -d --name db postgres' },
      { title: 'Install', description: 'Rode o comando de instalação das tabelas.', command: 'docker run --rm listmonk/listmonk ./listmonk --install' },
      { title: 'Run', description: 'Inicie o serviço principal.', command: 'docker run -d -p 9000:9000 listmonk/listmonk' }
    ],
    supportedDistros: [
      { name: 'Qualquer Linux com Docker', command: 'docker run listmonk/listmonk' }
    ],
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: true, cli: true },
    deployDetails: {
      autoDeploy: {
        description: 'Deploy via Docker. Binário Go de alta performance.',
        script: 'docker run -d --name listmonk -p 9000:9000 listmonk/listmonk'
      },
      upload: {
        description: 'Upload de templates de e-mail e listas de inscritos via CSV.',
        script: 'Upload via interface administrativa'
      },
      cli: {
        description: 'Instalação de banco de dados e migrações via CLI.',
        script: 'listmonk --install'
      }
    },
    applicabilityMetrics: { enterpriseReady: 85, researchFocus: 20, personalUse: 100, edgeComputing: 30 }
  },
  {
    id: 'umami',
    position: 18,
    name: 'Umami',
    focus: 'Analytics simples, rápido e focado em privacidade',
    advantages: [
      { tag: 'Leveza', explanation: 'Script de rastreio minúsculo (< 2kb) que não afeta a velocidade do site.' },
      { tag: 'Sem Cookies', explanation: 'Não utiliza cookies, eliminando a necessidade de banners de consentimento.' },
      { tag: 'Dashboard Limpo', explanation: 'Interface intuitiva que mostra apenas o que importa para o seu negócio.' }
    ],
    examples: 'Monitoramento de Blogs, Analytics para Landing Pages, Rastreamento de Conversões Simples',
    detailedExamples: [
      { 
        title: 'Analytics para Portfólio', 
        description: 'Saiba de onde vêm seus visitantes sem invadir a privacidade deles. Benefícios: Carregamento rápido e conformidade total.' 
      },
      { 
        title: 'Métricas de Landing Page', 
        description: 'Acompanhe cliques em botões e origens de tráfego de forma simples. Benefícios: Foco em conversão sem complexidade.' 
      }
    ],
    hardwareMin: '512 MB / 1 núcleo / 5 GB',
    hardwareRec: '1 GB / 1 núcleo / 10 GB SSD',
    difficulty: 'Muito fácil',
    targetAudience: 'Bloggers e Pequenos Empreendedores',
    subcategories: ['Analytics', 'Privacy', 'Lightweight'],
    repoUrl: 'https://github.com/umami-software/umami',
    installCommand: 'docker run -d --name umami -p 3000:3000 ghcr.io/umami-software/umami:postgresql-latest',
    commands: [
      { title: 'Rodar Umami', description: 'Inicia o container oficial com Postgres', command: 'docker run -d -p 3000:3000 umami/umami' },
      { title: 'Logs', description: 'Verifica logs de acesso e erros', command: 'docker logs -f umami' },
      { title: 'Atualizar', description: 'Puxa a versão mais recente', command: 'docker pull ghcr.io/umami-software/umami:latest' }
    ],
    installationSteps: [
      { title: 'Docker Compose', description: 'Use o arquivo oficial para subir App + Postgres.', command: 'docker-compose up -d' },
      { title: 'Login Inicial', description: 'Acesse admin/umami na porta 3000.' },
      { title: 'Add Website', description: 'Crie seu primeiro site e pegue o código JS.' }
    ],
    supportedDistros: [
      { name: 'Qualquer Linux com Docker', command: 'docker-compose up -d' }
    ],
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: true, cli: true },
    deployDetails: {
      autoDeploy: {
        description: 'Deploy via Docker Compose com Postgres. Extremamente leve.',
        script: 'docker-compose up -d'
      },
      upload: {
        description: 'Deploy via Vercel ou Railway para hospedagem serverless.',
        script: 'npx umami-deploy'
      },
      cli: {
        description: 'Monitoramento de logs e status do container via SSH.',
        script: 'docker logs -f umami'
      }
    },
    applicabilityMetrics: { enterpriseReady: 90, researchFocus: 30, personalUse: 100, edgeComputing: 50 }
  },
  {
    id: 'strapi',
    position: 19,
    name: 'Strapi',
    focus: 'O CMS Headless open-source mais popular do mundo',
    advantages: [
      { tag: 'Customizável', explanation: 'Painel administrativo totalmente customizável e extensível com plugins.' },
      { tag: 'API-First', explanation: 'Gere APIs REST ou GraphQL instantaneamente a partir dos seus modelos de conteúdo.' },
      { tag: 'Self-hosted', explanation: 'Mantenha o controle total sobre seus dados hospedando em seu próprio servidor.' }
    ],
    examples: 'Backend para Sites Institucionais, Blogs Modernos, Portfólios Dinâmicos',
    detailedExamples: [
      { 
        title: 'Site de Notícias Multi-idioma', 
        description: 'Gerencie conteúdo em várias línguas com fluxos de publicação e revisão. Benefícios: Facilidade de internacionalização e controle editorial.' 
      },
      { 
        title: 'Catálogo de Produtos Online', 
        description: 'Crie uma estrutura de dados complexa para produtos e categorias e consuma via React/Next.js. Benefícios: Performance superior e SEO otimizado.' 
      }
    ],
    hardwareMin: '2 GB / 2 núcleos / 20 GB',
    hardwareRec: '4 GB / 4 núcleos / 40 GB SSD',
    difficulty: 'Fácil',
    targetAudience: 'Desenvolvedores Frontend e Criadores de Conteúdo',
    subcategories: ['Headless CMS', 'Node.js', 'API'],
    repoUrl: 'https://github.com/strapi/strapi',
    installCommand: 'npx create-strapi-app@latest my-project --quickstart',
    commands: [
      { title: 'Criar Projeto', description: 'Inicia um novo projeto Strapi', command: 'npx create-strapi-app@latest my-project' },
      { title: 'Rodar Develop', description: 'Inicia o servidor com Hot Reload', command: 'npm run develop' },
      { title: 'Build Produção', description: 'Gera os arquivos otimizados', command: 'npm run build' }
    ],
    installationSteps: [
      { title: 'Instalar Node.js', description: 'Certifique-se de estar na versão 18+.', command: 'node -v' },
      { title: 'Criar App', description: 'Execute o comando de criação rápida.', command: 'npx create-strapi-app@latest my-project --quickstart' },
      { title: 'Configurar Admin', description: 'Acesse o painel e crie seu usuário mestre.' }
    ],
    supportedDistros: [
      { name: 'Qualquer Linux com Node.js', command: 'npm run develop' }
    ],
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: true, cli: true },
    deployDetails: {
      autoDeploy: {
        description: 'Deploy via Docker Compose para ambientes de produção.',
        script: 'docker-compose up -d'
      },
      upload: {
        description: 'Deploy via Git Push para plataformas como Heroku ou DigitalOcean App Platform.',
        script: 'git push strapi main'
      },
      cli: {
        description: 'Gerenciamento de tipos de conteúdo e usuários via Strapi CLI.',
        script: 'npm run strapi'
      }
    },
    applicabilityMetrics: { enterpriseReady: 95, researchFocus: 40, personalUse: 80, edgeComputing: 30 }
  },
  {
    id: 'plausible',
    position: 20,
    name: 'Plausible',
    focus: 'Analytics leve, open-source e focado em privacidade',
    advantages: [
      { tag: 'Privacidade', explanation: 'Sem cookies e totalmente compatível com GDPR, CCPA e PECR.' },
      { tag: 'Performance', explanation: 'Script de rastreio ultra-leve (< 1kb) que não impacta o carregamento.' },
      { tag: 'Simplicidade', explanation: 'Dashboard de página única com todas as métricas essenciais.' }
    ],
    examples: 'Monitoramento de Sites Pessoais, Analytics para Startups, Rastreamento de Campanhas',
    detailedExamples: [
      { 
        title: 'Analytics de Blog Minimalista', 
        description: 'Acompanhe visualizações e origens de tráfego sem banners de cookies irritantes. Benefícios: Melhor experiência do usuário e dados limpos.' 
      },
      { 
        title: 'Métricas de Landing Page SaaS', 
        description: 'Veja a taxa de conversão de seus botões de CTA de forma direta e simples. Benefícios: Foco total em conversão.' 
      }
    ],
    hardwareMin: '2 GB / 1 núcleo / 10 GB',
    hardwareRec: '4 GB / 2 núcleos / 20 GB SSD',
    difficulty: 'Médio',
    targetAudience: 'Empreendedores e Desenvolvedores',
    subcategories: ['Analytics', 'Privacy', 'Elixir'],
    repoUrl: 'https://github.com/plausible/analytics',
    installCommand: 'git clone https://github.com/plausible/hosting && cd hosting && docker-compose up -d',
    commands: [
      { title: 'Subir Stack', description: 'Inicia App, ClickHouse e Postgres', command: 'docker-compose up -d' },
      { title: 'Logs do App', description: 'Verifica logs do servidor Elixir', command: 'docker-compose logs -f plausible' },
      { title: 'Gerar Chave', description: 'Gera a SECRET_KEY_BASE necessária', command: 'openssl rand -base64 64' }
    ],
    installationSteps: [
      { title: 'Clone Hosting', description: 'Baixe o repositório de hospedagem oficial.', command: 'git clone https://github.com/plausible/hosting' },
      { title: 'Configurar .env', description: 'Defina as chaves e domínios no arquivo .env.', command: 'nano plausible-conf.env' },
      { title: 'Docker Up', description: 'Inicie os serviços via Docker Compose.', command: 'docker-compose up -d' }
    ],
    supportedDistros: [
      { name: 'Ubuntu 20.04+ com Docker', command: 'docker-compose up -d' }
    ],
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: true, cli: true },
    deployDetails: {
      autoDeploy: {
        description: 'Deploy via Docker Compose com ClickHouse para alta performance.',
        script: 'docker-compose up -d'
      },
      upload: {
        description: 'Upload de arquivo de configuração customizado para o servidor.',
        script: 'nano plausible-conf.env && docker-compose restart'
      },
      cli: {
        description: 'Gerenciamento de usuários e sites via console Elixir.',
        script: 'docker-compose exec plausible bin/plausible remote_console'
      }
    },
    applicabilityMetrics: { enterpriseReady: 90, researchFocus: 20, personalUse: 100, edgeComputing: 40 }
  },
  {
    id: 'meilisearch',
    position: 21,
    name: 'Meilisearch',
    focus: 'Motor de busca ultra-rápido e fácil de usar',
    advantages: [
      { tag: 'Instant Search', explanation: 'Resultados de busca em tempo real enquanto o usuário digita (< 50ms).' },
      { tag: 'Typo Tolerance', explanation: 'Tolera erros de digitação e retorna os resultados mais prováveis.' },
      { tag: 'Fácil Integração', explanation: 'SDKs para todas as linguagens e integração simples com frontends.' }
    ],
    examples: 'Busca em E-commerces, Pesquisa em Documentações, Filtros de Catálogos',
    detailedExamples: [
      { 
        title: 'Busca em Loja Virtual', 
        description: 'Ofereça uma experiência de busca estilo Amazon com filtros rápidos e tolerância a erros. Benefícios: Aumento direto na taxa de conversão.' 
      },
      { 
        title: 'Pesquisa em Docs Técnicas', 
        description: 'Permita que desenvolvedores encontrem funções e guias instantaneamente. Benefícios: Melhor usabilidade e economia de tempo.' 
      }
    ],
    hardwareMin: '1 GB / 1 núcleo / 10 GB',
    hardwareRec: '2 GB / 2 núcleos / 20 GB SSD',
    difficulty: 'Fácil',
    targetAudience: 'Desenvolvedores Backend e Frontend',
    subcategories: ['Search Engine', 'Rust', 'API'],
    repoUrl: 'https://github.com/meilisearch/meilisearch',
    installCommand: 'docker run -it --rm -p 7700:7700 getmeili/meilisearch:latest',
    commands: [
      { title: 'Rodar Meili', description: 'Inicia o motor de busca via Docker', command: 'docker run -d -p 7700:7700 getmeili/meilisearch' },
      { title: 'Adicionar Docs', description: 'Envia dados para indexação via cURL', command: 'curl -X POST "http://localhost:7700/indexes/movies/documents"' },
      { title: 'Ver Status', description: 'Checa o status das tarefas de indexação', command: 'curl "http://localhost:7700/tasks"' }
    ],
    installationSteps: [
      { title: 'Docker Run', description: 'Inicie o container oficial.', command: 'docker run -d -p 7700:7700 getmeili/meilisearch' },
      { title: 'Criar Index', description: 'Defina seu primeiro índice de busca.' },
      { title: 'Indexar Dados', description: 'Envie seus documentos JSON para o Meilisearch.' }
    ],
    supportedDistros: [
      { name: 'Qualquer Linux com Docker', command: 'docker run meilisearch' }
    ],
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: true, cli: true },
    deployDetails: {
      autoDeploy: {
        description: 'Deploy via Docker. Binário Rust de altíssima velocidade.',
        script: 'docker run -d -p 7700:7700 getmeili/meilisearch'
      },
      upload: {
        description: 'Upload de documentos JSON para indexação via API.',
        script: 'curl -X POST "http://localhost:7700/indexes/movies/documents"'
      },
      cli: {
        description: 'Monitoramento de tarefas de indexação e status do motor via terminal.',
        script: 'curl "http://localhost:7700/tasks"'
      }
    },
    applicabilityMetrics: { enterpriseReady: 95, researchFocus: 30, personalUse: 85, edgeComputing: 40 }
  },
  {
    id: 'appwrite',
    position: 22,
    name: 'Appwrite',
    focus: 'Backend completo para web, mobile e flutter',
    advantages: [
      { tag: 'All-in-One', explanation: 'Banco de dados, Auth, Storage, Functions e Realtime em uma única stack.' },
      { tag: 'Segurança Nativa', explanation: 'Criptografia em repouso e em trânsito com gerenciamento de permissões granular.' },
      { tag: 'Console Intuitivo', explanation: 'Gerencie todo o seu backend através de uma interface web moderna.' }
    ],
    examples: 'Apps Mobile Escaláveis, Dashboards Administrativos, Backends para Jogos',
    detailedExamples: [
      { 
        title: 'App de Rede Social', 
        description: 'Gerencie perfis, posts, curtidas e notificações em tempo real com facilidade. Benefícios: Rapidez no lançamento e infraestrutura robusta.' 
      },
      { 
        title: 'Plataforma de E-learning', 
        description: 'Hospede vídeos de aulas, controle acesso de alunos e gerencie certificados. Benefícios: Centralização de recursos e segurança de conteúdo.' 
      }
    ],
    hardwareMin: '4 GB / 2 núcleos / 40 GB',
    hardwareRec: '8 GB / 4 núcleos / 80 GB SSD',
    difficulty: 'Médio',
    targetAudience: 'Desenvolvedores Mobile e Web',
    subcategories: ['BaaS', 'Backend', 'Docker'],
    repoUrl: 'https://github.com/appwrite/appwrite',
    installCommand: 'docker run -it --rm \
    --volume /var/run/docker.sock:/var/run/docker.sock \
    --volume "$(pwd)"/appwrite:/usr/src/code/appwrite:rw \
    --entrypoint="install" \
    appwrite/appwrite:latest',
    commands: [
      { title: 'Instalação Rápida', description: 'Script interativo de instalação Docker', command: 'docker run -it appwrite/appwrite install' },
      { title: 'Ver Status', description: 'Checa se todos os microserviços estão online', command: 'docker-compose ps' },
      { title: 'Logs do Worker', description: 'Monitora tarefas em background', command: 'docker-compose logs -f appwrite-worker-database' }
    ],
    installationSteps: [
      { title: 'Docker Install', description: 'Rode o comando interativo oficial.', command: 'docker run -it appwrite/appwrite install' },
      { title: 'Configuração', description: 'Responda as perguntas sobre domínio e portas.' },
      { title: 'Acessar Console', description: 'Crie sua conta de administrador no painel.' }
    ],
    supportedDistros: [
      { name: 'Ubuntu 20.04+ com Docker', command: 'docker run appwrite' }
    ],
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: true, cli: true },
    deployDetails: {
      autoDeploy: {
        description: 'Deploy automatizado via script Docker interativo.',
        script: 'docker run -it --rm --volume /var/run/docker.sock:/var/run/docker.sock appwrite/appwrite install'
      },
      upload: {
        description: 'Deploy de Cloud Functions via Appwrite CLI.',
        script: 'appwrite deploy function'
      },
      cli: {
        description: 'Gerenciamento de projetos, usuários e coleções via CLI oficial.',
        script: 'appwrite login && appwrite init project'
      }
    },
    applicabilityMetrics: { enterpriseReady: 95, researchFocus: 40, personalUse: 85, edgeComputing: 30 }
  },
  {
    id: 'pocketbase',
    position: 23,
    name: 'PocketBase',
    focus: 'Backend open-source em um único arquivo executável',
    advantages: [
      { tag: 'Simplicidade Extrema', explanation: 'Um único binário Go que contém DB (SQLite), Auth, Storage e Admin UI.' },
      { tag: 'Realtime Nativo', explanation: 'Assine mudanças em coleções via SDK e receba atualizações instantâneas.' },
      { tag: 'Leveza Incomparável', explanation: 'Consumo de memória baixíssimo, ideal para VPS baratas ou Raspberry Pi.' }
    ],
    examples: 'MVPs Rápidos, Ferramentas Internas, Apps de Pequeno/Médio Porte',
    detailedExamples: [
      { 
        title: 'App de Lista de Tarefas Colaborativa', 
        description: 'Crie um app onde vários usuários editam a mesma lista em tempo real. Benefícios: Configuração em segundos e performance instantânea.' 
      },
      { 
        title: 'Backend para IoT', 
        description: 'Receba dados de sensores e visualize no painel admin nativo. Benefícios: Baixo consumo de hardware e facilidade de deploy.' 
      }
    ],
    hardwareMin: '256 MB / 1 núcleo / 2 GB',
    hardwareRec: '512 MB / 1 núcleo / 5 GB SSD',
    difficulty: 'Muito fácil',
    targetAudience: 'Desenvolvedores Solo e Hackers',
    subcategories: ['BaaS', 'SQLite', 'Go'],
    repoUrl: 'https://github.com/pocketbase/pocketbase',
    installCommand: './pocketbase serve',
    commands: [
      { title: 'Iniciar Servidor', description: 'Roda o PocketBase na porta 8080', command: './pocketbase serve' },
      { title: 'Admin UI', description: 'Acesse o painel administrativo', command: 'http://localhost:8080/_/' },
      { title: 'Exportar Dados', description: 'Cria um dump do banco SQLite', command: 'cp pb_data/data.db backup.db' }
    ],
    installationSteps: [
      { title: 'Download', description: 'Baixe o binário para seu sistema operacional.', command: 'wget https://github.com/pocketbase/pocketbase/releases/download/v0.22.0/pocketbase_0.22.0_linux_amd64.zip' },
      { title: 'Unzip', description: 'Extraia o arquivo executável.', command: 'unzip pocketbase.zip' },
      { title: 'Serve', description: 'Inicie o serviço.', command: './pocketbase serve' }
    ],
    supportedDistros: [
      { name: 'Qualquer Linux/Mac/Windows', command: './pocketbase serve' }
    ],
    deployMethods: { dragNDrop: true, autoDeploy: false, ftp: true, upload: true, cli: true },
    deployDetails: {
      autoDeploy: {
        description: 'Deploy via binário único. Extremamente simples e portátil.',
        script: './pocketbase serve'
      },
      upload: {
        description: 'Upload de arquivos estáticos para o diretório pb_public.',
        script: 'scp -r ./dist/* user@server:/app/pb_public/'
      },
      cli: {
        description: 'Gerenciamento de migrações e admin via linha de comando.',
        script: './pocketbase admin create admin@example.com password'
      }
    },
    applicabilityMetrics: { enterpriseReady: 70, researchFocus: 20, personalUse: 100, edgeComputing: 80 }
  },
  {
    id: 'gitea',
    position: 24,
    name: 'Gitea',
    focus: 'Hospedagem de código Git leve e indolor',
    advantages: [
      { tag: 'Leveza', explanation: 'Consumo de recursos extremamente baixo, roda até em um Raspberry Pi.' },
      { tag: 'Tudo-em-um', explanation: 'Inclui gerenciamento de repositórios, issues, pull requests e wiki.' },
      { tag: 'Fácil Instalação', explanation: 'Um único binário Go ou container Docker simples para rodar tudo.' }
    ],
    examples: 'Hospedagem de Código Privado, Espelhamento de Repositórios, Gestão de Projetos Internos',
    detailedExamples: [
      { 
        title: 'Git Interno para Agência', 
        description: 'Mantenha todos os projetos de clientes em um servidor próprio com controle total. Benefícios: Privacidade absoluta e economia com planos pagos do GitHub.' 
      },
      { 
        title: 'Mirror de Segurança', 
        description: 'Espelhe automaticamente repositórios críticos do GitHub para ter um backup local. Benefícios: Continuidade de negócios em caso de queda de serviços externos.' 
      }
    ],
    hardwareMin: '512 MB / 1 núcleo / 5 GB',
    hardwareRec: '1 GB / 2 núcleos / 10 GB SSD',
    difficulty: 'Muito fácil',
    targetAudience: 'Desenvolvedores e Equipes de TI',
    subcategories: ['Git', 'DevOps', 'Go'],
    repoUrl: 'https://github.com/go-gitea/gitea',
    installCommand: 'docker run -d --name gitea -p 3000:3000 -p 222:22 gitea/gitea:latest',
    commands: [
      { title: 'Rodar Gitea', description: 'Inicia o container oficial', command: 'docker run -d -p 3000:3000 gitea/gitea' },
      { title: 'Logs do Git', description: 'Verifica logs de acesso SSH e Web', command: 'docker logs -f gitea' },
      { title: 'Backup Gitea', description: 'Gera um dump completo do sistema', command: 'docker exec -u git gitea gitea dump' }
    ],
    installationSteps: [
      { title: 'Docker Run', description: 'Inicie o container mapeando as portas 3000 e 22.', command: 'docker run -d -p 3000:3000 gitea/gitea' },
      { title: 'Configuração Web', description: 'Acesse a porta 3000 e configure o banco de dados (SQLite/Postgres).' },
      { title: 'Criar Admin', description: 'O primeiro usuário registrado será o administrador.' }
    ],
    supportedDistros: [
      { name: 'Qualquer Linux com Docker', command: 'docker run gitea' }
    ],
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: true, cli: true },
    deployDetails: {
      autoDeploy: {
        description: 'Deploy via Docker Compose com suporte a banco de dados externo.',
        script: 'docker-compose up -d'
      },
      upload: {
        description: 'Upload de arquivo de configuração customizado para o servidor.',
        script: 'nano custom/conf/app.ini && docker restart gitea'
      },
      cli: {
        description: 'Gerenciamento de usuários e repositórios via Gitea CLI.',
        script: 'gitea admin user create --username admin --password password --email admin@example.com --admin'
      }
    },
    applicabilityMetrics: { enterpriseReady: 90, researchFocus: 30, personalUse: 100, edgeComputing: 70 }
  }
];

export const LLM_PLATFORMS: Platform[] = [
  {
    id: 'ollama',
    position: 1,
    name: 'Ollama',
    focus: 'Rodar LLMs localmente com facilidade (Llama 3, Mistral, etc.)',
    advantages: [
      { tag: 'Simplicidade', explanation: 'Instalação em um comando e interface de linha de comando intuitiva.' },
      { tag: 'Biblioteca Vasta', explanation: 'Suporte nativo a centenas de modelos populares otimizados para rodar local.' },
      { tag: 'API Local', explanation: 'Fornece uma API compatível com OpenAI para integrar com qualquer ferramenta.' }
    ],
    examples: 'Chat Privado, Assistente de Código Local, Backend para Apps de IA',
    detailedExamples: [
      { 
        title: 'Assistente de Escrita Privado', 
        description: 'Use o Llama 3 para revisar textos e gerar ideias sem enviar dados para a nuvem. Benefícios: Privacidade total e zero latência de rede.' 
      },
      { 
        title: 'Automação de Resumos', 
        description: 'Integre com scripts Python para resumir documentos locais automaticamente. Benefícios: Processamento em lote gratuito e seguro.' 
      }
    ],
    hardwareMin: '8 GB RAM / CPU com AVX2 / 10 GB Disco',
    hardwareRec: '16 GB+ RAM / GPU NVIDIA 8GB+ VRAM / SSD NVMe',
    difficulty: 'Muito fácil',
    targetAudience: 'Desenvolvedores e Entusiastas de IA',
    subcategories: ['LLM Runner', 'Local AI', 'CLI'],
    repoUrl: 'https://github.com/ollama/ollama',
    downloadUrl: 'https://ollama.com/download',
    zipUrl: 'https://github.com/ollama/ollama/archive/refs/heads/main.zip',
    installCommand: 'curl -fsSL https://ollama.com/install.sh | sh',
    commands: [
      { title: 'Rodar Modelo', description: 'Baixa e inicia um chat com o modelo', command: 'ollama run llama3' },
      { title: 'Listar Modelos', description: 'Lista modelos baixados localmente', command: 'ollama list' },
      { title: 'Remover Modelo', description: 'Apaga um modelo para liberar espaço', command: 'ollama rm llama3' },
      { title: 'Logs do Servidor', description: 'Verifica logs do serviço Ollama', command: 'journalctl -u ollama -f' }
    ],
    installationSteps: [
      { title: 'Instalar', description: 'Execute o script oficial de instalação.', command: 'curl -fsSL https://ollama.com/install.sh | sh' },
      { title: 'Baixar Modelo', description: 'Escolha um modelo e baixe-o.', command: 'ollama pull llama3' },
      { title: 'Testar', description: 'Inicie uma conversa no terminal.', command: 'ollama run llama3' }
    ],
    supportedDistros: [
      { name: 'Linux (Ubuntu/Debian/Arch)', command: 'curl -fsSL https://ollama.com/install.sh | sh' },
      { name: 'macOS / Windows (Preview)', command: 'Baixe o instalador no site oficial' }
    ],
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: false, cli: true },
    deployDetails: {
      autoDeploy: {
        description: 'Instalação via script shell oficial que configura o serviço systemd.',
        script: 'curl -fsSL https://ollama.com/install.sh | sh'
      },
      upload: {
        description: 'Upload de arquivos Modelfile para criar modelos customizados.',
        script: 'ollama create my-model -f Modelfile'
      },
      cli: {
        description: 'Gerenciamento total de modelos e execução via terminal.',
        script: 'ollama run llama3'
      }
    },
    metrics: {
      tokensPerSec: '15-50 t/s (Llama 3 8B em RTX 3060)',
      vramUsage: '4.5GB (8B Q4_K_M)',
      latency: 'Baixa (< 100ms)',
      efficiency: 'Alta (C++ backend)',
      scores: { 'Facilidade': 10, 'Performance': 8, 'Versatilidade': 9 }
    },
    applicabilityMetrics: { enterpriseReady: 60, researchFocus: 40, personalUse: 100, edgeComputing: 80 },
    implementationGuide: 'Ideal para quem quer começar rápido. Basta instalar e rodar "ollama run llama3". Para integrar com apps, a API roda em http://localhost:11434.',
    modelName: 'Llama 3 8B',
    modelFormat: 'GGUF',
    modelSize: '8B',
    quantization: 'Q4_K_M',
    vramRequirement: '4.5 GB',
    huggingFaceUrl: 'https://huggingface.co/meta-llama/Meta-Llama-3-8B'
  },
  {
    id: 'vllm',
    position: 2,
    name: 'vLLM',
    focus: 'Servidor de inferência de altíssima performance para LLMs',
    advantages: [
      { tag: 'Throughput Extremo', explanation: 'Usa PagedAttention para gerenciar memória de forma eficiente, sendo até 24x mais rápido que o HuggingFace.' },
      { tag: 'Escalabilidade', explanation: 'Ideal para servir modelos grandes em produção com suporte a múltiplas GPUs.' },
      { tag: 'Compatibilidade', explanation: 'API totalmente compatível com OpenAI, facilitando a migração.' }
    ],
    examples: 'Serviço de IA em Larga Escala, Backend para Chatbots Corporativos, Inferência de Modelos 70B+',
    detailedExamples: [
      { 
        title: 'API de IA para Startup', 
        description: 'Sirva modelos como o Llama 3 para milhares de usuários simultâneos com baixa latência. Benefícios: Performance de nível enterprise com custo de hardware otimizado.' 
      },
      { 
        title: 'Cluster de Inferência Privado', 
        description: 'Distribua a carga de modelos gigantes em um cluster de GPUs NVIDIA. Benefícios: Capacidade de rodar modelos que não cabem em uma única placa.' 
      }
    ],
    hardwareMin: '16 GB RAM / GPU NVIDIA 12GB+ VRAM / Docker',
    hardwareRec: '64 GB RAM / 2x A100 ou H100 / SSD NVMe',
    difficulty: 'Difícil',
    targetAudience: 'Engenheiros de ML e DevOps',
    subcategories: ['Inference', 'Performance', 'Production'],
    repoUrl: 'https://github.com/vllm-project/vllm',
    downloadUrl: 'https://docs.vllm.ai/en/latest/',
    zipUrl: 'https://github.com/vllm-project/vllm/archive/refs/heads/main.zip',
    installCommand: 'pip install vllm',
    commands: [
      { title: 'Iniciar Servidor', description: 'Inicia API compatível com OpenAI', command: 'python -m vllm.entrypoints.openai.api_server --model facebook/opt-125m' },
      { title: 'Instalar via Pip', description: 'Instalação base em ambiente Python', command: 'pip install vllm' },
      { title: 'Docker Run', description: 'Executa via container oficial com suporte a GPU', command: 'docker run --runtime nvidia --gpus all -p 8000:8000 vllm/vllm-openai' }
    ],
    installationSteps: [
      { title: 'Ambiente Python', description: 'Crie um ambiente virtual e instale as dependências.', command: 'python -m venv venv && source venv/bin/activate' },
      { title: 'Instalar vLLM', description: 'Instale o pacote via pip.', command: 'pip install vllm' },
      { title: 'Rodar Modelo', description: 'Inicie o servidor de API.', command: 'python -m vllm.entrypoints.openai.api_server --model llama3' }
    ],
    supportedDistros: [
      { name: 'Linux com NVIDIA Docker', command: 'docker run vllm/vllm-openai' }
    ],
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: false, cli: true },
    deployDetails: {
      autoDeploy: {
        description: 'Deploy via Docker com suporte nativo a NVIDIA Container Toolkit.',
        script: 'docker run --runtime nvidia --gpus all -p 8000:8000 vllm/vllm-openai'
      },
      upload: {
        description: 'Carregamento de pesos de modelos do HuggingFace via volume Docker.',
        script: '-v ~/.cache/huggingface:/root/.cache/huggingface'
      },
      cli: {
        description: 'Configuração de parâmetros de inferência via argumentos de linha de comando.',
        script: 'python -m vllm.entrypoints.openai.api_server --model llama3 --gpu-memory-utilization 0.9'
      }
    },
    metrics: {
      tokensPerSec: '2000+ t/s (Batching em A100)',
      vramUsage: 'Otimizado via PagedAttention',
      latency: 'Ultra-baixa em batch',
      efficiency: 'Máxima para produção',
      scores: { 'Facilidade': 4, 'Performance': 10, 'Versatilidade': 7 }
    },
    applicabilityMetrics: { enterpriseReady: 100, researchFocus: 70, personalUse: 20, edgeComputing: 10 },
    implementationGuide: 'Focado em produção. Requer GPU NVIDIA e drivers CUDA atualizados. Use Docker para evitar conflitos de dependências Python.',
    modelName: 'Llama 3 70B',
    modelFormat: 'AWQ / GPTQ',
    modelSize: '70B',
    quantization: 'INT4',
    vramRequirement: '40 GB+',
    huggingFaceUrl: 'https://huggingface.co/meta-llama/Meta-Llama-3-70B'
  },
  {
    id: 'open-webui',
    position: 3,
    name: 'Open WebUI',
    focus: 'Interface web avançada para Ollama (estilo ChatGPT)',
    advantages: [
      { tag: 'Interface Familiar', explanation: 'Design limpo e moderno inspirado no ChatGPT, com suporte a Markdown e código.' },
      { tag: 'Multi-usuário', explanation: 'Sistema de login, permissões e histórico de chat por usuário.' },
      { tag: 'RAG Nativo', explanation: 'Suporte a "Retrieval Augmented Generation" para conversar com seus próprios documentos.' }
    ],
    examples: 'Interface de IA para Equipes, Chat com Documentos PDF/Docx, Hub de Modelos Local',
    detailedExamples: [
      { 
        title: 'Base de Conhecimento da Empresa', 
        description: 'Suba manuais e PDFs para que a IA responda dúvidas baseada apenas nesses dados. Benefícios: Respostas precisas e seguras.' 
      },
      { 
        title: 'Plataforma de IA Compartilhada', 
        description: 'Dê acesso a toda a sua equipe para usar modelos locais sem custos de assinatura. Benefícios: Economia e controle centralizado.' 
      }
    ],
    hardwareMin: '2 GB RAM / Docker / 5 GB Disco',
    hardwareRec: '4 GB RAM / Docker / 20 GB SSD',
    difficulty: 'Fácil',
    targetAudience: 'Equipes e Usuários Finais',
    subcategories: ['Web UI', 'RAG', 'Collaboration'],
    repoUrl: 'https://github.com/open-webui/open-webui',
    downloadUrl: 'https://docs.openwebui.com/getting-started/',
    zipUrl: 'https://github.com/open-webui/open-webui/archive/refs/heads/main.zip',
    installCommand: 'docker run -d -p 3000:8080 --add-host=host.docker.internal:host-gateway -v open-webui:/app/backend/data --name open-webui ghcr.io/open-webui/open-webui:main',
    commands: [
      { title: 'Subir Docker', description: 'Inicia a interface conectando ao Ollama local', command: 'docker run -d -p 3000:8080 --add-host=host.docker.internal:host-gateway -v open-webui:/app/backend/data --name open-webui ghcr.io/open-webui/open-webui:main' },
      { title: 'Ver Logs', description: 'Monitora erros e acessos', command: 'docker logs -f open-webui' },
      { title: 'Atualizar', description: 'Puxa a versão mais recente da imagem', command: 'docker pull ghcr.io/open-webui/open-webui:main' }
    ],
    installationSteps: [
      { title: 'Docker Run', description: 'Inicie o container mapeando a porta 3000.', command: 'docker run -d -p 3000:8080 --add-host=host.docker.internal:host-gateway -v open-webui:/app/backend/data --name open-webui ghcr.io/open-webui/open-webui:main' },
      { title: 'Acesso', description: 'Acesse http://localhost:3000 e crie sua conta admin.' },
      { title: 'Conectar Ollama', description: 'Configure a URL do Ollama nas configurações se necessário.' }
    ],
    supportedDistros: [
      { name: 'Qualquer OS com Docker', command: 'docker run open-webui' }
    ],
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: true, cli: true },
    deployDetails: {
      autoDeploy: {
        description: 'Deploy via Docker conectando ao Ollama no host.',
        script: 'docker run -d -p 3000:8080 --add-host=host.docker.internal:host-gateway ghcr.io/open-webui/open-webui:main'
      },
      upload: {
        description: 'Upload de documentos para RAG diretamente pela interface web.',
        script: 'Upload via Dashboard'
      },
      cli: {
        description: 'Gerenciamento de containers e logs via Docker CLI.',
        script: 'docker logs -f open-webui'
      }
    },
    metrics: {
      tokensPerSec: 'Depende do backend (Ollama)',
      vramUsage: 'Mínimo (apenas interface)',
      latency: 'Baixa (overhead mínimo)',
      efficiency: 'Alta (Python/Svelte)',
      scores: { 'Facilidade': 9, 'Performance': 7, 'Versatilidade': 10 }
    },
    applicabilityMetrics: { enterpriseReady: 80, researchFocus: 30, personalUse: 100, edgeComputing: 40 },
    implementationGuide: 'Melhor interface visual. Conecte ao Ollama rodando no mesmo host usando "host.docker.internal:11434".'
  },
  {
    id: 'anything-llm',
    position: 4,
    name: 'AnythingLLM',
    focus: 'Solução completa para RAG (Chat com seus documentos) empresarial',
    advantages: [
      { tag: 'Foco em Documentos', explanation: 'Gerenciamento avançado de documentos com suporte a pastas e permissões.' },
      { tag: 'Embeddings Integrados', explanation: 'Vem com motor de busca vetorial próprio, facilitando a configuração.' },
      { tag: 'Multi-LLM', explanation: 'Conecte com Ollama, LocalAI, OpenAI ou modelos em nuvem simultaneamente.' }
    ],
    examples: 'Base de Conhecimento Inteligente, Assistente de Pesquisa, Chatbot de Suporte Interno',
    detailedExamples: [
      { 
        title: 'Suporte Técnico Nível 1', 
        description: 'Alimente o bot com toda a documentação técnica e manuais da empresa. Benefícios: Respostas instantâneas para a equipe de suporte.' 
      },
      { 
        title: 'Análise de Contratos Jurídicos', 
        description: 'Suba centenas de contratos e faça perguntas complexas sobre cláusulas e prazos. Benefícios: Agilidade na análise e precisão.' 
      }
    ],
    hardwareMin: '4 GB RAM / 2 núcleos / 10 GB Disco',
    hardwareRec: '8 GB RAM / 4 núcleos / 40 GB SSD',
    difficulty: 'Fácil',
    targetAudience: 'Empresas e Pesquisadores',
    subcategories: ['RAG', 'Knowledge Base', 'Enterprise'],
    repoUrl: 'https://github.com/Mintplex-Labs/anything-llm',
    downloadUrl: 'https://useanything.com/download',
    zipUrl: 'https://github.com/Mintplex-Labs/anything-llm/archive/refs/heads/master.zip',
    installCommand: 'docker run -d -p 3001:3001 --name anythingllm -v anythingllm:/app/storage -e STORAGE_DIR="/app/storage" mintplexlabs/anythingllm',
    commands: [
      { title: 'Subir Docker', description: 'Inicia o AnythingLLM na porta 3001', command: 'docker run -d -p 3001:3001 mintplexlabs/anythingllm' },
      { title: 'Ver Logs', description: 'Monitora processamento de documentos', command: 'docker logs -f anythingllm' },
      { title: 'Reset Admin', description: 'Reseta senha do administrador (via console)', command: 'docker exec anythingllm npm run reset-password' }
    ],
    installationSteps: [
      { title: 'Docker Run', description: 'Inicie o container oficial.', command: 'docker run -d -p 3001:3001 mintplexlabs/anythingllm' },
      { title: 'Setup Wizard', description: 'Acesse http://localhost:3001 e siga o assistente inicial.' },
      { title: 'Upload Docs', description: 'Crie um Workspace e suba seus primeiros arquivos.' }
    ],
    supportedDistros: [
      { name: 'Qualquer Linux com Docker', command: 'docker run anythingllm' }
    ],
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: true, cli: true },
    deployDetails: {
      autoDeploy: {
        description: 'Deploy via Docker com persistência de dados em volume.',
        script: 'docker run -d -p 3001:3001 -v anythingllm:/app/storage mintplexlabs/anythingllm'
      },
      upload: {
        description: 'Upload massivo de documentos (PDF, TXT, DOCX) para indexação.',
        script: 'Upload via Workspace Manager'
      },
      cli: {
        description: 'Comandos de manutenção e reset de senha via terminal.',
        script: 'docker exec anythingllm npm run reset-password'
      }
    },
    metrics: {
      tokensPerSec: 'Depende do LLM conectado',
      vramUsage: 'Baixo (Vector DB em CPU)',
      latency: 'Média (processamento RAG)',
      efficiency: 'Alta para gestão de docs',
      scores: { 'Facilidade': 8, 'Performance': 7, 'Versatilidade': 9 }
    },
    applicabilityMetrics: { enterpriseReady: 90, researchFocus: 40, personalUse: 80, edgeComputing: 50 },
    implementationGuide: 'A melhor escolha para RAG empresarial. Permite isolar documentos por "Workspaces" com permissões granulares.'
  },
  {
    id: 'localai',
    position: 5,
    name: 'LocalAI',
    focus: 'API compatível com OpenAI para rodar modelos localmente',
    advantages: [
      { tag: 'Drop-in Replacement', explanation: 'Substitua a API da OpenAI por LocalAI em qualquer app sem mudar o código.' },
      { tag: 'Multimodal', explanation: 'Suporte a texto, áudio (Whisper), imagens (Stable Diffusion) e muito mais.' },
      { tag: 'Sem GPU Obrigatória', explanation: 'Otimizado para rodar em CPU, mas com suporte a aceleração por GPU se disponível.' }
    ],
    examples: 'Backend para Apps de IA, Geração de Imagens Local, Transcrição de Áudio Privada',
    detailedExamples: [
      { 
        title: 'Servidor de Áudio para Texto', 
        description: 'Use o modelo Whisper para transcrever reuniões e áudios sem sair do seu servidor. Benefícios: Privacidade total de conversas sensíveis.' 
      },
      { 
        title: 'Gerador de Imagens Interno', 
        description: 'Integre Stable Diffusion via API para gerar artes e ícones para sua equipe. Benefícios: Sem custos por imagem e liberdade criativa.' 
      }
    ],
    hardwareMin: '4 GB RAM / CPU moderna / 20 GB Disco',
    hardwareRec: '16 GB RAM / GPU NVIDIA / 50 GB SSD',
    difficulty: 'Médio',
    targetAudience: 'Desenvolvedores e SysAdmins',
    subcategories: ['API', 'Multimodal', 'OpenAI Alternative'],
    repoUrl: 'https://github.com/mudler/LocalAI',
    downloadUrl: 'https://localai.io/basics/getting_started/',
    zipUrl: 'https://github.com/mudler/LocalAI/archive/refs/heads/master.zip',
    installCommand: 'docker run -p 8080:8080 --name local-ai -ti localai/localai:latest-aio',
    commands: [
      { title: 'Rodar AIO', description: 'Inicia versão "All-in-One" com modelos pré-configurados', command: 'docker run -p 8080:8080 --name local-ai localai/localai:latest-aio' },
      { title: 'Logs API', description: 'Monitora requisições e carregamento de modelos', command: 'docker logs -f local-ai' },
      { title: 'Listar Modelos', description: 'Verifica modelos ativos via API', command: 'curl http://localhost:8080/v1/models' }
    ],
    installationSteps: [
      { title: 'Docker Setup', description: 'Use a imagem AIO para uma experiência mais fácil.', command: 'docker run -p 8080:8080 --name local-ai localai/localai:latest-aio' },
      { title: 'Configurar Modelos', description: 'Adicione arquivos .yaml na pasta models para novos modelos.' },
      { title: 'Integrar', description: 'Aponte seus apps para http://localhost:8080/v1.' }
    ],
    supportedDistros: [
      { name: 'Ubuntu/Debian com Docker', command: 'docker run local-ai' }
    ],
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: true, cli: true },
    deployDetails: {
      autoDeploy: {
        description: 'Deploy via Docker All-in-One para configuração rápida.',
        script: 'docker run -p 8080:8080 --name local-ai localai/localai:latest-aio'
      },
      upload: {
        description: 'Upload de arquivos de definição de modelo (.yaml) para a pasta models.',
        script: 'scp model.yaml user@server:/app/models/'
      },
      cli: {
        description: 'Interação com a API via cURL para teste de modelos.',
        script: 'curl http://localhost:8080/v1/chat/completions'
      }
    },
    metrics: {
      tokensPerSec: '10-30 t/s (CPU moderna)',
      vramUsage: 'Flexível (CPU/GPU)',
      latency: 'Média',
      efficiency: 'Alta versatilidade',
      scores: { 'Facilidade': 7, 'Performance': 7, 'Versatilidade': 10 }
    },
    applicabilityMetrics: { enterpriseReady: 70, researchFocus: 60, personalUse: 90, edgeComputing: 70 },
    implementationGuide: 'Ideal para desenvolvedores que já possuem apps usando a API da OpenAI. Suporta modelos GGUF e muitos outros.',
    modelName: 'Mistral 7B',
    modelFormat: 'GGUF',
    modelSize: '7B',
    quantization: 'Q4_K_M',
    vramRequirement: '5 GB',
    huggingFaceUrl: 'https://huggingface.co/mistralai/Mistral-7B-v0.1'
  },
  {
    id: 'flowise',
    position: 6,
    name: 'Flowise',
    focus: 'Interface visual (Drag & Drop) para criar fluxos de IA complexos',
    advantages: [
      { tag: 'No-Code Workflow', explanation: 'Crie cadeias de IA (Langchain) conectando blocos visuais sem programar.' },
      { tag: 'Integrações', explanation: 'Conecte facilmente com bancos de dados, APIs e ferramentas de terceiros.' },
      { tag: 'Templates', explanation: 'Centenas de fluxos prontos para chat, agentes e automações.' }
    ],
    examples: 'Agentes de IA Autônomos, Chatbots com Acesso a APIs, Automação de Processos',
    detailedExamples: [
      { 
        title: 'Agente de Vendas Inteligente', 
        description: 'Crie um fluxo que consulta o estoque e responde dúvidas de clientes via API. Benefícios: Atendimento 24/7 personalizado.' 
      },
      { 
        title: 'Automação de E-mails', 
        description: 'Fluxo que lê e-mails, classifica o sentimento e gera uma resposta rascunho. Benefícios: Produtividade extrema para equipes de CS.' 
      }
    ],
    hardwareMin: '2 GB RAM / Node.js / 5 GB Disco',
    hardwareRec: '4 GB RAM / Docker / 20 GB SSD',
    difficulty: 'Médio',
    targetAudience: 'Desenvolvedores e Arquitetos de Soluções',
    subcategories: ['Workflow', 'No-Code', 'Langchain'],
    repoUrl: 'https://github.com/FlowiseAI/Flowise',
    downloadUrl: 'https://docs.flowiseai.com/getting-started',
    zipUrl: 'https://github.com/FlowiseAI/Flowise/archive/refs/heads/master.zip',
    installCommand: 'npm install -g flowise && npx flowise start',
    commands: [
      { title: 'Instalar CLI', description: 'Instala o Flowise globalmente via NPM', command: 'npm install -g flowise' },
      { title: 'Iniciar', description: 'Roda o Flowise localmente', command: 'npx flowise start' },
      { title: 'Docker Compose', description: 'Sobe a stack completa via Docker', command: 'docker-compose up -d' }
    ],
    installationSteps: [
      { title: 'Install', description: 'Instale via NPM ou Docker.', command: 'npm install -g flowise' },
      { title: 'Start', description: 'Inicie o serviço.', command: 'npx flowise start' },
      { title: 'Build Flow', description: 'Acesse http://localhost:3000 e comece a arrastar blocos.' }
    ],
    supportedDistros: [
      { name: 'Qualquer OS com Node.js ou Docker', command: 'npx flowise start' }
    ],
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: true, cli: true },
    deployDetails: {
      autoDeploy: {
        description: 'Deploy via Docker Compose para persistência de fluxos e credenciais.',
        script: 'docker-compose up -d'
      },
      upload: {
        description: 'Upload de arquivos JSON de fluxos exportados.',
        script: 'Import via UI Dashboard'
      },
      cli: {
        description: 'Execução via npx para testes rápidos locais.',
        script: 'npx flowise start'
      }
    },
    metrics: {
      tokensPerSec: 'Depende do LLM conectado',
      vramUsage: 'Mínimo',
      latency: 'Adiciona ~200ms de lógica',
      efficiency: 'Alta para prototipagem',
      scores: { 'Facilidade': 8, 'Performance': 6, 'Versatilidade': 10 }
    },
    applicabilityMetrics: { enterpriseReady: 90, researchFocus: 50, personalUse: 80, edgeComputing: 30 },
    implementationGuide: 'Perfeito para criar agentes complexos sem escrever código Langchain manualmente. Use Docker Compose para persistência de dados.'
  },
  {
    id: 'text-generation-webui',
    position: 7,
    name: 'Text-generation-webui',
    focus: 'A "canivete suíço" das interfaces para LLMs',
    advantages: [
      { tag: 'Suporte Total', explanation: 'Suporta quase todos os formatos de modelo (GGUF, EXL2, AWQ, GPTQ).' },
      { tag: 'Extensões', explanation: 'Sistema de plugins para voz (TTS), tradução, busca na web e muito mais.' },
      { tag: 'Modo API', explanation: 'Pode atuar como servidor para outras interfaces ou automações.' }
    ],
    examples: 'Laboratório de IA, Teste de Novos Modelos, Roleplay e Escrita Criativa',
    detailedExamples: [
      { 
        title: 'Estação de Teste de Modelos', 
        description: 'Compare diferentes quantizações e formatos de modelos rapidamente em uma única interface. Benefícios: Flexibilidade total para pesquisadores.' 
      },
      { 
        title: 'Escrita Criativa com Extensões', 
        description: 'Use extensões de memória e contexto longo para escrever livros ou roteiros complexos. Benefícios: Ferramentas especializadas para autores.' 
      }
    ],
    hardwareMin: '8 GB RAM / GPU 4GB+ VRAM / 20 GB Disco',
    hardwareRec: '32 GB RAM / GPU 24GB VRAM (RTX 3090/4090) / SSD',
    difficulty: 'Médio-Difícil',
    targetAudience: 'Power Users e Pesquisadores',
    subcategories: ['Web UI', 'Research', 'Multi-format'],
    repoUrl: 'https://github.com/oobabooga/text-generation-webui',
    downloadUrl: 'https://github.com/oobabooga/text-generation-webui#installation',
    zipUrl: 'https://github.com/oobabooga/text-generation-webui/archive/refs/heads/main.zip',
    installCommand: 'git clone https://github.com/oobabooga/text-generation-webui && cd text-generation-webui && ./start_linux.sh',
    commands: [
      { title: 'Iniciar', description: 'Roda o script de inicialização automática', command: './start_linux.sh' },
      { title: 'Atualizar', description: 'Atualiza o repositório e dependências', command: './update_linux.sh' },
      { title: 'Modo API', description: 'Inicia com a API ativada', command: 'python server.py --api' }
    ],
    installationSteps: [
      { title: 'Clone', description: 'Clone o repositório oficial.', command: 'git clone https://github.com/oobabooga/text-generation-webui' },
      { title: 'Instalar', description: 'Execute o script de instalação para seu SO.', command: './start_linux.sh' },
      { title: 'Configurar', description: 'Acesse a aba "Model" e baixe um modelo do HuggingFace.' }
    ],
    supportedDistros: [
      { name: 'Linux / Windows / macOS', command: './start_linux.sh' }
    ],
    deployMethods: { dragNDrop: false, autoDeploy: false, ftp: true, upload: true, cli: true },
    deployDetails: {
      autoDeploy: {
        description: 'Não recomendado para produção automática devido à complexidade de drivers.',
        script: './start_linux.sh'
      },
      upload: {
        description: 'Upload de modelos GGUF/EXL2 para a pasta models.',
        script: 'scp model.gguf user@server:/app/models/'
      },
      cli: {
        description: 'Execução com flags de API e extensões via terminal.',
        script: 'python server.py --api --listen'
      }
    },
    metrics: {
      tokensPerSec: '20-100 t/s (Depende da GPU)',
      vramUsage: 'Configurável via loaders',
      latency: 'Baixa',
      efficiency: 'Média (Python overhead)',
      scores: { 'Facilidade': 6, 'Performance': 8, 'Versatilidade': 10 }
    },
    applicabilityMetrics: { enterpriseReady: 40, researchFocus: 100, personalUse: 90, edgeComputing: 30 },
    implementationGuide: 'A ferramenta mais completa para quem quer testar cada detalhe técnico da inferência. Requer conhecimento básico de Python e drivers de GPU.',
    modelName: 'Llama 3 8B',
    modelFormat: 'EXL2 / GGUF',
    modelSize: '8B',
    quantization: '4.0 bpw',
    vramRequirement: '6 GB',
    huggingFaceUrl: 'https://huggingface.co/meta-llama/Meta-Llama-3-8B'
  },
  {
    id: 'lm-studio',
    position: 8,
    name: 'LM Studio',
    focus: 'Interface desktop premium para rodar LLMs localmente',
    advantages: [
      { tag: 'UX Impecável', explanation: 'A interface mais bonita e fácil de usar do mercado, estilo App Store.' },
      { tag: 'Busca Integrada', explanation: 'Pesquise e baixe modelos do HuggingFace diretamente pelo app.' },
      { tag: 'Hardware Auto-detect', explanation: 'Configura automaticamente o uso de GPU (Metal/CUDA/ROCm) sem comandos.' }
    ],
    examples: 'Uso Pessoal de IA, Teste Rápido de Modelos GGUF, Servidor de API Local Simples',
    detailedExamples: [
      { 
        title: 'Chatbot Local sem Terminal', 
        description: 'Ideal para usuários que não querem usar o terminal mas precisam de privacidade. Benefícios: Instalação em um clique e interface intuitiva.' 
      }
    ],
    hardwareMin: '8 GB RAM / CPU moderna / 5 GB Disco',
    hardwareRec: '16 GB RAM / GPU 8GB+ VRAM / SSD',
    difficulty: 'Muito fácil',
    targetAudience: 'Usuários Finais e Designers',
    subcategories: ['Desktop App', 'GUI', 'Beginner Friendly'],
    repoUrl: 'https://lmstudio.ai/',
    installCommand: 'Baixe o instalador no site oficial',
    commands: [
      { title: 'API Server', description: 'Ative o servidor local na aba lateral', command: 'Porta padrão: 1234' }
    ],
    installationSteps: [
      { title: 'Download', description: 'Baixe o executável para Windows, Mac ou Linux.' },
      { title: 'Search', description: 'Procure por "Llama 3" na barra de busca.' },
      { title: 'Chat', description: 'Clique em carregar modelo e comece a conversar.' }
    ],
    supportedDistros: [
      { name: 'Windows / macOS / Linux (AppImage)', command: 'Executável direto' }
    ],
    deployMethods: { dragNDrop: true, autoDeploy: false, ftp: false, upload: false, cli: false },
    deployDetails: {
      autoDeploy: {
        description: 'App Desktop. Não suporta deploy automático em servidor headless.',
        script: 'N/A'
      },
      upload: {
        description: 'Download de modelos diretamente pela interface do app.',
        script: 'Search & Download via UI'
      },
      cli: {
        description: 'Não possui interface de linha de comando para servidor.',
        script: 'N/A'
      }
    },
    metrics: {
      tokensPerSec: '15-40 t/s (Depende do hardware)',
      vramUsage: 'Gerenciado automaticamente',
      latency: 'Mínima',
      efficiency: 'Alta (C++ backend)',
      scores: { 'Facilidade': 10, 'Performance': 8, 'Versatilidade': 6 }
    },
    applicabilityMetrics: { enterpriseReady: 30, researchFocus: 40, personalUse: 100, edgeComputing: 10 },
    implementationGuide: 'Não é open-source, mas é a melhor experiência de usuário. Excelente para testar modelos antes de subir para um servidor Linux.'
  },
  {
    id: 'gpt4all',
    position: 9,
    name: 'GPT4All',
    focus: 'LLMs para hardware comum e CPUs sem GPU dedicada',
    advantages: [
      { tag: 'Foco em CPU', explanation: 'Otimizado para rodar em processadores comuns com performance surpreendente.' },
      { tag: 'Privacidade Total', explanation: 'Funciona 100% offline, sem necessidade de internet após o download.' },
      { tag: 'LocalDocs', explanation: 'Permite que a IA leia seus documentos locais de forma privada e simples.' }
    ],
    examples: 'IA em Laptops Antigos, Chat com Documentos Offline, Assistente Pessoal Seguro',
    detailedExamples: [
      { 
        title: 'IA no Escritório Sem GPU', 
        description: 'Rode um assistente de produtividade em computadores corporativos padrão. Benefícios: Baixo consumo de recursos e segurança de dados.' 
      }
    ],
    hardwareMin: '4 GB RAM / CPU com AVX / 4 GB Disco',
    hardwareRec: '16 GB RAM / CPU moderna / SSD',
    difficulty: 'Muito fácil',
    targetAudience: 'Usuários Comuns e Estudantes',
    subcategories: ['CPU Optimized', 'Offline', 'Privacy'],
    repoUrl: 'https://github.com/nomic-ai/gpt4all',
    installCommand: 'Baixe o instalador no site oficial',
    installationSteps: [
      { title: 'Download', description: 'Baixe o instalador para seu sistema operacional.' },
      { title: 'Model Select', description: 'Escolha um modelo otimizado para CPU na lista.' },
      { title: 'LocalDocs', description: 'Aponte para uma pasta com seus PDFs para começar o RAG.' }
    ],
    supportedDistros: [
      { name: 'Windows / macOS / Ubuntu', command: 'Instalador GUI' }
    ],
    deployMethods: { dragNDrop: true, autoDeploy: false, ftp: false, upload: false, cli: false },
    deployDetails: {
      autoDeploy: {
        description: 'App Desktop focado em uso local offline.',
        script: 'N/A'
      },
      upload: {
        description: 'Adição de documentos locais para RAG via LocalDocs.',
        script: 'Add Folder via UI'
      },
      cli: {
        description: 'Não possui foco em execução via linha de comando.',
        script: 'N/A'
      }
    },
    metrics: {
      tokensPerSec: '5-15 t/s (Apenas CPU)',
      vramUsage: 'Nulo (Usa RAM)',
      latency: 'Média',
      efficiency: 'Máxima para CPUs',
      scores: { 'Facilidade': 10, 'Performance': 5, 'Versatilidade': 7 }
    },
    applicabilityMetrics: { enterpriseReady: 50, researchFocus: 40, personalUse: 100, edgeComputing: 80 },
    implementationGuide: 'A melhor opção para quem não tem placa de vídeo dedicada. O recurso LocalDocs é extremamente simples de configurar.'
  },
  {
    id: 'langchain',
    position: 10,
    name: 'LangChain',
    focus: 'Framework padrão para desenvolvimento de aplicações com LLMs',
    advantages: [
      { tag: 'Ecossistema Gigante', explanation: 'Milhares de integrações com bancos vetoriais, APIs e modelos.' },
      { tag: 'Abstração', explanation: 'Crie fluxos complexos (Chains) que podem ser facilmente trocados entre modelos.' },
      { tag: 'Comunidade', explanation: 'A biblioteca mais usada por desenvolvedores de IA no mundo.' }
    ],
    examples: 'Desenvolvimento de SaaS de IA, Agentes Complexos, Pipelines de Dados para LLMs',
    detailedExamples: [
      { 
        title: 'Backend de Chatbot Inteligente', 
        description: 'Crie a lógica de um bot que consulta o Google, lê um banco de dados e responde ao usuário. Benefícios: Flexibilidade total e escalabilidade.' 
      }
    ],
    hardwareMin: 'Mínimo (Roda em qualquer lugar com Python)',
    hardwareRec: 'Depende do modelo que você conectar',
    difficulty: 'Difícil',
    targetAudience: 'Desenvolvedores Python/JS',
    subcategories: ['SDK', 'Development', 'Orchestration'],
    repoUrl: 'https://github.com/langchain-ai/langchain',
    installCommand: 'pip install langchain',
    commands: [
      { title: 'Instalar', description: 'Instalação base via pip', command: 'pip install langchain' },
      { title: 'Comunidade', description: 'Instala integrações extras', command: 'pip install langchain-community' }
    ],
    installationSteps: [
      { title: 'Pip Install', description: 'Instale o pacote principal.', command: 'pip install langchain' },
      { title: 'API Keys', description: 'Configure suas chaves (OpenAI, Anthropic) ou aponte para Ollama.' },
      { title: 'Code', description: 'Comece a criar seus Chains em Python ou JS.' }
    ],
    supportedDistros: [
      { name: 'Qualquer OS com Python 3.8+', command: 'pip install langchain' }
    ],
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: false, cli: true },
    deployDetails: {
      autoDeploy: {
        description: 'Deploy como parte de uma aplicação Python (FastAPI/Flask).',
        script: 'pip install langchain && uvicorn main:app'
      },
      upload: {
        description: 'Deploy de código via Git para servidores de aplicação.',
        script: 'git push origin main'
      },
      cli: {
        description: 'Uso de LangServe para expor chains como APIs REST.',
        script: 'langserve start'
      }
    },
    metrics: {
      tokensPerSec: 'N/A (Framework de lógica)',
      vramUsage: 'N/A',
      latency: 'Overhead de ~50ms por chain',
      efficiency: 'Alta para desenvolvimento',
      scores: { 'Facilidade': 4, 'Performance': 9, 'Versatilidade': 10 }
    },
    applicabilityMetrics: { enterpriseReady: 100, researchFocus: 90, personalUse: 70, edgeComputing: 40 },
    implementationGuide: 'Não é um servidor, mas a "cola" que une tudo. Essencial para quem quer construir produtos reais de IA.'
  },
  {
    id: 'llamaindex',
    position: 11,
    name: 'LlamaIndex',
    focus: 'Framework especializado em conectar dados privados a LLMs',
    advantages: [
      { tag: 'Data Connectors', explanation: 'Conectores nativos para Notion, Slack, Google Drive, SQL e muito mais.' },
      { tag: 'Query Engine', explanation: 'Motores de busca avançados que entendem a estrutura dos seus dados.' },
      { tag: 'Performance RAG', explanation: 'Otimizado para recuperar a informação exata em grandes volumes de dados.' }
    ],
    examples: 'Busca Semântica em Documentos, IA para Análise de Dados, Chat com Bases de Conhecimento',
    detailedExamples: [
      { 
        title: 'IA para Consultoria Jurídica', 
        description: 'Indexe milhares de processos e leis para consultas rápidas e precisas. Benefícios: Redução drástica no tempo de pesquisa.' 
      }
    ],
    hardwareMin: 'Mínimo (Python)',
    hardwareRec: 'SSD rápido para índices vetoriais',
    difficulty: 'Médio-Difícil',
    targetAudience: 'Engenheiros de Dados e Desenvolvedores',
    subcategories: ['Data Framework', 'RAG', 'Indexing'],
    repoUrl: 'https://github.com/run-llama/llama_index',
    installCommand: 'pip install llama-index',
    installationSteps: [
      { title: 'Install', description: 'Instale via pip.', command: 'pip install llama-index' },
      { title: 'Load Data', description: 'Use um SimpleDirectoryReader para carregar seus arquivos.' },
      { title: 'Index', description: 'Crie o índice vetorial e comece a consultar.' }
    ],
    supportedDistros: [
      { name: 'Qualquer OS com Python', command: 'pip install llama-index' }
    ],
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: false, cli: true },
    deployDetails: {
      autoDeploy: {
        description: 'Deploy via LlamaCloud ou como serviço Python customizado.',
        script: 'pip install llama-index && python app.py'
      },
      upload: {
        description: 'Upload de documentos para S3 ou diretório local para indexação.',
        script: 'aws s3 cp ./docs s3://my-bucket/docs'
      },
      cli: {
        description: 'Uso de ferramentas de linha de comando para criar e gerenciar índices.',
        script: 'llamaindex-cli create-index'
      }
    },
    metrics: {
      tokensPerSec: 'N/A',
      vramUsage: 'N/A',
      latency: 'Otimizado para busca rápida',
      efficiency: 'Máxima para RAG',
      scores: { 'Facilidade': 6, 'Performance': 9, 'Versatilidade': 8 }
    },
    applicabilityMetrics: { enterpriseReady: 100, researchFocus: 80, personalUse: 60, edgeComputing: 30 },
    implementationGuide: 'Se o seu foco é RAG (Chat com dados), o LlamaIndex é superior ao LangChain em facilidade de indexação.'
  },
  {
    id: 'crewai',
    position: 12,
    name: 'CrewAI',
    focus: 'Orquestração de múltiplos agentes de IA colaborativos',
    advantages: [
      { tag: 'Role-Playing', explanation: 'Defina papéis específicos (Pesquisador, Escritor, Revisor) para cada agente.' },
      { tag: 'Processos', explanation: 'Defina se os agentes trabalham em sequência ou em paralelo.' },
      { tag: 'Autonomia', explanation: 'Agentes podem usar ferramentas (busca web, calculadoras) para resolver tarefas.' }
    ],
    examples: 'Agência de Marketing Automática, Equipe de Pesquisa de Mercado, Automação de Conteúdo',
    detailedExamples: [
      { 
        title: 'Criação de Newsletter Semanal', 
        description: 'Um agente pesquisa tendências, outro escreve o texto e um terceiro revisa e formata. Benefícios: Automação completa de fluxos criativos.' 
      }
    ],
    hardwareMin: 'Mínimo (Python)',
    hardwareRec: 'Recomendado usar LLMs rápidos (Groq/Ollama)',
    difficulty: 'Médio',
    targetAudience: 'Desenvolvedores e Empreendedores',
    subcategories: ['Multi-Agent', 'Automation', 'Orchestration'],
    repoUrl: 'https://github.com/joaomdmoura/crewAI',
    installCommand: 'pip install crewai',
    installationSteps: [
      { title: 'Install', description: 'Instale o pacote.', command: 'pip install crewai' },
      { title: 'Define Agents', description: 'Crie seus agentes com Goal e Backstory.' },
      { title: 'Kickoff', description: 'Inicie a tarefa e veja os agentes colaborarem.' }
    ],
    supportedDistros: [
      { name: 'Qualquer OS com Python', command: 'pip install crewai' }
    ],
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: false, cli: true },
    deployDetails: {
      autoDeploy: {
        description: 'Deploy via CrewAI Cloud ou como script Python em VPS.',
        script: 'pip install crewai && python main.py'
      },
      upload: {
        description: 'Deploy de código de agentes via Git.',
        script: 'git push origin main'
      },
      cli: {
        description: 'Gerenciamento de tarefas e agentes via terminal.',
        script: 'crewai run'
      }
    },
    metrics: {
      tokensPerSec: 'N/A',
      vramUsage: 'N/A',
      latency: 'Alta (Múltiplas chamadas de LLM)',
      efficiency: 'Alta para tarefas complexas',
      scores: { 'Facilidade': 7, 'Performance': 8, 'Versatilidade': 9 }
    },
    applicabilityMetrics: { enterpriseReady: 80, researchFocus: 70, personalUse: 90, edgeComputing: 40 },
    implementationGuide: 'A forma mais simples e poderosa de criar equipes de agentes hoje. Funciona muito bem com Ollama local.'
  },
  {
    id: 'dify',
    position: 13,
    name: 'Dify',
    focus: 'Plataforma completa de desenvolvimento de aplicações LLM (LLMOps)',
    advantages: [
      { tag: 'Workflow Visual', explanation: 'Crie fluxos de trabalho complexos com uma interface visual intuitiva.' },
      { tag: 'BaaS para IA', explanation: 'Oferece APIs prontas para uso, reduzindo o tempo de desenvolvimento de backend.' },
      { tag: 'Observabilidade', explanation: 'Monitoramento integrado de logs, performance e custos de tokens.' }
    ],
    examples: 'SaaS de IA, Chatbots de Atendimento, Automação de Fluxos de Trabalho',
    detailedExamples: [
      { 
        title: 'Plataforma de IA para RH', 
        description: 'Crie um sistema que tria currículos, agenda entrevistas e responde dúvidas de candidatos. Benefícios: Centralização de toda a lógica de IA em um só lugar.' 
      }
    ],
    hardwareMin: '8 GB RAM / 2 núcleos / 20 GB Disco',
    hardwareRec: '16 GB RAM / 4 núcleos / 50 GB SSD',
    difficulty: 'Médio',
    targetAudience: 'Desenvolvedores e Product Managers',
    subcategories: ['LLMOps', 'Development', 'Platform'],
    repoUrl: 'https://github.com/langgenius/dify',
    installCommand: 'git clone https://github.com/langgenius/dify.git && cd dify/docker && docker-compose up -d',
    installationSteps: [
      { title: 'Clone', description: 'Clone o repositório do Dify.', command: 'git clone https://github.com/langgenius/dify.git' },
      { title: 'Docker Compose', description: 'Suba a infraestrutura completa.', command: 'cd dify/docker && docker-compose up -d' },
      { title: 'Setup', description: 'Acesse http://localhost e configure sua conta de administrador.' }
    ],
    supportedDistros: [
      { name: 'Qualquer OS com Docker Compose', command: 'docker-compose up -d' }
    ],
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: true, cli: true },
    deployDetails: {
      autoDeploy: {
        description: 'Deploy via Docker Compose para a stack completa (App, DB, Redis).',
        script: 'docker-compose up -d'
      },
      upload: {
        description: 'Upload de arquivos de configuração .env customizados.',
        script: 'nano .env && docker-compose restart'
      },
      cli: {
        description: 'Gerenciamento de migrações e usuários via console Docker.',
        script: 'docker exec -it dify-api flask db upgrade'
      }
    },
    metrics: {
      tokensPerSec: 'Depende do modelo',
      vramUsage: 'Baixo (Interface e DB)',
      latency: 'Baixa',
      efficiency: 'Alta para times de produto',
      scores: { 'Facilidade': 8, 'Performance': 8, 'Versatilidade': 10 }
    },
    applicabilityMetrics: { enterpriseReady: 100, researchFocus: 60, personalUse: 70, edgeComputing: 20 },
    implementationGuide: 'A melhor escolha para quem quer construir um produto final (SaaS) baseado em LLM com rapidez.'
  },
  {
    id: 'autogpt',
    position: 14,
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
    deployDetails: {
      autoDeploy: {
        description: 'Deploy via Docker para isolamento total do agente.',
        script: 'docker-compose run --rm auto-gpt'
      },
      upload: {
        description: 'Upload de arquivos de configuração e chaves de API.',
        script: 'nano .env && docker-compose restart'
      },
      cli: {
        description: 'Execução interativa do agente via terminal.',
        script: 'python -m autogpt'
      }
    },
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
    id: 'transformers',
    position: 15,
    name: 'HF Transformers',
    focus: 'A biblioteca base para quase todos os modelos de IA modernos',
    advantages: [
      { tag: 'Padrão da Indústria', explanation: 'Acesso a centenas de milhares de modelos pré-treinados no Hugging Face.' },
      { tag: 'Flexibilidade', explanation: 'Controle total sobre o treinamento, fine-tuning e inferência dos modelos.' },
      { tag: 'Multimodal', explanation: 'Suporte a texto, visão, áudio e muito mais em uma única API.' }
    ],
    examples: 'Pesquisa Acadêmica, Fine-tuning de Modelos, Desenvolvimento de Novos Modelos',
    detailedExamples: [
      { 
        title: 'Treinamento de Modelo Especializado', 
        description: 'Faça o fine-tuning de um modelo Llama para entender terminologia médica específica. Benefícios: Precisão extrema em nichos.' 
      }
    ],
    hardwareMin: '8 GB RAM / GPU 8GB VRAM (para inferência)',
    hardwareRec: 'Multi-GPU / 80GB+ VRAM (para treinamento)',
    difficulty: 'Muito Difícil',
    targetAudience: 'Cientistas de Dados e Pesquisadores',
    subcategories: ['Library', 'Deep Learning', 'Research'],
    repoUrl: 'https://github.com/huggingface/transformers',
    installCommand: 'pip install transformers torch',
    installationSteps: [
      { title: 'Install', description: 'Instale via pip com suporte a PyTorch ou TensorFlow.', command: 'pip install transformers torch' },
      { title: 'Load Model', description: 'Use a classe AutoModel para carregar qualquer modelo do hub.' },
      { title: 'Inference', description: 'Use o Pipeline para tarefas rápidas como tradução ou resumo.' }
    ],
    supportedDistros: [
      { name: 'Qualquer OS com Python', command: 'pip install transformers' }
    ],
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: false, cli: true },
    deployDetails: {
      autoDeploy: {
        description: 'Deploy como parte de uma aplicação Python (FastAPI/Flask).',
        script: 'pip install transformers && python app.py'
      },
      upload: {
        description: 'Deploy de pesos de modelos customizados via Git LFS.',
        script: 'git lfs push origin main'
      },
      cli: {
        description: 'Uso de scripts Python para inferência e fine-tuning.',
        script: 'python train.py --model llama3'
      }
    },
    metrics: {
      tokensPerSec: 'Variável (Depende do modelo/GPU)',
      vramUsage: 'Alto (Sem otimizações)',
      latency: 'Média',
      efficiency: 'Alta flexibilidade',
      scores: { 'Facilidade': 3, 'Performance': 10, 'Versatilidade': 10 }
    },
    applicabilityMetrics: { enterpriseReady: 90, researchFocus: 100, personalUse: 50, edgeComputing: 60 },
    implementationGuide: 'A base de tudo. Se você quer entender como a IA funciona "por baixo do capô", comece por aqui.'
  },
  {
    id: 'localgpt',
    position: 16,
    name: 'LocalGPT',
    focus: 'Chat com documentos focado em privacidade absoluta e uso de GPU',
    advantages: [
      { tag: 'Privacidade Local', explanation: 'Nenhum dado sai do seu computador. Usa modelos locais para embeddings e geração.' },
      { tag: 'Suporte a GPU', explanation: 'Otimizado para usar aceleração por hardware para respostas rápidas.' },
      { tag: 'Simplicidade', explanation: 'Focado em uma única tarefa: conversar com seus arquivos de forma segura.' }
    ],
    examples: 'Análise de Documentos Confidenciais, Assistente de Estudo Privado',
    detailedExamples: [
      { 
        title: 'Análise de Prontuários Médicos', 
        description: 'Médicos podem subir prontuários para buscar informações sem violar a privacidade do paciente. Benefícios: Segurança de dados sensíveis.' 
      }
    ],
    hardwareMin: '8 GB RAM / GPU 4GB VRAM / Python',
    hardwareRec: '16 GB RAM / GPU 8GB+ VRAM / SSD',
    difficulty: 'Médio',
    targetAudience: 'Usuários Preocupados com Privacidade',
    subcategories: ['Privacy', 'RAG', 'Local'],
    repoUrl: 'https://github.com/PromtEngineer/localGPT',
    installCommand: 'pip install -r requirements.txt && python ingest.py && python run_localGPT.py',
    installationSteps: [
      { title: 'Clone', description: 'Clone o repositório.', command: 'git clone https://github.com/PromtEngineer/localGPT.git' },
      { title: 'Ingest', description: 'Coloque seus arquivos na pasta SOURCE_DOCUMENTS e rode o script de ingestão.', command: 'python ingest.py' },
      { title: 'Run', description: 'Inicie o chat.', command: 'python run_localGPT.py' }
    ],
    supportedDistros: [
      { name: 'Linux / Windows / macOS', command: 'python run_localGPT.py' }
    ],
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: true, cli: true },
    deployDetails: {
      autoDeploy: {
        description: 'Deploy via script Python. Requer ingestão prévia de documentos.',
        script: 'python ingest.py && python run_localGPT.py'
      },
      upload: {
        description: 'Upload de documentos para a pasta SOURCE_DOCUMENTS.',
        script: 'scp ./docs/* user@server:/app/SOURCE_DOCUMENTS/'
      },
      cli: {
        description: 'Execução do chat via terminal com suporte a GPU.',
        script: 'python run_localGPT.py --device_type cuda'
      }
    },
    metrics: {
      tokensPerSec: '10-25 t/s (GPU)',
      vramUsage: '4-6 GB',
      latency: 'Baixa',
      efficiency: 'Alta para RAG local',
      scores: { 'Facilidade': 7, 'Performance': 8, 'Versatilidade': 6 }
    },
    applicabilityMetrics: { enterpriseReady: 60, researchFocus: 50, personalUse: 100, edgeComputing: 40 },
    implementationGuide: 'Excelente alternativa ao PrivateGPT com melhor suporte a GPU nativo.'
  },
  {
    id: 'privategpt',
    position: 17,
    name: 'PrivateGPT',
    focus: 'A solução original para chat com documentos 100% offline',
    advantages: [
      { tag: 'Zero Internet', explanation: 'Projetado para funcionar em ambientes totalmente isolados da rede.' },
      { tag: 'Arquitetura Modular', explanation: 'Permite trocar facilmente o motor de embeddings ou o LLM.' },
      { tag: 'API Pronta', explanation: 'Inclui uma API para que você possa construir sua própria interface.' }
    ],
    examples: 'Ambientes Governamentais, Pesquisa de Defesa, IA em Locais Remotos',
    detailedExamples: [
      { 
        title: 'IA em Submarinos ou Minas', 
        description: 'Rode um assistente técnico em locais sem qualquer conexão com o mundo exterior. Benefícios: Disponibilidade total offline.' 
      }
    ],
    hardwareMin: '8 GB RAM / CPU moderna / 10 GB Disco',
    hardwareRec: '16 GB RAM / GPU NVIDIA / SSD',
    difficulty: 'Médio',
    targetAudience: 'Setores de Alta Segurança',
    subcategories: ['Privacy', 'Offline', 'RAG'],
    repoUrl: 'https://github.com/imartinez/privateGPT',
    installCommand: 'pip install poetry && poetry install --with ui,local',
    installationSteps: [
      { title: 'Install Poetry', description: 'Use o Poetry para gerenciar as dependências.', command: 'pip install poetry' },
      { title: 'Setup', description: 'Instale com suporte a UI e modelos locais.', command: 'poetry install --with ui,local' },
      { title: 'Run', description: 'Inicie o serviço.', command: 'make run' }
    ],
    supportedDistros: [
      { name: 'Qualquer OS com Python 3.11+', command: 'make run' }
    ],
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: true, cli: true },
    deployDetails: {
      autoDeploy: {
        description: 'Deploy via Poetry com suporte a interface web nativa.',
        script: 'poetry install --with ui,local && make run'
      },
      upload: {
        description: 'Upload de documentos via interface web ou API local.',
        script: 'Upload via UI Dashboard'
      },
      cli: {
        description: 'Gerenciamento de ingestão e execução via Makefile.',
        script: 'make ingest && make run'
      }
    },
    metrics: {
      tokensPerSec: '5-15 t/s (CPU)',
      vramUsage: 'Configurável',
      latency: 'Média',
      efficiency: 'Alta segurança',
      scores: { 'Facilidade': 6, 'Performance': 6, 'Versatilidade': 7 }
    },
    applicabilityMetrics: { enterpriseReady: 80, researchFocus: 40, personalUse: 90, edgeComputing: 50 },
    implementationGuide: 'O pioneiro do RAG local. Recentemente atualizado com uma interface web muito melhor.'
  },
  {
    id: 'openhands',
    position: 18,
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
    deployDetails: {
      autoDeploy: {
        description: 'Deploy via Docker mapeando o socket do host para o sandbox.',
        script: 'docker run -p 3000:3000 ghcr.io/all-hands-ai/openhands:main'
      },
      upload: {
        description: 'Não possui upload direto; trabalha com montagem de volumes.',
        script: '-v /path/to/project:/app/workspace'
      },
      cli: {
        description: 'Interação via interface web para comandos de engenharia.',
        script: 'docker logs -f openhands'
      }
    },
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
    id: 'bitnet-cpp',
    position: 19,
    name: 'BitNet.cpp',
    focus: 'Inferência ultra-eficiente para modelos de 1-bit (BitNet b1.58)',
    advantages: [
      { tag: '1-bit Quantization', explanation: 'Permite rodar modelos gigantes em hardware extremamente modesto com perda mínima de qualidade.' },
      { tag: 'CPU Speed', explanation: 'Otimizado para rodar em CPUs comuns com velocidade comparável a GPUs.' },
      { tag: 'Baixo Consumo', explanation: 'Ideal para dispositivos com bateria ou restrição de energia.' }
    ],
    examples: 'IA em Laptops Antigos, Dispositivos IoT Potentes, Servidores de Baixo Custo',
    detailedExamples: [
      { 
        title: 'IA em Notebooks de 2015', 
        description: 'Rode um modelo de 7B parâmetros com velocidade aceitável em hardware legado. Benefícios: Democratização do acesso à IA.' 
      }
    ],
    hardwareMin: '4 GB RAM / CPU x86 ou ARM / 5 GB Disco',
    hardwareRec: '8 GB RAM / CPU moderna / SSD',
    difficulty: 'Médio-Difícil',
    targetAudience: 'Pesquisadores e Entusiastas de Eficiência',
    subcategories: ['Quantization', 'CPU Inference', 'Edge'],
    repoUrl: 'https://github.com/microsoft/BitNet',
    installCommand: 'mkdir build && cd build && cmake .. && make',
    installationSteps: [
      { title: 'Clone', description: 'Clone o repositório oficial da Microsoft.', command: 'git clone https://github.com/microsoft/BitNet.git' },
      { title: 'Build', description: 'Compile o projeto usando CMake.', command: 'mkdir build && cd build && cmake .. && make' },
      { title: 'Download Model', description: 'Baixe um modelo BitNet b1.58 do Hugging Face.' }
    ],
    supportedDistros: [
      { name: 'Linux / macOS / Windows (WSL)', command: './bitnet-cli' }
    ],
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: true, cli: true },
    deployDetails: {
      autoDeploy: {
        description: 'Deploy via binário compilado localmente para máxima eficiência.',
        script: './bitnet-cli -m model.bitnet'
      },
      upload: {
        description: 'Upload de modelos quantizados em 1-bit.',
        script: 'scp model.bitnet user@server:/app/models/'
      },
      cli: {
        description: 'Execução via terminal com flags de otimização de CPU.',
        script: './bitnet-cli --threads 8 --model model.bitnet'
      }
    },
    metrics: {
      tokensPerSec: '20-50 t/s (CPU)',
      vramUsage: 'Mínimo (Foco em RAM)',
      latency: 'Muito Baixa',
      efficiency: 'Extrema',
      scores: { 'Facilidade': 4, 'Performance': 9, 'Versatilidade': 5 }
    },
    applicabilityMetrics: { enterpriseReady: 40, researchFocus: 100, personalUse: 70, edgeComputing: 100 },
    implementationGuide: 'Ainda em estágio experimental, mas é o futuro da IA eficiente. Focado em modelos específicos treinados para 1-bit.'
  },
  {
    id: 'unsloth',
    position: 20,
    name: 'Unsloth',
    focus: 'Fine-tuning de LLMs 2x mais rápido e com 70% menos memória',
    advantages: [
      { tag: 'Velocidade Incrível', explanation: 'Usa kernels customizados para acelerar o treinamento significativamente.' },
      { tag: 'Memória Otimizada', explanation: 'Permite fazer fine-tuning de modelos de 7B em GPUs de 8GB de VRAM.' },
      { tag: 'Integração Fácil', explanation: 'Compatível com o ecossistema Hugging Face e notebooks Jupyter.' }
    ],
    examples: 'Treinamento de Modelos Específicos, Personalização de IA para Empresas',
    detailedExamples: [
      { 
        title: 'IA Especialista em Direito Brasileiro', 
        description: 'Treine um modelo base com milhares de processos jurídicos em poucas horas. Benefícios: Especialização barata e rápida.' 
      }
    ],
    hardwareMin: '16 GB RAM / GPU NVIDIA 8GB VRAM / Linux',
    hardwareRec: '32 GB RAM / GPU NVIDIA 24GB VRAM / SSD NVMe',
    difficulty: 'Médio',
    targetAudience: 'Engenheiros de ML e Desenvolvedores',
    subcategories: ['Fine-tuning', 'Training', 'Optimization'],
    repoUrl: 'https://github.com/unslothai/unsloth',
    installCommand: 'pip install "unsloth[colab-new] @ git+https://github.com/unslothai/unsloth.git"',
    installationSteps: [
      { title: 'Install', description: 'Instale via pip com as dependências necessárias.', command: 'pip install unsloth' },
      { title: 'Notebook', description: 'Abra um dos templates oficiais no Google Colab ou Jupyter.' },
      { title: 'Train', description: 'Carregue seu dataset e inicie o treinamento.' }
    ],
    supportedDistros: [
      { name: 'Linux (Ubuntu recomendado)', command: 'python train.py' }
    ],
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: true, cli: true },
    deployDetails: {
      autoDeploy: {
        description: 'Deploy como script de treinamento em ambiente Linux com GPU.',
        script: 'pip install unsloth && python train.py'
      },
      upload: {
        description: 'Upload de datasets customizados (JSONL/CSV) para treinamento.',
        script: 'scp dataset.jsonl user@server:/app/data/'
      },
      cli: {
        description: 'Execução de scripts de fine-tuning via terminal.',
        script: 'python train.py --model llama3 --dataset my_data'
      }
    },
    metrics: {
      tokensPerSec: 'N/A (Foco em Treino)',
      vramUsage: 'Muito Baixo (Otimizado)',
      latency: 'N/A',
      efficiency: 'Máxima para Treino',
      scores: { 'Facilidade': 8, 'Performance': 10, 'Versatilidade': 7 }
    },
    applicabilityMetrics: { enterpriseReady: 90, researchFocus: 80, personalUse: 60, edgeComputing: 20 },
    implementationGuide: 'A melhor ferramenta atual para quem quer treinar seus próprios modelos sem gastar fortunas em cloud.'
  },
  {
    id: 'llama-cpp',
    position: 21,
    name: 'Llama.cpp',
    focus: 'Inferência de LLMs em C/C++ puro com suporte a quase tudo',
    advantages: [
      { tag: 'Portabilidade Total', explanation: 'Roda em Windows, Linux, macOS, Android e até no navegador via WASM.' },
      { tag: 'Suporte a Apple Silicon', explanation: 'Melhor aproveitamento possível dos chips M1/M2/M3 da Apple.' },
      { tag: 'Quantização GGUF', explanation: 'O padrão da indústria para rodar modelos grandes em hardware comum.' }
    ],
    examples: 'Integração em Apps Desktop, Servidores Leves, IA Mobile',
    detailedExamples: [
      { 
        title: 'IA Integrada em App de Notas', 
        description: 'Use o llama.cpp como biblioteca para oferecer recursos de IA offline em um app desktop. Benefícios: Sem custos de API e privacidade total.' 
      }
    ],
    hardwareMin: '4 GB RAM / CPU Moderna / 5 GB Disco',
    hardwareRec: '16 GB RAM / GPU NVIDIA ou Apple M-Series / SSD',
    difficulty: 'Médio',
    targetAudience: 'Desenvolvedores e Power Users',
    subcategories: ['Inference', 'C++', 'Cross-platform'],
    repoUrl: 'https://github.com/ggerganov/llama.cpp',
    installCommand: 'make -j && ./main -m models/llama-7b.gguf -p "Hello!"',
    installationSteps: [
      { title: 'Clone', description: 'Clone o repositório.', command: 'git clone https://github.com/ggerganov/llama.cpp.git' },
      { title: 'Build', description: 'Compile para o seu sistema.', command: 'make' },
      { title: 'Run', description: 'Execute o modelo passando o caminho do arquivo .gguf.', command: './main -m model.gguf' }
    ],
    supportedDistros: [
      { name: 'Windows / Linux / macOS / Android', command: './main' }
    ],
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: true, cli: true },
    deployDetails: {
      autoDeploy: {
        description: 'Deploy via binário compilado ou servidor de API nativo.',
        script: './server -m model.gguf -c 2048'
      },
      upload: {
        description: 'Upload de modelos GGUF para o servidor.',
        script: 'scp model.gguf user@server:/app/models/'
      },
      cli: {
        description: 'Execução direta via terminal com controle total de parâmetros.',
        script: './main -m model.gguf -p "User: Hello\nAI:"'
      }
    },
    metrics: {
      tokensPerSec: '10-100+ t/s (Varia)',
      vramUsage: 'Extremamente Flexível',
      latency: 'Baixa',
      efficiency: 'Alta',
      scores: { 'Facilidade': 6, 'Performance': 9, 'Versatilidade': 10 }
    },
    applicabilityMetrics: { enterpriseReady: 80, researchFocus: 70, personalUse: 100, edgeComputing: 90 },
    implementationGuide: 'O motor que alimenta quase todas as outras ferramentas (Ollama, LM Studio, etc). Use diretamente para controle total.'
  },
  {
    id: 'mlx-llm',
    position: 22,
    name: 'MLX-LLM',
    focus: 'Otimização extrema para Apple Silicon (Mac M1/M2/M3)',
    advantages: [
      { tag: 'Nativo Apple', explanation: 'Desenvolvido pela Apple para tirar o máximo proveito da Memória Unificada.' },
      { tag: 'Velocidade de GPU', explanation: 'Usa aceleração de GPU Metal para inferência e treinamento ultra-rápido.' },
      { tag: 'Simplicidade Python', explanation: 'Interface amigável para desenvolvedores Python e pesquisadores.' }
    ],
    examples: 'Desenvolvimento em Mac, IA Local para Criativos, Pesquisa em Apple Silicon',
    detailedExamples: [
      { 
        title: 'Fine-tuning no MacBook Pro', 
        description: 'Faça o ajuste fino de um modelo Llama-3-8B diretamente no seu laptop sem precisar de cloud. Benefícios: Custo zero e alta performance.' 
      }
    ],
    hardwareMin: '8 GB RAM (M1) / macOS 13.5+',
    hardwareRec: '32 GB+ RAM (M2/M3 Max) / macOS Latest',
    difficulty: 'Médio',
    targetAudience: 'Usuários de Mac e Desenvolvedores Apple',
    subcategories: ['Apple Silicon', 'Metal', 'Inference'],
    repoUrl: 'https://github.com/ml-explore/mlx-examples',
    installCommand: 'pip install mlx-lm',
    installationSteps: [
      { title: 'Install', description: 'Instale o pacote mlx-lm via pip.', command: 'pip install mlx-lm' },
      { title: 'Download', description: 'Baixe modelos otimizados do Hugging Face (busca por "mlx-community").' },
      { title: 'Run', description: 'Execute a inferência via linha de comando.', command: 'python -m mlx_lm.generate --model mlx-community/Llama-3-8B-4bit --prompt "Hello"' }
    ],
    supportedDistros: [
      { name: 'macOS (Apple Silicon)', command: 'python -m mlx_lm.generate' }
    ],
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: true, cli: true },
    deployDetails: {
      autoDeploy: {
        description: 'Deploy local no Mac via scripts Python otimizados.',
        script: 'python -m mlx_lm.generate --model llama3'
      },
      upload: {
        description: 'Conversão e upload de modelos para o formato MLX.',
        script: 'python -m mlx_lm.convert --hf-path repo/model'
      },
      cli: {
        description: 'Execução e fine-tuning via linha de comando no macOS.',
        script: 'python -m mlx_lm.lora --model llama3 --train'
      }
    },
    metrics: {
      tokensPerSec: '20-80 t/s (M-Series)',
      vramUsage: 'Usa Memória Unificada',
      latency: 'Baixa',
      efficiency: 'Excelente no Mac',
      scores: { 'Facilidade': 8, 'Performance': 9, 'Versatilidade': 6 }
    },
    applicabilityMetrics: { enterpriseReady: 50, researchFocus: 90, personalUse: 100, edgeComputing: 40 },
    implementationGuide: 'Se você tem um Mac com chip M1 ou superior, esta é obrigatoriamente a melhor forma de rodar LLMs.'
  },
  {
    id: 'tgi',
    position: 23,
    name: 'Text-Generation-Inference (TGI)',
    focus: 'Solução de nível de produção da Hugging Face para servir LLMs',
    advantages: [
      { tag: 'Produção Ready', explanation: 'Usado pela Hugging Face para alimentar o Hugging Chat e APIs de produção.' },
      { tag: 'Continuous Batching', explanation: 'Otimiza o throughput processando múltiplas requisições simultaneamente.' },
      { tag: 'Flash Attention', explanation: 'Implementa as técnicas mais modernas de atenção para velocidade máxima.' }
    ],
    examples: 'APIs de IA em Escala, Chatbots Corporativos, Provedores de LLM',
    detailedExamples: [
      { 
        title: 'Backend de Chat Corporativo', 
        description: 'Sirva modelos para milhares de funcionários com baixa latência e alta disponibilidade. Benefícios: Escalabilidade e robustez.' 
      }
    ],
    hardwareMin: '16 GB RAM / GPU NVIDIA 12GB VRAM / Docker',
    hardwareRec: '64 GB RAM / Múltiplas GPUs A100/H100 / Kubernetes',
    difficulty: 'Difícil',
    targetAudience: 'Engenheiros de Infraestrutura e DevOps',
    subcategories: ['Production', 'Serving', 'High-throughput'],
    repoUrl: 'https://github.com/huggingface/text-generation-inference',
    installCommand: 'docker run --gpus all --shm-size 1g -p 8080:80 -v $volume:/data ghcr.io/huggingface/text-generation-inference:latest --model-id $modelId',
    installationSteps: [
      { title: 'Docker', description: 'Recomendado rodar via Docker para gerenciar dependências de GPU.', command: 'docker run ...' },
      { title: 'Model ID', description: 'Passe o ID do modelo do Hugging Face como parâmetro.' },
      { title: 'API', description: 'Acesse via REST API ou clientes oficiais.' }
    ],
    supportedDistros: [
      { name: 'Linux com Docker e NVIDIA Container Toolkit', command: 'docker run' }
    ],
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: true, cli: true },
    deployDetails: {
      autoDeploy: {
        description: 'Deploy via Docker para produção com suporte a Flash Attention.',
        script: 'docker run --gpus all -p 8080:80 -v $PWD/data:/data ghcr.io/huggingface/text-generation-inference:latest --model-id llama3'
      },
      upload: {
        description: 'Carregamento de modelos do HuggingFace Hub via ID.',
        script: '--model-id meta-llama/Meta-Llama-3-8B'
      },
      cli: {
        description: 'Monitoramento de métricas e status via API de saúde.',
        script: 'curl http://localhost:8080/health'
      }
    },
    metrics: {
      tokensPerSec: '100+ t/s (Cluster)',
      vramUsage: 'Alto (Otimizado para throughput)',
      latency: 'Baixa (Batching)',
      efficiency: 'Máxima para escala',
      scores: { 'Facilidade': 3, 'Performance': 10, 'Versatilidade': 8 }
    },
    applicabilityMetrics: { enterpriseReady: 100, researchFocus: 60, personalUse: 30, edgeComputing: 10 },
    implementationGuide: 'A escolha padrão para quem precisa colocar um LLM em produção real com alta carga.'
  }
];
