import { useEffect, useRef, useState } from 'react';
import type { ComponentType } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  Check,
  CheckCircle2,
  ChevronDown,
  ClipboardCheck,
  Compass,
  Database,
  FileCheck2,
  GitBranch,
  Kanban,
  KeyRound,
  Lock,
  Pause,
  Play,
  Rocket,
  Server,
  ShieldCheck,
  Zap,
} from 'lucide-react';
import FadeUp from './ui/FadeUp';
import BeamCard from './ui/BeamCard';

interface ArtifactPreviewColumn {
  label: string;
  detail: string;
  status: string;
}

interface PipelineStep {
  phase: string;
  shortName: string;
  title: string;
  description: string;
  deliverable: string;
  artifactTitle: string;
  artifactSubtitle: string;
  artifactItems: ArtifactPreviewColumn[];
  artifactFooter: string;
  icon: ComponentType<{ size?: number; className?: string }>;
}

interface GuaranteeCard {
  id: string;
  title: string;
  description: string;
  badge: string;
  clauseTitle: string;
  clauseDetail: string;
  icon: ComponentType<{ size?: number; className?: string }>;
}

const AUTO_PLAY_INTERVAL_MS = 3500;

const PIPELINE_STEPS: PipelineStep[] = [
  {
    phase: '01',
    shortName: 'Discovery',
    title: 'Discovery & Levantamento de Requisitos',
    description:
      'Mapeamento de processos atuais, entrevistas de alinhamento, definição de regras de negócio e User Stories.',
    deliverable: 'Escopo Técnico & Wireframe Validado',
    artifactTitle: 'Escopo & User Stories',
    artifactSubtitle: 'Documento funcional + Fluxo de telas aprovado antes da primeira linha de código',
    artifactItems: [
      {
        label: 'Requisitos Mapeados',
        detail: 'Levantamento de gargalos, perfis de acesso e critérios de aceite objetivos.',
        status: 'VALIDADO',
      },
      {
        label: 'Regras de Negócio',
        detail: 'Matriz de exceções, validações críticas e integrações necessárias.',
        status: 'SPEC OK',
      },
      {
        label: 'Protótipo Validado',
        detail: 'Wireframe navegável para alinhamento visual e de fluxo operacional.',
        status: 'APROVADO',
      },
    ],
    artifactFooter: 'ARTEFATO // CADERNO DE ESPECIFICAÇÃO + BACKLOG INICIAL',
    icon: Compass,
  },
  {
    phase: '02',
    shortName: 'Arquitetura',
    title: 'Arquitetura & Modelagem',
    description:
      'Desenho do banco de dados, definição da stack ideal para escala, protocolos de segurança e integrações.',
    deliverable: 'Diagrama de Arquitetura & Banco de Dados',
    artifactTitle: 'Arquitetura & ERD',
    artifactSubtitle: 'Estrutura desacoplada pronta para crescer sem retrabalho estrutural',
    artifactItems: [
      {
        label: 'Modelagem Relacional',
        detail: 'Entidades normalizadas (MER/DER), chaves de integridade e índices SQL.',
        status: '3FN / ERD',
      },
      {
        label: 'Definição de APIs',
        detail: 'Contratos REST tipados, autenticação JWT/RBAC e filas assíncronas.',
        status: 'OPENAPI',
      },
      {
        label: 'Camadas de Segurança',
        detail: 'Isolamento de credenciais, validação de entrada e auditoria de rotas.',
        status: 'BLINDADO',
      },
    ],
    artifactFooter: 'ARTEFATO // DIAGRAMA ERD + BLUEPRINT DE INFRAESTRUTURA',
    icon: Database,
  },
  {
    phase: '03',
    shortName: 'Sprints Ágeis',
    title: 'Desenvolvimento Ágil (Sprints)',
    description:
      'Execução em ciclos curtos (Sprints semanais/quinzenais) com entregas funcionais contínuas para acompanhamento real.',
    deliverable: 'Ambiente de Homologação Atualizado por Sprint',
    artifactTitle: 'Sprint Kanban & Homologação',
    artifactSubtitle: 'Evolução incremental visível toda semana em link de testes dedicado',
    artifactItems: [
      {
        label: 'Tarefas em Execução',
        detail: 'Backlog priorizado em quadro Kanban com progresso rastreável.',
        status: 'SPRINT ATIVA',
      },
      {
        label: 'Link de Preview Semanal',
        detail: 'Build publicado em homologação para testes reais com dados controlados.',
        status: 'STAGING LIVE',
      },
      {
        label: 'Feedback Contínuo',
        detail: 'Ajustes rápidos antes de avançar para a próxima frente do sistema.',
        status: 'ALINHADO',
      },
    ],
    artifactFooter: 'ARTEFATO // AMBIENTE DE HOMOLOGAÇÃO + INCREMENTO TESTÁVEL',
    icon: Zap,
  },
  {
    phase: '04',
    shortName: 'Qualidade & Testes',
    title: 'Qualidade, Testes & Homologação',
    description:
      'Validação de fluxos críticos, testes de carga/segurança e refinamento junto aos usuários finais.',
    deliverable: 'Relatório de Validação & Sistema Aprovado',
    artifactTitle: 'Homologação & QA',
    artifactSubtitle: 'Verificação sistemática antes da virada para operação em produção',
    artifactItems: [
      {
        label: 'Testes de Fluxo Crítico',
        detail: 'Cobertura automatizada de endpoints, formulários, uploads e permissões.',
        status: '100% PASS',
      },
      {
        label: 'Validação de Carga',
        detail: 'Avaliação de tempo de resposta, consultas SQL e resiliência sob uso.',
        status: 'ESTÁVEL',
      },
      {
        label: 'Aprovação Final',
        detail: 'Checklist assinado junto aos stakeholders liberando a subida oficial.',
        status: 'RELEASE OK',
      },
    ],
    artifactFooter: 'ARTEFATO // RELATÓRIO DE QA + CHECKLIST DE ACEITE FINAL',
    icon: ClipboardCheck,
  },
  {
    phase: '05',
    shortName: 'Deploy & Handover',
    title: 'Deploy, Documentação & Handover',
    description:
      'Implantação em produção com containers/CI-CD, entrega de documentação técnica e treinamento operacional.',
    deliverable: 'Sistema em Produção + Documentação Completa',
    artifactTitle: 'Produção & Handover',
    artifactSubtitle: 'Sistema no ar com autonomia operacional completa para a sua equipe',
    artifactItems: [
      {
        label: 'Deploy Containerizado Ativo',
        detail: 'Esteira CI/CD configurada, variáveis seguras e rotina de backup ativo.',
        status: 'ONLINE',
      },
      {
        label: 'Documentação Técnica',
        detail: 'Guias de arquitetura, deploy, manutenção e manual prático de operação.',
        status: 'ENTREGUE',
      },
      {
        label: 'Repositório Transferido',
        detail: 'Código-fonte integral e acessos administrativos sob posse do cliente.',
        status: '100% SEU',
      },
    ],
    artifactFooter: 'ARTEFATO // AMBIENTE PRODUTIVO + REPOSITÓRIO & MANUAL',
    icon: Rocket,
  },
];

const GUARANTEES: GuaranteeCard[] = [
  {
    id: 'agile',
    title: 'Metodologia Ágil & Transparência',
    description:
      'Acompanhamento em tempo real via quadro Kanban (Backlog, Em Execução, Concluído) sem caixas-pretas.',
    badge: 'Kanban Ao Vivo',
    clauseTitle: 'Cláusula Prática de Proteção',
    clauseDetail:
      'Acesso contínuo ao quadro de entregas, histórico de commits e ambiente de homologação semanal para validar cada evolução.',
    icon: Kanban,
  },
  {
    id: 'ip',
    title: 'Propriedade Intelectual do Cliente',
    description:
      'Entrega integral do código-fonte, modelagem de banco e acessos de infraestrutura ao final do projeto.',
    badge: '100% Seu Código',
    clauseTitle: 'Cláusula Prática de Proteção',
    clauseDetail:
      'Transferência integral de código-fonte, credenciais, domínio e banco de dados ao encerramento, sem lock-in proprietário.',
    icon: KeyRound,
  },
  {
    id: 'warranty',
    title: 'Garantia Pós-Entrega',
    description:
      'Suporte corretivo dedicado após o lançamento para assegurar estabilidade total na operação real.',
    badge: 'SLA Dedicado',
    clauseTitle: 'Cláusula Prática de Proteção',
    clauseDetail:
      'Janela dedicada de acompanhamento pós-go-live para correção prioritária de anomalias e ajustes finos em produção.',
    icon: ShieldCheck,
  },
  {
    id: 'security',
    title: 'Sigilo & Segurança de Dados',
    description:
      'Rigor técnico no tratamento de dados sensíveis e compromisso formal de confidencialidade (NDA).',
    badge: 'Proteção NDA',
    clauseTitle: 'Cláusula Prática de Proteção',
    clauseDetail:
      'Acordo formal de sigilo (NDA), proteção contra exposição de credenciais e controle estrito de acesso em dados operacionais.',
    icon: Lock,
  },
];

function DeliverablePreviewBadge({ phase }: { phase: string }) {
  if (phase === '02') {
    return (
      <div className="hidden md:flex items-center gap-2 text-[10px] font-mono text-gn-accent">
        <span className="px-2 py-1 rounded-md border border-black/10 bg-white/70 text-gn-highlight font-bold">
          CLIENT
        </span>
        <span>→</span>
        <span className="px-2 py-1 rounded-md border border-black/10 bg-white/70 text-gn-highlight font-bold">
          REST API
        </span>
        <span>→</span>
        <span className="px-2 py-1 rounded-md border border-black/15 bg-gn-highlight text-gn-bg font-bold flex items-center gap-1">
          <Database size={11} /> ERD
        </span>
      </div>
    );
  }

  if (phase === '03') {
    return (
      <div className="hidden md:flex items-center gap-1.5 text-[10px] font-mono">
        {['BACKLOG', 'EM SPRINT', 'STAGING'].map((col, idx) => (
          <span
            key={col}
            className={`px-2 py-1 rounded-md border font-bold ${
              idx === 2
                ? 'bg-gn-highlight text-gn-bg border-gn-highlight'
                : 'bg-white/70 text-gn-highlight border-black/10'
            }`}
          >
            {col}
          </span>
        ))}
      </div>
    );
  }

  if (phase === '05') {
    return (
      <div className="hidden md:flex items-center gap-2 text-[10px] font-mono text-gn-highlight font-bold">
        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md border border-black/15 bg-white/70">
          <GitBranch size={11} /> MAIN MERGED
        </span>
        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-gn-highlight text-gn-bg">
          <Server size={11} /> PROD ONLINE
        </span>
      </div>
    );
  }

  return (
    <span className="hidden md:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/70 border border-black/10 text-[10px] font-mono font-bold text-gn-highlight">
      <CheckCircle2 size={12} /> ENTREGA VERIFICÁVEL
    </span>
  );
}

export default function EngineeringPipeline() {
  const previewRef = useRef<HTMLDivElement | null>(null);
  const [activeStep, setActiveStep] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(false);
  const [hoveredGuarantee, setHoveredGuarantee] = useState<string | null>(null);
  const [expandedGuarantee, setExpandedGuarantee] = useState<string | null>(null);

  useEffect(() => {
    if (!isAutoPlaying) return undefined;

    const timer = window.setInterval(() => {
      setActiveStep((prev) => (prev + 1) % PIPELINE_STEPS.length);
    }, AUTO_PLAY_INTERVAL_MS);

    return () => window.clearInterval(timer);
  }, [isAutoPlaying]);

  const handleManualStepSelect = (index: number) => {
    setIsAutoPlaying(false);
    setActiveStep(index);
    if (typeof window !== 'undefined' && window.innerWidth < 768) {
      window.setTimeout(() => {
        previewRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }, 120);
    }
  };

  const toggleGuarantee = (id: string) => {
    setExpandedGuarantee((prev) => (prev === id ? null : id));
  };

  const progressPercent = (activeStep / (PIPELINE_STEPS.length - 1)) * 100;
  const currentStep = PIPELINE_STEPS[activeStep];
  const CurrentStepIcon = currentStep.icon;

  return (
    <section id="engenharia" className="scroll-mt-24 pt-9 md:pt-11 space-y-10">
      {/* Cabeçalho da Seção */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-3">
          <h2 className="inline-flex items-center gap-3 px-4 py-2 rounded-xl bg-white/80 backdrop-blur-md border border-black/10 shadow-sm text-xl sm:text-2xl font-medium text-slate-900 tracking-tight">
            <FileCheck2 className="text-slate-900 shrink-0" size={26} />
            Processo de Engenharia & Garantias
          </h2>
          <p className="block px-4 py-2.5 rounded-2xl bg-white/80 backdrop-blur-md border border-black/10 shadow-sm text-sm text-slate-700 font-normal leading-relaxed max-w-2xl">
            Console interativo de execução: do diagnóstico inicial à operação em produção, com entregáveis reais e protocolos de proteção transparentes.
          </p>
        </div>
        <span className="self-start md:self-auto px-3 py-1 rounded-full bg-white/80 backdrop-blur-md border border-black/15 text-[11px] font-mono font-bold uppercase tracking-[0.18em] text-slate-900 shrink-0 shadow-xs">
          Pipeline de Entrega // 05 Fases
        </span>
      </div>

      {/* BLOCO A — ESTEIRA DE EXECUÇÃO INTERATIVA */}
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h3 className="inline-block px-3.5 py-1.5 rounded-full bg-white/80 backdrop-blur-md border border-black/10 shadow-xs text-xs font-mono font-bold uppercase tracking-[0.2em] text-slate-900">
            Bloco A // Esteira de Execução
          </h3>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => setIsAutoPlaying((prev) => !prev)}
              aria-pressed={isAutoPlaying}
              className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full border text-[11px] font-mono font-bold uppercase tracking-wider transition-all ${
                isAutoPlaying
                  ? 'bg-gn-highlight text-gn-bg border-gn-highlight shadow-sm'
                  : 'bg-white/80 backdrop-blur-md text-slate-900 border-black/15 hover:border-gn-highlight'
              }`}
            >
              {isAutoPlaying ? <Pause size={12} /> : <Play size={12} />}
              <span>{isAutoPlaying ? 'Pausar Fluxo' : 'Simular Fluxo'}</span>
            </button>

            <span className="px-2.5 py-1 rounded-full bg-white/80 backdrop-blur-md border border-black/10 text-[11px] font-mono text-slate-700">
              Etapa ativa: <strong className="text-slate-900">{currentStep.phase}</strong> / 05
            </span>
          </div>
        </div>

        <div className="relative">
          {/* Linha de Energia Horizontal (Desktop) */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-6 left-[10%] right-[10%] h-[3px] rounded-full bg-black/10 z-0 overflow-hidden"
          >
            <motion.div
              className="h-full bg-gn-highlight origin-left"
              initial={{ width: '0%' }}
              animate={{ width: `${progressPercent}%` }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            />
          </div>

          {/* Linha de Energia Vertical (Mobile/Tablet) */}
          <div
            aria-hidden="true"
            className="lg:hidden absolute top-6 bottom-6 left-6 w-[2px] bg-black/10 z-0 overflow-hidden"
          >
            <motion.div
              className="w-full bg-gn-highlight origin-top"
              initial={{ height: '0%' }}
              animate={{ height: `${progressPercent}%` }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-5 relative z-10">
            {PIPELINE_STEPS.map((step, index) => {
              const Icon = step.icon;
              const isActive = index === activeStep;
              const isCompleted = index < activeStep;

              return (
                <FadeUp key={step.phase} delay={index * 0.05} className="h-full">
                  <div className="flex lg:flex-col items-start lg:items-center gap-4 h-full">
                    {/* Nó Numerado / Concluído do Stepper */}
                    <button
                      type="button"
                      onClick={() => handleManualStepSelect(index)}
                      aria-label={`Etapa ${step.phase}: ${step.shortName}`}
                      aria-current={isActive ? 'step' : undefined}
                      className={`relative shrink-0 w-12 h-12 rounded-full border flex items-center justify-center font-mono text-xs font-black transition-all duration-300 ${
                        isActive
                          ? 'bg-gn-highlight text-gn-bg border-gn-highlight scale-110 shadow-lg shadow-black/15'
                          : isCompleted
                            ? 'bg-gn-accent text-gn-bg border-gn-accent hover:bg-gn-highlight'
                            : 'bg-gn-bg text-gn-highlight border-black/20 hover:border-gn-highlight'
                      }`}
                    >
                      {isCompleted ? <Check size={16} strokeWidth={2.8} /> : step.phase}
                      {isActive && (
                        <span className="absolute -inset-1 rounded-full border border-gn-highlight/45 animate-ping opacity-35" />
                      )}
                    </button>

                    {/* Card da Etapa */}
                    <BeamCard
                      variant="hover"
                      active={isActive}
                      radius="2xl"
                      className="w-full flex-1"
                    >
                      <div
                        role="button"
                        tabIndex={0}
                        onClick={() => handleManualStepSelect(index)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            handleManualStepSelect(index);
                          }
                        }}
                        className={`group h-full p-5 transition-colors duration-300 flex flex-col justify-between gap-4 cursor-pointer focus:outline-none ${
                          isActive ? 'bg-white/85' : 'bg-white/65 hover:bg-white/80'
                        }`}
                      >
                        <div className="space-y-3">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-gn-accent">
                              {step.phase} • {step.shortName}
                            </span>
                            <div
                              className={`p-1.5 rounded-lg border transition-colors ${
                                isActive
                                  ? 'bg-gn-highlight text-gn-bg border-gn-highlight'
                                  : isCompleted
                                    ? 'bg-gn-accent/15 text-gn-highlight border-black/15'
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
                          <span
                            className={`inline-flex items-start gap-1.5 px-2.5 py-1.5 rounded-lg border text-[10px] font-mono font-semibold leading-snug w-full transition-colors ${
                              isActive
                                ? 'bg-gn-highlight/10 border-black/20 text-gn-highlight'
                                : 'bg-gn-surface/15 border-black/10 text-gn-highlight'
                            }`}
                          >
                            <CheckCircle2 size={12} className="shrink-0 mt-0.5 text-gn-accent" />
                            <span>{step.deliverable}</span>
                          </span>
                        </div>
                      </div>
                    </BeamCard>
                  </div>
                </FadeUp>
              );
            })}
          </div>
        </div>

        {/* Visor de Artefato Real (Painel Dinâmico Abaixo dos 5 Cards) */}
        <div
          ref={previewRef}
          className="rounded-2xl bg-white/85 backdrop-blur-md border border-black/15 shadow-sm scroll-mt-24"
        >
          <div className="px-4 sm:px-5 py-3 border-b border-black/10 bg-gn-surface/10 rounded-t-2xl flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <span className="w-2 h-2 rounded-full bg-gn-highlight animate-pulse shrink-0" />
              <span className="text-[11px] font-mono font-black uppercase tracking-[0.16em] text-slate-900">
                PREVIEW DO ENTREGÁVEL // ETAPA {currentStep.phase}
              </span>
            </div>
            <DeliverablePreviewBadge phase={currentStep.phase} />
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={currentStep.phase}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="p-4 sm:p-6 space-y-5"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-start gap-3">
                  <div className="p-2.5 rounded-xl bg-gn-highlight text-gn-bg shrink-0">
                    <CurrentStepIcon size={18} />
                  </div>
                  <div className="space-y-0.5">
                    <h4 className="text-base font-bold text-gn-highlight tracking-tight">
                      {currentStep.artifactTitle}
                    </h4>
                    <p className="text-xs text-slate-700 font-normal">
                      {currentStep.artifactSubtitle}
                    </p>
                  </div>
                </div>
                <span className="self-start sm:self-auto text-[10px] font-mono font-bold uppercase tracking-widest px-2.5 py-1 rounded-md bg-gn-surface/15 border border-black/10 text-gn-highlight shrink-0">
                  {currentStep.deliverable}
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {currentStep.artifactItems.map((item, idx) => (
                  <div
                    key={item.label}
                    className="p-4 rounded-xl bg-white/90 border border-black/10 space-y-2"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[10px] font-mono font-bold text-slate-600">
                        0{idx + 1}
                      </span>
                      <span className="text-[9px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-gn-highlight text-gn-bg">
                        {item.status}
                      </span>
                    </div>
                    <h5 className="text-xs font-bold text-slate-900">
                      {item.label}
                    </h5>
                    <p className="text-[11px] text-slate-700 font-normal leading-relaxed">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-black/10 text-[10px] font-mono text-slate-700">
                <span>{currentStep.artifactFooter}</span>
                <span className="text-slate-900 font-semibold">
                  Navegue pelas etapas 01–05 para inspecionar cada artefato
                </span>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* BLOCO B — PROTOCOLOS DE GARANTIA INTERATIVOS */}
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h3 className="inline-block px-3.5 py-1.5 rounded-full bg-white/80 backdrop-blur-md border border-black/10 shadow-xs text-xs font-mono font-bold uppercase tracking-[0.2em] text-slate-900">
            Bloco B // Protocolos de Governança Ativos
          </h3>
          <span className="px-3 py-1 rounded-full bg-white/75 backdrop-blur-md border border-black/10 text-[11px] font-mono text-slate-700 hidden sm:inline">
            Passe o mouse ou clique para abrir a cláusula prática
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {GUARANTEES.map((item, index) => {
            const Icon = item.icon;
            const isProtocolOpen =
              expandedGuarantee === item.id || hoveredGuarantee === item.id;

            return (
              <FadeUp key={item.id} delay={index * 0.05}>
                <BeamCard variant="hover" active={isProtocolOpen} radius="2xl" className="h-full">
                  <div
                    role="button"
                    tabIndex={0}
                    aria-expanded={isProtocolOpen}
                    onMouseEnter={() => setHoveredGuarantee(item.id)}
                    onMouseLeave={() =>
                      setHoveredGuarantee((prev) => (prev === item.id ? null : prev))
                    }
                    onClick={() => toggleGuarantee(item.id)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        toggleGuarantee(item.id);
                      }
                    }}
                    className={`group h-full p-5 transition-colors duration-300 flex flex-col justify-between gap-4 cursor-pointer focus:outline-none ${
                      isProtocolOpen ? 'bg-white/85' : 'bg-white/75 hover:bg-white/85'
                    }`}
                  >
                    <div className="space-y-3">
                      {/* Switch Protocolo Ativo + Ícone */}
                      <div className="flex items-center justify-between gap-2">
                        <div
                          className={`p-2.5 rounded-xl border transition-colors duration-300 ${
                            isProtocolOpen
                              ? 'bg-gn-highlight text-gn-bg border-gn-highlight'
                              : 'bg-gn-surface/15 border-black/10 text-gn-highlight'
                          }`}
                        >
                          <Icon size={18} />
                        </div>

                        <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-gn-bg/85 border border-black/15">
                          <span className="w-1.5 h-1.5 rounded-full bg-gn-highlight animate-pulse" />
                          <span className="text-[9px] font-mono font-bold uppercase tracking-wider text-gn-highlight">
                            PROTOCOLO ATIVO
                          </span>
                        </div>
                      </div>

                      <div className="space-y-1">
                        <span className="text-[10px] font-mono font-semibold uppercase tracking-wider text-gn-accent block">
                          {item.badge}
                        </span>
                        <h4 className="text-sm font-bold text-gn-highlight leading-snug">
                          {item.title}
                        </h4>
                      </div>

                      <p className="text-xs text-gn-text/85 font-light leading-relaxed">
                        {item.description}
                      </p>

                      {/* Cláusula Prática de Proteção Expansível */}
                      <AnimatePresence initial={false}>
                        {isProtocolOpen && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                            className="overflow-hidden"
                          >
                            <div className="mt-1 p-3 rounded-xl bg-gn-highlight/5 border border-black/15 space-y-1">
                              <span className="text-[9px] font-mono font-black uppercase tracking-widest text-gn-highlight block">
                                {item.clauseTitle}
                              </span>
                              <p className="text-[11px] text-gn-text/90 font-normal leading-relaxed">
                                {item.clauseDetail}
                              </p>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>

                    <div className="pt-2 border-t border-black/10 flex items-center justify-between gap-2 text-[10px] font-mono text-gn-accent group-hover:text-gn-highlight transition-colors">
                      <span className="inline-flex items-center gap-1.5">
                        <ShieldCheck size={13} />
                        <span>{isProtocolOpen ? 'Cláusula visível' : 'Ver cláusula prática'}</span>
                      </span>
                      <ChevronDown
                        size={13}
                        className={`transition-transform duration-200 ${
                          isProtocolOpen ? 'rotate-180 text-gn-highlight' : ''
                        }`}
                      />
                    </div>
                  </div>
                </BeamCard>
              </FadeUp>
            );
          })}
        </div>

        {/* CTA Discreto de Transição */}
        <div className="p-6 rounded-2xl border border-black/15 bg-white/75 backdrop-blur-md flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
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
