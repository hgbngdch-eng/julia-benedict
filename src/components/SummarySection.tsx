import React, { useState } from 'react';
import { SUMMARY_GROUPS } from '../data';
import { CheckCircle2, FileJson, FileText, Download, Plus, Trash2, Cpu, Database, Network } from 'lucide-react';
import { useToast } from './Toast';

export const SummarySection: React.FC = () => {
  const { showToast } = useToast();
  
  // Interactive selected suggestions state
  const [selectedApps, setSelectedApps] = useState<string[]>(
    SUMMARY_GROUPS.flatMap(g => g.suggestions.slice(0, 2)) // default select a few
  );

  // Hardware/environment settings state
  const [serverSpecs, setServerSpecs] = useState({
    hostname: 'chimera-node-01',
    os: 'Proxmox VE / Debian',
    cpu: 'Intel Xeon E5-2680 v4 (14 Cores / 28 Threads)',
    ram: '64 GB DDR4 ECC',
    storage: '2 TB NVMe SSD Raid 1',
    ipRange: '192.168.1.100/24'
  });

  // Custom added notes
  const [notes, setNotes] = useState<string>(
    'Este ambiente homelab foi projetado para self-hosting de IA local, automação residencial e media server com redundância e alta disponibilidade.'
  );

  const toggleAppSelection = (app: string) => {
    setSelectedApps(prev => 
      prev.includes(app) ? prev.filter(a => a !== app) : [...prev, app]
    );
    showToast(
      selectedApps.includes(app) ? 'Removido do Plano' : 'Adicionado ao Plano',
      `${app} foi atualizado no seu escopo de homelab.`,
      'info'
    );
  };

  const handleExportJSON = () => {
    const dataStr = JSON.stringify({
      projectName: 'Chimera Homelab Configuration',
      generatedAt: new Date().toISOString(),
      specs: serverSpecs,
      selectedPlatforms: selectedApps,
      notes: notes
    }, null, 2);

    const blob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${serverSpecs.hostname || 'homelab'}-config.json`;
    link.click();
    URL.revokeObjectURL(url);

    showToast('JSON Exportado!', 'As configurações do seu homelab foram baixadas com sucesso.', 'success');
  };

  const handleExportMarkdown = () => {
    const appListMD = SUMMARY_GROUPS.map(group => {
      const appsInGroup = group.suggestions.filter(app => selectedApps.includes(app));
      if (appsInGroup.length === 0) return '';
      return `### 📦 ${group.category}\n\n${appsInGroup.map(app => `- [x] **${app}**`).join('\n')}\n`;
    }).filter(Boolean).join('\n');

    const mdContent = `# 🖥️ Configuração do Homelab: ${serverSpecs.hostname || 'Chimera Node'}

Documentação gerada automaticamente via **Chimera Host Hub** em ${new Date().toLocaleDateString('pt-BR')}.

## ⚙️ Especificações do Servidor

| Recurso | Detalhe |
| :--- | :--- |
| **Hostname** | \`${serverSpecs.hostname}\` |
| **Sistema Operacional** | \`${serverSpecs.os}\` |
| **Processador (CPU)** | \`${serverSpecs.cpu}\` |
| **Capacidade RAM** | \`${serverSpecs.ram}\` |
| **Armazenamento** | \`${serverSpecs.storage}\` |
| **Faixa de IP Estático** | \`${serverSpecs.ipRange}\` |

## 🚀 Aplicações e Serviços Instalados

${appListMD || '*Nenhuma aplicação selecionada para este escopo.*'}

## 📝 Notas de Implementação e Arquitetura

> ${notes.replace(/\n/g, '\n> ')}

---
*Gerado com suporte de infraestrutura do Chimera Host Hub. Copie este conteúdo para o seu README.md.*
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

  const handleExportPDF = () => {
    // Generate beautiful clean HTML for printing in a new window/iframe
    const printWindow = window.open('', '_blank');
    if (!printWindow) {
      showToast('Pop-up bloqueado!', 'Por favor, permita pop-ups para exportar o PDF.', 'error');
      return;
    }

    const appListHTML = SUMMARY_GROUPS.map(group => {
      const appsInGroup = group.suggestions.filter(app => selectedApps.includes(app));
      if (appsInGroup.length === 0) return '';
      return `
        <div style="margin-bottom: 15px; page-break-inside: avoid;">
          <h3 style="color: #10b981; font-size: 14px; text-transform: uppercase; margin-bottom: 8px; border-bottom: 1px solid #27272a; padding-bottom: 4px;">
            ${group.category}
          </h3>
          <ul style="margin: 0; padding-left: 20px; font-size: 13px; color: #d4d4d8;">
            ${appsInGroup.map(app => `<li style="margin-bottom: 4px;">${app}</li>`).join('')}
          </ul>
        </div>
      `;
    }).join('');

    printWindow.document.write(`
      <html>
        <head>
          <title>Chimera Host Hub - Homelab Planner</title>
          <style>
            body {
              font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
              background-color: #0c0c0e;
              color: #f4f4f5;
              padding: 40px;
              margin: 0;
            }
            .container {
              max-width: 800px;
              margin: 0 auto;
            }
            .header {
              border-bottom: 2px solid #10b981;
              padding-bottom: 20px;
              margin-bottom: 30px;
              display: flex;
              justify-content: space-between;
              align-items: center;
            }
            .header h1 {
              margin: 0;
              color: #10b981;
              font-size: 26px;
              text-transform: uppercase;
              letter-spacing: 1px;
            }
            .header .logo {
              font-size: 12px;
              color: #a1a1aa;
              font-family: monospace;
            }
            .section {
              margin-bottom: 30px;
            }
            .section-title {
              font-size: 16px;
              font-weight: bold;
              text-transform: uppercase;
              color: #e4e4e7;
              margin-bottom: 15px;
              letter-spacing: 0.5px;
            }
            .grid {
              display: grid;
              grid-template-columns: 1fr 1fr;
              gap: 15px;
              margin-bottom: 20px;
            }
            .card {
              background-color: #18181b;
              border: 1px solid #27272a;
              padding: 15px;
              border-radius: 8px;
            }
            .spec-label {
              font-size: 10px;
              text-transform: uppercase;
              color: #71717a;
              font-weight: bold;
              margin-bottom: 4px;
            }
            .spec-value {
              font-size: 13px;
              color: #e4e4e7;
            }
            .notes {
              background-color: #111113;
              border-left: 3px solid #10b981;
              padding: 15px;
              font-size: 13px;
              color: #a1a1aa;
              line-height: 1.6;
              border-radius: 0 8px 8px 0;
            }
            @media print {
              body {
                background-color: white;
                color: black;
                padding: 20px;
              }
              .card {
                background-color: #f4f4f5;
                border: 1px solid #e4e4e7;
              }
              .spec-value {
                color: black;
              }
              .notes {
                background-color: #f4f4f5;
                border-left-color: #10b981;
                color: #52525b;
              }
            }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <div>
                <h1>Chimera Host Hub</h1>
                <p style="margin: 5px 0 0 0; color: #a1a1aa; font-size: 13px;">Plano do Ambiente Homelab</p>
              </div>
              <div class="logo">
                ID: HOST-NODE-${Math.floor(1000 + Math.random() * 9000)}<br>
                Gerado em: ${new Date().toLocaleDateString('pt-BR')}
              </div>
            </div>

            <div class="section">
              <div class="section-title">Configurações de Hardware (Server Node)</div>
              <div class="grid">
                <div class="card">
                  <div class="spec-label">Hostname do Servidor</div>
                  <div class="spec-value">${serverSpecs.hostname}</div>
                </div>
                <div class="card">
                  <div class="spec-label">Sistema Operacional / Hypervisor</div>
                  <div class="spec-value">${serverSpecs.os}</div>
                </div>
                <div class="card">
                  <div class="spec-label">Processador (CPU)</div>
                  <div class="spec-value">${serverSpecs.cpu}</div>
                </div>
                <div class="card">
                  <div class="spec-label">Capacidade RAM</div>
                  <div class="spec-value">${serverSpecs.ram}</div>
                </div>
                <div class="card">
                  <div class="spec-label">Armazenamento</div>
                  <div class="spec-value">${serverSpecs.storage}</div>
                </div>
                <div class="card">
                  <div class="spec-label">Faixa de IP Estático</div>
                  <div class="spec-value">${serverSpecs.ipRange}</div>
                </div>
              </div>
            </div>

            <div class="section">
              <div class="section-title">Plataformas Selecionadas</div>
              <div class="card" style="padding: 20px;">
                ${appListHTML || '<p style="color: #71717a; font-size: 13px; margin: 0;">Nenhuma plataforma selecionada.</p>'}
              </div>
            </div>

            <div class="section">
              <div class="section-title">Notas de Implementação</div>
              <div class="notes">
                ${notes.replace(/\n/g, '<br>')}
              </div>
            </div>

            <div style="margin-top: 50px; text-align: center; font-size: 11px; color: #71717a; font-family: monospace;">
              Fim do Documento - Chimera Host Hub Homelab Architect
            </div>
          </div>
          <script>
            window.onload = function() {
              window.print();
            }
          </script>
        </body>
      </html>
    `);
    printWindow.document.close();
    showToast('PDF Gerado!', 'O arquivo PDF com seu planejamento foi iniciado para impressão.', 'success');
  };

  return (
    <div className="w-full space-y-8">
      {/* Configuration Hub */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left column: specs inputs */}
        <div className="lg:col-span-1 space-y-6 bg-zinc-900/50 border border-zinc-800 p-6 rounded-2xl">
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
              <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest mb-1.5 block">RAM</label>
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
              <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest mb-1.5 block">Faixa de IP</label>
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
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Database className="text-emerald-500 w-5 h-5" />
                <h3 className="font-bold text-lg text-zinc-100">Escopo do Homelab</h3>
              </div>
              <div className="text-[10px] font-black text-emerald-500 uppercase tracking-widest bg-emerald-500/10 px-2 py-1 rounded">
                {selectedApps.length} Apps Selecionados
              </div>
            </div>

            {/* Render groups */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {SUMMARY_GROUPS.map((group, idx) => (
                <div key={idx} className="bg-zinc-950 border border-zinc-800/80 p-4 rounded-xl space-y-3">
                  <span className="text-[10px] font-black text-zinc-500 uppercase tracking-widest block">
                    {group.category}
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {group.suggestions.map((app, sIdx) => {
                      const isSelected = selectedApps.includes(app);
                      return (
                        <button
                          key={sIdx}
                          onClick={() => toggleAppSelection(app)}
                          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[10px] font-bold transition-all border ${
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

            {/* Notes block */}
            <div className="space-y-2">
              <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest mb-1 block">Notas do Projeto</label>
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                rows={3}
                placeholder="Adicione observações para a instalação de rede, backup ou objetivos..."
                className="w-full bg-black border border-zinc-800 rounded-xl px-4 py-3 text-xs text-zinc-300 focus:outline-none focus:border-emerald-500/50 transition-colors resize-none leading-relaxed"
              />
            </div>

            {/* Export buttons block */}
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
                <FileText className="w-4 h-4" /> Exportar PDF / Imprimir
              </button>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
