import { useState } from 'react';
import type { ComponentType } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  CheckCircle2,
  ClipboardCheck,
  Compass,
  Database,
  FileCheck2,
  Kanban,
  KeyRound,
  Lock,
  Rocket,
  ShieldCheck,
  Zap,
} from 'lucide-react';
import FadeUp from './ui/FadeUp';
import GlowCard from './ui/GlowCard';

interface PipelineStep {
  phase: string;
  title: string;
  description: string;
  deliverable: string;
  icon: ComponentType<{ size?: number; className?: string }>;
}

interface GuaranteeCard {
  title: string;
  description: string;
  badge: string;
  icon: ComponentType<{ size?: number; className?: string }>;
}

const PIPELINE_STEPS: PipelineStep[] = [
  {
    phase: '01',
    title: 'Discovery & Levantamento de Requisitos',
    description:
      'Mapeamento de processos atuais, entrevistas de alinhamento, definição de regras de negócio e User Stories.',
    deliverable: 'Escopo Técnico & Wireframe Validado',
    icon: Compass,
  },
  {
    phase: '02',
    title: 'Arquitetura & Modelagem',
    description:
      'Desenho do banco de dados, definição da stack ideal para escala, protocolos de segurança e integrações.',
    deliverable: 'Diagrama de Arquitetura & Banco de Dados',
    icon: Database,
  },
  {
    phase: '03',
    title: 'Desenvolvimento Ágil (Sprints)',
    description:
      'Execução em ciclos curtos (Sprints semanais/quinzenais) com entregas funcionais contínuas para acompanhamento real.',
    deliverable: 'Ambiente de Homologação Atualizado por Sprint',
    icon: Zap,
  },
  {
    phase: '04',
    title: 'Qualidade, Testes & Homologação',
    description:
      'Validação de fluxos críticos, testes de carga/segurança e refinamento junto aos usuários finais.',
    deliverable: 'Relatório de Validação & Sistema Aprovado',
    icon: ClipboardCheck,
  },
  {
    phase: '05',
    title: 'Deploy, Documentação & Handover',
    description:
      'Implantação em produção com containers/CI-CD, entrega de documentação técnica e treinamento operacional.',
    deliverable: 'Sistema em Produção + Documentação Completa',
    icon: Rocket,
  },
];

const GUARANTEES: GuaranteeCard[] = [
  {
    title: 'Metodologia Ágil & Transparência',
    description:
      'Acompanhamento em tempo real via quadro Kanban (Backlog, Em Execução, Concluído) sem caixas-pretas.',
    badge: 'Kanban Ao Vivo',
    icon: Kanban,
  },
  {
    title: 'Propriedade Intelectual do Cliente',
    description:
      'Entrega integral do código-fonte, modelagem de banco e acessos de infraestrutura ao final do projeto.',
    badge: '100% Seu Código',
    icon: KeyRound,
  },
  {
    title: 'Garantia Pós-Entrega',
    description:
      'Suporte corretivo dedicado após o lançamento para assegurar estabilidade total na operação real.',
    badge: 'SLA Dedicado',
    icon: ShieldCheck,
  },
  {
    title: 'Sigilo & Segurança de Dados',
    description:
      'Rigor técnico no tratamento de dados sensíveis e compromisso formal de confidencialidade (NDA).',
    badge: 'Proteção NDA',
    icon: Lock,
  },
];

export default function EngineeringPipeline() {
  const [activeStep, setActiveStep] = useState(0);
  const progressPercent = (activeStep / (PIPELINE_STEPS.length - 1)) * 100;

  return (
    <section id="engenharia" className="scroll-mt-32 pt-16 space-y-14">
      {/* Cabeçalho da Seção */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-2">
          <h2 className="text-2xl font-medium text-gn-highlight tracking-tight flex items-center gap-3">
            <FileCheck2 className="text-gn-highlight" size={28} />
            Processo de Engenharia & Garantias
          </h2>
          <p className="text-sm text-gn-accent font-light max-w-2xl">
            Pipeline estruturado do diagnóstico inicial à operação em produção, com entregas verificáveis e governança transparente em cada etapa.
          </p>
        </div>
        <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-gn-accent shrink-0">
          Pipeline de Entrega // 05 Fases
        </span>
      </div>

      {/* BLOCO A — PIPELINE DE EXECUÇÃO */}
      <div className="space-y-6">
        <div className="flex items-center justify-between gap-4">
          <h3 className="text-xs font-mono font-bold uppercase tracking-[0.25em] text-gn-accent">
            Bloco A // Pipeline de Execução
          </h3>
          <span className="hidden sm:inline text-[11px] font-mono text-gn-accent">
            Fase selecionada: <strong className="text-gn-highlight">{PIPELINE_STEPS[activeStep].phase}</strong> / 05
          </span>
        </div>

        <div className="relative">
          {/* Linha de Conexão Horizontal (Desktop) */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-6 left-[10%] right-[10%] h-[2px] bg-black/10 z-0"
          >
            <motion.div
              className="h-full bg-gn-highlight origin-left"
              initial={{ width: '0%' }}
              animate={{ width: `${progressPercent}%` }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            />
          </div>

          {/* Linha de Conexão Vertical (Mobile/Tablet) */}
          <div
            aria-hidden="true"
            className="lg:hidden absolute top-6 bottom-6 left-6 w-[2px] bg-black/10 z-0"
          >
            <motion.div
              className="w-full bg-gn-highlight origin-top"
              initial={{ height: '0%' }}
              whileInView={{ height: '100%' }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, ease: 'easeOut' }}
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-5 relative z-10">
            {PIPELINE_STEPS.map((step, index) => {
              const Icon = step.icon;
              const isActive = index === activeStep;
              const isCompleted = index <= activeStep;

              return (
                <FadeUp key={step.phase} delay={index * 0.06} className="h-full">
                  <div className="flex lg:flex-col items-start lg:items-center gap-4 h-full">
                    {/* Nó do Stepper */}
                    <button
                      type="button"
                      onClick={() => setActiveStep(index)}
                      onMouseEnter={() => setActiveStep(index)}
                      aria-label={`Etapa ${step.phase}: ${step.title}`}
                      className={`relative shrink-0 w-12 h-12 rounded-full border flex items-center justify-center font-mono text-xs font-black transition-all duration-300 ${
                        isActive
                          ? 'bg-gn-highlight text-gn-bg border-gn-highlight scale-110 shadow-lg shadow-black/15'
                          : isCompleted
                            ? 'bg-gn-accent text-gn-bg border-gn-accent'
                            : 'bg-gn-bg text-gn-highlight border-black/20 hover:border-gn-highlight'
                      }`}
                    >
                      {step.phase}
                      {isActive && (
                        <span className="absolute -inset-1 rounded-full border border-gn-highlight/40 animate-ping opacity-30" />
                      )}
                    </button>

                    {/* Card da Etapa */}
                    <GlowCard className="rounded-2xl w-full flex-1" glowColor="rgba(92, 78, 78, 0.16)">
                      <div
                        onClick={() => setActiveStep(index)}
                        onMouseEnter={() => setActiveStep(index)}
                        className={`group h-full p-5 rounded-2xl border backdrop-blur-md transition-all duration-300 flex flex-col justify-between gap-4 cursor-pointer hover:-translate-y-1 ${
                          isActive
                            ? 'bg-white/65 border-gn-highlight/40 shadow-xl shadow-gn-surface/15'
                            : 'bg-white/40 border-black/10 hover:border-gn-highlight/30 hover:bg-white/55'
                        }`}
                      >
                        <div className="space-y-3">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-gn-accent">
                              Etapa {step.phase}
                            </span>
                            <div
                              className={`p-1.5 rounded-lg border transition-colors ${
                                isActive
                                  ? 'bg-gn-highlight text-gn-bg border-gn-highlight'
                                  : 'bg-gn-surface/15 text-gn-highlight border-black/10'
                              }`}
                            >
                              <Icon size={15} />
                            </div>
                          </div>

                          <h4 className="text-sm font-bold text-gn-highlight leading-snug">
                            {step.title}
                          </h4>

                          <p className="text-xs text-gn-text/85 font-light leading-relaxed">
                            {step.description}
                          </p>
                        </div>

                        <div className="pt-3 border-t border-black/10 space-y-1">
                          <span className="text-[9px] font-mono uppercase tracking-widest text-gn-accent block">
                            Entregável da Etapa
                          </span>
                          <span className="inline-flex items-start gap-1.5 px-2.5 py-1.5 rounded-lg bg-gn-surface/15 border border-black/10 text-[10px] font-mono font-semibold text-gn-highlight leading-snug w-full">
                            <CheckCircle2 size={12} className="shrink-0 mt-0.5 text-gn-accent" />
                            <span>{step.deliverable}</span>
                          </span>
                        </div>
                      </div>
                    </GlowCard>
                  </div>
                </FadeUp>
              );
            })}
          </div>
        </div>
      </div>

      {/* BLOCO B — COMPROMISSOS & GARANTIAS */}
      <div className="space-y-6">
        <div className="flex items-center justify-between gap-4">
          <h3 className="text-xs font-mono font-bold uppercase tracking-[0.25em] text-gn-accent">
            Bloco B // Compromissos & Garantias
          </h3>
          <span className="text-[11px] font-mono text-gn-accent hidden sm:inline">
            Segurança jurídica e técnica
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {GUARANTEES.map((item, index) => {
            const Icon = item.icon;
            return (
              <FadeUp key={item.title} delay={index * 0.05}>
                <GlowCard className="rounded-2xl h-full" glowColor="rgba(92, 78, 78, 0.16)">
                  <div className="group h-full p-5 rounded-2xl border border-black/10 bg-white/40 backdrop-blur-md hover:-translate-y-1 hover:border-gn-highlight/40 hover:bg-white/60 hover:shadow-xl hover:shadow-gn-surface/15 transition-all duration-300 flex flex-col justify-between gap-4">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-2">
                        <div className="p-2.5 rounded-xl bg-gn-surface/15 border border-black/10 text-gn-highlight group-hover:bg-gn-highlight group-hover:text-gn-bg transition-colors duration-300">
                          <Icon size={18} />
                        </div>
                        <span className="text-[9px] font-mono font-bold uppercase tracking-widest px-2 py-0.5 rounded-full bg-gn-surface/15 border border-black/10 text-gn-highlight">
                          {item.badge}
                        </span>
                      </div>

                      <h4 className="text-sm font-bold text-gn-highlight leading-snug">
                        {item.title}
                      </h4>

                      <p className="text-xs text-gn-text/85 font-light leading-relaxed">
                        {item.description}
                      </p>
                    </div>

                    <div className="pt-2 border-t border-black/10 flex items-center gap-1.5 text-[10px] font-mono text-gn-accent group-hover:text-gn-highlight transition-colors">
                      <ShieldCheck size={13} />
                      <span>Garantia contratual</span>
                    </div>
                  </div>
                </GlowCard>
              </FadeUp>
            );
          })}
        </div>

        {/* CTA Discreto de Transição */}
        <div className="p-6 rounded-2xl border border-black/10 bg-white/40 backdrop-blur-md flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <p className="text-sm font-bold text-gn-highlight">
              Tem um gargalo operacional, sistema ou projeto de IA para tirar do papel?
            </p>
            <p className="text-xs text-gn-accent font-light">
              Começamos com um Discovery objetivo para mapear escopo, arquitetura e prazo real.
            </p>
          </div>
          <button
            type="button"
            onClick={() => document.getElementById('contato')?.scrollIntoView({ behavior: 'smooth' })}
            className="btn-gn-shimmer shrink-0 px-5 py-3 rounded-xl bg-gn-highlight text-gn-bg text-xs font-mono font-black uppercase tracking-wider hover:bg-gn-accent transition-all flex items-center gap-2"
          >
            <span>Agendar Discovery</span> <ArrowUpRight size={15} />
          </button>
        </div>
      </div>
    </section>
  );
}
