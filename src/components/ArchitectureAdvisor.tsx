import React, { useState, useMemo } from 'react';
import { DEV_STACKS, DevStack, MODERN_ALTERNATIVES } from '../devStackData';
import { Sparkles, ArrowRight, RefreshCw, Cpu, Server, Shield, Zap, Layers, Terminal, CheckCircle2, Award, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface Question {
  id: string;
  title: string;
  description: string;
  options: {
    value: string;
    label: string;
    desc: string;
    icon: string;
  }[];
}

const QUESTIONS: Question[] = [
  {
    id: 'projectType',
    title: 'Qual é o tipo do seu projeto?',
    description: 'Selecione a natureza da aplicação que você deseja construir.',
    options: [
      { value: 'web', label: 'Aplicação Web / SaaS', desc: 'SaaS moderno, portais dinâmicos ou ferramentas interativas.', icon: 'globe' },
      { value: 'enterprise', label: 'Sistema Corporativo / ERP', desc: 'Sistemas robustos de nível enterprise, portais financeiros ou ERPs.', icon: 'shield' },
      { value: 'realtime', label: 'Tempo Real / IoT', desc: 'Sistemas de chat, trackers em tempo real, colaboração ou IoT.', icon: 'zap' },
      { value: 'mobile', label: 'Aplicativo Mobile', desc: 'Apps nativos ou multiplataforma para Android e iOS.', icon: 'smartphone' },
      { value: 'desktop', label: 'Aplicativo Desktop', desc: 'Software desktop offline-first de alta performance.', icon: 'monitor' }
    ]
  },
  {
    id: 'teamProfile',
    title: 'Qual é o perfil e nível técnico do desenvolvedor?',
    description: 'Selecione o perfil que melhor representa a pessoa ou equipe que irá codificar.',
    options: [
      { value: 'easy', label: 'Iniciante / Desenvolvedor Solo', desc: 'Foco em simplicidade, rápida curva de aprendizado e desenvolvimento ágil.', icon: 'user' },
      { value: 'medium', label: 'Pleno / Equipe Ágil', desc: 'Foco em boas ferramentas de refatoração, ORM maduro e arquitetura modular.', icon: 'users' },
      { value: 'hard', label: 'Sênior / Enterprise', desc: 'Foco em controle total, tipagem estrita de compilador e alta manutenibilidade.', icon: 'award' }
    ]
  },
  {
    id: 'hostConstraint',
    title: 'Quais são as restrições de hardware do servidor host?',
    description: 'Selecione as especificações do ambiente onde o projeto será hospedado.',
    options: [
      { value: 'low', label: 'Low-End (Pi 4 / VPS de 2GB RAM)', desc: 'Recursos severamente limitados. Consumo de RAM e CPU deve ser mínimo.', icon: 'battery' },
      { value: 'mid', label: 'Mid-End (Pi 5 / VPS de 8GB RAM)', desc: 'Ambiente padrão de homelab ou VPS padrão com boa margem.', icon: 'cpu' },
      { value: 'high', label: 'Hi-End (Servidor Dedicado / Cloud Clustered)', desc: 'Sem limites práticos. Máxima escalabilidade e tolerância a falhas.', icon: 'server' }
    ]
  },
  {
    id: 'primaryGoal',
    title: 'Qual é o objetivo principal do projeto?',
    description: 'Selecione o fator competitivo principal que ditará as escolhas da stack.',
    options: [
      { value: 'delivery', label: 'Velocidade de Entrega', desc: 'Menor tempo para colocar no ar. Baterias inclusas e ferramentas automáticas.', icon: 'rocket' },
      { value: 'perf', label: 'Performance & Concorrência', desc: 'Latência sub-milissegundo, processamento massivo e baixo consumo.', icon: 'gauge' },
      { value: 'robust', label: 'Robustez & Segurança', desc: 'Forte conformidade de tipos, auditoria rigorosa e resiliência contra bugs.', icon: 'shield-check' }
    ]
  }
];

export const ArchitectureAdvisor: React.FC = () => {
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [currentStep, setCurrentStep] = useState(0);
  const [showResult, setShowResult] = useState(false);

  const handleOptionSelect = (questionId: string, value: string) => {
    setAnswers(prev => ({ ...prev, [questionId]: value }));
    if (currentStep < QUESTIONS.length - 1) {
      setCurrentStep(prev => prev + 1);
    } else {
      setShowResult(true);
    }
  };

  const handleReset = () => {
    setAnswers({});
    setCurrentStep(0);
    setShowResult(false);
  };

  const recommendations = useMemo(() => {
    if (!showResult) return [];

    const allStacks = [...DEV_STACKS, ...MODERN_ALTERNATIVES];
    const scored = allStacks.map(stack => {
      let score = 50; // Base score
      let matchReasons: string[] = [];

      // 1. Project Type mapping
      if (answers.projectType === 'web') {
        if (stack.category === 'JavaScript/TypeScript' || stack.category === 'Modern Web' || stack.category === 'Python') {
          score += 25;
          matchReasons.push('Perfeito para desenvolvimento web moderno e ágil');
        }
      } else if (answers.projectType === 'enterprise') {
        if (stack.category === 'Enterprise') {
          score += 30;
          matchReasons.push('Desenhado especificamente para padrões corporativos rigorosos');
        } else if (stack.id.includes('django') || stack.id.includes('nestjs')) {
          score += 15;
          matchReasons.push('Suporta arquiteturas modulares e ORMs avançados');
        }
      } else if (answers.projectType === 'realtime') {
        if (stack.id === 'phoenix-liveview' || stack.id === 'go-react') {
          score += 35;
          matchReasons.push('Líder em concorrência em tempo real e WebSockets nativos');
        } else if (stack.id === 'mern' || stack.id === 'fastapi-react') {
          score += 15;
          matchReasons.push('Bom suporte a conexões assíncronas e websockets');
        }
      } else if (answers.projectType === 'mobile') {
        if (stack.id === 'flutter') {
          score += 40;
          matchReasons.push('Stack mobile nativa cross-platform de altíssimo nível');
        }
      } else if (answers.projectType === 'desktop') {
        if (stack.id === 'tauri-react') {
          score += 40;
          matchReasons.push('Melhor stack para aplicações desktop seguras e leves');
        }
      }

      // 2. Team Profile / Difficulty mapping
      if (answers.teamProfile === 'easy') {
        if (stack.difficulty === 'Fácil') {
          score += 20;
          matchReasons.push('Curva de aprendizado rápida e extrema produtividade solo');
        } else if (stack.difficulty === 'Médio') {
          score += 5;
        } else {
          score -= 15; // High barriers for beginners
        }
      } else if (answers.teamProfile === 'medium') {
        if (stack.difficulty === 'Médio') {
          score += 20;
          matchReasons.push('Equilibra robustez com velocidade de desenvolvimento');
        } else if (stack.difficulty === 'Fácil') {
          score += 10;
        }
      } else if (answers.teamProfile === 'hard') {
        if (stack.difficulty === 'Difícil') {
          score += 25;
          matchReasons.push('Aproveita ao máximo o poder de compiladores e tipagem estrita');
        } else if (stack.difficulty === 'Médio') {
          score += 5;
        }
      }

      // 3. Host Constraint mapping
      if (answers.hostConstraint === 'low') {
        if (stack.id === 'rust-axum' || stack.id === 'go-react' || stack.id === 'django-htmx') {
          score += 30;
          matchReasons.push('Consumo de memória extremamente baixo, ideal para hardware minimalista');
        } else if (stack.id === 'sveltekit-supabase' || stack.id === 'tauri-react') {
          score += 20;
          matchReasons.push('Muito leve e sem overhead de servidores pesados');
        } else if (stack.id === 'springboot-angular') {
          score -= 25; // JVM is heavy
        }
      } else if (answers.hostConstraint === 'mid') {
        if (stack.difficulty !== 'Difícil' || stack.id !== 'springboot-angular') {
          score += 10;
        }
      }

      // 4. Primary Goal mapping
      if (answers.primaryGoal === 'delivery') {
        const speedStacks = ['nextjs-fullstack', 'laravel-vue', 'rails-hotwire', 'django-htmx', 'sveltekit-supabase'];
        if (speedStacks.includes(stack.id)) {
          score += 25;
          matchReasons.push('Focado em baterias inclusas e geração de código rápida');
        }
      } else if (answers.primaryGoal === 'perf') {
        const perfStacks = ['rust-axum', 'go-react', 'phoenix-liveview', 'fastapi-react'];
        if (perfStacks.includes(stack.id)) {
          score += 30;
          matchReasons.push('Latência extremamente baixa e concorrência impecável');
        }
      } else if (answers.primaryGoal === 'robust') {
        const robustStacks = ['springboot-angular', 'nestjs-react', 'rust-axum', 'aspnet-react'];
        if (robustStacks.includes(stack.id)) {
          score += 25;
          matchReasons.push('Excelente suporte a testes estáticos e segurança de tipos enterprise');
        }
      }

      return {
        stack,
        score: Math.min(100, Math.max(0, score)),
        reasons: matchReasons.slice(0, 3)
      };
    });

    return scored.sort((a, b) => b.score - a.score).slice(0, 3);
  }, [answers, showResult]);

  return (
    <div className="w-full space-y-12">
      {/* Intro Header */}
      <div className="bg-emerald-500/5 border border-emerald-500/10 p-6 rounded-2xl space-y-3">
        <div className="flex items-center gap-2 text-emerald-500 font-bold text-sm uppercase tracking-widest">
          <Sparkles className="w-4 h-4" /> Advisor de Arquitetura Interativo
        </div>
        <p className="text-zinc-400 text-sm leading-relaxed max-w-4xl">
          Descubra qual é a pilha tecnológica ideal para o seu projeto. Nosso algoritmo inteligente avalia a sua equipe, restrições de servidor e prioridades de negócio para gerar um relatório de compatibilidade com fluxograma arquitetural completo.
        </p>
      </div>

      <AnimatePresence mode="wait">
        {!showResult ? (
          <motion.div
            key="quiz"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            className="space-y-8"
          >
            {/* Step Indicators */}
            <div className="flex items-center justify-between bg-zinc-950 border border-zinc-850 p-4 rounded-xl">
              <span className="text-[10px] font-black uppercase tracking-widest text-zinc-500">
                Progresso: Passo {currentStep + 1} de {QUESTIONS.length}
              </span>
              <div className="flex gap-1.5">
                {QUESTIONS.map((_, i) => (
                  <div
                    key={i}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      i === currentStep ? 'w-8 bg-emerald-500' : i < currentStep ? 'w-3 bg-emerald-500/40' : 'w-3 bg-zinc-800'
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* Current Question */}
            <div className="space-y-6">
              <div className="space-y-1.5">
                <h3 className="text-2xl font-bold tracking-tight text-zinc-100">{QUESTIONS[currentStep].title}</h3>
                <p className="text-zinc-400 text-sm">{QUESTIONS[currentStep].description}</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {QUESTIONS[currentStep].options.map((opt) => (
                  <button
                    key={opt.value}
                    onClick={() => handleOptionSelect(QUESTIONS[currentStep].id, opt.value)}
                    className="flex flex-col text-left p-6 rounded-2xl bg-zinc-900 border border-zinc-800 hover:border-emerald-500/50 hover:bg-zinc-900/80 transition-all group space-y-4 relative overflow-hidden"
                  >
                    <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-500/5 blur-3xl -mr-12 -mt-12 opacity-0 group-hover:opacity-100 transition-opacity" />
                    
                    <div className="w-10 h-10 rounded-xl bg-zinc-800/80 border border-zinc-700/50 flex items-center justify-center shrink-0 group-hover:bg-emerald-500/10 group-hover:border-emerald-500/20 transition-all">
                      <span className="text-xl group-hover:scale-110 transition-transform">⚙️</span>
                    </div>

                    <div className="space-y-1 relative">
                      <div className="font-bold text-zinc-100 group-hover:text-emerald-400 transition-colors text-base leading-tight">
                        {opt.label}
                      </div>
                      <p className="text-zinc-500 text-xs leading-relaxed">
                        {opt.desc}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="result"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            className="space-y-12"
          >
            {/* Header Result */}
            <div className="flex items-center justify-between">
              <h3 className="text-2xl font-bold flex items-center gap-2">
                <Award className="w-6 h-6 text-emerald-500" /> Suas Pilhas Recomendadas
              </h3>
              <button
                onClick={handleReset}
                className="flex items-center gap-2 px-4 py-2 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 rounded-xl text-zinc-300 hover:text-zinc-100 text-xs font-bold transition-all"
              >
                <RefreshCw className="w-4 h-4" /> Refazer Questionário
              </button>
            </div>

            {/* List of Recommendations */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {recommendations.map((rec, idx) => {
                const isWinner = idx === 0;
                return (
                  <div
                    key={rec.stack.id}
                    className={`relative p-6 rounded-2xl bg-zinc-900 border transition-all overflow-hidden flex flex-col justify-between ${
                      isWinner ? 'border-emerald-500/50 shadow-emerald-950/20 shadow-2xl lg:col-span-1' : 'border-zinc-800'
                    }`}
                  >
                    {isWinner && (
                      <div className="absolute top-0 right-0 bg-emerald-500 text-zinc-950 text-[9px] font-black uppercase tracking-widest px-3 py-1 rounded-bl-xl flex items-center gap-1 shadow-lg">
                        <Check className="w-3 h-3 stroke-[3]" /> Melhor Match
                      </div>
                    )}

                    <div className="space-y-6 relative">
                      <div className="space-y-2">
                        <span className="text-[10px] font-black uppercase tracking-widest text-zinc-500 bg-zinc-800 px-2 py-0.5 rounded-md">
                          {rec.stack.category}
                        </span>
                        <h4 className="text-xl font-bold text-zinc-100 leading-tight">
                          {rec.stack.name}
                        </h4>
                        <div className="flex items-center gap-1 text-[11px] font-black text-emerald-500">
                          Match Score: {rec.score}%
                        </div>
                      </div>

                      {/* Score Bar */}
                      <div className="h-1 bg-zinc-800 rounded-full overflow-hidden">
                        <div className="h-full bg-emerald-500" style={{ width: `${rec.score}%` }} />
                      </div>

                      {/* Technologies summary */}
                      <div className="space-y-1">
                        <div className="text-[9px] font-black uppercase tracking-widest text-zinc-500">Tecnologias Core:</div>
                        <p className="text-zinc-300 text-xs leading-relaxed">{rec.stack.technologies}</p>
                      </div>

                      {/* Matching reasons */}
                      <div className="space-y-2">
                        <div className="text-[9px] font-black uppercase tracking-widest text-zinc-500">Por que esta stack se destaca:</div>
                        <ul className="space-y-1.5">
                          {rec.reasons.map((reason, rIdx) => (
                            <li key={rIdx} className="text-zinc-400 text-xs flex gap-2 items-start">
                              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                              <span>{reason}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="pt-6 mt-6 border-t border-zinc-800">
                      <div className="text-xs text-zinc-400 leading-relaxed italic">
                        "{rec.stack.examples}"
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Architecture Flowchart Visualizer for Top Recommended Stack */}
            {recommendations.length > 0 && (
              <div className="bg-zinc-950 border border-zinc-800 rounded-2xl p-8 space-y-8">
                <div className="space-y-1">
                  <h4 className="text-lg font-bold flex items-center gap-2 text-zinc-100">
                    <Layers className="w-5 h-5 text-emerald-500" /> Fluxograma Arquitetural Recomendado
                  </h4>
                  <p className="text-zinc-500 text-xs">
                    Representação estrutural da interação entre o Cliente, o Servidor Nginx, a API de Backend e o banco de dados para a stack <span className="text-emerald-500 font-bold">{recommendations[0].stack.name}</span>.
                  </p>
                </div>

                {/* CSS/HTML Grid Architecture diagram */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6 items-center bg-zinc-900/30 p-6 rounded-2xl border border-zinc-850 relative">
                  {/* Step 1: User Client */}
                  <div className="bg-zinc-900 border border-zinc-800 p-4 rounded-xl text-center space-y-2">
                    <div className="w-8 h-8 rounded-full bg-blue-500/10 flex items-center justify-center mx-auto">
                      <span className="text-xs">📱</span>
                    </div>
                    <div className="text-xs font-black uppercase tracking-widest text-zinc-500">Frontend / Client</div>
                    <div className="font-bold text-zinc-100 text-xs truncate">Navegador / React / Vue / App</div>
                  </div>

                  {/* Flow Arrow 1 */}
                  <div className="hidden md:flex flex-col items-center justify-center text-zinc-600">
                    <span className="text-[10px] font-mono tracking-tighter text-zinc-500">HTTPS Request</span>
                    <ArrowRight className="w-5 h-5 text-emerald-500" />
                  </div>

                  {/* Step 2: Ingress / Gateway */}
                  <div className="bg-zinc-900 border border-zinc-800 p-4 rounded-xl text-center space-y-2 relative">
                    <div className="w-8 h-8 rounded-full bg-emerald-500/10 flex items-center justify-center mx-auto">
                      <span className="text-xs">🛡️</span>
                    </div>
                    <div className="text-xs font-black uppercase tracking-widest text-zinc-500">Gateway / Reverse Proxy</div>
                    <div className="font-bold text-zinc-100 text-xs">Nginx / Traefik / Cloudflare</div>
                  </div>

                  {/* Flow Arrow 2 */}
                  <div className="hidden md:flex flex-col items-center justify-center text-zinc-600">
                    <span className="text-[10px] font-mono tracking-tighter text-zinc-500">Proxy Pass</span>
                    <ArrowRight className="w-5 h-5 text-emerald-500" />
                  </div>

                  {/* Step 3: Application Server */}
                  <div className="bg-zinc-900 border border-zinc-800 p-4 rounded-xl text-center space-y-2">
                    <div className="w-8 h-8 rounded-full bg-purple-500/10 flex items-center justify-center mx-auto">
                      <span className="text-xs">⚡</span>
                    </div>
                    <div className="text-xs font-black uppercase tracking-widest text-zinc-500">Application Server</div>
                    <div className="font-bold text-zinc-100 text-xs truncate">{recommendations[0].stack.name.split(' + ')[0]}</div>
                  </div>

                  {/* Flow Arrow 3 */}
                  <div className="hidden md:flex flex-col items-center justify-center text-zinc-600">
                    <span className="text-[10px] font-mono tracking-tighter text-zinc-500">Database Query</span>
                    <ArrowRight className="w-5 h-5 text-emerald-500" />
                  </div>

                  {/* Step 4: Storage / Database */}
                  <div className="bg-zinc-900 border border-zinc-800 p-4 rounded-xl text-center space-y-2">
                    <div className="w-8 h-8 rounded-full bg-yellow-500/10 flex items-center justify-center mx-auto">
                      <span className="text-xs">💾</span>
                    </div>
                    <div className="text-xs font-black uppercase tracking-widest text-zinc-500">Durable Database</div>
                    <div className="font-bold text-zinc-100 text-xs">PostgreSQL / SQLite / NoSQL</div>
                  </div>
                </div>

                {/* Additional Tips */}
                <div className="p-4 rounded-xl bg-zinc-900 border border-zinc-850 flex gap-3 items-start">
                  <div className="w-8 h-8 rounded-lg bg-emerald-500/10 flex items-center justify-center shrink-0">
                    <Terminal className="w-4 h-4 text-emerald-500" />
                  </div>
                  <div className="space-y-1 text-xs leading-relaxed text-zinc-400">
                    <div className="font-bold text-zinc-200">Próximos Passos de Deployment:</div>
                    Copie o guia de instalação passo a passo na guia <span className="text-emerald-400 font-bold">Pilhas Tecnológicas</span> para preparar o Docker, instalar dependências e testar seu primeiro Hello World na VPS ou Raspberry Pi local.
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
