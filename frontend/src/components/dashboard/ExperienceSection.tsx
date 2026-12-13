import { useEffect, useState } from 'react';
import type { ComponentType } from 'react';
import {
  Briefcase,
  CheckCircle2,
  Cpu,
  Database,
  RotateCcw,
  RotateCw,
  ScanEye,
  Sparkles,
  Wrench,
} from 'lucide-react';
import api from '../../services/api';
import FadeUp from '../ui/FadeUp';

interface Experience {
  id: number;
  role: string;
  company: string;
  period: string;
  description?: string | null;
}

interface BadgeMeta {
  areaLabel: string;
  stripClass: string;
  icon: ComponentType<{ size?: number; className?: string }>;
  defaultDeliverables: string[];
  defaultStack: string[];
}

const KNOWN_TECH_KEYWORDS = [
  'Python',
  'Django',
  'FastAPI',
  'React',
  'TypeScript',
  'SQL',
  'PostgreSQL',
  'SQLite',
  'YOLOv11',
  'YOLO',
  'OpenCV',
  'MediaPipe',
  'Docker',
  'Redis',
  'Celery',
  'MQTT',
  'FPGA',
  'ESP32',
  'IoT',
  'PHP',
  'C++',
  'Git',
];

const BARCODE_WIDTHS = ['w-0.5', 'w-1', 'w-0.5', 'w-0.5', 'w-1', 'w-0.5', 'w-1', 'w-0.5', 'w-0.5', 'w-1'];

const isBadgeActive = (period?: string): boolean => {
  if (!period) return false;
  return /atual|recente|presente|em andamento|corrente/i.test(period);
};

const resolveBadgeMeta = (exp: Experience): BadgeMeta => {
  const haystack = `${exp.company} ${exp.role} ${exp.description || ''}`.toLowerCase();

  if (haystack.includes('fapema') || haystack.includes('deep tech')) {
    return {
      areaLabel: 'INOVAÇÃO & DEEP TECH',
      stripClass: 'bg-gn-highlight text-gn-bg',
      icon: Sparkles,
      defaultDeliverables: [
        'Prospecção e validação técnica de soluções de alto impacto.',
        'Estruturação de provas de conceito e aceleração tecnológica.',
      ],
      defaultStack: ['Deep Tech', 'P&D', 'Arquitetura', 'Inovação'],
    };
  }

  if (haystack.includes('equatorial') || haystack.includes('visão computacional') || haystack.includes('p&d')) {
    return {
      areaLabel: 'P&D & VISÃO COMPUTACIONAL',
      stripClass: 'bg-gn-accent text-gn-bg',
      icon: ScanEye,
      defaultDeliverables: [
        'Modelos de detecção visual aplicados à inspeção em campo.',
        'Integração de pipeline de inferência com backend e evidências.',
      ],
      defaultStack: ['Python', 'YOLOv11', 'OpenCV', 'Django'],
    };
  }

  if (haystack.includes('seap') || haystack.includes('dados') || haystack.includes('sgv') || haystack.includes('gte')) {
    return {
      areaLabel: 'DADOS & AUTOMAÇÃO',
      stripClass: 'bg-gn-surface/35 text-gn-highlight border-t border-black/10',
      icon: Database,
      defaultDeliverables: [
        'Automação de fluxos operacionais e relatórios estratégicos.',
        'Modelagem relacional, consultas SQL e painéis gerenciais.',
      ],
      defaultStack: ['Python', 'SQL', 'Automação', 'Análise de Dados'],
    };
  }

  if (haystack.includes('ufma') || haystack.includes('circuitos') || haystack.includes('eletrônica') || haystack.includes('laboratório')) {
    return {
      areaLabel: 'HARDWARE & DOCÊNCIA',
      stripClass: 'bg-gn-surface/25 text-gn-highlight border-t border-black/10',
      icon: Cpu,
      defaultDeliverables: [
        'Suporte técnico a experimentos práticos em bancada digital.',
        'Manutenção de instrumentação e orientação de alunos.',
      ],
      defaultStack: ['Circuitos Digitais', 'Eletrônica', 'FPGA', 'Hardware'],
    };
  }

  if (haystack.includes('infogames') || haystack.includes('manutenção') || haystack.includes('suporte')) {
    return {
      areaLabel: 'INFRAESTRUTURA & HARDWARE',
      stripClass: 'bg-gn-bg text-gn-highlight border-t border-black/15',
      icon: Wrench,
      defaultDeliverables: [
        'Diagnóstico avançado de falhas físicas e lógicas em equipamentos.',
        'Manutenção corretiva e preventiva de nível II.',
      ],
      defaultStack: ['Hardware', 'Diagnóstico', 'Sistemas', 'Suporte Nível II'],
    };
  }

  return {
    areaLabel: 'ENGENHARIA APLICADA',
    stripClass: 'bg-gn-surface/25 text-gn-highlight border-t border-black/10',
    icon: Briefcase,
    defaultDeliverables: [
      'Execução técnica orientada a confiabilidade e escala.',
      'Documentação contínua e entregas alinhadas ao negócio.',
    ],
    defaultStack: ['Engenharia', 'Software', 'Arquitetura'],
  };
};

const extractDeliverables = (exp: Experience, fallback: string[]): string[] => {
  const raw = (exp.description || '').trim();
  if (!raw) return fallback;

  const lines = raw
    .split(/\r?\n|(?<=[.!?])\s+/)
    .map((line) => line.replace(/^[-•*]\s*/, '').trim())
    .filter((line) => line.length > 10);

  if (lines.length >= 2) {
    return lines.slice(0, 3);
  }
  return fallback;
};

const extractStackTags = (exp: Experience, fallback: string[]): string[] => {
  const text = `${exp.role} ${exp.company} ${exp.description || ''}`;
  const matched = KNOWN_TECH_KEYWORDS.filter((kw) => {
    const escaped = kw.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    return new RegExp(`(^|\\W)${escaped}($|\\W)`, 'i').test(text);
  });

  if (matched.length >= 2) {
    return Array.from(new Set(matched)).slice(0, 5);
  }
  return fallback;
};

export default function ExperienceSection() {
  const [experiences, setExperiences] = useState<Experience[]>([]);
  const [loading, setLoading] = useState(true);
  const [flippedIds, setFlippedIds] = useState<Record<number, boolean>>({});

  useEffect(() => {
    api
      .get('/cms/experiences/')
      .then((res) => setExperiences(res.data))
      .catch((err) => console.error('Failed to load experiences', err))
      .finally(() => setLoading(false));
  }, []);

  if (!loading && experiences.length === 0) return null;

  const toggleFlip = (id: number) => {
    setFlippedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section id="experiencia" className="scroll-mt-32 pt-16">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
        <div className="space-y-2">
          <h2 className="text-2xl font-medium text-gn-highlight tracking-tight flex items-center gap-3">
            <Briefcase className="text-gn-highlight" size={28} />
            Experiência Profissional
          </h2>
          <p className="text-sm text-gn-highlight/85 font-normal leading-relaxed max-w-2xl">
            Credenciais técnicas e atuação prática. Clique em qualquer crachá para revelar entregas e tecnologias aplicadas.
          </p>
        </div>
        {!loading && (
          <span className="self-start sm:self-auto px-3 py-1 rounded-full bg-white/45 backdrop-blur-sm border border-black/10 text-[11px] font-mono font-bold uppercase tracking-[0.18em] text-gn-highlight">
            {experiences.length} {experiences.length === 1 ? 'Credencial' : 'Credenciais'}
          </span>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {loading
          ? [0, 1, 2].map((idx) => (
              <div
                key={idx}
                className="h-[430px] rounded-2xl border border-black/10 bg-white/40 backdrop-blur-md p-6 animate-pulse flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="w-14 h-2.5 mx-auto rounded-full bg-gn-surface/30" />
                  <div className="h-4 w-32 bg-gn-surface/25 rounded" />
                  <div className="h-6 w-4/5 bg-gn-surface/30 rounded" />
                </div>
                <div className="h-12 w-full bg-gn-surface/25 rounded-xl" />
              </div>
            ))
          : experiences.map((exp, index) => {
              const meta = resolveBadgeMeta(exp);
              const Icon = meta.icon;
              const isActive = isBadgeActive(exp.period);
              const isFlipped = Boolean(flippedIds[exp.id]);
              const credentialCode = String(index + 1).padStart(2, '0');
              const deliverables = extractDeliverables(exp, meta.defaultDeliverables);
              const stackTags = extractStackTags(exp, meta.defaultStack);

              return (
                <FadeUp key={exp.id} delay={index * 0.05}>
                  <div className="id-badge-scene pt-3">
                    {/* Clipe metálico/grafite superior do crachá */}
                    <div aria-hidden="true" className="relative z-20 flex justify-center -mb-2.5 pointer-events-none">
                      <div className="w-8 h-4 rounded-t-md bg-gradient-to-b from-gn-surface to-gn-accent border border-black/25 shadow-sm flex items-center justify-center">
                        <div className="w-4 h-1 rounded-full bg-gn-bg/70" />
                      </div>
                    </div>

                    <div
                      role="button"
                      tabIndex={0}
                      aria-pressed={isFlipped}
                      aria-label={`${exp.role} na ${exp.company}. Clique para virar o crachá.`}
                      onClick={() => toggleFlip(exp.id)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          toggleFlip(exp.id);
                        }
                      }}
                      className={`id-badge-card cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-gn-highlight rounded-2xl ${
                        isFlipped ? 'is-flipped' : ''
                      }`}
                    >
                      {/* FRENTE DO CRACHÁ */}
                      <div className="id-badge-face id-badge-sheen rounded-2xl border border-black/15 bg-white/75 backdrop-blur-md shadow-[inset_0_1px_1px_rgba(255,255,255,0.85),0_12px_30px_rgba(0,0,0,0.08)] flex flex-col justify-between">
                        <div className="p-6 pb-4 space-y-5 flex-1 flex flex-col justify-between">
                          {/* Slot de Crachá + Tag Credential */}
                          <div className="space-y-4">
                            <div className="flex flex-col items-center gap-2 pt-1">
                              <div className="w-14 h-2.5 rounded-full bg-gn-bg border border-black/20 shadow-inner" />
                              <span className="text-[10px] font-mono font-bold uppercase tracking-[0.22em] text-gn-accent">
                                CREDENTIAL // {credentialCode}
                              </span>
                            </div>

                            {/* Cabeçalho: Ícone + Status + Período */}
                            <div className="flex items-center justify-between gap-2 pt-1">
                              <div className="p-2.5 rounded-xl bg-gn-bg/90 border border-black/10 text-gn-highlight shadow-xs">
                                <Icon size={20} />
                              </div>

                              <div className="flex flex-col items-end gap-1">
                                <span
                                  className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[9px] font-mono font-black uppercase tracking-widest border ${
                                    isActive
                                      ? 'bg-gn-highlight text-gn-bg border-gn-highlight'
                                      : 'bg-gn-surface/20 text-gn-highlight border-black/10'
                                  }`}
                                >
                                  <span
                                    className={`w-1.5 h-1.5 rounded-full ${
                                      isActive ? 'bg-gn-bg animate-pulse' : 'bg-gn-accent'
                                    }`}
                                  />
                                  {isActive ? 'ATIVO' : 'CONCLUÍDO'}
                                </span>
                                <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-gn-accent">
                                  {exp.period}
                                </span>
                              </div>
                            </div>
                          </div>

                          {/* Corpo Central */}
                          <div className="space-y-2 my-auto py-2">
                            <span className="text-xs font-mono font-bold uppercase tracking-wider text-gn-accent block">
                              @ {exp.company}
                            </span>
                            <h3 className="text-lg font-black text-gn-highlight leading-snug line-clamp-3">
                              {exp.role}
                            </h3>
                          </div>

                          {/* Código de Barras + Chamada de Flip */}
                          <div className="flex items-center justify-between gap-3 pt-2">
                            <div aria-hidden="true" className="flex items-center gap-0.5 h-5 opacity-45">
                              {BARCODE_WIDTHS.map((widthClass, bIdx) => (
                                <span
                                  key={bIdx}
                                  className={`${widthClass} h-full bg-gn-highlight rounded-[0.5px]`}
                                />
                              ))}
                            </div>
                            <span className="inline-flex items-center gap-1.5 text-[10px] font-mono font-bold text-gn-accent">
                              <span>Clique para ver entregas</span>
                              <RotateCw size={12} />
                            </span>
                          </div>
                        </div>

                        {/* Faixa de Identificação de Área na Base */}
                        <div className={`px-6 py-3 flex items-center justify-between ${meta.stripClass}`}>
                          <span className="text-[10px] font-mono font-black uppercase tracking-[0.2em] truncate">
                            {meta.areaLabel}
                          </span>
                          <span className="text-[9px] font-mono opacity-80 shrink-0">
                            ID #{exp.id}
                          </span>
                        </div>
                      </div>

                      {/* VERSO DO CRACHÁ (ESPECIFICAÇÃO TÉCNICA) */}
                      <div className="id-badge-face id-badge-back rounded-2xl border border-black/15 bg-white/85 backdrop-blur-md shadow-[inset_0_1px_1px_rgba(255,255,255,0.9),0_12px_30px_rgba(0,0,0,0.08)] p-6 flex flex-col justify-between gap-4">
                        <div className="space-y-3 overflow-y-auto pr-1">
                          <div className="flex items-center justify-between gap-2 border-b border-black/10 pb-2.5">
                            <div className="min-w-0">
                              <span className="text-[9px] font-mono font-bold uppercase tracking-widest text-gn-accent block">
                                CREDENTIAL // {credentialCode}
                              </span>
                              <p className="text-xs font-black text-gn-highlight truncate">
                                @ {exp.company}
                              </p>
                            </div>
                            <span className="text-[10px] font-mono font-bold text-gn-accent shrink-0">
                              {exp.period}
                            </span>
                          </div>

                          {/* 1. Descrição detalhada */}
                          <div className="space-y-1">
                            <h4 className="text-[10px] font-mono font-bold uppercase tracking-widest text-gn-accent">
                              Atuação & Escopo
                            </h4>
                            <p className="text-xs text-gn-text/90 leading-relaxed whitespace-pre-line">
                              {exp.description?.trim() ||
                                `${exp.role} com foco em entrega técnica contínua e confiabilidade operacional.`}
                            </p>
                          </div>

                          {/* 2. Principais Entregas / Impacto */}
                          <div className="space-y-1.5">
                            <h4 className="text-[10px] font-mono font-bold uppercase tracking-widest text-gn-accent">
                              Principais Entregas
                            </h4>
                            <ul className="space-y-1.5">
                              {deliverables.map((item) => (
                                <li
                                  key={item}
                                  className="flex items-start gap-2 text-[11px] text-gn-highlight leading-snug"
                                >
                                  <CheckCircle2 size={13} className="text-gn-accent shrink-0 mt-0.5" />
                                  <span>{item}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          {/* 3. Stack Utilizada */}
                          <div className="space-y-1.5">
                            <h4 className="text-[10px] font-mono font-bold uppercase tracking-widest text-gn-accent">
                              Stack Utilizada
                            </h4>
                            <div className="flex flex-wrap gap-1.5">
                              {stackTags.map((tag) => (
                                <span
                                  key={tag}
                                  className="px-2 py-0.5 rounded-md bg-gn-surface/15 border border-black/10 text-[10px] font-mono font-bold text-gn-highlight"
                                >
                                  {tag}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>

                        {/* 4. Botão Voltar à Frente */}
                        <div className="pt-2 border-t border-black/10 flex items-center justify-between">
                          <span className="text-[9px] font-mono uppercase tracking-widest text-gn-accent">
                            {meta.areaLabel}
                          </span>
                          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gn-highlight text-gn-bg text-[10px] font-mono font-bold uppercase tracking-wider">
                            <span>Voltar à frente</span>
                            <RotateCcw size={11} />
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </FadeUp>
              );
            })}
      </div>
    </section>
  );
}
