import { useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
  useTransform,
} from 'framer-motion';
import {
  CheckCircle2,
  ChevronDown,
  Code2,
  Cpu,
  MapPin,
  Route,
  User,
} from 'lucide-react';
import BeamCard from '../ui/BeamCard';
import TypewriterBio from '../ui/TypewriterBio';
import hobbyMusic from '../../assets/hobby_music.jpg';
import hobbyGym from '../../assets/hobby_gym.jpg';
import hobbyFaith from '../../assets/hobby_faith.jpg';
import hobbyTeaching from '../../assets/hobby_teaching.jpg';

interface TrajectoryMilestone {
  id: string;
  step: string;
  title: string;
  status: 'CONCLUÍDO' | 'EM ANDAMENTO';
  periodLabel: string;
  location: string;
  summary: string;
  scrollThreshold: number;
}

interface HobbyCardItem {
  title: string;
  badge: string;
  description: string;
  image: string;
  animateProps: {
    y: number[];
    rotate?: number[];
    rotateY?: number[];
    scale?: number[];
  };
  duration: number;
}

const TRAJECTORY_MILESTONES: TrajectoryMilestone[] = [
  {
    id: 'milestone-01',
    step: '01',
    title: 'Origem & Mudança para São Luís',
    status: 'CONCLUÍDO',
    periodLabel: 'ORIGEM',
    location: 'São Luís, MA',
    summary:
      'Saída do interior com origem humilde rumo a São Luís, MA, movido pelo objetivo de se tornar engenheiro.',
    scrollThreshold: 0.05,
  },
  {
    id: 'milestone-02',
    step: '02',
    title: 'Bacharelado em Ciência e Tecnologia (UFMA)',
    status: 'CONCLUÍDO',
    periodLabel: '2024',
    location: 'São Luís, MA',
    summary:
      'Base sólida em matemática, computação, física e engenharia aplicada na Universidade Federal do Maranhão.',
    scrollThreshold: 0.25,
  },
  {
    id: 'milestone-03',
    step: '03',
    title: 'Engenharia da Computação (UFMA)',
    status: 'CONCLUÍDO',
    periodLabel: '2026',
    location: 'São Luís, MA',
    summary:
      'Conclusão da graduação com foco em arquitetura de sistemas, software escalável e visão computacional (TCC Libras Tour).',
    scrollThreshold: 0.48,
  },
  {
    id: 'milestone-04',
    step: '04',
    title: 'Especialização em Sistemas Embarcados & FPGA (IFMA)',
    status: 'CONCLUÍDO',
    periodLabel: 'Programa EmbarcaTech',
    location: 'São Luís, MA',
    summary:
      'Pós-graduação / residência técnica integrando firmware, microcontroladores, eletrônica e prototipagem em FPGA.',
    scrollThreshold: 0.7,
  },
  {
    id: 'milestone-05',
    step: '05',
    title: 'Impacto & Ensino (Missão Contínua)',
    status: 'EM ANDAMENTO',
    periodLabel: 'MISSÃO CONTÍNUA',
    location: 'São Luís, MA',
    summary:
      'Usar engenharia e tecnologia para inspirar, incentivar e ensinar jovens da minha cidade natal a criarem novas oportunidades.',
    scrollThreshold: 0.88,
  },
];

const HOBBY_ITEMS: HobbyCardItem[] = [
  {
    title: 'Música',
    badge: 'CONTRABAIXO & VIOLÃO',
    description:
      'Tocar contrabaixo e violão é meu jeito favorito de desacelerar e criar.',
    image: hobbyMusic,
    animateProps: { y: [-6, 6, -6], rotate: [-1.5, 1.5, -1.5] },
    duration: 4,
  },
  {
    title: 'Musculação',
    badge: 'DISCIPLINA DIÁRIA',
    description: 'Treino diário para manter o corpo ativo e a mente focada.',
    image: hobbyGym,
    animateProps: { y: [6, -6, 6], rotate: [1.5, -1.5, 1.5] },
    duration: 4.5,
  },
  {
    title: 'Fé Cristã',
    badge: 'BASE & PROPÓSITO',
    description:
      'Base dos meus valores, propósitos e da forma como busco ajudar o próximo.',
    image: hobbyFaith,
    animateProps: { y: [-4, 4, -4], scale: [1, 1.04, 1] },
    duration: 3.5,
  },
  {
    title: 'Ensinar',
    badge: 'IMPACTO SOCIAL',
    description:
      'Incentivar e compartilhar conhecimento com jovens da minha comunidade.',
    image: hobbyTeaching,
    animateProps: { y: [5, -5, 5], rotateY: [-8, 8, -8] },
    duration: 5,
  },
];

export default function AboutSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [selectedId, setSelectedId] = useState<string | null>('milestone-01');
  const [scrollProgress, setScrollProgress] = useState(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 75%', 'end 65%'],
  });

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    setScrollProgress(latest);
  });

  const traceFillHeight = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);
  const traceCursorTop = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);

  const toggleMilestone = (id: string) => {
    setSelectedId((prev) => (prev === id ? null : id));
  };

  return (
    <section ref={sectionRef} id="sobre-detalhe" className="scroll-mt-24 pt-9 md:pt-11">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
        <div className="space-y-2">
          <h2 className="text-2xl font-medium text-gn-highlight tracking-tight flex items-center gap-3">
            <User className="text-gn-highlight" size={28} />
            SOBRE MIM
          </h2>
          <h3 className="text-3xl sm:text-4xl lg:text-5xl font-black text-gn-highlight tracking-tighter max-w-2xl leading-tight">
            Código, resiliência e <br className="hidden md:block" />
            atenção aos detalhes.
          </h3>
        </div>

        <span className="self-start sm:self-auto inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/45 backdrop-blur-sm border border-black/10 text-[11px] font-mono font-bold uppercase tracking-[0.18em] text-gn-highlight shrink-0">
          <Cpu size={13} />
          PCB Route // 05 Marcos
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Lado Esquerdo - Biografia em Card */}
        <BeamCard variant="hover" radius="3xl" className="lg:col-span-6 h-full">
          <div className="p-7 sm:p-8 bg-white/75 hover:bg-white/85 transition-colors duration-300 h-full flex flex-col justify-between gap-6">
            <TypewriterBio />

            <div className="pt-4 border-t border-black/10 flex flex-wrap items-center justify-between gap-3 text-[11px] font-mono text-gn-accent">
              <span>HISTÓRIA // INTERIOR DO MA → SÃO LUÍS</span>
              <span className="text-gn-highlight font-bold">
                ENGENHARIA + PROPÓSITO SOCIAL
              </span>
            </div>
          </div>
        </BeamCard>

        {/* Lado Direito - Trilha de Circuito Interativa (PCB Route Map) */}
        <BeamCard variant="hover" radius="3xl" className="lg:col-span-6">
          <div className="p-6 sm:p-7 bg-white/75 backdrop-blur-md space-y-5">
            {/* Cabeçalho do Painel PCB */}
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-black/10">
              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-xl bg-gn-highlight text-gn-bg">
                  <Route size={16} />
                </div>
                <div>
                  <span className="text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-gn-accent block">
                    TRAJETÓRIA // PCB ROUTE MAP
                  </span>
                  <h4 className="text-sm font-bold text-gn-highlight">
                    Mapa de Circuito da Evolução
                  </h4>
                </div>
              </div>

              <span className="px-2.5 py-1 rounded-full bg-gn-bg/85 border border-black/15 text-[10px] font-mono font-bold text-gn-highlight">
                {Math.round(scrollProgress * 100)}% PERCORRIDO
              </span>
            </div>

            {/* Trilha Vertical Sincronizada com Scroll */}
            <div className="relative pl-9">
              {/* Linha Base + Linha Progressiva + Cursor Luminoso */}
              <div
                aria-hidden="true"
                className="absolute left-[13px] top-3 bottom-3 w-[2px] rounded-full bg-black/15 overflow-visible"
              >
                <motion.div
                  style={{ height: traceFillHeight }}
                  className="w-full bg-gn-highlight rounded-full origin-top"
                />
                <motion.div
                  style={{ top: traceCursorTop }}
                  className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none"
                >
                  <span className="block w-3 h-3 rounded-full bg-gn-highlight ring-4 ring-gn-highlight/20 shadow-sm" />
                </motion.div>
              </div>

              <div className="space-y-3">
                {TRAJECTORY_MILESTONES.map((milestone) => {
                  const isExpanded = selectedId === milestone.id;
                  const isOngoing = milestone.status === 'EM ANDAMENTO';
                  const isLitByScroll = scrollProgress >= milestone.scrollThreshold;
                  const isHighlighted = isExpanded || isLitByScroll;

                  return (
                    <div key={milestone.id} className="relative">
                      {/* Nó Circular na Trilha */}
                      <button
                        type="button"
                        onClick={() => toggleMilestone(milestone.id)}
                        aria-label={`Selecionar Etapa ${milestone.step}: ${milestone.title}`}
                        className={`absolute -left-9 top-3.5 w-7 h-7 rounded-full border flex items-center justify-center transition-all duration-300 z-10 ${
                          isOngoing
                            ? 'bg-gn-highlight text-gn-bg border-gn-highlight shadow-sm'
                            : isHighlighted
                              ? 'bg-gn-highlight text-gn-bg border-gn-highlight'
                              : 'bg-white text-gn-accent border-black/25 hover:border-gn-highlight'
                        }`}
                      >
                        {isOngoing ? (
                          <span className="w-2 h-2 rounded-full bg-gn-bg animate-pulse" />
                        ) : isLitByScroll || isExpanded ? (
                          <CheckCircle2 size={14} />
                        ) : (
                          <span className="w-2 h-2 rounded-full bg-current" />
                        )}
                      </button>

                      {/* Card do Marco */}
                      <button
                        type="button"
                        onClick={() => toggleMilestone(milestone.id)}
                        aria-expanded={isExpanded}
                        className={`w-full text-left p-3.5 rounded-2xl border transition-all duration-300 ${
                          isExpanded
                            ? 'bg-white/95 border-gn-highlight/60 shadow-sm'
                            : isLitByScroll
                              ? 'bg-white/80 border-black/20 hover:border-black/35'
                              : 'bg-white/55 border-black/10 hover:bg-white/80 hover:border-black/25'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div className="space-y-1 min-w-0">
                            <div className="flex flex-wrap items-center gap-1.5">
                              <span className="text-[9px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-gn-surface/15 border border-black/10 text-gn-highlight">
                                ETAPA {milestone.step} / 05
                              </span>
                              <span
                                className={`inline-flex items-center gap-1 text-[9px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded-full border ${
                                  isOngoing
                                    ? 'bg-gn-highlight text-gn-bg border-gn-highlight'
                                    : isLitByScroll
                                      ? 'bg-gn-highlight/10 text-gn-highlight border-black/20'
                                      : 'bg-white/70 text-gn-accent border-black/10'
                                }`}
                              >
                                {isOngoing ? (
                                  <span className="w-1.5 h-1.5 rounded-full bg-gn-bg animate-pulse" />
                                ) : (
                                  <CheckCircle2 size={10} />
                                )}
                                {milestone.status}
                              </span>
                              <span className="text-[10px] font-mono text-gn-accent">
                                • {milestone.periodLabel}
                              </span>
                            </div>

                            <h5 className="text-xs sm:text-sm font-bold text-gn-highlight leading-snug">
                              {milestone.title}
                            </h5>
                          </div>

                          <ChevronDown
                            size={15}
                            className={`shrink-0 mt-1 text-gn-accent transition-transform duration-200 ${
                              isExpanded ? 'rotate-180 text-gn-highlight' : ''
                            }`}
                          />
                        </div>

                        <AnimatePresence initial={false}>
                          {isExpanded && (
                            <motion.div
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: 'auto' }}
                              exit={{ opacity: 0, height: 0 }}
                              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                              className="overflow-hidden"
                            >
                              <div className="mt-3 pt-3 border-t border-black/10 space-y-2.5">
                                <p className="text-xs text-gn-text/85 font-light leading-relaxed">
                                  {milestone.summary}
                                </p>
                                <div className="flex flex-wrap items-center justify-between gap-2 text-[10px] font-mono">
                                  <span className="inline-flex items-center gap-1 text-gn-highlight font-semibold">
                                    <MapPin size={11} className="text-gn-accent" />
                                    {milestone.location}
                                  </span>
                                  <span className="text-gn-accent uppercase tracking-widest">
                                    NODE // {milestone.step} VERIFIED
                                  </span>
                                </div>
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Cards Compactos de Especialidade & Localização */}
            <div className="pt-4 border-t border-black/10 grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="p-3 rounded-xl bg-white/75 border border-black/10 flex items-center gap-3">
                <div className="p-2 rounded-lg bg-gn-surface/15 text-gn-highlight shrink-0">
                  <Code2 size={16} />
                </div>
                <div className="min-w-0">
                  <span className="text-[9px] font-mono font-bold uppercase tracking-widest text-gn-accent block">
                    Especialidade
                  </span>
                  <span className="text-xs font-semibold text-gn-highlight leading-tight block">
                    Fullstack, Dados & Sistemas Embarcados
                  </span>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-white/75 border border-black/10 flex items-center gap-3">
                <div className="p-2 rounded-lg bg-gn-surface/15 text-gn-highlight shrink-0">
                  <MapPin size={16} />
                </div>
                <div className="min-w-0">
                  <span className="text-[9px] font-mono font-bold uppercase tracking-widest text-gn-accent block">
                    Localização
                  </span>
                  <span className="text-xs font-semibold text-gn-highlight leading-tight block">
                    São Luís, MA
                  </span>
                </div>
              </div>
            </div>
          </div>
        </BeamCard>
      </div>

      {/* Seção de hobbies / Quando não estou programando */}
      <div className="mt-10 md:mt-12">
        <div className="mb-6">
          <h4 className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/80 backdrop-blur-md border border-black/15 text-[11px] font-mono font-black uppercase tracking-[0.2em] text-slate-900 shadow-xs">
            <span className="w-1.5 h-1.5 rounded-full bg-gn-highlight" />
            Quando não estou programando
          </h4>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {HOBBY_ITEMS.map((hobby) => (
            <div
              key={hobby.title}
              className="h-full transition-all duration-300 hover:-translate-y-2"
            >
              <BeamCard
                variant="hover"
                radius="2xl"
                className="h-full shadow-xs hover:shadow-xl transition-shadow duration-300"
              >
                <div className="p-5 bg-white/80 hover:bg-white/95 backdrop-blur-md transition-colors duration-300 h-full group/hobby flex flex-col justify-between gap-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[9px] font-mono font-bold uppercase tracking-widest px-2.5 py-1 rounded-full bg-gn-surface/15 border border-black/10 text-gn-highlight group-hover/hobby:bg-gn-highlight group-hover/hobby:text-gn-bg transition-colors duration-300">
                      {hobby.badge}
                    </span>
                    <span className="w-1.5 h-1.5 rounded-full bg-gn-accent/40 group-hover/hobby:bg-gn-highlight group-hover/hobby:animate-pulse transition-colors" />
                  </div>

                  {/* Moldura Polaroid / Mini-Figure Padronizada */}
                  <div className="aspect-square w-full max-w-[168px] mx-auto rounded-xl bg-white/65 border border-black/10 shadow-sm p-3 flex items-center justify-center overflow-hidden group-hover/hobby:border-black/25 group-hover/hobby:shadow-md transition-all duration-300">
                    <motion.div
                      className="w-full h-full flex items-center justify-center mix-blend-multiply pointer-events-none"
                      animate={hobby.animateProps}
                      transition={{
                        duration: hobby.duration,
                        repeat: Infinity,
                        ease: 'easeInOut',
                      }}
                    >
                      <img
                        src={hobby.image}
                        alt={hobby.title}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-contain drop-shadow-2xl -rotate-2 group-hover/hobby:rotate-0 group-hover/hobby:scale-105 transition-transform duration-500"
                      />
                    </motion.div>
                  </div>

                  <div className="space-y-1">
                    <h5 className="text-gn-highlight font-bold text-sm">
                      {hobby.title}
                    </h5>
                    <p className="text-slate-700 text-xs font-normal leading-relaxed">
                      {hobby.description}
                    </p>
                  </div>
                </div>
              </BeamCard>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
