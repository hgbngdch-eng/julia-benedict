import React, { useState, useEffect } from 'react';
import { Sparkles, Plus, Trash2, Play, Save, Check, Copy, RotateCcw, FileText, Settings, Cpu } from 'lucide-react';
import { useToast } from './Toast';

interface PromptTemplate {
  id: string;
  title: string;
  systemPrompt: string;
  userTemplate: string;
  defaultInput: string;
}

interface PromptEngineeringPanelProps {
  platformId: string;
  platformName: string;
}

export const PromptEngineeringPanel: React.FC<PromptEngineeringPanelProps> = ({ platformId, platformName }) => {
  const { showToast } = useToast();

  // Initial default prompts tailored to homelab infrastructure tasks
  const defaultPrompts: Record<string, PromptTemplate[]> = {
    ollama: [
      {
        id: 'ollama-diagnostic',
        title: 'Diagnosticador de Containers',
        systemPrompt: 'Você é um assistente de suporte especializado em Docker e Kubernetes. Analise os problemas de containers relatados e forneça comandos de diagnóstico e passos para resolução em formato Markdown com blocos de código.',
        userTemplate: 'Meu container está falhando com o seguinte erro:\n\n{input}',
        defaultInput: 'docker-compose up fails with: "Error starting userland proxy: listen tcp4 0.0.0.0:80: bind: address already in use"'
      },
      {
        id: 'ollama-backup',
        title: 'Gerador de Script de Backup',
        systemPrompt: 'Você é um administrador de sistemas Linux especialista em segurança. Escreva scripts bash robustos de backup, incluindo compressão tar, rotação de logs e exclusão automática de backups com mais de 7 dias.',
        userTemplate: 'Crie um script de backup para o seguinte diretório de volumes:\n\n{input}',
        defaultInput: '/var/lib/docker/volumes/nextcloud_data'
      }
    ],
    vllm: [
      {
        id: 'vllm-json',
        title: 'Extrator de JSON Estruturado',
        systemPrompt: 'Você é um parser JSON extremamente preciso de alto desempenho. Extraia as entidades técnicas (IP, Hostname, SO, Status) do texto fornecido e retorne EXCLUSIVAMENTE um objeto JSON válido, sem explicações extras ou markdown blocks.',
        userTemplate: 'Texto de monitoramento:\n\n{input}',
        defaultInput: 'O nó principal homelab-node-01 rodando Debian 12 no IP 192.168.1.50 está ONLINE. O nó secundário homelab-node-02 rodando Ubuntu 22.04 no IP 192.168.1.51 está OFFLINE com falha de disco.'
      }
    ],
    'open-webui': [
      {
        id: 'webui-network',
        title: 'Arquiteto de Redes Seguras',
        systemPrompt: 'Você é um engenheiro de redes certificado CCNA e arquiteto de segurança de redes domésticas. Escreva um plano detalhado de subredes, VLANs e regras de firewall para isolar os ambientes do usuário.',
        userTemplate: 'Estrutura que desejo isolar no meu Homelab:\n\n{input}',
        defaultInput: 'Quero separar dispositivos IoT (lâmpadas, câmeras), servidores expostos na internet (reverse proxy), e minha rede de dispositivos pessoais.'
      }
    ],
    flowise: [
      {
        id: 'flowise-rag',
        title: 'Engenheiro de Pipelines RAG',
        systemPrompt: 'Você é um arquiteto especialista em Inteligência Artificial e sistemas de busca semântica (RAG). Desenhe uma recomendação de pipeline de ingestão detalhando loaders, splitters, embeddings e o banco de vetores ideal.',
        userTemplate: 'Meus documentos originais para alimentar a base de conhecimento são:\n\n{input}',
        defaultInput: 'Manuais técnicos de equipamentos em PDF, logs de incidentes em arquivos TXT estruturados e tutoriais da wiki em formato Markdown.'
      }
    ]
  };

  // Fallback defaults for any other LLM platforms
  const genericDefaults: PromptTemplate[] = [
    {
      id: 'generic-assistant',
      title: 'Assistente Linux Homelab',
      systemPrompt: 'Você é um Engenheiro de DevOps e especialista em Linux. Ajude o usuário a configurar, debugar e otimizar seus serviços self-hosted.',
      userTemplate: 'Como faço para configurar o seguinte serviço:\n\n{input}',
      defaultInput: 'Configurar HTTPS automático usando Caddy Server e Cloudflare DNS'
    }
  ];

  // Get initial prompts based on platform or generic fallback
  const getInitialPrompts = (): PromptTemplate[] => {
    const key = platformId.toLowerCase();
    const presets = defaultPrompts[key] || genericDefaults;
    
    // Check localStorage
    const saved = localStorage.getItem(`prompts_${platformId}`);
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return presets;
      }
    }
    return presets;
  };

  const [prompts, setPrompts] = useState<PromptTemplate[]>(getInitialPrompts);
  const [selectedPromptId, setSelectedPromptId] = useState<string>(prompts[0]?.id || '');
  
  // Form edit states
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState('');
  const [editSystem, setEditSystem] = useState('');
  const [editUser, setEditUser] = useState('');
  const [editDefaultInput, setEditDefaultInput] = useState('');

  // Execution states
  const [testInput, setTestInput] = useState('');
  const [simulatedResponse, setSimulatedResponse] = useState('');
  const [isStreaming, setIsStreaming] = useState(false);
  const [copiedResponse, setCopiedResponse] = useState(false);

  // Sync state with selected prompt
  const activePrompt = prompts.find(p => p.id === selectedPromptId) || prompts[0];

  useEffect(() => {
    if (activePrompt) {
      setTestInput(activePrompt.defaultInput);
      setSimulatedResponse('');
      setIsEditing(false);
    }
  }, [selectedPromptId]);

  // Persist to localStorage
  const savePromptsToStorage = (updatedPrompts: PromptTemplate[]) => {
    setPrompts(updatedPrompts);
    localStorage.setItem(`prompts_${platformId}`, JSON.stringify(updatedPrompts));
  };

  const handleStartEdit = () => {
    if (!activePrompt) return;
    setEditTitle(activePrompt.title);
    setEditSystem(activePrompt.systemPrompt);
    setEditUser(activePrompt.userTemplate);
    setEditDefaultInput(activePrompt.defaultInput);
    setIsEditing(true);
  };

  const handleSaveEdit = () => {
    if (!activePrompt) return;
    const updated = prompts.map(p => {
      if (p.id === selectedPromptId) {
        return {
          ...p,
          title: editTitle,
          systemPrompt: editSystem,
          userTemplate: editUser,
          defaultInput: editDefaultInput
        };
      }
      return p;
    });
    savePromptsToStorage(updated);
    setIsEditing(false);
    showToast('Prompt Atualizado!', 'O prompt recorrente foi atualizado com sucesso.', 'success');
  };

  const handleCreatePrompt = () => {
    const newId = `custom-${Date.now()}`;
    const newPrompt: PromptTemplate = {
      id: newId,
      title: 'Novo Prompt Customizado',
      systemPrompt: 'Você é um assistente útil especializado em infraestrutura homelab.',
      userTemplate: 'Escreva sua pergunta aqui:\n\n{input}',
      defaultInput: 'Qual o comando para ver o uso de VRAM da placa de vídeo?'
    };

    const updated = [...prompts, newPrompt];
    savePromptsToStorage(updated);
    setSelectedPromptId(newId);
    setIsEditing(true);
    setEditTitle(newPrompt.title);
    setEditSystem(newPrompt.systemPrompt);
    setEditUser(newPrompt.userTemplate);
    setEditDefaultInput(newPrompt.defaultInput);
    showToast('Prompt Criado!', 'Insira as instruções do seu novo prompt.', 'success');
  };

  const handleDeletePrompt = (idToDelete: string) => {
    if (prompts.length <= 1) {
      showToast('Ação Bloqueada', 'Você precisa manter pelo menos um prompt na lista.', 'error');
      return;
    }
    const updated = prompts.filter(p => p.id !== idToDelete);
    savePromptsToStorage(updated);
    setSelectedPromptId(updated[0].id);
    showToast('Prompt Excluído', 'O prompt foi removido com sucesso.', 'info');
  };

  // Simulated streaming output generator based on technical homelab keywords
  const handleRunTest = () => {
    if (!activePrompt) return;
    
    setIsStreaming(true);
    setSimulatedResponse('');
    
    // Construct simulated response
    let responseText = '';
    const inputLower = testInput.toLowerCase();
    const systemLower = activePrompt.systemPrompt.toLowerCase();

    // Smart contextual responses for various scenarios
    if (systemLower.includes('json') || inputLower.includes('json') || activePrompt.id.includes('json')) {
      responseText = `\`\`\`json
{
  "hostname": "homelab-node-01",
  "ip_address": "192.168.1.50",
  "operating_system": "Debian 12",
  "status": "ONLINE",
  "services": [
    {
      "name": "Docker Eng",
      "port": 2375,
      "status": "active"
    }
  ],
  "incidents": {
    "node_02": {
      "hostname": "homelab-node-02",
      "ip": "192.168.1.51",
      "os": "Ubuntu 22.04",
      "status": "OFFLINE",
      "error": "Disk IO Failure"
    }
  }
}
\`\`\``;
    } else if (inputLower.includes('bind') || inputLower.includes('use') || inputLower.includes('port')) {
      responseText = `### 🔍 Diagnóstico do Erro: Porta já em Uso (Port Binding Conflict)

O erro indica que você tem um conflito de porta. O serviço que você está tentando iniciar quer usar a porta **80**, mas outro container ou processo no host já a está ocupando.

#### ⚙️ Passo a Passo para Solução:

1. **Encontre o processo causador:**
   Execute o comando abaixo no host para identificar qual processo ou container está usando a porta 80:
   \`\`\`bash
   sudo lsof -i :80
   # ou usando netstat
   sudo netstat -tulnp | grep :80
   \`\`\`

2. **Ações Corretivas:**
   - **Opção A (Mudar a porta do seu container):** Edite seu \`docker-compose.yml\` e altere o mapeamento de portas na esquerda de \`80:80\` para \`8080:80\`.
     \`\`\`yaml
     ports:
       - "8080:80" # Porta externa 8080, interna do container 80
     \`\`\`
   - **Opção B (Parar o serviço concorrente):** Se for o Apache ou Nginx nativo do host, pare-o:
     \`\`\`bash
     sudo systemctl stop nginx
     sudo systemctl disable nginx
     \`\`\`

3. **Inicie o container novamente:**
   \`\`\`bash
   docker-compose down && docker-compose up -d
   \`\`\`
`;
    } else if (inputLower.includes('backup') || systemLower.includes('backup')) {
      responseText = `### 📦 Script de Backup Automatizado para seu Homelab

Aqui está um script bash modular, seguro e ideal para cronjobs que realiza o backup compactado de seus volumes.

\`\`\`bash
#!/bin/bash

# Configurações do Script
SOURCE_DIR="${testInput || '/var/lib/docker/volumes/nextcloud_data'}"
BACKUP_DIR="/opt/homelab/backups"
BACKUP_NAME="backup-nextcloud-$(date +%Y%m%d_%H%M%S).tar.gz"
LOG_FILE="/var/log/homelab_backup.log"

# Cria pasta de backup se não existir
mkdir -p "$BACKUP_DIR"

echo "[$(date '+%Y-%m-%d %H:%M:%S')] Iniciando backup de $SOURCE_DIR..." | tee -a "$LOG_FILE"

# Executa compactação com tar
tar -czf "$BACKUP_DIR/$BACKUP_NAME" "$SOURCE_DIR" 2>>"$LOG_FILE"

if [ $? -eq 0 ]; then
    echo "[$(date '+%Y-%m-%d %H:%M:%S')] Sucesso! Arquivo criado: $BACKUP_NAME" | tee -a "$LOG_FILE"
else
    echo "[$(date '+%Y-%m-%d %H:%M:%S')] ERRO! Falha na compactação." | tee -a "$LOG_FILE"
    exit 1
fi

# Rotatividade de 7 dias (Exclui backups antigos)
echo "[$(date '+%Y-%m-%d %H:%M:%S')] Executando limpeza de backups mais antigos que 7 dias..." | tee -a "$LOG_FILE"
find "$BACKUP_DIR" -type f -name "backup-*.tar.gz" -mtime +7 -delete -print >> "$LOG_FILE"

echo "[$(date '+%Y-%m-%d %H:%M:%S')] Backup concluído com sucesso." | tee -a "$LOG_FILE"
\`\`\`

#### 📅 Como Agendar no Cron:
Abra o crontab (\`crontab -e\`) e configure para rodar diariamente às 02:00:
\`\`\`text
0 2 * * * /opt/homelab/scripts/backup.sh >/dev/null 2>&1
\`\`\``;
    } else if (inputLower.includes('vlan') || inputLower.includes('iot') || systemLower.includes('redes')) {
      responseText = `### 🌐 Projeto de Rede e Segurança para seu Homelab

Para isolar com sucesso dispositivos IoT, servidores expostos e sua rede pessoal, recomenda-se a seguinte estrutura de **VLANs** e políticas de firewall utilizando pfSense, OPNsense ou um switch L2/L3 gerenciável.

#### 🗂️ Planejamento de VLANs e Escopos de IP:

1. **VLAN 10: Rede Pessoal (Confiavel)**
   - Subnet: \`192.168.10.0/24\`
   - Descrição: Laptops pessoais, smartphones e consoles. Acesso total a todas as outras redes.

2. **VLAN 20: DMZ (Servidores Expostos)**
   - Subnet: \`192.168.20.0/24\`
   - Descrição: Nginx Proxy Manager, Cloudflare Tunnel, Nextcloud.
   - Segurança: Pode responder a requisições externas na porta 80/443, mas é **bloqueada** de iniciar conexões com a VLAN 10 (Pessoal).

3. **VLAN 30: IoT (Não Confiável)**
   - Subnet: \`192.168.30.0/24\`
   - Descrição: Lâmpadas inteligentes, assistentes de voz, câmeras IP.
   - Segurança: **Sem acesso à internet** (exceto para updates específicos) e isolamento total das outras VLANs. Use o protocolo mDNS reflector para controle local do Home Assistant.

#### 🛡️ Regras de Firewall Principais (pfSense/OPNsense):

| Interface | Ação | Origem | Destino | Descrição |
| :--- | :--- | :--- | :--- | :--- |
| **Pessoal_VLAN10** | PASS | \`VLAN10_net\` | \* | Acesso irrestrito a qualquer destino |
| **DMZ_VLAN20** | REJECT | \`VLAN20_net\` | \`VLAN10_net\` | Impede servidores invadidos de mapear rede pessoal |
| **IoT_VLAN30** | PASS | \`VLAN30_net\` | Home Assistant IP | Permite dispositivos IoT conversarem com a central local |
| **IoT_VLAN30** | BLOCK | \`VLAN30_net\` | \* | Bloqueia qualquer outro tráfego interno ou externo |
`;
    } else if (systemLower.includes('rag') || inputLower.includes('rag') || inputLower.includes('pdf')) {
      responseText = `### 🧠 Recomendação de Pipeline RAG (Retrieval-Augmented Generation)

Para processar manuais técnicos em PDF, logs estruturados em TXT e páginas em Markdown, sugerimos o seguinte fluxo de processamento e recuperação:

#### 📋 Etapa 1: Ingestão de Documentos (Loaders)
- **PDFs (Manuais):** Use o loader \`PyPDFLoader\` ou \`UnstructuredPDFLoader\`. PDFs técnicos frequentemente contêm tabelas. Para maior precisão, utilize extração baseada em layout (\`Unstructured\` com suporte a OCR se houver imagens).
- **TXTs (Logs):** Loader de texto puro. Ideal para analisar sequências temporais.
- **Markdown (Wiki):** \`MarkdownHeaderTextSplitter\` é o ideal aqui, pois preserva a estrutura de cabeçalhos H1, H2, H3 para criar chunks contextuais.

#### ✂️ Etapa 2: Divisão de Texto (Text Splitting)
- **Tamanho do Chunk:** Recomendado **1000 tokens**.
- **Sobreposição (Overlap):** **200 tokens** (mantém o contexto entre blocos consecutivos).
- **Estratégia:** \`RecursiveCharacterTextSplitter\` configurado com separadores \`["\\n\\n", "\\n", " ", ""]\`.

#### 🧬 Etapa 3: Embeddings & Banco de Vetores
- **Modelo de Embedding:** \`text-embedding-3-small\` (OpenAI) ou local com \`BAAI/bge-large-en-v1.5\` via Ollama (melhor custo-benefício offline).
- **Banco de Vetores:** **ChromaDB** para homelabs locais (leve e rápido) ou **Qdrant** / **PGVector** se você deseja escalar em containers dedicados.

#### 🔍 Etapa 4: Recuperação e Geração
- **Estratégia de Recuperação:** Utilize **Hybrid Search** (combinação de busca vetorial densa com BM25 esparsa para palavras-chave técnicas exatas).
- **Reranking:** Adicione uma camada de rerank com \`cohere-rerank-v3\` ou \`bge-reranker\` local para reorganizar os top-k resultados antes de enviar ao modelo LLM.
`;
    } else {
      responseText = `### 💻 Execução do Prompt Simulada com Sucesso!

Aqui está a resposta gerada com base nas instruções de sistema de **${platformName}** e nos parâmetros fornecidos:

- **Instrução de Sistema:** \`${activePrompt.systemPrompt.substring(0, 80)}...\`
- **Template Aplicado:** \`${activePrompt.userTemplate.replace('{input}', testInput)}\`

#### 📝 Resposta Gerada:

Com base na sua solicitação, para implementar ou debugar: **"${testInput}"**, você deve executar os seguintes comandos padrão de gerenciamento e inicialização:

\`\`\`bash
# Atualizar repositórios e pacotes
sudo apt update && sudo apt upgrade -y

# Verificar status do serviço principal
sudo systemctl status docker

# Reiniciar o serviço de infraestrutura correspondente
docker compose restart
\`\`\`

Dica: Certifique-se de que todas as variáveis de ambiente em seu arquivo \`.env\` local estejam devidamente preenchidas para evitar conflitos na conexão.
`;
    }

    // Streaming typing animation simulation
    let currentLength = 0;
    const interval = setInterval(() => {
      currentLength += Math.min(20, responseText.length - currentLength);
      setSimulatedResponse(responseText.substring(0, currentLength));
      
      if (currentLength >= responseText.length) {
        clearInterval(interval);
        setIsStreaming(false);
      }
    }, 20);
  };

  const handleCopyResponse = () => {
    navigator.clipboard.writeText(simulatedResponse);
    setCopiedResponse(true);
    setTimeout(() => setCopiedResponse(false), 2000);
    showToast('Copiado!', 'A resposta simulada foi copiada para a área de transferência.', 'success');
  };

  return (
    <div className="bg-zinc-950/40 border border-zinc-800 rounded-3xl p-6 lg:p-8 space-y-8" id="prompt-engineering-playground">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-zinc-800 pb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-emerald-500/10 rounded-xl flex items-center justify-center border border-emerald-500/20">
            <Sparkles className="w-5 h-5 text-emerald-500" />
          </div>
          <div>
            <h3 className="text-lg font-black text-zinc-100 uppercase tracking-tighter">Modo Prompt Engineering</h3>
            <p className="text-xs text-zinc-500 font-medium">Crie, salve e teste prompts recorrentes no seu homelab</p>
          </div>
        </div>

        <button
          onClick={handleCreatePrompt}
          className="px-4 py-2 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-500 border border-emerald-500/20 rounded-xl text-xs font-bold transition-all flex items-center gap-2"
        >
          <Plus className="w-4 h-4" /> Novo Prompt
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left pane: selector & list */}
        <div className="lg:col-span-4 space-y-4">
          <span className="text-[10px] font-black text-zinc-500 uppercase tracking-widest block">Prompts Salvos</span>
          
          <div className="space-y-2 max-h-[350px] overflow-y-auto pr-1">
            {prompts.map((p) => {
              const isSelected = p.id === selectedPromptId;
              return (
                <div 
                  key={p.id}
                  className={`group relative p-4 rounded-xl border transition-all flex items-center justify-between text-left ${
                    isSelected 
                      ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400' 
                      : 'bg-zinc-900/30 border-zinc-800/60 text-zinc-400 hover:border-zinc-700 hover:text-zinc-200'
                  }`}
                >
                  <button
                    onClick={() => setSelectedPromptId(p.id)}
                    className="flex-1 font-bold text-xs uppercase tracking-tight text-left pr-6"
                  >
                    {p.title}
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleDeletePrompt(p.id);
                    }}
                    className="opacity-0 group-hover:opacity-100 p-1 bg-red-500/10 hover:bg-red-500/20 text-red-400 rounded transition-all"
                    title="Excluir prompt"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right pane: editor & runner */}
        <div className="lg:col-span-8 space-y-6">
          {activePrompt ? (
            <div className="space-y-6">
              {/* Prompt Editor */}
              <div className="bg-zinc-900/30 border border-zinc-800/80 p-6 rounded-2xl space-y-4">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2 text-zinc-300">
                    <Settings className="w-4 h-4 text-zinc-500" />
                    <span className="text-[10px] font-black uppercase tracking-widest">Configuração do Prompt</span>
                  </div>
                  {!isEditing ? (
                    <button
                      onClick={handleStartEdit}
                      className="text-[10px] font-black uppercase tracking-widest text-emerald-500 hover:underline"
                    >
                      Editar Parâmetros
                    </button>
                  ) : (
                    <div className="flex gap-2">
                      <button
                        onClick={() => setIsEditing(false)}
                        className="text-[10px] font-black uppercase tracking-widest text-zinc-500 hover:underline"
                      >
                        Cancelar
                      </button>
                      <button
                        onClick={handleSaveEdit}
                        className="text-[10px] font-black uppercase tracking-widest text-emerald-500 hover:underline flex items-center gap-1"
                      >
                        <Save className="w-3 h-3" /> Salvar
                      </button>
                    </div>
                  )}
                </div>

                {isEditing ? (
                  <div className="space-y-4">
                    <div>
                      <label className="text-[9px] font-black text-zinc-500 uppercase tracking-widest mb-1 block">Título</label>
                      <input
                        type="text"
                        value={editTitle}
                        onChange={(e) => setEditTitle(e.target.value)}
                        className="w-full bg-black border border-zinc-800 rounded-xl px-4 py-2.5 text-xs text-zinc-200 focus:outline-none focus:border-emerald-500/50"
                      />
                    </div>
                    <div>
                      <label className="text-[9px] font-black text-zinc-500 uppercase tracking-widest mb-1 block">System Instructions (Instruções de Comportamento)</label>
                      <textarea
                        value={editSystem}
                        onChange={(e) => setEditSystem(e.target.value)}
                        rows={3}
                        className="w-full bg-black border border-zinc-800 rounded-xl px-4 py-2.5 text-xs text-zinc-200 focus:outline-none focus:border-emerald-500/50 resize-none font-mono"
                      />
                    </div>
                    <div>
                      <label className="text-[9px] font-black text-zinc-500 uppercase tracking-widest mb-1 block">User Prompt Template (Use {'{input}'} como marcador)</label>
                      <textarea
                        value={editUser}
                        onChange={(e) => setEditUser(e.target.value)}
                        rows={2}
                        className="w-full bg-black border border-zinc-800 rounded-xl px-4 py-2.5 text-xs text-zinc-200 focus:outline-none focus:border-emerald-500/50 resize-none font-mono"
                      />
                    </div>
                    <div>
                      <label className="text-[9px] font-black text-zinc-500 uppercase tracking-widest mb-1 block">Exemplo Padrão de Entrada</label>
                      <input
                        type="text"
                        value={editDefaultInput}
                        onChange={(e) => setEditDefaultInput(e.target.value)}
                        className="w-full bg-black border border-zinc-800 rounded-xl px-4 py-2.5 text-xs text-zinc-200 focus:outline-none focus:border-emerald-500/50"
                      />
                    </div>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <div className="border-b border-zinc-800/40 pb-3">
                      <span className="text-[9px] font-black text-zinc-500 uppercase tracking-widest block mb-1">Título do Prompt</span>
                      <p className="text-xs font-bold text-zinc-200">{activePrompt.title}</p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <span className="text-[9px] font-black text-zinc-500 uppercase tracking-widest block mb-1">System Prompt</span>
                        <div className="bg-black/30 p-3 rounded-lg border border-zinc-800/40 text-[11px] text-zinc-400 font-mono leading-relaxed line-clamp-3" title={activePrompt.systemPrompt}>
                          {activePrompt.systemPrompt}
                        </div>
                      </div>
                      <div>
                        <span className="text-[9px] font-black text-zinc-500 uppercase tracking-widest block mb-1">Template de Usuário</span>
                        <div className="bg-black/30 p-3 rounded-lg border border-zinc-800/40 text-[11px] text-zinc-400 font-mono leading-relaxed line-clamp-3">
                          {activePrompt.userTemplate}
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Execution Test Section */}
              <div className="space-y-4">
                <span className="text-[10px] font-black text-zinc-500 uppercase tracking-widest block">Console de Teste em Tempo Real</span>
                
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={testInput}
                    onChange={(e) => setTestInput(e.target.value)}
                    placeholder="Insira dados de teste para substituir {input}..."
                    className="flex-1 bg-zinc-900 border border-zinc-800 rounded-xl px-4 py-3 text-xs text-zinc-200 focus:outline-none focus:border-emerald-500/50 transition-colors"
                  />
                  <button
                    onClick={handleRunTest}
                    disabled={isStreaming || !testInput}
                    className="px-6 bg-emerald-500 text-zinc-950 disabled:bg-zinc-800 disabled:text-zinc-600 rounded-xl text-xs font-black uppercase tracking-widest hover:bg-emerald-400 transition-all flex items-center gap-2 shrink-0 active:scale-95"
                  >
                    <Play className="w-3.5 h-3.5 fill-current" /> Testar
                  </button>
                </div>

                {/* Simulated Playground Output */}
                {(simulatedResponse || isStreaming) && (
                  <div className="border border-zinc-800 rounded-2xl bg-black/60 p-5 space-y-4">
                    <div className="flex items-center justify-between border-b border-zinc-800/60 pb-3">
                      <div className="flex items-center gap-2 text-xs text-zinc-400">
                        <Cpu className="w-3.5 h-3.5 text-emerald-500 animate-pulse" />
                        <span className="font-bold">Output Simulador ({platformName})</span>
                        {isStreaming && (
                          <span className="text-[9px] bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-1.5 py-0.5 rounded animate-pulse">
                            STREAMING...
                          </span>
                        )}
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => {
                            setSimulatedResponse('');
                            setIsStreaming(false);
                          }}
                          className="p-1 text-zinc-500 hover:text-zinc-300 transition-colors"
                          title="Limpar console"
                        >
                          <RotateCcw className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={handleCopyResponse}
                          disabled={isStreaming}
                          className="px-2.5 py-1 bg-zinc-800 text-zinc-300 disabled:opacity-50 rounded text-[9px] font-black uppercase tracking-widest hover:bg-zinc-700 transition-all flex items-center gap-1.5"
                        >
                          {copiedResponse ? <Check className="w-3 h-3 text-emerald-500" /> : <Copy className="w-3 h-3" />}
                          Copiar Output
                        </button>
                      </div>
                    </div>

                    <div className="prose prose-invert max-w-none text-xs text-zinc-300 leading-relaxed font-sans select-text whitespace-pre-wrap">
                      {simulatedResponse}
                    </div>
                  </div>
                )}
              </div>
            </div>
          ) : (
            <div className="text-center py-12 text-zinc-500 text-sm">
              Nenhum prompt selecionado ou cadastrado para este modelo.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
