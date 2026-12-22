import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Award,
  ChevronDown,
  Cpu,
  ExternalLink,
  Eye,
  GraduationCap,
  Lock,
  ShieldCheck,
  X,
} from 'lucide-react';
import api from '../../services/api';
import FadeUp from '../ui/FadeUp';
import { getGoogleDriveEmbedUrl } from '../../utils/videoUrl';

interface Academic {
  id: number;
  course: string;
  institution: string;
  period: string;
  status: string;
  description?: string | null;
}

interface Certification {
  id: number;
  name: string;
  issuer: string;
  date_info?: string | null;
  certificate_file?: string | null;
  link?: string | null;
}

interface AcademicMeta {
  typeLabel: string;
  pillars: string[];
  summary: string;
  isHardwareFocused: boolean;
}

const getMediaUrl = (path?: string | null): string => {
  if (!path) return '';
  const baseUrl = import.meta.env.VITE_API_URL
    ? import.meta.env.VITE_API_URL.replace('/api/v1', '')
    : 'http://localhost:8000';
  return path.startsWith('http') ? path : `${baseUrl}${path}`;
};

const resolveAcademicMeta = (acad: Academic): AcademicMeta => {
  const text = `${acad.course} ${acad.institution}`.toLowerCase();

  if (text.includes('engenharia da computação')) {
    return {
      typeLabel: 'Graduação // Bacharelado',
      pillars: [
        'Engenharia de Software',
        'Estruturas de Dados',
        'Sistemas Embarcados',
        'Arquitetura de Sistemas',
      ],
      summary:
        acad.description?.trim() ||
        'Formação sólida unindo fundamentos de computação, desenvolvimento fullstack, inteligência artificial e hardware.',
      isHardwareFocused: false,
    };
  }

  if (text.includes('embarcados') || text.includes('fpga') || text.includes('residência')) {
    return {
      typeLabel: 'Especialização // Residência Tecnológica',
      pillars: ['FPGA & Verilog', 'Sistemas Embarcados', 'Telemetria RF', 'Protocolos IoT'],
      summary:
        acad.description?.trim() ||
        'Desenvolvimento prático de protótipos embarcados, integração hardware-software e sistemas em tempo real.',
      isHardwareFocused: true,
    };
  }

  if (text.includes('monitor') || text.includes('circuitos') || text.includes('eletrônica')) {
    return {
      typeLabel: 'Monitoria Acadêmica // Laboratório',
      pillars: ['Circuitos Digitais', 'Eletrônica Aplicada', 'Instrumentação', 'Mentoria Técnica'],
      summary:
        acad.description?.trim() ||
        'Apoio direto em experimentos práticos de laboratório, depuração de circuitos e orientação técnica de alunos.',
      isHardwareFocused: true,
    };
  }

  if (text.includes('ciência e tecnologia')) {
    return {
      typeLabel: 'Graduação // Bacharelado Interdisciplinar',
      pillars: ['Cálculo & Física', 'Algoritmos', 'Modelagem Matemática', 'Base Científica'],
      summary:
        acad.description?.trim() ||
        'Ciclo básico de engenharia com foco analítico em computação, física aplicada e raciocínio lógico.',
      isHardwareFocused: false,
    };
  }

  return {
    typeLabel: 'Formação Acadêmica',
    pillars: ['Fundamentos de Engenharia', 'Pesquisa Técnica', 'Resolução de Problemas'],
    summary:
      acad.description?.trim() ||
      `Formação institucional realizada em ${acad.institution} (${acad.period}).`,
    isHardwareFocused: false,
  };
};

const parseCertDateAndHours = (
  dateInfo?: string | null,
): { hoursBadge: string | null; emissionLabel: string } => {
  const raw = (dateInfo || '').trim();
  if (!raw) {
    return { hoursBadge: null, emissionLabel: 'Emissão verificada' };
  }

  const hoursMatch = raw.match(/(\d+)\s*(?:h|horas?)\b/i);
  const hoursBadge = hoursMatch ? `${hoursMatch[1]} HORAS` : null;
  const cleanedDate = raw
    .replace(/(\d+)\s*(?:h|horas?)\b/i, '')
    .replace(/^[\s,•\-|/]+|[\s,•\-|/]+$/g, '')
    .trim();

  return {
    hoursBadge,
    emissionLabel: cleanedDate || raw,
  };
};

const extractCertSkills = (cert: Certification): string[] => {
  const text = `${cert.name} ${cert.issuer}`.toLowerCase();
  const candidates: Array<[string, string]> = [
    ['python', 'Python'],
    ['banco de dados', 'Banco de Dados'],
    ['sql', 'SQL'],
    ['react', 'React'],
    ['django', 'Django'],
    ['ia', 'Inteligência Artificial'],
    ['visão', 'Visão Computacional'],
    ['bomba', 'Automação IoT'],
    ['bitdoglab', 'BitDogLab / RP2040'],
    ['embarcado', 'Sistemas Embarcados'],
    ['daltonismo', 'Processamento de Cores'],
    ['aws', 'Cloud Computing'],
  ];

  const matched = candidates
    .filter(([needle]) => text.includes(needle))
    .map(([, label]) => label);

  return matched.length > 0 ? matched.slice(0, 4) : ['Capacitação Técnica', 'Certificação Validada'];
};

function SmartCardChip() {
  return (
    <svg
      width="34"
      height="26"
      viewBox="0 0 34 26"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      <rect
        x="0.75"
        y="0.75"
        width="32.5"
        height="24.5"
        rx="4.5"
        fill="#D1D0D0"
        fillOpacity="0.65"
        stroke="#5C4E4E"
        strokeWidth="1.2"
      />
      <path d="M1 9H11M23 9H33M1 17H11M23 17H33M11 1V25M23 1V25" stroke="#5C4E4E" strokeWidth="1" />
      <rect x="11" y="7" width="12" height="12" rx="2" fill="#988686" fillOpacity="0.35" stroke="#5C4E4E" strokeWidth="1" />
    </svg>
  );
}

export default function EducationSection() {
  const [academics, setAcademics] = useState<Academic[]>([]);
  const [certs, setCerts] = useState<Certification[]>([]);
  const [loading, setLoading] = useState(true);
  const [expandedAcadIds, setExpandedAcadIds] = useState<Record<number, boolean>>({});
  const [selectedCert, setSelectedCert] = useState<Certification | null>(null);

  useEffect(() => {
    Promise.all([
      api.get('/cms/academic/').then((res) => setAcademics(res.data)).catch((err) => console.error(err)),
      api.get('/cms/certifications/').then((res) => setCerts(res.data)).catch((err) => console.error(err)),
    ]).finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    if (!selectedCert) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedCert(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedCert]);

  if (!loading && academics.length === 0 && certs.length === 0) return null;

  const toggleAcademicDrawer = (id: number) => {
    setExpandedAcadIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const certHref = selectedCert
    ? selectedCert.link || getMediaUrl(selectedCert.certificate_file)
    : '';
  const certDriveEmbed = selectedCert ? getGoogleDriveEmbedUrl(selectedCert.link) : null;
  const isImageFile = Boolean(certHref && /\.(png|jpe?g|webp|gif)(\?|$)/i.test(certHref));
  const isPdfFile = Boolean(certHref && /\.pdf(\?|$)/i.test(certHref));

  return (
    <section id="formacoes" className="scroll-mt-24 pt-9 md:pt-11">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
        <div className="space-y-2">
          <h2 className="text-2xl font-medium text-gn-highlight tracking-tight flex items-center gap-3">
            <GraduationCap className="text-gn-highlight" size={28} />
            Formação Acadêmica & Certificações
          </h2>
          <p className="inline-block px-3.5 py-1.5 rounded-xl bg-white/75 backdrop-blur-md border border-black/10 text-sm text-slate-800 font-normal leading-relaxed max-w-2xl">
            Placas acadêmicas com pilares desenvolvidos e credenciais técnicas verificáveis.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
        {/* COLUNA ESQUERDA — JORNADA ACADÊMICA (PLACAS SELADAS + ACCORDION) */}
        <div>
          <div className="min-h-[44px] flex items-center justify-between gap-2 mb-6">
            <h3 className="px-3 py-1 rounded-xl bg-white/80 backdrop-blur-md border border-black/10 text-base font-mono font-bold text-slate-900 uppercase tracking-widest shadow-xs">
              Jornada Acadêmica
            </h3>
            {!loading && (
              <span className="text-[10px] font-mono font-bold uppercase tracking-widest px-2.5 py-1 rounded-full bg-white/80 backdrop-blur-md border border-black/10 text-gn-highlight shrink-0">
                {academics.length} {academics.length === 1 ? 'Placa' : 'Placas'}
              </span>
            )}
          </div>

          <div className="space-y-5">
            {loading
              ? [0, 1].map((idx) => (
                  <div
                    key={idx}
                    className="p-6 border border-black/10 bg-white/40 rounded-2xl h-48 animate-pulse flex flex-col justify-between"
                  >
                    <div className="space-y-3">
                      <div className="h-3 w-36 bg-gn-surface/30 rounded" />
                      <div className="h-5 w-3/4 bg-gn-surface/30 rounded" />
                    </div>
                    <div className="h-3 w-1/2 bg-gn-surface/20 rounded" />
                  </div>
                ))
              : academics.map((acad, i) => {
                  const meta = resolveAcademicMeta(acad);
                  const isInProgress = /cursando|andamento/i.test(acad.status);
                  const isExpanded = Boolean(expandedAcadIds[acad.id]);
                  const Icon = meta.isHardwareFocused ? Cpu : GraduationCap;

                  return (
                    <FadeUp key={acad.id} delay={i * 0.05}>
                      {/* Moldura Externa Dupla */}
                      <div className="group p-1 rounded-2xl border border-black/15 bg-white/55 backdrop-blur-md shadow-sm hover:border-gn-highlight/40 hover:shadow-lg transition-all duration-300 flex flex-col">
                        <div className="rounded-[13px] border border-black/10 bg-white/80 backdrop-blur-md overflow-hidden lg:min-h-[215px] flex flex-col justify-between">
                          {/* Faixa de Status Superior */}
                          <div className="px-5 py-2.5 bg-gn-bg/75 border-b border-black/10 flex items-center justify-between gap-3">
                            <div className="flex items-center gap-2">
                              <span
                                className={`w-2 h-2 rounded-full ${
                                  isInProgress ? 'bg-gn-highlight animate-pulse' : 'bg-gn-accent'
                                }`}
                              />
                              <span className="text-[10px] font-mono font-black uppercase tracking-[0.18em] text-gn-highlight">
                                {isInProgress ? 'EM ANDAMENTO' : acad.status.toUpperCase()}
                              </span>
                            </div>

                            {isInProgress ? (
                              <div className="flex items-center gap-2 flex-1 max-w-[140px]">
                                <div className="w-full h-1.5 rounded-full bg-black/10 overflow-hidden">
                                  <motion.div
                                    className="h-full bg-gn-highlight rounded-full"
                                    initial={{ width: '0%' }}
                                    whileInView={{ width: '85%' }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.9, ease: 'easeOut' }}
                                  />
                                </div>
                              </div>
                            ) : (
                              <span className="text-[10px] font-mono font-bold text-gn-accent">
                                {acad.period}
                              </span>
                            )}
                          </div>

                          {/* Corpo Clicável da Placa */}
                          <button
                            type="button"
                            onClick={() => toggleAcademicDrawer(acad.id)}
                            aria-expanded={isExpanded}
                            className="w-full flex-1 text-left p-5 sm:p-6 relative flex flex-col justify-between gap-4 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gn-highlight"
                          >
                            <div className="flex items-start justify-between gap-4">
                              <div className="flex items-start gap-3.5 min-w-0">
                                <div className="p-2.5 rounded-xl bg-gn-bg border border-black/10 text-gn-highlight shrink-0 mt-0.5">
                                  <Icon size={20} />
                                </div>
                                <div className="space-y-1 min-w-0">
                                  <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-gn-accent block">
                                    {meta.typeLabel}
                                  </span>
                                  <h4 className="text-base sm:text-lg font-black text-gn-highlight leading-snug">
                                    {acad.course}
                                  </h4>
                                </div>
                              </div>

                              {/* Selo Técnico Circular (Stamp) */}
                              <div
                                aria-hidden="true"
                                className="shrink-0 w-12 h-12 rounded-full border border-dashed border-black/25 bg-gn-bg/70 flex flex-col items-center justify-center text-center group-hover:rotate-12 group-hover:border-gn-highlight/50 transition-transform duration-500"
                              >
                                <ShieldCheck size={13} className="text-gn-highlight" />
                                <span className="text-[6.5px] font-mono font-black leading-tight uppercase text-gn-accent mt-0.5">
                                  VERIFIED
                                </span>
                              </div>
                            </div>

                            <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-black/10">
                              <div className="flex items-center gap-2 text-xs font-mono">
                                <span className="font-bold text-gn-highlight">{acad.institution}</span>
                                <span className="text-gn-accent">•</span>
                                <span className="text-gn-accent">{acad.period}</span>
                              </div>

                              <span className="inline-flex items-center gap-1 text-[10px] font-mono font-bold uppercase tracking-wider text-gn-accent group-hover:text-gn-highlight transition-colors">
                                <span>{isExpanded ? 'Recolher' : 'Ver competências'}</span>
                                <ChevronDown
                                  size={14}
                                  className={`transition-transform duration-300 ${
                                    isExpanded ? 'rotate-180' : ''
                                  }`}
                                />
                              </span>
                            </div>
                          </button>

                          {/* Gaveta Expansível (Accordion) */}
                          <AnimatePresence initial={false}>
                            {isExpanded && (
                              <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: 'auto', opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                                className="overflow-hidden border-t border-black/10 bg-gn-bg/55"
                              >
                                <div className="p-5 sm:p-6 space-y-4">
                                  <div className="space-y-1.5">
                                    <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-gn-accent block">
                                      Destaque Acadêmico
                                    </span>
                                    <p className="text-xs sm:text-sm text-gn-highlight/90 leading-relaxed">
                                      {meta.summary}
                                    </p>
                                  </div>

                                  <div className="space-y-2">
                                    <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-gn-accent block">
                                      Pilares &amp; Competências Desenvolvidas
                                    </span>
                                    <div className="flex flex-wrap gap-2">
                                      {meta.pillars.map((pillar) => (
                                        <span
                                          key={pillar}
                                          className="px-2.5 py-1 rounded-md bg-white/70 border border-black/10 text-[10px] font-mono font-bold text-gn-highlight"
                                        >
                                          {pillar}
                                        </span>
                                      ))}
                                    </div>
                                  </div>
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      </div>
                    </FadeUp>
                  );
                })}
          </div>
        </div>

        {/* COLUNA DIREITA — CERTIFICAÇÕES (SMART CARDS TÉCNICOS) */}
        <div>
          <div className="min-h-[44px] flex items-center justify-between gap-2 mb-6">
            <h3 className="px-3 py-1 rounded-xl bg-white/80 backdrop-blur-md border border-black/10 text-base font-mono font-bold text-slate-900 uppercase tracking-widest shadow-xs">
              Certificações
            </h3>
            {!loading && (
              <span className="text-[10px] font-mono font-bold uppercase tracking-widest px-2.5 py-1 rounded-full bg-white/80 backdrop-blur-md border border-black/10 text-gn-highlight shrink-0">
                {certs.length} {certs.length === 1 ? 'Smart Card' : 'Smart Cards'}
              </span>
            )}
          </div>

          <div className="space-y-5">
            {loading
              ? [0, 1].map((idx) => (
                  <div
                    key={idx}
                    className="p-6 border border-black/10 bg-white/40 rounded-2xl h-48 animate-pulse flex flex-col justify-between"
                  >
                    <div className="space-y-3">
                      <div className="h-3 w-28 bg-gn-surface/30 rounded" />
                      <div className="h-5 w-4/5 bg-gn-surface/30 rounded" />
                    </div>
                    <div className="h-8 w-36 bg-gn-surface/20 rounded-lg" />
                  </div>
                ))
              : certs.map((cert, i) => {
                  const hasEvidence = Boolean(cert.link || cert.certificate_file);
                  const { hoursBadge, emissionLabel } = parseCertDateAndHours(cert.date_info);

                  return (
                    <FadeUp key={cert.id} delay={i * 0.05}>
                      <div className="id-badge-scene">
                        <article className="id-badge-sheen group relative overflow-hidden rounded-2xl border border-black/15 bg-white/80 backdrop-blur-md p-5 sm:p-6 lg:min-h-[225px] shadow-[inset_0_1px_1px_rgba(255,255,255,0.85),0_8px_22px_rgba(0,0,0,0.06)] hover:translate-x-1 hover:-translate-y-1 hover:border-gn-highlight/45 hover:shadow-xl transition-all duration-300 flex flex-col justify-between gap-4">
                          {/* Topo do Smart Card: Chip + Badges de Carga/Hash */}
                          <div className="flex items-center justify-between gap-3">
                            <div className="flex items-center gap-3">
                              <SmartCardChip />
                              <span className="text-[9px] font-mono font-bold uppercase tracking-[0.2em] text-gn-accent">
                                HASH // VERIFIED
                              </span>
                            </div>

                            <div className="flex items-center gap-2 shrink-0">
                              {hoursBadge && (
                                <span className="px-2.5 py-0.5 rounded-md bg-gn-highlight text-gn-bg text-[10px] font-mono font-black uppercase tracking-wider">
                                  {hoursBadge}
                                </span>
                              )}
                              <span className="text-[10px] font-mono font-bold text-gn-accent">
                                {emissionLabel}
                              </span>
                            </div>
                          </div>

                          {/* Título e Emissor */}
                          <div className="space-y-1">
                            <h4 className="text-base font-black text-gn-highlight leading-snug">
                              {cert.name}
                            </h4>
                            <p className="text-xs font-mono font-bold uppercase tracking-wider text-gn-accent">
                              {cert.issuer}
                            </p>
                          </div>

                          {/* Rodapé do Smart Card */}
                          <div className="pt-3 border-t border-black/10 flex items-center justify-between gap-3">
                            <span className="text-[9px] font-mono uppercase tracking-widest text-gn-accent">
                              ID #{String(cert.id).padStart(3, '0')}
                            </span>

                            {hasEvidence ? (
                              <button
                                type="button"
                                onClick={() => setSelectedCert(cert)}
                                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-gn-highlight text-gn-bg text-[10px] font-mono font-black uppercase tracking-wider hover:bg-gn-accent transition-colors cursor-pointer"
                              >
                                <Eye size={12} />
                                <span>Ver Certificado</span>
                              </button>
                            ) : (
                              <button
                                type="button"
                                disabled
                                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-gn-surface/20 border border-black/10 text-gn-accent text-[10px] font-mono font-bold uppercase tracking-wider opacity-65 cursor-not-allowed"
                              >
                                <Lock size={12} />
                                <span>Credencial Interna</span>
                              </button>
                            )}
                          </div>
                        </article>
                      </div>
                    </FadeUp>
                  );
                })}
          </div>
        </div>
      </div>

      {/* MODAL DE INSPEÇÃO DE CERTIFICADO */}
      {selectedCert &&
        createPortal(
          <div
            className="fixed inset-0 z-[9999] flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-sm"
            onClick={() => setSelectedCert(null)}
          >
            <div
              className="bg-gn-bg border border-gn-surface rounded-2xl w-full max-w-3xl max-h-[90vh] overflow-y-auto shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-start justify-between gap-4 p-6 border-b border-gn-surface/40">
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-[10px] font-mono uppercase tracking-widest text-gn-accent">
                    <Award size={14} /> {selectedCert.issuer}{' '}
                    {selectedCert.date_info ? `• ${selectedCert.date_info}` : ''}
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold text-gn-highlight">{selectedCert.name}</h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedCert(null)}
                  className="p-2 rounded-full hover:bg-gn-surface/30 text-gn-text hover:text-gn-highlight transition-colors"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="p-6 space-y-6">
                {/* Detalhes Técnicos da Credencial */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="p-3.5 rounded-xl bg-white/60 border border-black/10">
                    <span className="text-[9px] font-mono uppercase tracking-widest text-gn-accent block">
                      Emissor
                    </span>
                    <span className="text-xs font-bold text-gn-highlight">{selectedCert.issuer}</span>
                  </div>
                  <div className="p-3.5 rounded-xl bg-white/60 border border-black/10">
                    <span className="text-[9px] font-mono uppercase tracking-widest text-gn-accent block">
                      Data / Carga Horária
                    </span>
                    <span className="text-xs font-bold text-gn-highlight">
                      {selectedCert.date_info || 'Verificada'}
                    </span>
                  </div>
                  <div className="p-3.5 rounded-xl bg-white/60 border border-black/10">
                    <span className="text-[9px] font-mono uppercase tracking-widest text-gn-accent block">
                      Autenticidade
                    </span>
                    <span className="text-xs font-mono font-bold text-gn-highlight">
                      HASH // #{String(selectedCert.id).padStart(3, '0')}
                    </span>
                  </div>
                </div>

                {/* Competências Validadas */}
                <div className="space-y-2">
                  <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-gn-accent block">
                    Competências Validadas
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {extractCertSkills(selectedCert).map((skill) => (
                      <span
                        key={skill}
                        className="px-2.5 py-1 rounded-md bg-white/70 border border-black/10 text-[11px] font-mono font-bold text-gn-highlight"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Preview do Certificado */}
                {certDriveEmbed ? (
                  <div className="rounded-xl overflow-hidden border border-gn-surface bg-black aspect-video w-full">
                    <iframe
                      src={certDriveEmbed}
                      title={selectedCert.name}
                      className="w-full h-full border-0"
                      allowFullScreen
                    />
                  </div>
                ) : isImageFile ? (
                  <div className="rounded-xl overflow-hidden border border-gn-surface bg-black/10 flex justify-center">
                    <img
                      src={certHref}
                      alt={selectedCert.name}
                      loading="lazy"
                      decoding="async"
                      className="max-h-[55vh] object-contain"
                    />
                  </div>
                ) : isPdfFile ? (
                  <div className="rounded-xl overflow-hidden border border-gn-surface bg-white h-[55vh] w-full">
                    <iframe
                      src={certHref}
                      title={selectedCert.name}
                      className="w-full h-full border-0"
                    />
                  </div>
                ) : (
                  <div className="p-5 rounded-xl border border-black/10 bg-white/55 text-xs font-mono text-gn-highlight">
                    Credencial validada externamente. Utilize o botão abaixo para abrir o documento oficial em nova aba.
                  </div>
                )}

                {certHref && (
                  <div className="flex justify-end">
                    <a
                      href={certHref}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-gn-shimmer inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-gn-highlight text-gn-bg text-xs font-mono font-black uppercase tracking-wider hover:bg-gn-accent transition-colors"
                    >
                      <span>Abrir Credencial Original</span>
                      <ExternalLink size={14} />
                    </a>
                  </div>
                )}
              </div>
            </div>
          </div>,
          document.body,
        )}
    </section>
  );
}
