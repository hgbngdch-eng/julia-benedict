import React, { useState, useMemo } from 'react';
import { SUMMARY_GROUPS, PLATFORMS, LLM_PLATFORMS } from '../data';
import { WHITE_LABEL_PLATFORMS } from '../whiteLabelData';
import { VIRTUALIZATION_PLATFORMS } from '../virtualizationData';
import { DISTRO_PLATFORMS } from '../distroData';
import { AI_OS_PLATFORMS } from '../aiOsData';
import { APP_HOSTS_PLATFORMS } from '../appHostsData';
import { AGENT_PLATFORMS } from '../agentsData';
import { OSINT_PLATFORMS } from '../osintData';
import { LLM_MODELS_LIST } from '../llmData';
import { UNCENSORED_MODELS } from '../uncensoredModelsData';
import { ALL_DEV_STACKS } from '../devStackData';
import { NO_CODE_PLATFORMS } from '../noCodeData';
import {
  CheckCircle2,
  FileJson,
  FileText,
  Download,
  Cpu,
  Database,
  BarChart3,
  Sparkles,
  Bot,
  Server,
  Code2,
  Tag
} from 'lucide-react';
import { useToast } from './Toast';

const AI_AND_DEV_SUMMARY_GROUPS = [
  ...SUMMARY_GROUPS,
  {
    category: 'IA Privada & Serving Local',
    suggestions: ['Ollama', 'llama.cpp Server', 'vLLM', 'SGLang', 'Open WebUI', 'LibreChat', 'AnythingLLM', 'SearXNG']
  },
  {
    category: 'Agentes AI & Workflows MCP',
    suggestions: ['LangGraph', 'CrewAI', 'Pydantic AI', 'Roo Code', 'Claude Code / OpenCode', 'n8n AI Agents', 'DeerFlow', 'Langfuse']
  },
  {
    category: 'Pilhas Dev & Engenharia IA',
    suggestions: ['Next.js + Vercel AI SDK', 'Bun + Elysia + Drizzle', 'FastAPI + vLLM + Qdrant', 'PgVector (Postgres)', 'Unsloth QLoRA', 'LiteLLM Gateway']
  },
  {
    category: 'OSINT & Threat Intelligence',
    suggestions: ['SpiderFoot', 'OWASP Amass', 'Subfinder', 'Sherlock / Maigret', 'OpenCTI', 'IntelOwl', 'ExifTool + MAT2', 'Perplexica + SearXNG']
  }
];

const PLANNER_PRESETS = [
  {
    label: 'Homelab Iniciante',
    specs: {
      hostname: 'chimera-mini-01',
      os: 'Debian 12 / CasaOS',
      cpu: 'Intel Core i5-12400 (6C/12T)',
      ram: '16 GB DDR4',
      storage: '1 TB NVMe SSD',
      ipRange: '192.168.1.50/24'
    },
    apps: ['CasaOS', 'Portainer', 'Nginx Proxy Manager Stack', 'Vaultwarden Stack', 'Uptime Kuma Stack', 'WireGuard + Pi-hole Stack'],
    notes: 'Homelab compacto focado em serviços essenciais, VPN WireGuard e zero exposição direta.'
  },
  {
    label: 'Estação IA Soberana',
    specs: {
      hostname: 'chimera-ai-rig',
      os: 'Ubuntu Server 24.04 + NVIDIA CUDA',
      cpu: 'AMD Ryzen 9 7950X (16C/32T)',
      ram: '64 GB DDR5 + RTX 4090 (24GB VRAM)',
      storage: '2 TB NVMe Gen4 RAID',
      ipRange: '10.10.0.20/24'
    },
    apps: ['Ollama', 'llama.cpp Server', 'Open WebUI', 'LibreChat', 'SearXNG', 'FastAPI + vLLM + Qdrant', 'Langfuse', 'Tailscale / Tailnet'],
    notes: 'Workstation dedicada para RAG privado air-gapped, agentes MCP e inferência local até 32B Q4 sem envio de dados à nuvem.'
  },
  {
    label: 'Produção SaaS + PaaS',
    specs: {
      hostname: 'chimera-prod-vps',
      os: 'Ubuntu 24.04 LTS / Coolify',
      cpu: 'AMD EPYC 4564P (16C/32T)',
      ram: '64 GB DDR5 ECC',
      storage: '2x 1.92TB Enterprise NVMe ZFS',
      ipRange: '10.20.0.10/24'
    },
    apps: ['Coolify', 'Prometheus & Grafana', 'Next.js + Vercel AI SDK', 'PgVector (Postgres)', 'LiteLLM Gateway', 'Langfuse'],
    notes: 'Servidor de produção multi-tenant com proxy Traefik automático, observabilidade completa e backups 3-2-1 criptografados.'
  }
];

export const SummarySection: React.FC = () => {
  const { showToast } = useToast();

  const [selectedApps, setSelectedApps] = useState<string[]>(
    AI_AND_DEV_SUMMARY_GROUPS.flatMap(g => g.suggestions.slice(0, 2))
  );

  const [serverSpecs, setServerSpecs] = useState({
    hostname: 'chimera-node-01',
    os: 'Proxmox VE / Debian',
    cpu: 'Intel Xeon E5-2680 v4 (14 Cores / 28 Threads)',
    ram: '64 GB DDR4 ECC',
    storage: '2 TB NVMe SSD Raid 1',
    ipRange: '192.168.1.100/24'
  });

  const [notes, setNotes] = useState<string>(
    'Ambiente projetado para self-hosting de aplicações SaaS, IA local com RAG privado, automação via agentes MCP e backups 3-2-1.'
  );

  const catalogMetrics = useMemo(() => {
    const infraTotal = PLATFORMS.length + VIRTUALIZATION_PLATFORMS.length + DISTRO_PLATFORMS.length + APP_HOSTS_PLATFORMS.length;
    const aiTotal = LLM_PLATFORMS.length + AI_OS_PLATFORMS.length + LLM_MODELS_LIST.length + UNCENSORED_MODELS.length + AGENT_PLATFORMS.length + NO_CODE_PLATFORMS.length;
    const devTotal = ALL_DEV_STACKS.length + OSINT_PLATFORMS.length;
    const whiteLabelTotal = WHITE_LABEL_PLATFORMS.length;
    const grandTotal = infraTotal + aiTotal + devTotal + whiteLabelTotal;

    return {
      grandTotal,
      cards: [
        { label: 'Infra, OS & Virtualização', count: infraTotal, detail: `${PLATFORMS.length} Plataformas • ${VIRTUALIZATION_PLATFORMS.length} Virt • ${DISTRO_PLATFORMS.length} OS • ${APP_HOSTS_PLATFORMS.length} Hosts`, icon: Server, color: 'text-emerald-400' },
        { label: 'White Labels Re-Brandable', count: whiteLabelTotal, detail: 'CMS, CRM, Bots, APIs, ERP & Workflows', icon: Tag, color: 'text-amber-400' },
        { label: 'IA, Modelos & AgentesAI Stack', count: aiTotal, detail: `${LLM_PLATFORMS.length} Motores • ${LLM_MODELS_LIST.length + UNCENSORED_MODELS.length} Modelos • ${AGENT_PLATFORMS.length} Agentes/UIs`, icon: Bot, color: 'text-purple-400' },
        { label: 'Pilhas Dev, IA & OSINT', count: devTotal, detail: `${ALL_DEV_STACKS.length} Stacks Dev/IA • ${OSINT_PLATFORMS.length} Ferramentas OSINT/CTI`, icon: Code2, color: 'text-blue-400' }
      ]
    };
  }, []);

  const toggleAppSelection = (app: string) => {
    const exists = selectedApps.includes(app);
    setSelectedApps(prev =>
      exists ? prev.filter(a => a !== app) : [...prev, app]
    );
    showToast(
      exists ? 'Removido do Plano' : 'Adicionado ao Plano',
      `${app} foi atualizado no seu escopo.`,
      'info'
    );
  };

  const applyPreset = (preset: typeof PLANNER_PRESETS[number]) => {
    setServerSpecs(preset.specs);
    setSelectedApps(preset.apps);
    setNotes(preset.notes);
    showToast('Template Aplicado', `Escopo "${preset.label}" carregado no planejador.`, 'success');
  };

  const handleExportJSON = () => {
    const dataStr = JSON.stringify({
      projectName: 'Chimera Host Hub Configuration',
      generatedAt: new Date().toISOString(),
      catalogTotals: catalogMetrics.grandTotal,
      specs: serverSpecs,
      selectedPlatforms: selectedApps,
      notes
    }, null, 2);

    const blob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${serverSpecs.hostname || 'homelab'}-config.json`;
    link.click();
    URL.revokeObjectURL(url);

    showToast('JSON Exportado!', 'As configurações do seu ambiente foram baixadas com sucesso.', 'success');
  };

  const handleExportMarkdown = () => {
    const appListMD = AI_AND_DEV_SUMMARY_GROUPS.map(group => {
      const appsInGroup = group.suggestions.filter(app => selectedApps.includes(app));
      if (appsInGroup.length === 0) return '';
      return `### 📦 ${group.category}\n\n${appsInGroup.map(app => `- [x] **${app}**`).join('\n')}\n`;
    }).filter(Boolean).join('\n');

    const mdContent = `# 🖥️ Arquitetura Homelab & IA: ${serverSpecs.hostname || 'Chimera Node'}

Documentação gerada via **Chimera Host Hub** em ${new Date().toLocaleDateString('pt-BR')}.

## ⚙️ Especificações do Servidor

| Recurso | Detalhe |
| :--- | :--- |
| **Hostname** | \`${serverSpecs.hostname}\` |
| **Sistema Operacional** | \`${serverSpecs.os}\` |
| **Processador (CPU)** | \`${serverSpecs.cpu}\` |
| **Capacidade RAM / GPU** | \`${serverSpecs.ram}\` |
| **Armazenamento** | \`${serverSpecs.storage}\` |
| **Faixa de IP Estático** | \`${serverSpecs.ipRange}\` |

## 🚀 Aplicações, Motores & Pilhas Selecionadas (${selectedApps.length})

${appListMD || '*Nenhuma aplicação selecionada para este escopo.*'}

## 📝 Notas de Implementação e Arquitetura

> ${notes.replace(/\n/g, '\n> ')}
`;

    const blob = new Blob([mdContent], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${serverSpecs.hostname || 'homelab'}-readme.md`;
    link.click();
    URL.revokeObjectURL(url);

    showToast('Markdown Exportado!', 'A documentação README.md foi baixada com sucesso.', 'success');
  };

  // Safe iframe-based print (avoids window.open blocked inside embedded iframes)
  const handleExportPDF = () => {
    const appListHTML = AI_AND_DEV_SUMMARY_GROUPS.map(group => {
      const appsInGroup = group.suggestions.filter(app => selectedApps.includes(app));
      if (appsInGroup.length === 0) return '';
      return `
        <div style="margin-bottom: 14px; page-break-inside: avoid;">
          <h3 style="color: #059669; font-size: 13px; text-transform: uppercase; margin-bottom: 6px; border-bottom: 1px solid #e4e4e7; padding-bottom: 4px;">
            ${group.category}
          </h3>
          <ul style="margin: 0; padding-left: 18px; font-size: 12px; color: #27272a;">
            ${appsInGroup.map(app => `<li style="margin-bottom: 3px;">${app}</li>`).join('')}
          </ul>
        </div>
      `;
    }).join('');

    const htmlDoc = `
      <!doctype html>
      <html>
        <head>
          <meta charset="utf-8" />
          <title>Chimera Host Hub - Blueprint</title>
          <style>
            body { font-family: system-ui, -apple-system, sans-serif; color: #18181b; padding: 32px; margin: 0; }
            .header { border-bottom: 2px solid #10b981; padding-bottom: 14px; margin-bottom: 22px; display: flex; justify-content: space-between; align-items: center; }
            .header h1 { margin: 0; color: #059669; font-size: 22px; }
            .grid { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-bottom: 22px; }
            .card { background: #f4f4f5; border: 1px solid #e4e4e7; padding: 12px; border-radius: 8px; }
            .label { font-size: 10px; text-transform: uppercase; color: #71717a; font-weight: bold; }
            .val { font-size: 13px; margin-top: 2px; font-weight: 600; }
            .notes { background: #f4f4f5; border-left: 3px solid #10b981; padding: 12px; font-size: 12px; line-height: 1.5; }
          </style>
        </head>
        <body>
          <div class="header">
            <div>
              <h1>Chimera Host Hub — Blueprint</h1>
              <div style="font-size:12px;color:#52525b;">Gerado em ${new Date().toLocaleDateString('pt-BR')}</div>
            </div>
            <div style="font-size:11px;font-family:monospace;color:#52525b;">${serverSpecs.hostname}</div>
          </div>
          <div class="grid">
            <div class="card"><div class="label">Sistema Operacional</div><div class="val">${serverSpecs.os}</div></div>
            <div class="card"><div class="label">Processador</div><div class="val">${serverSpecs.cpu}</div></div>
            <div class="card"><div class="label">Memória / GPU</div><div class="val">${serverSpecs.ram}</div></div>
            <div class="card"><div class="label">Armazenamento / Rede</div><div class="val">${serverSpecs.storage} (${serverSpecs.ipRange})</div></div>
          </div>
          <div style="margin-bottom: 20px;">${appListHTML || '<p>Nenhuma aplicação selecionada.</p>'}</div>
          <div class="notes">${notes.replace(/\n/g, '<br>')}</div>
        </body>
      </html>
    `;

    const iframe = document.createElement('iframe');
    iframe.style.position = 'fixed';
    iframe.style.right = '0';
    iframe.style.bottom = '0';
    iframe.style.width = '0';
    iframe.style.height = '0';
    iframe.style.border = '0';
    document.body.appendChild(iframe);

    const doc = iframe.contentWindow?.document;
    if (doc) {
      doc.open();
      doc.write(htmlDoc);
      doc.close();
      setTimeout(() => {
        iframe.contentWindow?.focus();
        iframe.contentWindow?.print();
        setTimeout(() => document.body.removeChild(iframe), 1000);
      }, 200);
      showToast('Impressão / PDF Iniciado', 'Selecione "Salvar como PDF" na janela de impressão.', 'success');
    } else {
      document.body.removeChild(iframe);
      handleExportMarkdown();
    }
  };

  return (
    <div className="w-full space-y-8">
      {/* Live Catalog Intelligence Overview */}
      <div className="bg-zinc-950 border border-zinc-800 rounded-3xl p-6 md:p-8 space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-emerald-500 text-xs font-black uppercase tracking-widest">
              <BarChart3 className="w-4 h-4" /> Inteligência Consolidada do Hub
            </div>
            <h2 className="text-2xl font-bold text-zinc-100">
              {catalogMetrics.grandTotal} Soluções Indexadas no Catálogo 2026
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {PLANNER_PRESETS.map((preset) => (
              <button
                key={preset.label}
                onClick={() => applyPreset(preset)}
                className="px-3 py-2 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 hover:border-emerald-500/40 rounded-xl text-[11px] font-bold text-zinc-300 hover:text-emerald-400 transition-all flex items-center gap-1.5"
              >
                <Sparkles className="w-3.5 h-3.5 text-emerald-500" /> {preset.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {catalogMetrics.cards.map((card) => (
            <div key={card.label} className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-4 space-y-2">
              <div className="flex items-center justify-between">
                <card.icon className={`w-4 h-4 ${card.color}`} />
                <span className="text-2xl font-black text-zinc-100">{card.count}</span>
              </div>
              <div className="text-xs font-bold text-zinc-200">{card.label}</div>
              <div className="text-[10px] text-zinc-500 leading-relaxed">{card.detail}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Configuration Hub */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left column: specs inputs */}
        <div className="lg:col-span-1 space-y-5 bg-zinc-900/50 border border-zinc-800 p-6 rounded-2xl">
          <div className="flex items-center gap-2 mb-2">
            <Cpu className="text-emerald-500 w-5 h-5" />
            <h3 className="font-bold text-lg text-zinc-100">Especificações do Host</h3>
          </div>

          <div className="space-y-4">
            <div>
              <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest mb-1.5 block">Hostname</label>
              <input
                type="text"
                value={serverSpecs.hostname}
                onChange={(e) => setServerSpecs({ ...serverSpecs, hostname: e.target.value })}
                className="w-full bg-black border border-zinc-800 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-emerald-500/50 text-zinc-200 transition-colors"
              />
            </div>
            <div>
              <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest mb-1.5 block">Sistema Operacional</label>
              <input
                type="text"
                value={serverSpecs.os}
                onChange={(e) => setServerSpecs({ ...serverSpecs, os: e.target.value })}
                className="w-full bg-black border border-zinc-800 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-emerald-500/50 text-zinc-200 transition-colors"
              />
            </div>
            <div>
              <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest mb-1.5 block">CPU</label>
              <input
                type="text"
                value={serverSpecs.cpu}
                onChange={(e) => setServerSpecs({ ...serverSpecs, cpu: e.target.value })}
                className="w-full bg-black border border-zinc-800 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-emerald-500/50 text-zinc-200 transition-colors"
              />
            </div>
            <div>
              <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest mb-1.5 block">RAM / GPU VRAM</label>
              <input
                type="text"
                value={serverSpecs.ram}
                onChange={(e) => setServerSpecs({ ...serverSpecs, ram: e.target.value })}
                className="w-full bg-black border border-zinc-800 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-emerald-500/50 text-zinc-200 transition-colors"
              />
            </div>
            <div>
              <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest mb-1.5 block">Armazenamento</label>
              <input
                type="text"
                value={serverSpecs.storage}
                onChange={(e) => setServerSpecs({ ...serverSpecs, storage: e.target.value })}
                className="w-full bg-black border border-zinc-800 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-emerald-500/50 text-zinc-200 transition-colors"
              />
            </div>
            <div>
              <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest mb-1.5 block">Faixa de IP / Tailnet</label>
              <input
                type="text"
                value={serverSpecs.ipRange}
                onChange={(e) => setServerSpecs({ ...serverSpecs, ipRange: e.target.value })}
                className="w-full bg-black border border-zinc-800 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-emerald-500/50 text-zinc-200 transition-colors"
              />
            </div>
          </div>
        </div>

        {/* Right column: applications selection & exporting */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-zinc-900/50 border border-zinc-800 p-6 rounded-2xl space-y-6">
            <div className="flex items-center justify-between flex-wrap gap-2">
              <div className="flex items-center gap-2">
                <Database className="text-emerald-500 w-5 h-5" />
                <h3 className="font-bold text-lg text-zinc-100">Planejador de Escopo (Infra, IA & Dev)</h3>
              </div>
              <div className="text-[10px] font-black text-emerald-500 uppercase tracking-widest bg-emerald-500/10 px-2.5 py-1 rounded-lg">
                {selectedApps.length} Selecionados
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-h-[520px] overflow-y-auto pr-1">
              {AI_AND_DEV_SUMMARY_GROUPS.map((group, idx) => (
                <div key={idx} className="bg-zinc-950 border border-zinc-800/80 p-4 rounded-xl space-y-3">
                  <span className="text-[10px] font-black text-zinc-400 uppercase tracking-widest block">
                    {group.category}
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {group.suggestions.map((app, sIdx) => {
                      const isSelected = selectedApps.includes(app);
                      return (
                        <button
                          key={sIdx}
                          onClick={() => toggleAppSelection(app)}
                          className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[10px] font-bold transition-all border ${
                            isSelected
                              ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400'
                              : 'bg-black/40 border-zinc-800/80 text-zinc-400 hover:text-zinc-200 hover:border-zinc-700'
                          }`}
                        >
                          <CheckCircle2 className={`w-3 h-3 ${isSelected ? 'text-emerald-500' : 'text-zinc-700'}`} />
                          {app}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest mb-1 block">Notas do Projeto</label>
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                rows={3}
                placeholder="Adicione observações de rede, backup, GPU ou objetivos..."
                className="w-full bg-black border border-zinc-800 rounded-xl px-4 py-3 text-xs text-zinc-300 focus:outline-none focus:border-emerald-500/50 transition-colors resize-none leading-relaxed"
              />
            </div>

            <div className="pt-4 border-t border-zinc-800/60 flex flex-col md:flex-row gap-3">
              <button
                onClick={handleExportJSON}
                className="flex-1 py-3 bg-zinc-900 border border-zinc-800 hover:bg-zinc-800 text-zinc-100 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 active:scale-95"
              >
                <FileJson className="w-4 h-4 text-emerald-500" /> Exportar JSON
              </button>
              <button
                onClick={handleExportMarkdown}
                className="flex-1 py-3 bg-zinc-900 border border-zinc-800 hover:bg-zinc-800 text-zinc-100 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 active:scale-95"
              >
                <Download className="w-4 h-4 text-emerald-500" /> Exportar Markdown (.md)
              </button>
              <button
                onClick={handleExportPDF}
                className="flex-1 py-3 bg-emerald-500 text-zinc-950 hover:bg-emerald-400 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 active:scale-95 shadow-lg shadow-emerald-500/10"
              >
                <FileText className="w-4 h-4" /> Imprimir / Salvar PDF
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
