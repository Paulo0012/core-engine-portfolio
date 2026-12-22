import { useState } from 'react';
import type { ComponentType } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertTriangle,
  ArrowRight,
  BarChart3,
  CheckCircle2,
  Clock,
  ShieldCheck,
  Sliders,
  Sparkles,
  TrendingUp,
} from 'lucide-react';
import BeamCard from './ui/BeamCard';
import FadeUp from './ui/FadeUp';

export interface DiagnosticPreset {
  revision: number;
  pillar: string;
  message: string;
}

interface BusinessImpactSectionProps {
  onSelectDiagnostic?: (preset: Omit<DiagnosticPreset, 'revision'>) => void;
}

interface ScenarioItem {
  id: string;
  code: string;
  title: string;
  hiddenCost: string;
  appliedEngineering: string;
  deliverable: string;
  pillarHint: string;
}

interface ImpactPillar {
  code: string;
  title: string;
  description: string;
  icon: ComponentType<{ size?: number; className?: string }>;
}

const SCENARIOS: ScenarioItem[] = [
  {
    id: 'manual',
    code: '01',
    title: 'Processos Manuais & Planilhas',
    hiddenCost:
      'Retrabalho diário preenchendo planilhas paralelas, risco alto de erro humano, dados desencontrados entre setores e perda de horas da equipe.',
    appliedEngineering:
      'Centralização em sistema web único, automação de rotinas repetitivas, regras de validação automáticas e histórico auditável.',
    deliverable: 'Plataforma Web Sob Medida + Scripts de Automação',
    pillarHint: 'Fullstack & APIs',
  },
  {
    id: 'slow',
    code: '02',
    title: 'Sistema Lento ou Travando',
    hiddenCost:
      'Lentidão em horários de pico, arquitetura acoplada difícil de manter, falhas de segurança e dependência de correções paliativas.',
    appliedEngineering:
      'Refatoração com APIs desacopladas, otimização de queries e índices no banco de dados, containers isolados e alta disponibilidade.',
    deliverable: 'Arquitetura Escalável + Esteira CI/CD',
    pillarHint: 'Fullstack & APIs',
  },
  {
    id: 'visibility',
    code: '03',
    title: 'Falta de Visibilidade & Dados',
    hiddenCost:
      'Decisões tomadas no "achismo", relatórios demorados para fechar o mês e ausência de indicadores claros de margem ou gargalos.',
    appliedEngineering:
      'Pipelines ETL/ELT automatizados, modelagem relacional limpa e painéis executivos com indicadores atualizados em tempo real.',
    deliverable: 'Data Warehouse + Dashboards Executivos',
    pillarHint: 'Machine Learning & Dados',
  },
  {
    id: 'saas',
    code: '04',
    title: 'Lançar Novo Produto / SaaS',
    hiddenCost:
      'Medo de investir em um projeto que atrasa, estoura o orçamento ou entrega um código descartável que não aguenta os primeiros clientes.',
    appliedEngineering:
      'Discovery técnico com protótipo validado, entregas semanais em Sprints transparentes, multi-tenancy e código proprietário documentado.',
    deliverable: 'MVP Pronto para Escala + 100% da Propriedade Intelectual',
    pillarHint: 'Fullstack & APIs',
  },
];

const IMPACT_PILLARS: ImpactPillar[] = [
  {
    code: '01',
    title: 'Escala Operacional sem Inchar a Equipe',
    description:
      'Sistemas sob medida e fluxos automatizados absorvem o aumento de demanda (mais clientes, pedidos e operações) sem exigir contratações proporcionais para tarefas repetitivas.',
    icon: TrendingUp,
  },
  {
    code: '02',
    title: 'Redução de Custos & Erro Humano',
    description:
      'Substituição de controles manuais e processos fragmentados por regras de negócio validadas pelo sistema, reduzindo perdas financeiras e retrabalho.',
    icon: Clock,
  },
  {
    code: '03',
    title: 'Decisões Guiadas por Dados Reais',
    description:
      'Estruturação de bancos de dados e painéis executivos que entregam visibilidade imediata sobre gargalos, produtividade e indicadores-chave da operação.',
    icon: BarChart3,
  },
  {
    code: '04',
    title: 'Ativo Proprietário & Vantagem Competitiva',
    description:
      'Diferente de ferramentas genéricas engessadas, um software construído sob medida se adapta ao seu modelo de negócio e aumenta o valor patrimonial da empresa.',
    icon: ShieldCheck,
  },
];

export default function BusinessImpactSection({
  onSelectDiagnostic,
}: BusinessImpactSectionProps) {
  const [selectedScenarioId, setSelectedScenarioId] = useState<string>(SCENARIOS[0].id);
  const [hoursPerWeek, setHoursPerWeek] = useState<number>(15);
  const [peopleCount, setPeopleCount] = useState<number>(3);

  const activeScenario =
    SCENARIOS.find((item) => item.id === selectedScenarioId) || SCENARIOS[0];

  const recoveredHoursPerYear = Math.round(hoursPerWeek * peopleCount * 52 * 0.75);
  const weeklyLoad = hoursPerWeek * peopleCount;
  const scaleFactor =
    weeklyLoad >= 60 ? 'Até 3x' : weeklyLoad >= 25 ? 'Até 2,5x' : 'Até 2x';

  const handleCarryToDiagnostic = () => {
    const message = `Cenário atual: ${activeScenario.title}. Estimativa atual de ${hoursPerWeek}h/semana com ${peopleCount} ${
      peopleCount === 1 ? 'pessoa' : 'pessoas'
    } (~${recoveredHoursPerYear.toLocaleString('pt-BR')}h/ano recuperáveis). Quero avaliar uma solução de engenharia.`;

    onSelectDiagnostic?.({
      pillar: activeScenario.pillarHint,
      message,
    });

    document.getElementById('contato')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="impacto" className="scroll-mt-24 pt-9 md:pt-11 space-y-9">
      {/* 1. CABEÇALHO & MANIFESTO CENTRAL */}
      <div className="max-w-3xl space-y-4">
        <span className="inline-flex items-center px-3.5 py-1.5 rounded-full bg-white/80 backdrop-blur-md border border-black/10 text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-slate-900 shadow-xs">
          IMPACTO NO NEGÓCIO // PROPOSTA DE VALOR
        </span>
        <div className="rounded-2xl p-4 sm:p-5 bg-white/80 backdrop-blur-md border border-black/10 shadow-sm space-y-3">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-900 tracking-tight leading-tight">
            Não entrego apenas código — entrego valor real para o crescimento do seu negócio.
          </h2>
          <p className="text-sm sm:text-base text-slate-700 font-normal leading-relaxed">
            Software não é custo operacional; quando projetado com rigor de engenharia, torna-se o principal ativo para escalar sua operação, reduzir falhas manuais e transformar dados em lucro.
          </p>
        </div>
      </div>

      {/* 2. MÓDULO INTERATIVO A — SELETOR DE GARGALO */}
      <div className="space-y-6">
        <div className="space-y-3">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <h3 className="text-xs font-mono font-bold uppercase tracking-[0.22em] text-gn-highlight">
              Qual é o cenário atual da sua operação?
            </h3>
            <span className="text-[11px] font-mono text-gn-accent">
              Selecione um gargalo para comparar
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {SCENARIOS.map((scenario) => {
              const isSelected = scenario.id === activeScenario.id;
              return (
                <button
                  key={scenario.id}
                  type="button"
                  onClick={() => setSelectedScenarioId(scenario.id)}
                  className={`px-4 py-3 rounded-xl border text-left font-mono transition-all duration-200 flex items-center gap-2.5 ${
                    isSelected
                      ? 'bg-gn-highlight text-gn-bg border-gn-highlight shadow-md -translate-y-0.5'
                      : 'bg-white/60 backdrop-blur-md text-gn-highlight border-black/10 hover:bg-white/80 hover:border-gn-highlight/30'
                  }`}
                >
                  <span
                    className={`text-[10px] font-black px-2 py-0.5 rounded ${
                      isSelected ? 'bg-white/15 text-gn-bg' : 'bg-gn-surface/20 text-gn-accent'
                    }`}
                  >
                    {scenario.code}
                  </span>
                  <span className="text-xs font-bold leading-snug">{scenario.title}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Comparativo Dinâmico */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeScenario.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
            className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch"
          >
            {/* Situação Atual / Custo Oculto */}
            <div className="h-full p-6 sm:p-8 rounded-2xl border border-black/10 bg-white/70 backdrop-blur-md flex flex-col justify-between gap-5 shadow-sm">
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-[10px] font-mono font-bold uppercase tracking-widest text-gn-accent">
                    <AlertTriangle size={14} /> Situação Atual // Custo Oculto
                  </span>
                  <span className="text-[10px] font-mono uppercase px-2.5 py-0.5 rounded-full border border-black/10 bg-gn-bg/70 text-gn-accent">
                    Sem Engenharia
                  </span>
                </div>
                <h4 className="text-lg font-bold text-gn-highlight">
                  {activeScenario.title}
                </h4>
                <p className="text-sm text-gn-text/85 font-normal leading-relaxed">
                  {activeScenario.hiddenCost}
                </p>
              </div>

              <div className="pt-4 border-t border-black/10 text-[11px] font-mono text-gn-accent">
                Impacto: gargalo recorrente e perda de previsibilidade.
              </div>
            </div>

            {/* Engenharia Aplicada / Valor Real */}
            <BeamCard variant="ambient" active radius="2xl" className="h-full">
              <div className="h-full p-6 sm:p-8 flex flex-col justify-between gap-5">
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-[10px] font-mono font-bold uppercase tracking-widest text-gn-highlight">
                      <CheckCircle2 size={14} /> Engenharia Aplicada // Valor Real
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-gn-highlight text-gn-bg text-[10px] font-mono font-bold uppercase tracking-wider">
                      Solução Estruturada
                    </span>
                  </div>
                  <h4 className="text-lg font-black text-gn-highlight">
                    Como resolvemos na prática
                  </h4>
                  <p className="text-sm text-gn-highlight/90 font-normal leading-relaxed">
                    {activeScenario.appliedEngineering}
                  </p>
                </div>

                <div className="pt-4 border-t border-black/10 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-gn-accent font-bold">
                    Entregável Principal
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/70 border border-black/10 text-xs font-mono font-bold text-gn-highlight">
                    <Sparkles size={13} className="text-gn-accent shrink-0" />
                    <span>{activeScenario.deliverable}</span>
                  </span>
                </div>
              </div>
            </BeamCard>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* 3. MÓDULO INTERATIVO B — SIMULADOR DE IMPACTO OPERACIONAL (ROI) */}
      <FadeUp delay={0.05}>
        <BeamCard variant="hover" radius="2xl">
          <div className="p-6 sm:p-8 bg-white/55 backdrop-blur-md space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-black/10 pb-4">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-gn-highlight text-gn-bg">
                  <Sliders size={18} />
                </div>
                <div>
                  <h3 className="text-base sm:text-lg font-black text-gn-highlight">
                    Simulador de Impacto Operacional
                  </h3>
                  <p className="text-xs text-gn-accent font-mono">
                    Ajuste os controles para estimar o ganho anual na sua operação
                  </p>
                </div>
              </div>

              <span className="self-start sm:self-auto px-3 py-1 rounded-full bg-white/70 border border-black/10 text-[10px] font-mono font-bold uppercase tracking-wider text-gn-highlight">
                Cenário: {activeScenario.code}
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              {/* Sliders */}
              <div className="lg:col-span-5 space-y-6">
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <label
                      htmlFor="roi-hours-slider"
                      className="text-xs font-bold text-gn-highlight"
                    >
                      Horas gastas por semana com tarefas manuais / planilhas:
                    </label>
                    <span className="px-2.5 py-1 rounded-lg bg-gn-highlight text-gn-bg text-xs font-mono font-black shrink-0">
                      {hoursPerWeek}h/sem
                    </span>
                  </div>
                  <input
                    id="roi-hours-slider"
                    type="range"
                    min={2}
                    max={40}
                    step={1}
                    value={hoursPerWeek}
                    onChange={(e) => setHoursPerWeek(Number(e.target.value))}
                    className="w-full h-2 rounded-lg appearance-none cursor-pointer bg-black/15 accent-[#000000]"
                  />
                  <div className="flex justify-between text-[10px] font-mono text-gn-accent">
                    <span>2h</span>
                    <span>20h</span>
                    <span>40h</span>
                  </div>
                </div>

                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <label
                      htmlFor="roi-people-slider"
                      className="text-xs font-bold text-gn-highlight"
                    >
                      Pessoas envolvidas nesses processos:
                    </label>
                    <span className="px-2.5 py-1 rounded-lg bg-gn-highlight text-gn-bg text-xs font-mono font-black shrink-0">
                      {peopleCount} {peopleCount === 1 ? 'pessoa' : 'pessoas'}
                    </span>
                  </div>
                  <input
                    id="roi-people-slider"
                    type="range"
                    min={1}
                    max={15}
                    step={1}
                    value={peopleCount}
                    onChange={(e) => setPeopleCount(Number(e.target.value))}
                    className="w-full h-2 rounded-lg appearance-none cursor-pointer bg-black/15 accent-[#000000]"
                  />
                  <div className="flex justify-between text-[10px] font-mono text-gn-accent">
                    <span>1 pessoa</span>
                    <span>8 pessoas</span>
                    <span>15 pessoas</span>
                  </div>
                </div>
              </div>

              {/* Resultados Calculados + CTA */}
              <div className="lg:col-span-7 space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="p-4 rounded-xl border border-black/10 bg-white/75 space-y-1.5">
                    <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-gn-accent block">
                      Horas Recuperadas / Ano
                    </span>
                    <p className="text-2xl sm:text-3xl font-black text-gn-highlight font-mono tracking-tight">
                      {recoveredHoursPerYear.toLocaleString('pt-BR')}h
                    </p>
                    <p className="text-[10px] text-gn-text/75 leading-snug">
                      Estimativa baseada na automação de fluxos repetitivos
                    </p>
                  </div>

                  <div className="p-4 rounded-xl border border-black/10 bg-white/75 space-y-1.5">
                    <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-gn-accent block">
                      Capacidade de Escala
                    </span>
                    <p className="text-2xl sm:text-3xl font-black text-gn-highlight font-mono tracking-tight">
                      {scaleFactor}
                    </p>
                    <p className="text-[10px] text-gn-text/75 leading-snug">
                      mais volume operacional sem ampliar a equipe administrativa
                    </p>
                  </div>

                  <div className="p-4 rounded-xl border border-black/10 bg-white/75 space-y-1.5 flex flex-col justify-between">
                    <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-gn-accent block">
                      Redução de Retrabalho
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-gn-surface/15 border border-black/10 text-[11px] font-mono font-bold text-gn-highlight leading-snug">
                      <CheckCircle2 size={13} className="shrink-0" />
                      <span>Validação automatizada na origem dos dados</span>
                    </span>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1">
                  <p className="text-xs text-gn-highlight/80 font-light">
                    Leve este diagnóstico pré-preenchido direto para analisarmos sua arquitetura.
                  </p>
                  <button
                    type="button"
                    onClick={handleCarryToDiagnostic}
                    className="btn-gn-shimmer shrink-0 px-6 py-3.5 rounded-xl bg-gn-highlight text-gn-bg text-xs font-mono font-black uppercase tracking-wider hover:bg-gn-accent transition-all flex items-center justify-center gap-2"
                  >
                    <span>Levar este cenário para diagnóstico</span>
                    <ArrowRight size={15} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </BeamCard>
      </FadeUp>

      {/* 4. OS 4 PILARES DE IMPACTO NO CRESCIMENTO */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {IMPACT_PILLARS.map((pillar, index) => {
          const Icon = pillar.icon;
          return (
            <FadeUp key={pillar.code} delay={index * 0.05} className="h-full">
              <BeamCard variant="hover" radius="2xl" className="h-full">
                <article className="group h-full p-5 hover:bg-white/30 transition-colors duration-300 flex flex-col justify-between gap-4">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <div className="p-2.5 rounded-xl bg-gn-surface/15 border border-black/10 text-gn-highlight group-hover:bg-gn-highlight group-hover:text-gn-bg transition-colors duration-300">
                        <Icon size={18} />
                      </div>
                      <span className="text-[10px] font-mono font-bold text-gn-accent tracking-widest">
                        /{pillar.code}
                      </span>
                    </div>

                    <h3 className="text-sm font-bold text-gn-highlight leading-snug">
                      {pillar.title}
                    </h3>

                    <p className="text-xs text-gn-text/85 font-normal leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>
                </article>
              </BeamCard>
            </FadeUp>
          );
        })}
      </div>
    </section>
  );
}
