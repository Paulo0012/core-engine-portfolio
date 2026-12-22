import { useEffect, useState } from 'react';
import type { ComponentType } from 'react';
import { AnimatePresence, LayoutGroup, motion } from 'framer-motion';
import {
  ArrowRightLeft,
  Compass,
  Cpu,
  Database,
  Layers,
  Pin,
  ScanEye,
  Workflow,
} from 'lucide-react';
import api from '../services/api';
import type { SkillItem } from '../services/cms.api';
import BeamCard from './ui/BeamCard';

type SkillDomainId = 'all' | 'software' | 'data' | 'ai_hardware';

type TelemetryKind =
  | 'software'
  | 'automation'
  | 'data'
  | 'etl'
  | 'ml'
  | 'crispdm'
  | 'iot';

interface DomainFilterOption {
  id: SkillDomainId;
  label: string;
}

interface SkillPillar {
  code: string;
  title: string;
  domain: Exclude<SkillDomainId, 'all'>;
  telemetry: TelemetryKind;
  description: string;
  practicalApplication: string;
  tags: string[];
  icon: ComponentType<{ size?: number; className?: string }>;
  wide?: boolean;
}

const DOMAIN_FILTERS: DomainFilterOption[] = [
  { id: 'all', label: 'Todos (07)' },
  { id: 'software', label: 'Software & Arquitetura' },
  { id: 'data', label: 'Dados & ETL' },
  { id: 'ai_hardware', label: 'IA & Hardware' },
];

const SKILL_PILLARS: SkillPillar[] = [
  {
    code: '01',
    title: 'Engenharia de Software',
    domain: 'software',
    telemetry: 'software',
    description:
      'Arquitetura limpa, APIs RESTful escaláveis, design patterns, controle de acesso (RBAC) e testes automatizados.',
    practicalApplication: 'Sistemas Operacionais (SGV), Plataformas Web e CMS Proprietário',
    tags: ['Clean Architecture', 'REST APIs', 'RBAC', 'Testes'],
    icon: Layers,
  },
  {
    code: '02',
    title: 'Automação de Processos',
    domain: 'software',
    telemetry: 'automation',
    description:
      'Eliminação de gargalos operacionais manuais com scripts inteligentes, bots, integrações de sistemas e filas assíncronas.',
    practicalApplication: 'Rotinas Administrativas, Escalas, Webhooks e Bots Operacionais',
    tags: ['Bots & Scripts', 'Integrações', 'Filas Assíncronas', 'RPA'],
    icon: Workflow,
  },
  {
    code: '03',
    title: 'Engenharia & Análise de Dados',
    domain: 'data',
    telemetry: 'data',
    description:
      'Modelagem relacional, otimização de consultas SQL, construção de data warehouses e dashboards executivos de decisão.',
    practicalApplication: 'BI Operacional (SEAP-MA), Indicadores Executivos e Auditoria SQL',
    tags: ['Modelagem SQL', 'Data Warehouse', 'Dashboards', 'Performance'],
    icon: Database,
  },
  {
    code: '04',
    title: 'Pipelines ETL & ELT',
    domain: 'data',
    telemetry: 'etl',
    description:
      'Extração, transformação e carregamento de grandes volumes de dados heterogêneos com tratamento de qualidade e consistência.',
    practicalApplication: 'Consolidadores Multi-Fonte, Saneamento de Base e Data Quality',
    tags: ['Extração', 'Transformação', 'Data Quality', 'Ingestão'],
    icon: ArrowRightLeft,
  },
  {
    code: '05',
    title: 'Machine Learning & Visão Computacional',
    domain: 'ai_hardware',
    telemetry: 'ml',
    description:
      'Treinamento, validação e deploy em produção de modelos preditivos e detecção de objetos em tempo real.',
    practicalApplication: 'P&D Visão Computacional (Equatorial/IFMA), Biometria e Libras IA',
    tags: ['YOLOv11', 'OpenCV', 'Deploy ML', 'Tempo Real'],
    icon: ScanEye,
  },
  {
    code: '06',
    title: 'Metodologia CRISP-DM',
    domain: 'ai_hardware',
    telemetry: 'crispdm',
    description:
      'Estruturação rigorosa de projetos de dados e IA, desde o entendimento do negócio e preparação dos dados até o monitoramento contínuo.',
    practicalApplication: 'Projetos Deep Tech (FAPEMA), Governança de Datasets e MLOps',
    tags: ['Business Goal', 'Data Prep', 'Validação', 'Monitoramento'],
    icon: Compass,
  },
  {
    code: '07',
    title: 'Sistemas Embarcados & IoT',
    domain: 'ai_hardware',
    telemetry: 'iot',
    description:
      'Integração hardware-software, telemetria, protocolos industriais e prototipagem eletrônica resiliente.',
    practicalApplication: 'Automação Wi-Fi (EmbarcaTech), Circuitos Digitais (UFMA) e Sensores',
    tags: ['MQTT', 'FPGA / MCU', 'Telemetria', 'Prototipagem'],
    icon: Cpu,
    wide: true,
  },
];

function SkillTelemetrySvg({
  kind,
  isFocused,
}: {
  kind: TelemetryKind;
  isFocused: boolean;
}) {
  const pulseDuration = isFocused ? 1.15 : 2.5;
  const strokeMain = 'currentColor';

  switch (kind) {
    case 'software':
      return (
        <svg
          viewBox="0 0 64 32"
          className={`w-16 h-8 transition-opacity duration-300 ${
            isFocused ? 'text-gn-highlight opacity-95' : 'text-gn-accent opacity-65'
          }`}
          aria-hidden="true"
        >
          <rect x="3" y="8" width="14" height="16" rx="2.5" fill="none" stroke={strokeMain} strokeWidth="1.4" />
          <rect x="25" y="4" width="14" height="10" rx="2" fill="none" stroke={strokeMain} strokeWidth="1.4" />
          <rect x="25" y="18" width="14" height="10" rx="2" fill="none" stroke={strokeMain} strokeWidth="1.4" />
          <rect x="47" y="8" width="14" height="16" rx="2.5" fill="none" stroke={strokeMain} strokeWidth="1.4" />
          <line x1="17" y1="16" x2="25" y2="9" stroke={strokeMain} strokeWidth="1.2" strokeDasharray="2 2" />
          <line x1="17" y1="16" x2="25" y2="23" stroke={strokeMain} strokeWidth="1.2" strokeDasharray="2 2" />
          <line x1="39" y1="9" x2="47" y2="16" stroke={strokeMain} strokeWidth="1.2" />
          <line x1="39" y1="23" x2="47" y2="16" stroke={strokeMain} strokeWidth="1.2" />
          <motion.circle
            cx={0}
            cy={0}
            r="2"
            fill={strokeMain}
            initial={{ x: 17, y: 16, opacity: 0.3 }}
            animate={{ x: [17, 25, 39, 47], y: [16, 9, 9, 16], opacity: [0.3, 1, 1, 0.3] }}
            transition={{ duration: pulseDuration, repeat: Infinity, ease: 'linear' }}
          />
        </svg>
      );

    case 'automation':
      return (
        <svg
          viewBox="0 0 64 32"
          className={`w-16 h-8 transition-opacity duration-300 ${
            isFocused ? 'text-gn-highlight opacity-95' : 'text-gn-accent opacity-65'
          }`}
          aria-hidden="true"
        >
          <motion.g
            style={{ originX: '18px', originY: '16px' }}
            animate={{ rotate: 360 }}
            transition={{ duration: isFocused ? 2.4 : 6, repeat: Infinity, ease: 'linear' }}
          >
            <circle cx="18" cy="16" r="7" fill="none" stroke={strokeMain} strokeWidth="1.5" strokeDasharray="3 2.5" />
            <circle cx="18" cy="16" r="2.5" fill="none" stroke={strokeMain} strokeWidth="1.3" />
          </motion.g>
          <motion.g
            style={{ originX: '34px', originY: '16px' }}
            animate={{ rotate: -360 }}
            transition={{ duration: isFocused ? 2.4 : 6, repeat: Infinity, ease: 'linear' }}
          >
            <circle cx="34" cy="16" r="5" fill="none" stroke={strokeMain} strokeWidth="1.4" strokeDasharray="2.5 2" />
            <circle cx="34" cy="16" r="1.8" fill={strokeMain} />
          </motion.g>
          <line x1="41" y1="16" x2="58" y2="16" stroke={strokeMain} strokeWidth="1.3" strokeDasharray="2 2" />
          <motion.circle
            cx={0}
            cy={16}
            r="2.2"
            fill={strokeMain}
            initial={{ x: 42, opacity: 0.3 }}
            animate={{ x: [42, 58], opacity: [0.3, 1, 0.3] }}
            transition={{ duration: pulseDuration, repeat: Infinity, ease: 'easeInOut' }}
          />
        </svg>
      );

    case 'data':
      return (
        <svg
          viewBox="0 0 64 32"
          className={`w-16 h-8 transition-opacity duration-300 ${
            isFocused ? 'text-gn-highlight opacity-95' : 'text-gn-accent opacity-65'
          }`}
          aria-hidden="true"
        >
          <line x1="6" y1="27" x2="58" y2="27" stroke={strokeMain} strokeWidth="1.2" opacity="0.5" />
          {[
            { x: 10, base: 14, peak: 8, delay: 0 },
            { x: 20, base: 10, peak: 5, delay: 0.2 },
            { x: 30, base: 17, peak: 9, delay: 0.4 },
            { x: 40, base: 7, peak: 4, delay: 0.6 },
            { x: 50, base: 12, peak: 6, delay: 0.8 },
          ].map((bar) => (
            <motion.rect
              key={bar.x}
              x={bar.x}
              y={bar.base}
              width="5"
              height={26 - bar.base}
              rx="1.2"
              fill={strokeMain}
              style={{ originX: `${bar.x + 2.5}px`, originY: '26px' }}
              initial={{ scaleY: 1 }}
              animate={{
                scaleY: [1, (26 - bar.peak) / (26 - bar.base), 1],
              }}
              transition={{
                duration: pulseDuration + 0.4,
                delay: bar.delay,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />
          ))}
        </svg>
      );

    case 'etl':
      return (
        <svg
          viewBox="0 0 64 32"
          className={`w-16 h-8 transition-opacity duration-300 ${
            isFocused ? 'text-gn-highlight opacity-95' : 'text-gn-accent opacity-65'
          }`}
          aria-hidden="true"
        >
          <rect x="4" y="9" width="12" height="14" rx="2" fill="none" stroke={strokeMain} strokeWidth="1.4" />
          <polygon points="26,8 38,8 34,24 30,24" fill="none" stroke={strokeMain} strokeWidth="1.4" />
          <rect x="48" y="9" width="12" height="14" rx="2" fill="none" stroke={strokeMain} strokeWidth="1.4" />
          <line x1="16" y1="16" x2="27" y2="16" stroke={strokeMain} strokeWidth="1.2" />
          <line x1="37" y1="16" x2="48" y2="16" stroke={strokeMain} strokeWidth="1.2" />
          <motion.circle
            cx={0}
            cy={16}
            r="2.2"
            fill={strokeMain}
            initial={{ x: 10, opacity: 0.35 }}
            animate={{ x: [10, 32, 54], opacity: [0.35, 1, 0.35] }}
            transition={{ duration: pulseDuration, repeat: Infinity, ease: 'linear' }}
          />
        </svg>
      );

    case 'ml':
      return (
        <svg
          viewBox="0 0 64 32"
          className={`w-16 h-8 transition-opacity duration-300 ${
            isFocused ? 'text-gn-highlight opacity-95' : 'text-gn-accent opacity-65'
          }`}
          aria-hidden="true"
        >
          <path d="M12 6 H6 V12 M52 6 H58 V12 M12 26 H6 V20 M52 26 H58 V20" fill="none" stroke={strokeMain} strokeWidth="1.5" />
          <circle cx="22" cy="11" r="2.2" fill={strokeMain} />
          <circle cx="22" cy="21" r="2.2" fill={strokeMain} />
          <circle cx="42" cy="16" r="2.5" fill={strokeMain} />
          <line x1="22" y1="11" x2="42" y2="16" stroke={strokeMain} strokeWidth="1.2" opacity="0.7" />
          <line x1="22" y1="21" x2="42" y2="16" stroke={strokeMain} strokeWidth="1.2" opacity="0.7" />
          <motion.line
            x1="14"
            y1="0"
            x2="50"
            y2="0"
            stroke={strokeMain}
            strokeWidth="1.3"
            initial={{ y: 7, opacity: 0.25 }}
            animate={{ y: [7, 25, 7], opacity: [0.25, 0.95, 0.25] }}
            transition={{ duration: pulseDuration + 0.3, repeat: Infinity, ease: 'easeInOut' }}
          />
        </svg>
      );

    case 'crispdm':
      return (
        <svg
          viewBox="0 0 64 32"
          className={`w-16 h-8 transition-opacity duration-300 ${
            isFocused ? 'text-gn-highlight opacity-95' : 'text-gn-accent opacity-65'
          }`}
          aria-hidden="true"
        >
          <circle cx="32" cy="16" r="10.5" fill="none" stroke={strokeMain} strokeWidth="1.2" opacity="0.35" />
          <motion.circle
            cx="32"
            cy="16"
            r="10.5"
            fill="none"
            stroke={strokeMain}
            strokeWidth="1.7"
            strokeDasharray="18 48"
            style={{ originX: '32px', originY: '16px' }}
            animate={{ rotate: 360 }}
            transition={{ duration: isFocused ? 2.2 : 5, repeat: Infinity, ease: 'linear' }}
          />
          <circle cx="32" cy="5.5" r="2" fill={strokeMain} />
          <circle cx="42.5" cy="16" r="2" fill={strokeMain} />
          <circle cx="32" cy="26.5" r="2" fill={strokeMain} />
          <circle cx="21.5" cy="16" r="2" fill={strokeMain} />
        </svg>
      );

    case 'iot':
      return (
        <svg
          viewBox="0 0 64 32"
          className={`w-16 h-8 transition-opacity duration-300 ${
            isFocused ? 'text-gn-highlight opacity-95' : 'text-gn-accent opacity-65'
          }`}
          aria-hidden="true"
        >
          <motion.path
            d="M4 16 L14 16 L19 7 L25 25 L31 11 L36 20 L41 16 L60 16"
            fill="none"
            stroke={strokeMain}
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            animate={{ pathLength: [0.35, 1, 0.35], opacity: [0.55, 1, 0.55] }}
            transition={{ duration: pulseDuration + 0.2, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.circle
            cx="41"
            cy="16"
            r="2.4"
            fill={strokeMain}
            style={{ originX: '41px', originY: '16px' }}
            animate={{ scale: [1, 1.45, 1], opacity: [0.6, 1, 0.6] }}
            transition={{ duration: pulseDuration, repeat: Infinity, ease: 'easeInOut' }}
          />
        </svg>
      );
  }
}

export default function SkillsSection() {
  const [cmsSkills, setCmsSkills] = useState<SkillItem[]>([]);
  const [activeDomain, setActiveDomain] = useState<SkillDomainId>('all');
  const [hoveredCode, setHoveredCode] = useState<string | null>(null);
  const [pinnedCode, setPinnedCode] = useState<string | null>(null);

  useEffect(() => {
    api
      .get<SkillItem[]>('/cms/skills/')
      .then((res) => {
        if (Array.isArray(res.data)) setCmsSkills(res.data);
      })
      .catch(() => {
        // Falha silenciosa mantendo os 7 pilares visíveis
      });
  }, []);

  const filteredPillars =
    activeDomain === 'all'
      ? SKILL_PILLARS
      : SKILL_PILLARS.filter((pillar) => pillar.domain === activeDomain);

  const focusedCode = pinnedCode ?? hoveredCode;

  const groupedCmsSkills = cmsSkills.reduce<Record<string, SkillItem[]>>((acc, item) => {
    const key = item.category || 'Outras';
    if (!acc[key]) acc[key] = [];
    acc[key].push(item);
    return acc;
  }, {});
  const cmsCategories = Object.entries(groupedCmsSkills);

  const handleDomainSelect = (domainId: SkillDomainId) => {
    setActiveDomain(domainId);
    setPinnedCode(null);
    setHoveredCode(null);
  };

  const togglePinPillar = (code: string) => {
    setPinnedCode((prev) => (prev === code ? null : code));
  };

  return (
    <section id="habilidades" className="scroll-mt-24 pt-9 md:pt-11 space-y-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-3">
          <h2 className="inline-flex items-center gap-3 px-4 py-2 rounded-xl bg-white/80 backdrop-blur-md border border-black/10 shadow-sm text-2xl font-medium text-slate-900 tracking-tight">
            <Cpu className="text-slate-900" size={28} />
            Habilidades Específicas
          </h2>
          <p className="block px-4 py-2.5 rounded-2xl bg-white/80 backdrop-blur-md border border-black/10 shadow-sm text-sm text-slate-700 font-normal leading-relaxed max-w-2xl">
            Módulos de especialidade com telemetria visual e evidência prática de aplicação — do levantamento de dados e software corporativo até sistemas embarcados em produção.
          </p>
        </div>
        <span className="self-start md:self-auto px-3 py-1 rounded-full bg-white/80 backdrop-blur-md border border-black/15 text-[11px] font-mono font-bold uppercase tracking-[0.18em] text-slate-900 shrink-0 shadow-xs">
          {String(filteredPillars.length).padStart(2, '0')} Módulos Ativos
        </span>
      </div>

      {/* Barra de Filtro Rápido por Domínio */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <LayoutGroup id="skills-domain-tabs">
          <div
            role="tablist"
            aria-label="Filtrar módulos de habilidades por domínio"
            className="inline-flex flex-wrap items-center gap-1.5 p-1.5 rounded-2xl bg-white/75 backdrop-blur-md border border-black/15"
          >
            {DOMAIN_FILTERS.map((filter) => {
              const isSelected = activeDomain === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => handleDomainSelect(filter.id)}
                  className={`relative px-3.5 py-2 rounded-xl text-[11px] font-mono font-bold uppercase tracking-wider transition-colors ${
                    isSelected ? 'text-gn-bg' : 'text-gn-accent hover:text-gn-highlight'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="skills-domain-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-xl bg-gn-highlight shadow-sm"
                    />
                  )}
                  <span className="relative z-10">{filter.label}</span>
                </button>
              );
            })}
          </div>
        </LayoutGroup>

        <span className="text-[11px] font-mono text-gn-accent">
          {pinnedCode
            ? `Inspecionando módulo /${pinnedCode} (clique novamente para liberar)`
            : 'Passe o mouse ou clique em um módulo para inspecionar'}
        </span>
      </div>

      {/* Grid de Módulos Técnicos Encaixáveis */}
      <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <AnimatePresence mode="popLayout">
          {filteredPillars.map((pillar) => {
            const Icon = pillar.icon;
            const isFocused = focusedCode === pillar.code;
            const isPinned = pinnedCode === pillar.code;
            const isDimmed = focusedCode !== null && !isFocused;
            const useWideLayout = Boolean(pillar.wide && activeDomain === 'all');

            return (
              <motion.div
                key={pillar.code}
                layout
                initial={{ opacity: 0, y: 12, scale: 0.98 }}
                animate={{
                  opacity: isDimmed ? 0.6 : 1,
                  y: 0,
                  scale: isDimmed ? 0.99 : 1,
                }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                className={useWideLayout ? 'md:col-span-2 lg:col-span-3' : ''}
              >
                <BeamCard variant="hover" active={isFocused} radius="2xl" className="h-full">
                  <article
                    role="button"
                    tabIndex={0}
                    aria-pressed={isPinned}
                    onMouseEnter={() => setHoveredCode(pillar.code)}
                    onMouseLeave={() => setHoveredCode((prev) => (prev === pillar.code ? null : prev))}
                    onClick={() => togglePinPillar(pillar.code)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        togglePinPillar(pillar.code);
                      }
                    }}
                    className={`group h-full p-6 cursor-pointer transition-colors duration-300 flex flex-col justify-between gap-5 focus:outline-none ${
                      isFocused ? 'bg-white/80' : 'bg-white/75 hover:bg-white/80'
                    } ${useWideLayout ? 'lg:flex-row lg:items-center lg:gap-8' : ''}`}
                  >
                    <div className={`space-y-4 ${useWideLayout ? 'lg:flex-1' : ''}`}>
                      {/* Cabeçalho do Módulo + Micro-Visual SVG */}
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-center gap-3">
                          <div
                            className={`p-2.5 rounded-xl border transition-colors duration-300 ${
                              isFocused
                                ? 'bg-gn-highlight text-gn-bg border-gn-highlight'
                                : 'bg-gn-surface/15 border-black/15 text-gn-highlight'
                            }`}
                          >
                            <Icon size={20} />
                          </div>
                          <div>
                            <span className="text-[11px] font-mono font-bold text-gn-accent tracking-widest block">
                              SPEC // {pillar.code}
                            </span>
                            <div
                              className={`inline-flex items-center gap-1.5 mt-1 px-2 py-0.5 rounded-full border text-[9px] font-mono font-bold uppercase tracking-widest transition-all duration-300 ${
                                isFocused
                                  ? 'border-gn-highlight bg-gn-highlight text-gn-bg'
                                  : 'border-black/10 bg-gn-bg/75 text-gn-accent'
                              }`}
                            >
                              <span
                                className={`w-1.5 h-1.5 rounded-full ${
                                  isFocused ? 'bg-gn-bg animate-pulse' : 'bg-gn-accent/50'
                                }`}
                              />
                              <span>{isPinned ? 'Fixado' : 'Ativo'}</span>
                              {isPinned && <Pin size={9} />}
                            </div>
                          </div>
                        </div>

                        <div className="px-2 py-1 rounded-xl bg-gn-surface/10 border border-black/10 shrink-0">
                          <SkillTelemetrySvg kind={pillar.telemetry} isFocused={isFocused} />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <h3 className="text-lg font-bold text-gn-highlight tracking-tight">
                          {pillar.title}
                        </h3>
                        <p className="text-xs sm:text-sm text-gn-text/85 font-light leading-relaxed">
                          {pillar.description}
                        </p>
                      </div>
                    </div>

                    <div
                      className={`space-y-3 ${
                        useWideLayout ? 'lg:w-96 shrink-0 lg:border-l lg:border-black/10 lg:pl-6' : 'pt-3 border-t border-black/10'
                      }`}
                    >
                      <div className="flex flex-wrap gap-1.5">
                        {pillar.tags.map((tag) => (
                          <span
                            key={tag}
                            className={`px-2.5 py-1 rounded-md text-[10px] font-mono font-medium border transition-colors ${
                              isFocused
                                ? 'bg-gn-highlight/10 border-black/20 text-gn-highlight'
                                : 'bg-gn-surface/15 border-black/10 text-gn-highlight'
                            }`}
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      <div
                        className={`px-3 py-2 rounded-xl border text-[11px] leading-snug transition-colors duration-300 ${
                          isFocused
                            ? 'bg-gn-highlight/5 border-black/20 text-gn-highlight'
                            : 'bg-white/50 border-black/10 text-gn-accent'
                        }`}
                      >
                        <span className="font-mono font-bold uppercase tracking-wider text-[9px] block mb-0.5 text-gn-accent">
                          Aplicação Prática
                        </span>
                        <span className="font-medium text-gn-highlight/90">
                          {pillar.practicalApplication}
                        </span>
                      </div>
                    </div>
                  </article>
                </BeamCard>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </motion.div>

      {/* Habilidades Dinâmicas cadastradas pelo Admin CMS */}
      {cmsCategories.length > 0 && (
        <div className="mt-8 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-mono font-bold uppercase tracking-[0.25em] text-gn-accent">
              Competências Complementares
            </h3>
            <span className="text-[11px] font-mono text-gn-accent">
              {cmsSkills.length} {cmsSkills.length === 1 ? 'registro' : 'registros'}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {cmsCategories.map(([category, items]) => (
              <BeamCard key={category} variant="hover" radius="2xl" className="h-full">
                <div className="p-5 space-y-3 h-full bg-white/75">
                  <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-gn-highlight">
                    {category}
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {items.map((skill) => (
                      <span
                        key={skill.id ?? `${category}-${skill.name}`}
                        className="px-2.5 py-1 rounded-md text-[11px] font-mono bg-gn-surface/15 border border-black/10 text-gn-highlight"
                      >
                        {skill.name}
                        {skill.level ? (
                          <span className="text-gn-accent"> • {skill.level}</span>
                        ) : null}
                      </span>
                    ))}
                  </div>
                </div>
              </BeamCard>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
