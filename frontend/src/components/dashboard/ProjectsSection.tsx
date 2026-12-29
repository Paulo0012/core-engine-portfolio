import { useCallback, useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { 
  ExternalLink, X, Code2, PlayCircle, 
  FolderGit2, Cpu, Sparkles, ArrowUpRight, Activity, Share2, Check
} from 'lucide-react';
import BeamCard from '../ui/BeamCard';
import FadeUp from '../ui/FadeUp';
import {
  getDirectVideoUrl,
  getGoogleDriveEmbedUrl,
  getGoogleDriveThumbnailUrl,
  isGoogleDriveUrl,
} from '../../utils/videoUrl';

interface ProjectGallery {
  id: number;
  image: string;
  caption?: string;
}

interface Project {
  id: string | number;
  slug?: string;
  title: string;
  category?: string;
  status?: string;
  description?: string;
  problem_statement?: string;
  solution_architecture?: string;
  impact_metrics?: string;
  cover_image?: string;
  video_demo?: string;
  video_url?: string;
  technologies?: string[];
  live_demo?: string;
  github_link?: string;
  gallery?: ProjectGallery[];
}

interface ProjectsSectionProps {
  projects: Project[];
  loading?: boolean;
}

interface ColumnDef {
  key: 'FULLSTACK' | 'MACHINE_LEARNING' | 'HARDWARE';
  title: string;
  tagline: string;
  icon: React.ReactNode;
  topStrip: string;
  ledDot: string;
  headerBorder: string;
  headerBg: string;
  iconContainer: string;
  titleColor: string;
  badgeClass: string;
}

const COLUMNS: ColumnDef[] = [
  {
    key: 'FULLSTACK',
    title: 'Fullstack',
    tagline: 'Sistemas distribuídos, APIs escaláveis e interfaces modernas',
    icon: <Code2 size={20} className="text-gn-highlight" />,
    topStrip: 'bg-gn-highlight',
    ledDot: 'bg-gn-highlight',
    headerBorder: 'border-black/15 hover:border-black/35',
    headerBg: 'bg-white/80 hover:bg-white/95',
    iconContainer: 'bg-gn-surface/15 border-black/15 text-gn-highlight group-hover/col:bg-gn-highlight group-hover/col:text-gn-bg transition-colors duration-300',
    titleColor: 'text-gn-highlight',
    badgeClass: 'bg-gn-surface/15 text-gn-highlight border-black/15 group-hover/col:bg-gn-highlight group-hover/col:text-gn-bg transition-colors duration-300',
  },
  {
    key: 'MACHINE_LEARNING',
    title: 'Machine Learning',
    tagline: 'Visão computacional, redes neurais e inteligência aplicada',
    icon: <Sparkles size={20} className="text-gn-highlight" />,
    topStrip: 'bg-gn-accent',
    ledDot: 'bg-gn-accent',
    headerBorder: 'border-black/15 hover:border-black/35',
    headerBg: 'bg-white/80 hover:bg-white/95',
    iconContainer: 'bg-gn-surface/15 border-black/15 text-gn-highlight group-hover/col:bg-gn-highlight group-hover/col:text-gn-bg transition-colors duration-300',
    titleColor: 'text-gn-highlight',
    badgeClass: 'bg-gn-surface/15 text-gn-highlight border-black/15 group-hover/col:bg-gn-highlight group-hover/col:text-gn-bg transition-colors duration-300',
  },
  {
    key: 'HARDWARE',
    title: 'Hardware',
    tagline: 'IoT, sistemas embarcados, sensores e telemetria',
    icon: <Cpu size={20} className="text-gn-highlight" />,
    topStrip: 'bg-gn-surface',
    ledDot: 'bg-gn-surface',
    headerBorder: 'border-black/15 hover:border-black/35',
    headerBg: 'bg-white/80 hover:bg-white/95',
    iconContainer: 'bg-gn-surface/15 border-black/15 text-gn-highlight group-hover/col:bg-gn-highlight group-hover/col:text-gn-bg transition-colors duration-300',
    titleColor: 'text-gn-highlight',
    badgeClass: 'bg-gn-surface/15 text-gn-highlight border-black/15 group-hover/col:bg-gn-highlight group-hover/col:text-gn-bg transition-colors duration-300',
  },
];

const normalizeCat = (cat?: string): string => {
  if (!cat) return '';
  const upper = cat.trim().toUpperCase();
  if (upper === 'BE' || upper === 'AT') return 'FULLSTACK';
  if (upper === 'CV') return 'MACHINE_LEARNING';
  if (upper === 'IOT') return 'HARDWARE';
  return upper;
};

const formatTechTag = (tag: string): string => {
  let clean = tag;
  if (clean.includes(':')) {
    clean = clean.split(':')[1].trim();
  }
  if (clean.includes('(')) {
    clean = clean.split('(')[0].trim();
  }
  if (clean.includes('.')) {
    clean = clean.split('.')[0].trim();
  }
  if (clean.length > 18) {
    clean = clean.substring(0, 16) + '…';
  }
  return clean || tag;
};

export default function ProjectsSection({ projects, loading = false }: ProjectsSectionProps) {
  const [manualProject, setManualProject] = useState<Project | null>(null);
  const [dismissedInitialSlug, setDismissedInitialSlug] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const [lightboxImg, setLightboxImg] = useState<{ src: string; caption?: string } | null>(null);
  const [mobileFilter, setMobileFilter] = useState<'ALL' | ColumnDef['key']>('ALL');
  const [failedCardVideos, setFailedCardVideos] = useState<Record<string, boolean>>({});
  const [failedCardThumbs, setFailedCardThumbs] = useState<Record<string, boolean>>({});

  const initialCaseParam =
    typeof window !== 'undefined'
      ? new URLSearchParams(window.location.search).get('case')
      : null;

  const selectedProject =
    manualProject ??
    (!dismissedInitialSlug && initialCaseParam
      ? projects.find(
          (p) => p.slug === initialCaseParam || String(p.id) === initialCaseParam,
        ) ?? null
      : null);

  const updateCaseQueryParam = (caseKey: string | null) => {
    if (typeof window === 'undefined') return;
    const url = new URL(window.location.href);
    if (caseKey) url.searchParams.set('case', caseKey);
    else url.searchParams.delete('case');
    window.history.replaceState({}, '', url.toString());
  };

  const openProjectModal = (p: Project) => {
    setManualProject(p);
    setCopiedLink(false);
    updateCaseQueryParam(p.slug || String(p.id));
  };

  const closeProjectModal = useCallback(() => {
    setManualProject(null);
    setDismissedInitialSlug(true);
    setLightboxImg(null);
    setCopiedLink(false);
    updateCaseQueryParam(null);
  }, []);

  const handleCopyCaseLink = async () => {
    if (!selectedProject || typeof window === 'undefined') return;
    const url = new URL(window.location.href);
    url.searchParams.set('case', selectedProject.slug || String(selectedProject.id));
    try {
      await navigator.clipboard.writeText(url.toString());
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2500);
    } catch {
      // Clipboard indisponível
    }
  };

  useEffect(() => {
    if (!selectedProject && !lightboxImg) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (lightboxImg) setLightboxImg(null);
        else closeProjectModal();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedProject, lightboxImg, closeProjectModal]);

  const getMediaUrl = (path?: string) => {
    if (!path) return '';
    const baseUrl = import.meta.env.VITE_API_URL 
      ? import.meta.env.VITE_API_URL.replace('/api/v1', '') 
      : 'http://localhost:8000';
    return path.startsWith('http') ? path : `${baseUrl}${path}`;
  };

  return (
    <section id="projetos" className="scroll-mt-24 pt-9 md:pt-11">
      {/* CABEÇALHO CENTRALIZADO DA SEÇÃO */}
      <div className="text-center max-w-2xl mx-auto mb-10 space-y-3">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/80 backdrop-blur-md border border-black/15 text-[11px] font-mono uppercase tracking-[0.25em] text-gn-highlight shadow-xs">
          <FolderGit2 size={14} className="text-gn-highlight" /> Engenharia Aplicada & Cases
        </div>
        <h2 className="text-3xl lg:text-4xl font-bold text-gn-highlight tracking-tight">
          Estudos de Caso
        </h2>
        <p className="text-xs lg:text-sm text-slate-800 bg-white/75 backdrop-blur-md border border-black/10 px-4 py-2 rounded-2xl font-normal leading-relaxed max-w-lg mx-auto shadow-xs">
          Projetos autorais categorizados em 3 pilares técnicos de especialidade, com prévias interativas e dossiês de arquitetura.
        </p>
      </div>

      {/* FILTRO RÁPIDO MOBILE/TABLET */}
      <div className="flex lg:hidden flex-wrap justify-center gap-2 mb-8">
        <button
          type="button"
          onClick={() => setMobileFilter('ALL')}
          className={`px-3.5 py-1.5 rounded-full text-[11px] font-mono font-bold uppercase tracking-wider border transition-all ${
            mobileFilter === 'ALL'
              ? 'bg-gn-highlight text-gn-bg border-gn-highlight'
              : 'bg-white/40 text-gn-highlight border-black/10'
          }`}
        >
          Todos ({projects.length})
        </button>
        {COLUMNS.map((col) => {
          const count = projects.filter((p) => normalizeCat(p.category) === col.key).length;
          return (
            <button
              key={col.key}
              type="button"
              onClick={() => setMobileFilter(col.key)}
              className={`px-3.5 py-1.5 rounded-full text-[11px] font-mono font-bold uppercase tracking-wider border transition-all ${
                mobileFilter === col.key
                  ? 'bg-gn-highlight text-gn-bg border-gn-highlight'
                  : 'bg-white/40 text-gn-highlight border-black/10'
              }`}
            >
              {col.title} ({count})
            </button>
          );
        })}
      </div>
      
      {/* GRID DE 3 COLUNAS */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        {COLUMNS.map((col, colIndex) => {
          const colProjects = projects.filter(
            (p) => normalizeCat(p.category) === col.key
          );
          const hiddenOnMobile = mobileFilter !== 'ALL' && mobileFilter !== col.key;

          return (
            <div key={col.key} className={`${hiddenOnMobile ? 'hidden lg:flex' : 'flex'} flex-col gap-6 group/col`}>
              {/* CABEÇALHO FIXO TEMÁTICO DA COLUNA COM FAIXA LED E CONTRASTE REFORÇADO */}
              <div className={`relative overflow-hidden p-5 rounded-2xl border ${col.headerBorder} ${col.headerBg} backdrop-blur-md flex flex-col justify-between min-h-[140px] shadow-xs hover:shadow-md hover:-translate-y-0.5 transition-all duration-300`}>
                <div aria-hidden="true" className={`absolute top-0 inset-x-0 h-1 ${col.topStrip}`} />
                <div className="flex items-center justify-between w-full mb-3 pt-1">
                  <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-xl border ${col.iconContainer}`}>
                      {col.icon}
                    </div>
                    <div className="flex items-center gap-2">
                      <span className={`w-2 h-2 rounded-full ${col.ledDot} group-hover/col:animate-pulse`} />
                      <h3 className={`text-lg font-bold tracking-tight ${col.titleColor}`}>
                        {col.title}
                      </h3>
                    </div>
                  </div>
                  <span className={`text-[11px] font-mono font-bold px-3 py-1 rounded-full border ${col.badgeClass}`}>
                    {colProjects.length} {colProjects.length === 1 ? 'case' : 'cases'}
                  </span>
                </div>
                <p className="text-xs text-slate-700 font-normal leading-relaxed">
                  {col.tagline}
                </p>
              </div>

              {/* LISTA DE CARDS DA COLUNA */}
              <div className="flex flex-col gap-6">
                {loading ? (
                  <div className="bg-white/35 border border-black/10 rounded-3xl p-5 space-y-4 animate-pulse">
                    <div className="aspect-video w-full rounded-2xl bg-gn-surface/25" />
                    <div className="h-5 w-3/4 bg-gn-surface/30 rounded" />
                    <div className="h-4 w-full bg-gn-surface/20 rounded" />
                    <div className="h-8 w-full bg-gn-surface/20 rounded-xl" />
                  </div>
                ) : colProjects.length === 0 ? (
                  <div className="p-8 rounded-2xl border border-dashed border-gn-surface/30 bg-gn-surface/5 text-center flex flex-col items-center justify-center gap-2">
                    <span className="text-xs text-gn-text font-mono">
                      Nenhum projeto cadastrado nesta coluna ainda.
                    </span>
                  </div>
                ) : (
                  colProjects.map((p, pIndex) => {
                    const coverUrl = getMediaUrl(p.cover_image);
                    const driveThumbUrl = !failedCardThumbs[String(p.id)]
                      ? getGoogleDriveThumbnailUrl(p.video_url)
                      : null;
                    const effectiveCoverUrl = coverUrl || driveThumbUrl || '';
                    const hasVideo = Boolean(p.video_url || p.video_demo);
                    const projectKey = String(p.id);
                    const externalStreamUrl = !failedCardVideos[projectKey]
                      ? getDirectVideoUrl(p.video_url)
                      : null;
                    const isDriveStream = Boolean(
                      externalStreamUrl && isGoogleDriveUrl(p.video_url),
                    );
                    const cardVideoSrc = externalStreamUrl || getMediaUrl(p.video_demo);
                    const isVideoFailed = Boolean(failedCardVideos[projectKey] && !p.video_demo);

                    return (
                      <FadeUp key={p.id} delay={colIndex * 0.1 + pIndex * 0.05}>
                        <div className="h-full transition-all duration-300 hover:-translate-y-1.5">
                          <BeamCard variant="hover" radius="3xl" className="h-full flex flex-col shadow-xs hover:shadow-xl transition-shadow duration-300">
                            <div 
                              onClick={() => openProjectModal(p)}
                              className="p-5 flex flex-col justify-between h-full bg-white/90 hover:bg-white border border-transparent hover:border-slate-400/60 rounded-[22.5px] transition-all duration-300 group cursor-pointer"
                            >
                            {/* Mídia / Prévia no Topo */}
                            <div className="relative rounded-2xl overflow-hidden border border-gn-surface/30 bg-[#050505] aspect-video w-full shrink-0">
                              {cardVideoSrc && !isVideoFailed ? (
                                <video
                                  key={cardVideoSrc}
                                  src={cardVideoSrc}
                                  poster={effectiveCoverUrl || undefined}
                                  crossOrigin={isDriveStream ? 'anonymous' : undefined}
                                  autoPlay
                                  muted
                                  loop
                                  playsInline
                                  preload="metadata"
                                  onError={() =>
                                    setFailedCardVideos((prev) => ({ ...prev, [projectKey]: true }))
                                  }
                                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                                />
                              ) : effectiveCoverUrl ? (
                                <img 
                                  src={effectiveCoverUrl} 
                                  alt={p.title}
                                  loading="lazy"
                                  decoding="async"
                                  onError={() => {
                                    if (!coverUrl && driveThumbUrl) {
                                      setFailedCardThumbs((prev) => ({ ...prev, [projectKey]: true }));
                                    }
                                  }}
                                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
                                />
                              ) : p.video_url ? (
                                <div className="w-full h-full flex flex-col items-center justify-center gap-2 text-gn-surface font-mono text-xs bg-gradient-to-br from-black via-zinc-900 to-black">
                                  <PlayCircle size={32} className="text-white/70" />
                                  <span>demo_video.drive</span>
                                </div>
                              ) : (
                                <div className="w-full h-full flex items-center justify-center text-gn-accent font-mono text-xs">
                                  sem_midia.jpg
                                </div>
                              )}

                              {hasVideo && (
                                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity z-10 bg-black/20">
                                  <PlayCircle size={40} className="text-white drop-shadow-lg" />
                                </div>
                              )}

                              {/* Badge de Status no topo */}
                              <div className="absolute top-3 left-3 bg-black/60 backdrop-blur-md border border-white/10 text-[9px] font-bold uppercase tracking-wider text-white px-2.5 py-1 rounded-md z-20">
                                {p.status || 'Em construção'}
                              </div>

                              {/* Badge de Prévia flutuante */}
                              <div className="absolute bottom-3 right-3 bg-gn-bg/95 border border-gn-surface/40 text-gn-text text-[9px] font-black uppercase px-3 py-1.5 rounded-lg shadow-lg group-hover:bg-gn-highlight group-hover:text-gn-bg transition-colors z-20 flex items-center gap-1.5">
                                <span>Ver Case</span>
                                <ArrowUpRight size={12} />
                              </div>
                            </div>

                            {/* Informações Alinhadas do Card */}
                            <div className="flex flex-col flex-1 justify-between pt-4 gap-3.5">
                              <div className="space-y-2">
                                {/* Título com altura padronizada de 2 linhas */}
                                <h4 className="text-base lg:text-[17px] font-bold text-gn-highlight group-hover:text-gn-accent transition-colors tracking-tight line-clamp-2 h-12 flex items-center">
                                  {p.title}
                                </h4>

                                {/* Descrição com altura padronizada */}
                                <p className="text-xs text-slate-700 font-normal leading-relaxed line-clamp-2 h-10">
                                  {p.description || p.problem_statement}
                                </p>
                              </div>

                              {/* Métrica de Impacto com altura e estilo padronizados */}
                              <div className="h-8 px-3 rounded-lg bg-gn-surface/10 border border-gn-surface/30 flex items-center gap-2 overflow-hidden">
                                <Activity size={12} className="text-gn-accent shrink-0" />
                                <span className="text-[11px] font-mono text-gn-highlight truncate font-medium">
                                  {p.impact_metrics || 'Métricas no Dossiê'}
                                </span>
                              </div>

                              {/* Tecnologias em linha única sem quebrar o grid */}
                              <div className="h-7 flex items-center gap-1.5 overflow-hidden">
                                {p.technologies?.slice(0, 3).map((t: string) => (
                                  <span 
                                    key={t} 
                                    title={t}
                                    className="text-[9px] px-2.5 py-1 bg-gn-surface/15 border border-gn-surface/30 rounded-md text-gn-highlight font-bold tracking-wider uppercase truncate max-w-[120px]"
                                  >
                                    {formatTechTag(t)}
                                  </span>
                                ))}
                                {p.technologies && p.technologies.length > 3 && (
                                  <span className="text-[9px] px-2 py-1 text-gn-accent font-mono font-medium">
                                    +{p.technologies.length - 3}
                                  </span>
                                )}
                              </div>

                              {/* Rodapé de Ação */}
                              <div className="pt-3 border-t border-black/10 flex items-center justify-between text-[11px] font-mono text-gn-accent group-hover:text-gn-highlight transition-colors">
                                <span className="uppercase tracking-wider text-[10px] font-semibold">Dossiê Técnico</span>
                                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-gn-surface/15 group-hover:bg-gn-highlight group-hover:text-gn-bg font-bold transition-all text-gn-highlight">
                                  Ver detalhes / Arquitetura <ArrowUpRight size={13} className="group-hover:translate-x-0.5 transition-transform" />
                                </span>
                              </div>
                            </div>
                          </div>
                        </BeamCard>
                        </div>
                      </FadeUp>
                    );
                  })
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* MODAL DO PROJETO COM DETALHES COMPLETOS */}
      {selectedProject && createPortal(
        <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-sm" onClick={closeProjectModal}>
          <div 
            className="bg-gn-bg border border-gn-surface rounded-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto shadow-2xl relative"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="sticky top-0 bg-gn-bg/95 backdrop-blur z-20 flex justify-between items-start gap-4 p-6 border-b border-gn-surface">
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  <span className="text-[10px] font-mono font-bold uppercase tracking-widest px-2.5 py-0.5 rounded-full border border-gn-surface/50 bg-gn-surface/15 text-gn-highlight">
                    {COLUMNS.find((c) => c.key === normalizeCat(selectedProject.category))?.title || selectedProject.category}
                  </span>
                  {selectedProject.status && (
                    <span className="text-[10px] font-mono uppercase tracking-widest text-gn-accent">
                      • {selectedProject.status}
                    </span>
                  )}
                </div>
                <h3 className="text-2xl font-bold text-gn-highlight">{selectedProject.title}</h3>
                <div className="flex flex-wrap gap-2 mt-3">
                  {selectedProject.technologies?.map(t => (
                    <span key={t} className="text-xs px-2.5 py-1 bg-gn-surface/20 border border-gn-surface/40 rounded text-gn-highlight font-mono uppercase">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={handleCopyCaseLink}
                  className="px-3 py-1.5 rounded-lg border border-gn-surface/50 bg-gn-surface/15 hover:bg-gn-surface/30 text-xs font-mono font-bold text-gn-highlight flex items-center gap-1.5 transition-colors"
                  title="Copiar link direto deste estudo de caso"
                >
                  {copiedLink ? <Check size={14} /> : <Share2 size={14} />}
                  <span className="hidden sm:inline">{copiedLink ? 'Copiado' : 'Compartilhar'}</span>
                </button>
                <button 
                  type="button"
                  onClick={closeProjectModal}
                  className="p-2 hover:bg-gn-surface rounded-full text-gn-text hover:text-gn-highlight transition-colors"
                >
                  <X size={24} />
                </button>
              </div>
            </div>

            {/* Modal Body */}
            <div className="p-6 space-y-8">
              {/* Vídeo de Demonstração */}
              {(() => {
                const driveEmbedUrl = getGoogleDriveEmbedUrl(selectedProject.video_url);
                if (driveEmbedUrl) {
                  return (
                    <div className="rounded-xl overflow-hidden border border-gn-surface bg-black aspect-video w-full">
                      <iframe
                        src={driveEmbedUrl}
                        title={`Demo - ${selectedProject.title}`}
                        className="w-full h-full border-0"
                        allow="autoplay; fullscreen; picture-in-picture"
                      />
                    </div>
                  );
                }

                const fallbackVideoSrc = selectedProject.video_url || getMediaUrl(selectedProject.video_demo);
                if (!fallbackVideoSrc) return null;

                return (
                  <div className="rounded-xl overflow-hidden border border-gn-surface bg-black">
                    <video
                      src={fallbackVideoSrc}
                      poster={getMediaUrl(selectedProject.cover_image) || undefined}
                      preload="metadata"
                      controls
                      className="w-full max-h-[500px] object-contain"
                    />
                  </div>
                );
              })()}

              {/* Detalhes Técnicos */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-6">
                  {selectedProject.problem_statement && (
                    <div>
                      <h4 className="text-xs font-mono text-gn-accent tracking-widest uppercase mb-2 font-bold">Desafio / Problema</h4>
                      <p className="text-gn-highlight text-sm leading-relaxed">{selectedProject.problem_statement}</p>
                    </div>
                  )}
                  {selectedProject.solution_architecture && (
                    <div>
                      <h4 className="text-xs font-mono text-gn-accent tracking-widest uppercase mb-2 font-bold">Arquitetura da Solução</h4>
                      <p className="text-gn-highlight text-sm leading-relaxed whitespace-pre-line">{selectedProject.solution_architecture}</p>
                    </div>
                  )}
                </div>
                
                <div className="space-y-6">
                  {selectedProject.impact_metrics && (
                    <div>
                      <h4 className="text-xs font-mono text-gn-accent tracking-widest uppercase mb-2 font-bold">Impacto / Métricas</h4>
                      <div className="p-4 bg-gn-surface/10 border border-gn-surface rounded-lg">
                        <p className="text-gn-highlight text-sm leading-relaxed font-medium">{selectedProject.impact_metrics}</p>
                      </div>
                    </div>
                  )}

                  {/* Links */}
                  {(selectedProject.github_link || selectedProject.live_demo) && (
                    <div>
                      <h4 className="text-xs font-mono text-gn-accent tracking-widest uppercase mb-3 font-bold">Links Externos</h4>
                      <div className="flex gap-4">
                        {selectedProject.github_link && (
                          <a 
                            href={selectedProject.github_link} 
                            target="_blank" 
                            rel="noreferrer"
                            className="flex items-center gap-2 px-4 py-2 bg-gn-surface/30 hover:bg-gn-surface rounded-lg text-sm text-gn-highlight font-medium transition-colors border border-gn-surface"
                          >
                            <Code2 size={16} /> Repositório
                          </a>
                        )}
                        {selectedProject.live_demo && (
                          <a 
                            href={selectedProject.live_demo} 
                            target="_blank" 
                            rel="noreferrer"
                            className="flex items-center gap-2 px-4 py-2 bg-gn-highlight hover:bg-gn-accent text-gn-bg font-medium rounded-lg text-sm transition-colors shadow-sm"
                          >
                            <ExternalLink size={16} /> Demo Ao Vivo
                          </a>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Galeria */}
              {selectedProject.gallery && selectedProject.gallery.length > 0 && (
                <div>
                  <h4 className="text-xs font-mono text-gn-accent tracking-widest uppercase mb-4 border-b border-gn-surface pb-2 font-bold">Galeria Técnica</h4>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    {selectedProject.gallery.map(img => {
                      const imgSrc = getMediaUrl(img.image);
                      return (
                        <button
                          key={img.id}
                          type="button"
                          onClick={() => setLightboxImg({ src: imgSrc, caption: img.caption })}
                          className="rounded-lg overflow-hidden border border-gn-surface group text-left cursor-pointer"
                        >
                          <img 
                            src={imgSrc} 
                            alt={img.caption || 'Project asset'}
                            loading="lazy"
                            decoding="async"
                            className="w-full aspect-video object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                          {img.caption && (
                            <p className="p-2 text-xs text-gn-accent bg-gn-bg text-center">{img.caption}</p>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>,
        document.body
      )}

      {/* LIGHTBOX DA GALERIA */}
      {lightboxImg && createPortal(
        <div
          className="fixed inset-0 z-[10000] flex flex-col items-center justify-center p-4 sm:p-8 bg-black/90 backdrop-blur-md"
          onClick={() => setLightboxImg(null)}
        >
          <button
            type="button"
            onClick={() => setLightboxImg(null)}
            className="self-end mb-3 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
            aria-label="Fechar imagem"
          >
            <X size={22} />
          </button>
          <img
            src={lightboxImg.src}
            alt={lightboxImg.caption || 'Imagem ampliada'}
            loading="lazy"
            decoding="async"
            className="max-w-full max-h-[82vh] rounded-xl object-contain shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          />
          {lightboxImg.caption && (
            <p className="mt-3 text-xs font-mono text-white/80 text-center max-w-2xl">
              {lightboxImg.caption}
            </p>
          )}
        </div>,
        document.body
      )}
    </section>
  );
}
