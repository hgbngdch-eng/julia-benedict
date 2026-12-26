import React, { useState, useMemo } from 'react';
import { 
  Search, BookOpen, Building2, ExternalLink, Sparkles, Cpu, HardDrive, 
  Layers, Zap, CheckCircle2, ArrowRight, Github, Globe, Terminal, 
  ShieldCheck, HelpCircle, ChevronRight, ChevronDown, Copy, Check, Filter,
  Download, ArrowUpRight, Code2, Table as TableIcon, LayoutGrid, Info, Eye
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { LLM_GLOSSARY_TERMS, LLM_MANUFACTURERS, GlossaryTerm, LLMManufacturer } from '../llmGlossaryData';
import { LLM_MODELS_LIST, LLMModel } from '../llmData';

export interface DetailedTableItem {
  id: string;
  name: string;
  acronym?: string;
  itemType: 'model' | 'term';
  category: string;
  definition: string;
  detailedNotes?: string;
  manufacturer: string;
  manufacturerCountry?: string;
  license: string;
  vramOrHardware: string;
  contextWindow?: string;
  optimalRunner?: string;
  huggingFaceUrl?: string;
  ollamaCommand?: string;
  githubUrl?: string;
  officialUrl?: string;
  downloadUrl?: string;
  keyBenefits?: string[];
  practicalExample?: string;
}

interface LLMGlossaryProps {
  onSelectModelRunner?: (runnerName: string) => void;
  onFilterManufacturer?: (manufacturerId: string) => void;
}

export const LLMGlossary: React.FC<LLMGlossaryProps> = ({ 
  onSelectModelRunner, 
  onFilterManufacturer 
}) => {
  const [activeTab, setActiveTab] = useState<'table' | 'glossary' | 'manufacturers' | 'matrix'>('table');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedManufacturer, setSelectedManufacturer] = useState<string>('all');
  const [selectedTypeFilter, setSelectedTypeFilter] = useState<'all' | 'model' | 'term'>('all');
  const [expandedRowId, setExpandedRowId] = useState<string | null>('deepseek-r1');
  const [expandedTermId, setExpandedTermId] = useState<string | null>('mla');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Categories list
  const tableCategories = [
    'all',
    'Raciocínio & CoT',
    'Engenharia de Código',
    'Arquiteturas & Atenção',
    'Quantização & Formatos',
    'Visão & Multimodal',
    'Modelos SLM (Edge)',
    'Inovação & Inferência',
    'Métricas & Hardware'
  ];

  const glossaryCategories = [
    'all',
    'Arquiteturas & Atenção',
    'Quantização & Formatos',
    'Treinamento & Raciocínio',
    'Métricas & Hardware',
    'Inovação & Técnicas'
  ];

  const manufacturerCategories = [
    'all',
    'Open Source',
    'Open Weights',
    'Híbrido',
    'Proprietário (API)'
  ];

  // Build unified items for the detailed table
  const unifiedTableItems = useMemo<DetailedTableItem[]>(() => {
    // 1. Convert models to table items
    const modelItems: DetailedTableItem[] = LLM_MODELS_LIST.map((m) => {
      let category = 'Modelos de Fronteira';
      if (m.specialties?.includes('Reasoning') || m.name.toLowerCase().includes('r1') || m.name.toLowerCase().includes('qwq')) {
        category = 'Raciocínio & CoT';
      } else if (m.specialties?.includes('Coding Champion') || m.name.toLowerCase().includes('coder')) {
        category = 'Engenharia de Código';
      } else if (m.specialties?.includes('Vision / OCR') || m.name.toLowerCase().includes('vision') || m.name.toLowerCase().includes('vl')) {
        category = 'Visão & Multimodal';
      } else if (m.specialties?.includes('Edge Computing') || m.size.toLowerCase().includes('edge') || m.size.toLowerCase().includes('slm')) {
        category = 'Modelos SLM (Edge)';
      }

      return {
        id: m.id,
        name: m.name,
        itemType: 'model',
        category,
        definition: m.focus,
        detailedNotes: `Parâmetros: ${m.parameters} | Quantizações testadas: ${m.quantization} | Arquitetura: ${m.architecture || 'Transformer'}`,
        manufacturer: m.creator,
        license: m.license,
        vramOrHardware: m.vramRequired,
        contextWindow: m.contextWindow,
        optimalRunner: m.optimalRunner,
        huggingFaceUrl: m.huggingFaceUrl,
        ollamaCommand: m.ollamaCommand,
        officialUrl: m.officialUrl,
        downloadUrl: m.downloadUrl || m.huggingFaceUrl,
        keyBenefits: m.specialties,
        practicalExample: m.ollamaCommand ? `Comando local: ${m.ollamaCommand}` : `Disponível em ${m.creator}`
      };
    });

    // 2. Convert glossary terms to table items with pioneer manufacturers and direct download/repo links
    const termItems: DetailedTableItem[] = LLM_GLOSSARY_TERMS.map((t) => {
      let manufacturer = 'Comunidade Open Source';
      let manufacturerCountry = 'Global';
      let license = 'Apache 2.0 / MIT';
      let vramOrHardware = 'Otimização de VRAM';
      let huggingFaceUrl: string | undefined;
      let githubUrl: string | undefined;
      let officialUrl: string | undefined;
      let ollamaCommand: string | undefined;

      switch (t.id) {
        case 'mla':
          manufacturer = 'DeepSeek AI';
          manufacturerCountry = 'China';
          license = 'MIT (Totalmente Livre)';
          vramOrHardware = 'Redução de até 93% no KV Cache';
          githubUrl = 'https://github.com/deepseek-ai/DeepSeek-V3';
          huggingFaceUrl = 'https://huggingface.co/deepseek-ai/DeepSeek-V3';
          officialUrl = 'https://www.deepseek.com';
          ollamaCommand = 'ollama run deepseek-v3';
          break;
        case 'moe':
          manufacturer = 'Mistral AI / DeepSeek';
          manufacturerCountry = 'França / China';
          license = 'Apache 2.0 / MIT';
          vramOrHardware = 'Ativação seletiva (ex: 37B de 671B)';
          githubUrl = 'https://github.com/mistralai/mistral-inference';
          huggingFaceUrl = 'https://huggingface.co/deepseek-ai/DeepSeek-R1';
          officialUrl = 'https://mistral.ai';
          ollamaCommand = 'ollama run deepseek-r1';
          break;
        case 'gqa':
          manufacturer = 'Meta AI';
          manufacturerCountry = 'EUA';
          license = 'Meta Llama 3 Community';
          vramOrHardware = 'Economia de 4x a 8x no KV Cache';
          githubUrl = 'https://github.com/meta-llama/llama';
          huggingFaceUrl = 'https://huggingface.co/meta-llama/Llama-3.3-70B-Instruct';
          officialUrl = 'https://llama.meta.com';
          ollamaCommand = 'ollama run llama3.3';
          break;
        case 'gguf':
          manufacturer = 'llama.cpp (G. Gerganov)';
          manufacturerCountry = 'Open Source Comunitário';
          license = 'MIT';
          vramOrHardware = 'Suporta CPU, Apple Silicon e GPU VRAM';
          githubUrl = 'https://github.com/ggerganov/llama.cpp';
          huggingFaceUrl = 'https://huggingface.co/models?search=gguf';
          officialUrl = 'https://ollama.com';
          ollamaCommand = 'ollama run llama3.2';
          break;
        case 'awq':
          manufacturer = 'MIT HAN Lab';
          manufacturerCountry = 'EUA';
          license = 'Apache 2.0';
          vramOrHardware = '4 bits de peso para GPU NVIDIA';
          githubUrl = 'https://github.com/mit-han-lab/llm-awq';
          huggingFaceUrl = 'https://huggingface.co/models?search=awq';
          officialUrl = 'https://vllm.ai';
          break;
        case 'exl2':
          manufacturer = 'turboderp';
          manufacturerCountry = 'Comunidade';
          license = 'AGPL-3.0';
          vramOrHardware = '2.2 a 8.0 bpw em GPUs NVIDIA';
          githubUrl = 'https://github.com/turboderp/exllamav2';
          huggingFaceUrl = 'https://huggingface.co/models?search=exl2';
          break;
        case 'fp8':
          manufacturer = 'NVIDIA / DeepSeek';
          manufacturerCountry = 'EUA / China';
          license = 'Hardware Tensor Core';
          vramOrHardware = '8 bits sem desquantização na GPU';
          githubUrl = 'https://github.com/vllm-project/vllm';
          huggingFaceUrl = 'https://huggingface.co/models?search=fp8';
          officialUrl = 'https://developer.nvidia.com';
          break;
        case 'reasoning-models':
          manufacturer = 'DeepSeek / OpenAI';
          manufacturerCountry = 'China / EUA';
          license = 'MIT (R1) / API (o1)';
          vramOrHardware = 'Depende do modelo (1.5B a 671B)';
          githubUrl = 'https://github.com/deepseek-ai/DeepSeek-R1';
          huggingFaceUrl = 'https://huggingface.co/deepseek-ai/DeepSeek-R1';
          officialUrl = 'https://www.deepseek.com';
          ollamaCommand = 'ollama run deepseek-r1';
          break;
        case 'grpo':
          manufacturer = 'DeepSeek AI';
          manufacturerCountry = 'China';
          license = 'MIT (Algoritmo Aberto)';
          vramOrHardware = 'Elimina modelo crítico no RL';
          githubUrl = 'https://github.com/deepseek-ai/DeepSeek-R1';
          huggingFaceUrl = 'https://huggingface.co/deepseek-ai';
          officialUrl = 'https://api-docs.deepseek.com';
          break;
        case 'distillation':
          manufacturer = 'DeepSeek / Alibaba / Meta';
          manufacturerCountry = 'Global';
          license = 'Apache 2.0 / MIT';
          vramOrHardware = 'Roda de 8GB a 32GB de VRAM';
          githubUrl = 'https://github.com/deepseek-ai/DeepSeek-R1';
          huggingFaceUrl = 'https://huggingface.co/deepseek-ai/DeepSeek-R1-Distill-Qwen-32B';
          ollamaCommand = 'ollama run deepseek-r1:32b';
          break;
        case 'radix-attention':
          manufacturer = 'UC Berkeley / LMSYS (SGLang)';
          manufacturerCountry = 'EUA';
          license = 'Apache 2.0';
          vramOrHardware = 'Reaproveitamento de KV Cache em RAM/VRAM';
          githubUrl = 'https://github.com/sgl-project/sglang';
          officialUrl = 'https://sgl-project.github.io';
          break;
        case 'paged-attention':
          manufacturer = 'vLLM Team / UC Berkeley';
          manufacturerCountry = 'EUA';
          license = 'Apache 2.0';
          vramOrHardware = 'Elimina fragmentação de memória VRAM';
          githubUrl = 'https://github.com/vllm-project/vllm';
          officialUrl = 'https://docs.vllm.ai';
          break;
        case 'rope-yarn':
          manufacturer = 'EleutherAI / Nous Research';
          manufacturerCountry = 'Open Source';
          license = 'MIT';
          vramOrHardware = 'Contextos de 128k a 1M tokens';
          githubUrl = 'https://github.com/jquesnelle/yarn';
          huggingFaceUrl = 'https://huggingface.co/papers/2309.00071';
          break;
        case 'ttft':
          manufacturer = 'Métrica Padrão de Engenharia';
          vramOrHardware = 'Prefill Compute Bound';
          githubUrl = 'https://github.com/vllm-project/vllm';
          break;
        case 'memory-bandwidth':
          manufacturer = 'Fundamento Físico de Hardware';
          vramOrHardware = 'Decode Memory Bound';
          officialUrl = 'https://developer.nvidia.com';
          break;
      }

      return {
        id: t.id,
        name: t.term,
        acronym: t.acronym,
        itemType: 'term',
        category: t.category,
        definition: t.definition,
        detailedNotes: t.detailedExplanation,
        manufacturer,
        manufacturerCountry,
        license,
        vramOrHardware,
        optimalRunner: 'vLLM, SGLang, Ollama, llama.cpp',
        huggingFaceUrl,
        githubUrl,
        officialUrl,
        ollamaCommand,
        keyBenefits: t.keyBenefits,
        practicalExample: t.practicalExample
      };
    });

    return [...modelItems, ...termItems];
  }, []);

  // Filter items for the detailed table
  const filteredTableItems = useMemo(() => {
    return unifiedTableItems.filter((item) => {
      const matchesSearch = 
        item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (item.acronym && item.acronym.toLowerCase().includes(searchTerm.toLowerCase())) ||
        item.definition.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.manufacturer.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (item.ollamaCommand && item.ollamaCommand.toLowerCase().includes(searchTerm.toLowerCase())) ||
        item.license.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesType = selectedTypeFilter === 'all' || item.itemType === selectedTypeFilter;
      const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
      const matchesManufacturer = selectedManufacturer === 'all' || item.manufacturer.toLowerCase().includes(selectedManufacturer.toLowerCase());

      return matchesSearch && matchesType && matchesCategory && matchesManufacturer;
    });
  }, [unifiedTableItems, searchTerm, selectedTypeFilter, selectedCategory, selectedManufacturer]);

  // Filter glossary terms (grid mode)
  const filteredTerms = useMemo(() => {
    return LLM_GLOSSARY_TERMS.filter(item => {
      const matchesSearch = 
        item.term.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (item.acronym && item.acronym.toLowerCase().includes(searchTerm.toLowerCase())) ||
        item.definition.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.detailedExplanation.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.practicalExample.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesCat = selectedCategory === 'all' || item.category === selectedCategory;
      return matchesSearch && matchesCat;
    });
  }, [searchTerm, selectedCategory]);

  // Filter manufacturers
  const filteredManufacturers = useMemo(() => {
    return LLM_MANUFACTURERS.filter(m => {
      const matchesSearch = 
        m.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        m.shortName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        m.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        m.keyModelFamilies.some(k => k.toLowerCase().includes(searchTerm.toLowerCase())) ||
        m.notableInnovations.some(i => i.toLowerCase().includes(searchTerm.toLowerCase()));

      const matchesCat = selectedManufacturer === 'all' || m.category === selectedManufacturer || m.name.toLowerCase().includes(selectedManufacturer.toLowerCase());
      return matchesSearch && matchesCat;
    });
  }, [searchTerm, selectedManufacturer]);

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2200);
  };

  return (
    <div className="space-y-6">
      {/* Top Banner / Introduction */}
      <div className="bg-gradient-to-r from-zinc-950 via-zinc-900 to-zinc-950 p-6 rounded-3xl border border-zinc-800/80 shadow-2xl relative overflow-hidden">
        <div className="absolute right-0 top-0 w-96 h-full bg-emerald-500/5 blur-3xl pointer-events-none" />
        
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[10px] font-black uppercase tracking-widest">
              <Sparkles className="w-3.5 h-3.5" /> Glossário de Engenharia & Hub de Modelos 2026
            </div>
            <h2 className="text-2xl md:text-3xl font-black tracking-tight text-zinc-100">
              Tabela Técnica de <span className="text-emerald-400">LLMs, Fabricantes & Downloads</span>
            </h2>
            <p className="text-xs md:text-sm text-zinc-400 max-w-2xl leading-relaxed">
              Consulte termos avançados de arquitetura (MLA, MoE, GQA), formatos de quantização (GGUF, AWQ, FP8), perfis de fabricantes de ponta (DeepSeek, Meta, Alibaba Qwen, Mistral) e links de download direto.
            </p>
          </div>

          {/* Quick Metrics Badges */}
          <div className="flex flex-wrap md:flex-col gap-2 shrink-0">
            <div className="px-3.5 py-2 bg-zinc-900/90 rounded-2xl border border-zinc-800 flex items-center gap-3">
              <TableIcon className="w-4 h-4 text-emerald-400" />
              <div>
                <div className="text-[10px] uppercase font-bold text-zinc-500">Itens Catalogados</div>
                <div className="text-sm font-black text-zinc-200">{unifiedTableItems.length} entradas técnicas</div>
              </div>
            </div>
            <div className="px-3.5 py-2 bg-zinc-900/90 rounded-2xl border border-zinc-800 flex items-center gap-3">
              <Download className="w-4 h-4 text-blue-400" />
              <div>
                <div className="text-[10px] uppercase font-bold text-zinc-500">Downloads Diretos</div>
                <div className="text-sm font-black text-zinc-200">HuggingFace + Ollama</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Tabs Navigation Bar */}
      <div className="flex flex-col lg:flex-row items-center justify-between gap-4 bg-zinc-950 p-2.5 rounded-2xl border border-zinc-800 shadow-xl">
        <div className="flex p-1 bg-zinc-900/90 rounded-xl border border-zinc-800/80 w-full lg:w-auto overflow-x-auto no-scrollbar">
          <button
            onClick={() => { setActiveTab('table'); setSearchTerm(''); }}
            className={`flex-1 sm:flex-initial py-2 px-4 rounded-lg text-xs font-black transition-all flex items-center justify-center gap-2 whitespace-nowrap ${
              activeTab === 'table'
                ? 'bg-emerald-500 text-zinc-950 shadow-md shadow-emerald-500/20'
                : 'text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800/40'
            }`}
          >
            <TableIcon className="w-3.5 h-3.5" /> Tabela Detalhada & Downloads ({unifiedTableItems.length})
          </button>
          <button
            onClick={() => { setActiveTab('glossary'); setSearchTerm(''); }}
            className={`flex-1 sm:flex-initial py-2 px-4 rounded-lg text-xs font-black transition-all flex items-center justify-center gap-2 whitespace-nowrap ${
              activeTab === 'glossary'
                ? 'bg-emerald-500 text-zinc-950 shadow-md shadow-emerald-500/20'
                : 'text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800/40'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5" /> Conceitos & Cards ({LLM_GLOSSARY_TERMS.length})
          </button>
          <button
            onClick={() => { setActiveTab('manufacturers'); setSearchTerm(''); }}
            className={`flex-1 sm:flex-initial py-2 px-4 rounded-lg text-xs font-black transition-all flex items-center justify-center gap-2 whitespace-nowrap ${
              activeTab === 'manufacturers'
                ? 'bg-emerald-500 text-zinc-950 shadow-md shadow-emerald-500/20'
                : 'text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800/40'
            }`}
          >
            <Building2 className="w-3.5 h-3.5" /> Fabricantes & Hubs ({LLM_MANUFACTURERS.length})
          </button>
          <button
            onClick={() => { setActiveTab('matrix'); setSearchTerm(''); }}
            className={`flex-1 sm:flex-initial py-2 px-4 rounded-lg text-xs font-black transition-all flex items-center justify-center gap-2 whitespace-nowrap ${
              activeTab === 'matrix'
                ? 'bg-emerald-500 text-zinc-950 shadow-md shadow-emerald-500/20'
                : 'text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800/40'
            }`}
          >
            <Cpu className="w-3.5 h-3.5" /> Matriz de VRAM & Formatos
          </button>
        </div>

        {/* Global Search Input */}
        <div className="relative w-full lg:w-80">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-500 w-4 h-4" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder={
              activeTab === 'table'
                ? 'Filtrar termo, modelo, fabricante ou comando...'
                : activeTab === 'glossary'
                ? 'Buscar conceito (ex: MLA, MoE, GGUF)...'
                : activeTab === 'manufacturers'
                ? 'Buscar fabricante (ex: DeepSeek, Meta, Alibaba)...'
                : 'Filtrar especificações de formatos...'
            }
            className="w-full bg-zinc-900 border border-zinc-800 rounded-xl pl-10 pr-4 py-2 text-xs text-zinc-200 placeholder-zinc-500 focus:outline-none focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/30 transition-all"
          />
          {searchTerm && (
            <button 
              onClick={() => setSearchTerm('')} 
              className="absolute right-3 top-1/2 -translate-y-1/2 text-[10px] text-zinc-500 hover:text-zinc-300 font-mono"
            >
              LIMPAR
            </button>
          )}
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 1. TABELA DETALHADA (VISÃO TABULAR COM TERMOS, FABRICANTES E DOWNLOADS) */}
      {/* ========================================================================= */}
      {activeTab === 'table' && (
        <div className="space-y-4">
          {/* Quick Filters Header */}
          <div className="flex flex-wrap items-center justify-between gap-3 bg-zinc-950/90 p-4 rounded-2xl border border-zinc-800/80">
            {/* Type selector */}
            <div className="flex items-center gap-1.5 p-1 bg-zinc-900 rounded-xl border border-zinc-800">
              <button
                onClick={() => setSelectedTypeFilter('all')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  selectedTypeFilter === 'all'
                    ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40'
                    : 'text-zinc-400 hover:text-zinc-200'
                }`}
              >
                Todos ({unifiedTableItems.length})
              </button>
              <button
                onClick={() => setSelectedTypeFilter('model')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
                  selectedTypeFilter === 'model'
                    ? 'bg-blue-500/20 text-blue-400 border border-blue-500/40'
                    : 'text-zinc-400 hover:text-zinc-200'
                }`}
              >
                <Sparkles className="w-3 h-3" /> Modelos & Pesos ({LLM_MODELS_LIST.length})
              </button>
              <button
                onClick={() => setSelectedTypeFilter('term')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
                  selectedTypeFilter === 'term'
                    ? 'bg-purple-500/20 text-purple-400 border border-purple-500/40'
                    : 'text-zinc-400 hover:text-zinc-200'
                }`}
              >
                <BookOpen className="w-3 h-3" /> Termos & Arquiteturas ({LLM_GLOSSARY_TERMS.length})
              </button>
            </div>

            {/* Category Pills */}
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 max-w-full no-scrollbar">
              <span className="text-[10px] font-bold uppercase text-zinc-500 flex items-center gap-1 mr-1">
                <Filter className="w-3 h-3" /> Filtro:
              </span>
              {tableCategories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`whitespace-nowrap px-3 py-1 rounded-full text-[11px] font-semibold transition-all ${
                    selectedCategory === cat
                      ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 shadow-sm'
                      : 'bg-zinc-900/80 text-zinc-400 border border-zinc-800/80 hover:text-zinc-200 hover:border-zinc-700'
                  }`}
                >
                  {cat === 'all' ? 'Todas Categorias' : cat}
                </button>
              ))}
            </div>
          </div>

          {/* Table Container */}
          <div className="bg-zinc-950 rounded-2xl border border-zinc-800 shadow-2xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="bg-zinc-900/80 border-b border-zinc-800 text-zinc-400">
                    <th className="p-4 font-black uppercase tracking-wider text-[11px] min-w-[200px]">
                      Termo Técnico / Modelo
                    </th>
                    <th className="p-4 font-black uppercase tracking-wider text-[11px] min-w-[260px]">
                      Definição & Especificidade
                    </th>
                    <th className="p-4 font-black uppercase tracking-wider text-[11px] min-w-[150px]">
                      Fabricante / Licença
                    </th>
                    <th className="p-4 font-black uppercase tracking-wider text-[11px] min-w-[160px]">
                      Hardware & VRAM
                    </th>
                    <th className="p-4 font-black uppercase tracking-wider text-[11px] min-w-[220px]">
                      Download Direto & Execução
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-900 text-zinc-300">
                  {filteredTableItems.map((item) => {
                    const isExpanded = expandedRowId === item.id;
                    const isModel = item.itemType === 'model';

                    return (
                      <React.Fragment key={item.id}>
                        <tr 
                          className={`hover:bg-zinc-900/40 transition-colors group cursor-pointer ${
                            isExpanded ? 'bg-zinc-900/30' : ''
                          }`}
                          onClick={() => setExpandedRowId(isExpanded ? null : item.id)}
                        >
                          {/* Column 1: Term / Model */}
                          <td className="p-4 align-top">
                            <div className="space-y-1.5">
                              <div className="flex items-center gap-2">
                                <span className={`w-2 h-2 rounded-full shrink-0 ${isModel ? 'bg-blue-400' : 'bg-purple-400'}`} />
                                <span className="font-bold text-sm text-zinc-100 group-hover:text-emerald-400 transition-colors">
                                  {item.name}
                                </span>
                                {item.acronym && (
                                  <span className="px-1.5 py-0.5 rounded bg-emerald-500/10 text-emerald-400 font-mono text-[10px] font-black border border-emerald-500/20">
                                    {item.acronym}
                                  </span>
                                )}
                              </div>
                              <div className="flex flex-wrap items-center gap-1.5">
                                <span className="text-[10px] font-medium px-2 py-0.5 rounded bg-zinc-900 text-zinc-400 border border-zinc-800">
                                  {item.category}
                                </span>
                                <span className="text-[9px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded bg-zinc-900/60 text-zinc-500">
                                  {isModel ? 'Modelo / Pesos' : 'Conceito / Arquitetura'}
                                </span>
                              </div>
                            </div>
                          </td>

                          {/* Column 2: Definition & Specificity */}
                          <td className="p-4 align-top">
                            <div className="space-y-1">
                              <p className="text-zinc-300 leading-relaxed text-xs">
                                {item.definition}
                              </p>
                              {item.contextWindow && (
                                <div className="text-[11px] font-mono text-emerald-400/90 pt-0.5 flex items-center gap-1">
                                  <Sparkles className="w-3 h-3" /> Contexto: <strong>{item.contextWindow}</strong>
                                </div>
                              )}
                              <div className="pt-1 flex items-center gap-1 text-[10px] font-bold text-zinc-500 group-hover:text-emerald-400 transition-colors">
                                <Eye className="w-3 h-3" />
                                <span>{isExpanded ? 'Ocultar detalhes avançados' : 'Clique para expandir especificidades'}</span>
                              </div>
                            </div>
                          </td>

                          {/* Column 3: Manufacturer & License */}
                          <td className="p-4 align-top">
                            <div className="space-y-1">
                              <div className="font-bold text-zinc-200 flex items-center gap-1.5">
                                <Building2 className="w-3.5 h-3.5 text-zinc-500" />
                                <span>{item.manufacturer}</span>
                              </div>
                              {item.manufacturerCountry && (
                                <div className="text-[10px] text-zinc-500">
                                  {item.manufacturerCountry}
                                </div>
                              )}
                              <div className="pt-0.5">
                                <span className="inline-block px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-zinc-900 text-zinc-400 border border-zinc-800">
                                  {item.license}
                                </span>
                              </div>
                            </div>
                          </td>

                          {/* Column 4: Hardware & VRAM */}
                          <td className="p-4 align-top">
                            <div className="space-y-1.5">
                              <div className="text-xs font-mono font-bold text-amber-300/90 flex items-center gap-1.5">
                                <HardDrive className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                                <span>{item.vramOrHardware}</span>
                              </div>
                              {item.optimalRunner && (
                                <div className="text-[11px] text-zinc-400 flex items-center gap-1">
                                  <Cpu className="w-3 h-3 text-zinc-500 shrink-0" />
                                  <span className="text-zinc-500">Motor:</span>
                                  <span className="font-mono text-zinc-300">{item.optimalRunner}</span>
                                </div>
                              )}
                            </div>
                          </td>

                          {/* Column 5: Direct Download & Execution Links */}
                          <td className="p-4 align-top" onClick={(e) => e.stopPropagation()}>
                            <div className="space-y-2">
                              {/* Ollama 1-click command */}
                              {item.ollamaCommand && (
                                <div className="flex items-center gap-1.5 bg-zinc-900 p-1.5 rounded-xl border border-zinc-800">
                                  <Terminal className="w-3.5 h-3.5 text-emerald-400 shrink-0 ml-1" />
                                  <code className="text-[11px] font-mono text-emerald-300/90 truncate flex-1 select-all">
                                    {item.ollamaCommand}
                                  </code>
                                  <button
                                    onClick={() => handleCopy(item.ollamaCommand!, item.id)}
                                    className="p-1.5 rounded-lg bg-zinc-800 hover:bg-emerald-500 hover:text-zinc-950 text-zinc-300 transition-all shrink-0"
                                    title="Copiar comando de execução"
                                  >
                                    {copiedId === item.id ? (
                                      <Check className="w-3 h-3 text-emerald-400 group-hover:text-zinc-950" />
                                    ) : (
                                      <Copy className="w-3 h-3" />
                                    )}
                                  </button>
                                </div>
                              )}

                              {/* Hugging Face Hub direct link */}
                              <div className="flex flex-wrap items-center gap-1.5">
                                {item.huggingFaceUrl && (
                                  <a
                                    href={item.huggingFaceUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-zinc-200 hover:text-white border border-zinc-800 text-[11px] font-bold transition-all"
                                  >
                                    <span className="text-amber-400 text-xs">🤗</span>
                                    <span>Hugging Face</span>
                                    <ExternalLink className="w-3 h-3 text-zinc-500 ml-0.5" />
                                  </a>
                                )}

                                {item.githubUrl && (
                                  <a
                                    href={item.githubUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-zinc-300 hover:text-white border border-zinc-800 text-[11px] font-bold transition-all"
                                    title="Repositório GitHub"
                                  >
                                    <Github className="w-3 h-3" />
                                    <span>Código</span>
                                  </a>
                                )}

                                {item.officialUrl && (
                                  <a
                                    href={item.officialUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-zinc-400 hover:text-white border border-zinc-800 text-[11px] font-bold transition-all"
                                    title="Site ou Documentação Oficial"
                                  >
                                    <Globe className="w-3 h-3" />
                                    <span>Oficial</span>
                                  </a>
                                )}
                              </div>
                            </div>
                          </td>
                        </tr>

                        {/* Expanded In-Depth Details Row */}
                        {isExpanded && (
                          <tr className="bg-zinc-900/40 border-b border-zinc-800">
                            <td colSpan={5} className="p-5">
                              <motion.div
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: 'auto' }}
                                exit={{ opacity: 0, height: 0 }}
                                className="space-y-4 bg-zinc-950 p-5 rounded-2xl border border-zinc-800/80 shadow-inner"
                              >
                                <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 border-b border-zinc-900 pb-3">
                                  <div className="flex items-center gap-2">
                                    <Sparkles className="w-4 h-4 text-emerald-400" />
                                    <span className="font-bold text-sm text-zinc-200">
                                      Especificação Aprofundada & Arquitetura de {item.name}
                                    </span>
                                  </div>
                                  <div className="text-xs text-zinc-500 font-mono">
                                    Identificador Técnico: {item.id}
                                  </div>
                                </div>

                                {/* Deep Explanation */}
                                {item.detailedNotes && (
                                  <div className="space-y-1">
                                    <div className="text-[11px] font-bold text-zinc-400 uppercase tracking-wider">
                                      Funcionamento e Implementação:
                                    </div>
                                    <p className="text-xs text-zinc-300 leading-relaxed bg-zinc-900/60 p-3.5 rounded-xl border border-zinc-800/60">
                                      {item.detailedNotes}
                                    </p>
                                  </div>
                                )}

                                {/* Key Benefits or Specialties */}
                                {item.keyBenefits && item.keyBenefits.length > 0 && (
                                  <div className="space-y-1.5">
                                    <div className="text-[11px] font-bold text-zinc-400 uppercase tracking-wider">
                                      Destaques & Capacidades Principais:
                                    </div>
                                    <div className="flex flex-wrap gap-2">
                                      {item.keyBenefits.map((benefit, bIdx) => (
                                        <span 
                                          key={bIdx}
                                          className="px-2.5 py-1 rounded-lg bg-emerald-950/20 text-emerald-300 border border-emerald-900/30 text-xs font-medium flex items-center gap-1.5"
                                        >
                                          <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                                          {benefit}
                                        </span>
                                      ))}
                                    </div>
                                  </div>
                                )}

                                {/* Practical Application / Example */}
                                {item.practicalExample && (
                                  <div className="space-y-1">
                                    <div className="text-[11px] font-bold text-zinc-400 uppercase tracking-wider">
                                      Exemplo Prático & Comando de Inicialização:
                                    </div>
                                    <div className="text-xs font-mono text-emerald-300 bg-black/70 p-3 rounded-xl border border-zinc-800 flex items-center justify-between gap-3">
                                      <span className="truncate">{item.practicalExample}</span>
                                      <button
                                        onClick={() => handleCopy(item.practicalExample!, `ex-${item.id}`)}
                                        className="px-2.5 py-1 bg-zinc-800 hover:bg-zinc-700 text-zinc-300 rounded-lg text-xs font-sans font-bold shrink-0 transition-all"
                                      >
                                        {copiedId === `ex-${item.id}` ? 'Copiado!' : 'Copiar'}
                                      </button>
                                    </div>
                                  </div>
                                )}
                              </motion.div>
                            </td>
                          </tr>
                        )}
                      </React.Fragment>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {filteredTableItems.length === 0 && (
              <div className="p-16 text-center space-y-3">
                <Search className="w-8 h-8 text-zinc-600 mx-auto" />
                <p className="text-sm font-bold text-zinc-300">Nenhum termo ou modelo encontrado</p>
                <p className="text-xs text-zinc-500">
                  Tente ajustar os termos de busca ou selecione "Todos" nos filtros acima.
                </p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 2. CONCEITOS & CARDS TÉCNICOS (VISÃO GLOSSÁRIO VISUAL) */}
      {/* ========================================================================= */}
      {activeTab === 'glossary' && (
        <div className="space-y-6">
          {/* Category Pills */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
            {glossaryCategories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`whitespace-nowrap px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all ${
                  selectedCategory === cat
                    ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40'
                    : 'bg-zinc-900/60 text-zinc-400 border border-zinc-800 hover:text-zinc-200 hover:border-zinc-700'
                }`}
              >
                {cat === 'all' ? 'Todos os Conceitos' : cat}
              </button>
            ))}
          </div>

          {/* Terms Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {filteredTerms.map((term) => {
              const isExpanded = expandedTermId === term.id;
              return (
                <motion.div
                  key={term.id}
                  layout
                  className={`bg-zinc-950 rounded-2xl border transition-all duration-200 overflow-hidden ${
                    isExpanded 
                      ? 'border-emerald-500/40 ring-1 ring-emerald-500/20 shadow-xl shadow-emerald-950/20' 
                      : 'border-zinc-800/80 hover:border-zinc-700'
                  }`}
                >
                  <div
                    onClick={() => setExpandedTermId(isExpanded ? null : term.id)}
                    className="p-5 cursor-pointer flex items-start justify-between gap-4 select-none"
                  >
                    <div className="space-y-1.5 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        {term.acronym && (
                          <span className="px-2.5 py-0.5 rounded-md bg-emerald-500/10 text-emerald-400 font-mono text-xs font-black border border-emerald-500/20">
                            {term.acronym}
                          </span>
                        )}
                        <span className="text-[10px] font-semibold uppercase tracking-wider text-zinc-500 px-2 py-0.5 bg-zinc-900 rounded border border-zinc-800">
                          {term.category}
                        </span>
                      </div>
                      <h3 className="text-base font-bold text-zinc-100 group-hover:text-emerald-400 transition-colors">
                        {term.term}
                      </h3>
                      <p className="text-xs text-zinc-400 leading-relaxed line-clamp-2">
                        {term.definition}
                      </p>
                    </div>

                    <div className="pt-1 text-zinc-500">
                      <ChevronRight className={`w-5 h-5 transition-transform duration-200 ${isExpanded ? 'rotate-90 text-emerald-400' : ''}`} />
                    </div>
                  </div>

                  {/* Expanded Content */}
                  <AnimatePresence>
                    {isExpanded && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="px-5 pb-5 pt-0 border-t border-zinc-900/80 space-y-4"
                      >
                        {/* Deep Explanation */}
                        <div className="pt-4 space-y-1.5">
                          <div className="text-[11px] font-bold text-zinc-300 flex items-center gap-1.5">
                            <Sparkles className="w-3.5 h-3.5 text-emerald-400" /> Detalhes & Funcionamento Interno
                          </div>
                          <p className="text-xs text-zinc-400 leading-relaxed bg-zinc-900/40 p-3 rounded-xl border border-zinc-800/60">
                            {term.detailedExplanation}
                          </p>
                        </div>

                        {/* Key Benefits */}
                        {term.keyBenefits && term.keyBenefits.length > 0 && (
                          <div className="space-y-1.5">
                            <div className="text-[11px] font-bold text-zinc-300 flex items-center gap-1.5">
                              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> Principais Vantagens & Impacto
                            </div>
                            <ul className="space-y-1">
                              {term.keyBenefits.map((benefit, bIdx) => (
                                <li key={bIdx} className="text-xs text-zinc-300 flex items-start gap-2">
                                  <span className="text-emerald-500 mt-0.5">•</span>
                                  <span>{benefit}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}

                        {/* Practical Example */}
                        {term.practicalExample && (
                          <div className="space-y-1.5">
                            <div className="text-[11px] font-bold text-zinc-300 flex items-center gap-1.5">
                              <Terminal className="w-3.5 h-3.5 text-emerald-400" /> Exemplo Prático & Aplicação
                            </div>
                            <div className="text-xs text-emerald-300/90 font-mono bg-zinc-950 p-2.5 rounded-lg border border-emerald-900/30">
                              {term.practicalExample}
                            </div>
                          </div>
                        )}

                        {/* Related Terms */}
                        {term.relatedTerms && term.relatedTerms.length > 0 && (
                          <div className="pt-2 flex flex-wrap items-center gap-1.5">
                            <span className="text-[10px] uppercase font-bold text-zinc-500 mr-1">Relacionados:</span>
                            {term.relatedTerms.map((rel, rIdx) => (
                              <button
                                key={rIdx}
                                onClick={() => setSearchTerm(rel)}
                                className="px-2 py-0.5 rounded bg-zinc-900 hover:bg-zinc-800 text-[11px] font-medium text-zinc-400 hover:text-emerald-400 border border-zinc-800 transition-colors"
                              >
                                {rel}
                              </button>
                            ))}
                          </div>
                        )}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>

          {filteredTerms.length === 0 && (
            <div className="p-12 text-center bg-zinc-950 rounded-2xl border border-zinc-800 space-y-2">
              <BookOpen className="w-8 h-8 text-zinc-600 mx-auto" />
              <p className="text-sm font-semibold text-zinc-300">Nenhum termo encontrado</p>
              <p className="text-xs text-zinc-500">Tente buscar por outras palavras-chave ou selecione "Todos os Conceitos".</p>
            </div>
          )}
        </div>
      )}

      {/* ========================================================================= */}
      {/* 3. FABRICANTES & HUBS OFICIAIS */}
      {/* ========================================================================= */}
      {activeTab === 'manufacturers' && (
        <div className="space-y-6">
          {/* Category Filter */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
            {manufacturerCategories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedManufacturer(cat)}
                className={`whitespace-nowrap px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all ${
                  selectedManufacturer === cat
                    ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40'
                    : 'bg-zinc-900/60 text-zinc-400 border border-zinc-800 hover:text-zinc-200 hover:border-zinc-700'
                }`}
              >
                {cat === 'all' ? 'Todos os Fabricantes' : cat}
              </button>
            ))}
          </div>

          {/* Manufacturers Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {filteredManufacturers.map((m) => (
              <div 
                key={m.id}
                className="bg-zinc-950 rounded-2xl border border-zinc-800 p-6 space-y-5 hover:border-zinc-700 transition-all flex flex-col justify-between"
              >
                <div className="space-y-4">
                  {/* Card Header */}
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="text-lg font-black text-zinc-100">{m.name}</h3>
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-zinc-900 text-zinc-400 border border-zinc-800">
                          {m.country}
                        </span>
                      </div>
                      <span className={`inline-block mt-1 text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded ${
                        m.category === 'Open Source' 
                          ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30'
                          : m.category === 'Open Weights'
                          ? 'bg-blue-500/10 text-blue-400 border border-blue-500/30'
                          : m.category === 'Híbrido'
                          ? 'bg-amber-500/10 text-amber-400 border border-amber-500/30'
                          : 'bg-purple-500/10 text-purple-400 border border-purple-500/30'
                      }`}>
                        {m.category}
                      </span>
                    </div>
                  </div>

                  {/* Description & Philosophy */}
                  <p className="text-xs text-zinc-400 leading-relaxed">
                    {m.description}
                  </p>

                  <div className="p-3 bg-zinc-900/60 rounded-xl border border-zinc-800/80 space-y-1">
                    <div className="text-[10px] uppercase font-bold text-zinc-500 tracking-wider">
                      Filosofia de Licença & Distribuição:
                    </div>
                    <div className="text-xs font-medium text-zinc-300">
                      {m.distributionPhilosophy}
                    </div>
                  </div>

                  {/* Notable Innovations */}
                  <div className="space-y-1.5">
                    <div className="text-[11px] font-bold text-zinc-300 flex items-center gap-1.5">
                      <Zap className="w-3.5 h-3.5 text-emerald-400" /> Inovações & Tecnologias Pioneiras
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {m.notableInnovations.map((inno, iIdx) => (
                        <span
                          key={iIdx}
                          className="px-2.5 py-1 rounded-lg bg-zinc-900 text-[11px] font-medium text-zinc-300 border border-zinc-800"
                        >
                          {inno}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Key Model Families */}
                  <div className="space-y-1.5">
                    <div className="text-[11px] font-bold text-zinc-300 flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-emerald-400" /> Famílias de Modelos
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {m.keyModelFamilies.map((fam, fIdx) => (
                        <span
                          key={fIdx}
                          className="px-2.5 py-1 rounded-lg bg-emerald-950/30 text-[11px] font-mono font-medium text-emerald-300 border border-emerald-900/40"
                        >
                          {fam}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Recommended Engines */}
                  {m.recommendedDeployEngines && m.recommendedDeployEngines.length > 0 && (
                    <div className="space-y-1">
                      <div className="text-[10px] uppercase font-bold text-zinc-500 tracking-wider">
                        Motores de Execução Recomendados:
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {m.recommendedDeployEngines.map((eng, eIdx) => (
                          <button
                            key={eIdx}
                            onClick={() => onSelectModelRunner && onSelectModelRunner(eng)}
                            className="px-2 py-0.5 rounded bg-zinc-900 hover:bg-zinc-800 text-[11px] font-mono text-zinc-300 hover:text-emerald-400 border border-zinc-800 transition-colors"
                          >
                            {eng}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Direct Download & Official Links */}
                <div className="pt-4 border-t border-zinc-900 flex flex-wrap items-center gap-2">
                  {m.officialLinks.huggingFace && (
                    <a
                      href={m.officialLinks.huggingFace}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 min-w-[120px] py-2 px-3 bg-zinc-900 hover:bg-zinc-800 text-zinc-200 hover:text-white rounded-xl text-xs font-bold transition-all border border-zinc-800 flex items-center justify-center gap-1.5"
                    >
                      <span className="text-amber-400">🤗</span> HuggingFace
                    </a>
                  )}

                  {m.officialLinks.ollamaLibrary && (
                    <a
                      href={m.officialLinks.ollamaLibrary}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 min-w-[100px] py-2 px-3 bg-zinc-900 hover:bg-zinc-800 text-zinc-200 hover:text-white rounded-xl text-xs font-bold transition-all border border-zinc-800 flex items-center justify-center gap-1.5"
                    >
                      <Terminal className="w-3.5 h-3.5 text-emerald-400" /> Ollama
                    </a>
                  )}

                  {m.officialLinks.gitHub && (
                    <a
                      href={m.officialLinks.gitHub}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 bg-zinc-900 hover:bg-zinc-800 text-zinc-300 hover:text-white rounded-xl text-xs font-bold transition-all border border-zinc-800 flex items-center justify-center"
                      title="Repositório GitHub"
                    >
                      <Github className="w-4 h-4" />
                    </a>
                  )}

                  {m.officialLinks.website && (
                    <a
                      href={m.officialLinks.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 bg-zinc-900 hover:bg-zinc-800 text-zinc-300 hover:text-white rounded-xl text-xs font-bold transition-all border border-zinc-800 flex items-center justify-center"
                      title="Site Oficial"
                    >
                      <Globe className="w-4 h-4" />
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 4. GUIA DE FORMATOS & MATRIZ DE VRAM */}
      {/* ========================================================================= */}
      {activeTab === 'matrix' && (
        <div className="space-y-6">
          {/* Top Formula Banner */}
          <div className="bg-gradient-to-r from-emerald-950/40 via-zinc-950 to-zinc-950 p-6 rounded-2xl border border-emerald-500/30 space-y-3">
            <div className="flex items-center gap-2">
              <HardDrive className="w-5 h-5 text-emerald-400" />
              <h3 className="text-base font-bold text-zinc-100">Fórmula de Dimensionamento de VRAM</h3>
            </div>
            <p className="text-xs text-zinc-400 max-w-3xl leading-relaxed">
              O consumo de VRAM de um LLM durante a inferência é composto pelo <strong>peso do modelo</strong> + <strong>KV Cache do contexto</strong> + <strong>overhead de ativações do CUDA</strong>.
            </p>
            <div className="p-3 bg-black/60 rounded-xl border border-emerald-900/40 font-mono text-xs text-emerald-300 flex flex-col md:flex-row md:items-center justify-between gap-2">
              <span>VRAM (GB) ≈ (Parâmetros em Bilhões × Bytes_por_Peso × 1.15) + KV_Cache(Contexto)</span>
              <span className="text-zinc-500 text-[11px]">Ex: 70B em 4-bit (0.5B/peso) ≈ 40GB VRAM</span>
            </div>
          </div>

          {/* Formats Comparative Table */}
          <div className="bg-zinc-950 rounded-2xl border border-zinc-800 overflow-hidden">
            <div className="p-4 bg-zinc-900/60 border-b border-zinc-800 flex items-center justify-between">
              <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-300 flex items-center gap-2">
                <Layers className="w-4 h-4 text-emerald-400" /> Comparativo de Formatos de Quantização
              </h4>
              <span className="text-[11px] text-zinc-500">Otimizado para 2025/2026</span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-zinc-800 text-zinc-400 bg-zinc-900/30">
                    <th className="p-4 font-bold">Formato</th>
                    <th className="p-4 font-bold">Bits/Peso</th>
                    <th className="p-4 font-bold">Dispositivos Alvo</th>
                    <th className="p-4 font-bold">Motores Ideais</th>
                    <th className="p-4 font-bold">Vantagem Principal</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-900 text-zinc-300">
                  <tr className="hover:bg-zinc-900/30 transition-colors">
                    <td className="p-4 font-bold text-emerald-400 font-mono">GGUF (Q4_K_M)</td>
                    <td className="p-4 font-mono">4.5 bpw</td>
                    <td className="p-4">CPU + GPU Híbrido, Apple Silicon, Homelabs</td>
                    <td className="p-4 font-mono text-zinc-400">Ollama, KoboldCPP, llama.cpp</td>
                    <td className="p-4 text-zinc-400">Arquivo único, offloading inteligente entre RAM e VRAM.</td>
                  </tr>
                  <tr className="hover:bg-zinc-900/30 transition-colors">
                    <td className="p-4 font-bold text-emerald-400 font-mono">GGUF (Q8_0)</td>
                    <td className="p-4 font-mono">8.0 bpw</td>
                    <td className="p-4">Apple M2/M3/M4 Max/Ultra, CPUs com muita RAM</td>
                    <td className="p-4 font-mono text-zinc-400">llama.cpp, Ollama, LM Studio</td>
                    <td className="p-4 text-zinc-400">Perda de perplexidade quase nula comparado a 16-bit.</td>
                  </tr>
                  <tr className="hover:bg-zinc-900/30 transition-colors">
                    <td className="p-4 font-bold text-blue-400 font-mono">AWQ (4-bit)</td>
                    <td className="p-4 font-mono">4.0 bpw</td>
                    <td className="p-4">GPUs NVIDIA Dedicadas (RTX 3090, 4090, A100)</td>
                    <td className="p-4 font-mono text-zinc-400">vLLM, SGLang, TGI</td>
                    <td className="p-4 text-zinc-400">Máximo throughput para múltiplos usuários concorrentes.</td>
                  </tr>
                  <tr className="hover:bg-zinc-900/30 transition-colors">
                    <td className="p-4 font-bold text-purple-400 font-mono">EXL2</td>
                    <td className="p-4 font-mono">2.2 a 8.0 bpw</td>
                    <td className="p-4">GPUs NVIDIA dedicadas individuais</td>
                    <td className="p-4 font-mono text-zinc-400">ExLlamaV2, TabbyAPI</td>
                    <td className="p-4 text-zinc-400">Maior velocidade bruta de tokens/segundo do mercado.</td>
                  </tr>
                  <tr className="hover:bg-zinc-900/30 transition-colors">
                    <td className="p-4 font-bold text-amber-400 font-mono">FP8 (E4M3)</td>
                    <td className="p-4 font-mono">8.0 bits</td>
                    <td className="p-4">NVIDIA Ada Lovelace (RTX 40), Hopper (H100), Blackwell</td>
                    <td className="p-4 font-mono text-zinc-400">vLLM, SGLang, TensorRT-LLM</td>
                    <td className="p-4 text-zinc-400">Nativo em hardware sem desquantização na ALU.</td>
                  </tr>
                  <tr className="hover:bg-zinc-900/30 transition-colors">
                    <td className="p-4 font-bold text-zinc-400 font-mono">BF16 / FP16</td>
                    <td className="p-4 font-mono">16.0 bits</td>
                    <td className="p-4">Clusters de Data Center, Treinamento & Fine-Tuning</td>
                    <td className="p-4 font-mono text-zinc-400">PyTorch, vLLM, DeepSpeed</td>
                    <td className="p-4 text-zinc-400">Precisão de treinamento 100% original sem quantização.</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
