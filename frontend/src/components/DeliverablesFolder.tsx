import { useEffect, useRef, useState } from 'react';
import type { ComponentType } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  BarChart3,
  CheckCircle2,
  Expand,
  FileCheck2,
  FileSpreadsheet,
  FileText,
  FolderOpen,
  Paperclip,
  Sparkles,
  X,
} from 'lucide-react';

export interface DeliverableItem {
  id: string;
  code: string;
  title: string;
  tabLabel: string;
  categoryBadge: string;
  items: string[];
  impactBadge: string;
  imageUrl: string;
  topStripClass: string;
  accentDotClass: string;
  icon: ComponentType<{ size?: number; className?: string }>;
}

const DEFAULT_DELIVERABLES: DeliverableItem[] = [
  {
    id: 'excel',
    code: 'DOC // 01',
    title: 'Excel & Planilhas Inteligentes',
    tabLabel: '01 • Excel',
    categoryBadge: 'PLANILHAS & AUTOMAÇÃO',
    items: [
      'Modelagem de planilhas dinâmicas com fórmulas avançadas e painéis de controle.',
      'Tabelas dinâmicas, validação de dados e cruzamento automatizado de bases.',
      'Padronização visual e redução drástica de erros operacionais manuais.',
    ],
    impactBadge: 'Pronto para uso executivo',
    imageUrl: '/deliverables/01_excel.webp',
    topStripClass: 'bg-emerald-600/85',
    accentDotClass: 'bg-emerald-600',
    icon: FileSpreadsheet,
  },
  {
    id: 'power-bi',
    code: 'DOC // 02',
    title: 'Power BI & Dashboards',
    tabLabel: '02 • Power BI',
    categoryBadge: 'BUSINESS INTELLIGENCE',
    items: [
      'Dashboards executivos interativos orientados a KPIs e metas reais.',
      'Modelagem dimensional (Star Schema) e criação de medidas DAX performáticas.',
      'Tratamento, limpeza e consolidação automatizada via Power Query (ETL).',
    ],
    impactBadge: 'Decisão baseada em dados',
    imageUrl: '/deliverables/02_power_bi.webp',
    topStripClass: 'bg-amber-500/85',
    accentDotClass: 'bg-amber-500',
    icon: BarChart3,
  },
  {
    id: 'word',
    code: 'DOC // 03',
    title: 'Word & Documentação Técnica',
    tabLabel: '03 • Word',
    categoryBadge: 'DOCUMENTAÇÃO & PADRÃO',
    items: [
      'Relatórios executivos, manuais operacionais e especificações de arquitetura.',
      'Formatação padronizada corporativa ou acadêmica (ABNT) com sumário dinâmico.',
      'Organização clara de fluxos, regras de negócio e guias de implantação.',
    ],
    impactBadge: 'Pronto para uso executivo',
    imageUrl: '/deliverables/03_word.webp',
    topStripClass: 'bg-blue-600/85',
    accentDotClass: 'bg-blue-600',
    icon: FileText,
  },
  {
    id: 'pdf-reports',
    code: 'DOC // 04',
    title: 'Relatórios & Automação PDF',
    tabLabel: '04 • PDF & Docs',
    categoryBadge: 'ENTREGA CONSOLIDADA',
    items: [
      'Geração automatizada de relatórios consolidados a partir de dados e scripts.',
      'Mesclagem, paginação estruturada e apresentação visual de alto padrão.',
      'Material executivo enxuto pronto para envio a diretoria, clientes ou editais.',
    ],
    impactBadge: 'Automação & Consolidação',
    imageUrl: '/deliverables/04_pdf_relatorios.webp',
    topStripClass: 'bg-purple-700/80',
    accentDotClass: 'bg-purple-700',
    icon: FileCheck2,
  },
];

interface DeliverablesFolderProps {
  deliverables?: DeliverableItem[];
}

export default function DeliverablesFolder({
  deliverables = DEFAULT_DELIVERABLES,
}: DeliverablesFolderProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [lightboxItem, setLightboxItem] = useState<DeliverableItem | null>(null);
  const hasPreloaded = useRef(false);

  const preloadDeliverableImages = () => {
    if (hasPreloaded.current || typeof window === 'undefined') return;
    hasPreloaded.current = true;
    deliverables.forEach((item) => {
      const img = new window.Image();
      img.decoding = 'async';
      img.src = item.imageUrl;
    });
  };

  useEffect(() => {
    if (!lightboxItem) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxItem(null);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [lightboxItem]);

  return (
    <section id="entregaveis" className="scroll-mt-24 pt-9 md:pt-11 space-y-7">
      {/* Cabeçalho da Seção */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-3">
          <h2 className="inline-flex items-center gap-3 px-4 py-2 rounded-xl bg-white/80 backdrop-blur-md border border-black/10 shadow-sm text-2xl font-medium text-slate-900 tracking-tight">
            <FolderOpen className="text-slate-900 shrink-0" size={26} />
            Entregas Corporativas & BI
          </h2>
          <p className="block px-4 py-2.5 rounded-2xl bg-white/80 backdrop-blur-md border border-black/10 shadow-sm text-sm text-slate-700 font-normal leading-relaxed max-w-2xl">
            Além de código e sistemas web, entrego artefatos de gestão prontos para operação diária: planilhas inteligentes, dashboards em Power BI, documentação técnica e relatórios consolidados.
          </p>
        </div>

        <span className="self-start md:self-auto px-3 py-1 rounded-full bg-white/80 backdrop-blur-md border border-black/15 text-[11px] font-mono font-bold uppercase tracking-[0.18em] text-slate-900 shrink-0 shadow-xs">
          Dossiê // {String(deliverables.length).padStart(2, '0')} Documentos
        </span>
      </div>

      <AnimatePresence mode="wait">
        {!isOpen ? (
          /* ESTADO FECHADO — PASTA 3D CENTRALIZADA COM LEQUE NO HOVER */
          <motion.div
            key="folder-closed"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="flex justify-center pt-6 pb-2"
          >
            <div
              className="w-full max-w-lg relative"
              style={{ perspective: '1200px' }}
              onMouseEnter={() => {
                setIsHovered(true);
                preloadDeliverableImages();
              }}
              onMouseLeave={() => setIsHovered(false)}
            >
              <button
                type="button"
                onClick={() => {
                  preloadDeliverableImages();
                  setIsHovered(false);
                  setIsOpen(true);
                }}
                aria-label="Abrir pasta de Entregas Corporativas & BI"
                className="w-full text-left relative cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gn-highlight rounded-3xl"
                style={{ transformStyle: 'preserve-3d' }}
              >
                {/* Aba Superior + Verso da Pasta */}
                <div className="relative">
                  <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-t-2xl bg-white/90 backdrop-blur-md border border-b-0 border-black/15 ml-4 shadow-xs">
                    <Paperclip size={13} className="text-slate-700 -rotate-45" />
                    <span className="text-[10px] font-mono font-black uppercase tracking-[0.22em] text-slate-900">
                      DOSSIÊ // BI & OFFICE
                    </span>
                  </div>

                  {/* Fundo traseiro da pasta */}
                  <div className="h-56 sm:h-60 rounded-3xl rounded-tl-none bg-white/60 backdrop-blur-md border border-black/15 shadow-inner relative" />
                </div>

                {/* 4 Folhas Espiando (Abrem em leque no Hover) */}
                <div
                  aria-hidden="true"
                  className="absolute inset-x-4 sm:inset-x-6 top-6 h-48 pointer-events-none"
                  style={{ transformStyle: 'preserve-3d' }}
                >
                  {deliverables.map((doc, idx) => {
                    const fanRotateClosed = (idx - 1.5) * 1.8;
                    const fanRotateHover = (idx - 1.5) * 5.2;
                    const fanXClosed = (idx - 1.5) * 4;
                    const fanXHover = (idx - 1.5) * 20;
                    const fanYClosed = idx * 4;
                    const fanYHover = -26 - idx * 5;

                    return (
                      <motion.div
                        key={doc.id}
                        animate={{
                          y: isHovered ? fanYHover : fanYClosed,
                          x: isHovered ? fanXHover : fanXClosed,
                          rotate: isHovered ? fanRotateHover : fanRotateClosed,
                        }}
                        transition={{ type: 'spring', stiffness: 260, damping: 22 }}
                        style={{ zIndex: 10 + idx }}
                        className="absolute inset-x-0 top-0 h-40 rounded-2xl bg-white/95 border border-black/15 shadow-md overflow-hidden"
                      >
                        <div className={`h-1.5 w-full ${doc.topStripClass}`} />
                        <div className="px-4 py-2.5 flex items-center justify-between gap-2">
                          <span className="inline-flex items-center gap-1.5 text-[10px] font-mono font-bold text-slate-800">
                            <span className={`w-1.5 h-1.5 rounded-full ${doc.accentDotClass}`} />
                            {doc.tabLabel}
                          </span>
                          <span className="text-[9px] font-mono text-slate-500 uppercase tracking-wider">
                            {doc.code}
                          </span>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>

                {/* Capa Frontal 3D (Inclina levemente no hover) */}
                <motion.div
                  animate={{
                    rotateX: isHovered ? -14 : 0,
                    y: isHovered ? 6 : 0,
                  }}
                  transition={{ type: 'spring', stiffness: 240, damping: 24 }}
                  style={{
                    transformOrigin: 'bottom center',
                    transformStyle: 'preserve-3d',
                    zIndex: 30,
                  }}
                  className="relative -mt-44 sm:-mt-48 rounded-3xl bg-white/85 hover:bg-white/95 backdrop-blur-md border border-black/15 shadow-[0_18px_40px_rgba(0,0,0,0.12)] p-6 sm:p-8 flex flex-col justify-between gap-6 transition-colors duration-300"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="p-3.5 rounded-2xl bg-gn-highlight text-gn-bg shadow-sm">
                      <FolderOpen size={24} />
                    </div>
                    <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-gn-surface/15 border border-black/10 text-[10px] font-mono font-bold uppercase tracking-wider text-slate-800">
                      <Sparkles size={12} />
                      <span>04 Folhas Anexas</span>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <span className="text-[10px] font-mono font-bold uppercase tracking-[0.22em] text-slate-600 block">
                      DOSSIÊ EXECUTIVO // DADOS & DOCUMENTAÇÃO
                    </span>
                    <h3 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
                      Entregas Corporativas & BI
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-700 font-normal leading-relaxed">
                      Clique para abrir a pasta e inspecionar os entregáveis
                    </p>
                  </div>

                  <div className="pt-4 border-t border-black/10 flex items-center justify-between gap-3 text-[11px] font-mono">
                    <div className="flex items-center gap-1.5">
                      {deliverables.map((doc) => (
                        <span
                          key={doc.id}
                          title={doc.title}
                          className={`w-2.5 h-2.5 rounded-full ${doc.accentDotClass} ring-2 ring-white`}
                        />
                      ))}
                      <span className="ml-1 text-slate-600 hidden sm:inline">
                        Excel • Power BI • Word • PDF
                      </span>
                    </div>
                    <span className="px-3 py-1.5 rounded-xl bg-gn-highlight text-gn-bg font-bold uppercase tracking-wider text-[10px]">
                      Abrir Pasta →
                    </span>
                  </div>
                </motion.div>
              </button>
            </div>
          </motion.div>
        ) : (
          /* ESTADO ABERTO — GRID RESPONSIVO COM AS 4 FOLHAS */
          <motion.div
            key="folder-open"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-6"
          >
            {/* Barra de Controle da Pasta Aberta */}
            <div className="p-4 rounded-2xl bg-white/80 backdrop-blur-md border border-black/15 shadow-xs flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="w-2 h-2 rounded-full bg-gn-highlight animate-pulse" />
                <span className="text-xs font-mono font-black uppercase tracking-[0.18em] text-slate-900">
                  DOSSIÊ // BI & OFFICE — PASTA ABERTA
                </span>
                <span className="hidden sm:inline text-[11px] font-mono text-slate-600">
                  Clique em qualquer imagem para ampliar
                </span>
              </div>

              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gn-highlight text-gn-bg hover:bg-gn-accent text-xs font-mono font-black uppercase tracking-wider transition-colors cursor-pointer"
              >
                <span>Fechar Pasta</span>
                <X size={14} />
              </button>
            </div>

            {/* Grid das 4 Folhas */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {deliverables.map((doc, idx) => {
                const Icon = doc.icon;
                return (
                  <motion.article
                    key={doc.id}
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.28, delay: idx * 0.06 }}
                    className="group rounded-2xl bg-white/85 hover:bg-white/95 backdrop-blur-md border border-black/15 hover:border-black/35 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden flex flex-col justify-between"
                  >
                    {/* Faixa Superior de Identificação da Folha */}
                    <div className={`h-1.5 w-full ${doc.topStripClass}`} />

                    <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                      <div className="space-y-4">
                        {/* Cabeçalho Documento Técnico */}
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-2.5">
                            <div className="p-2 rounded-xl bg-gn-surface/15 border border-black/10 text-slate-900">
                              <Icon size={18} />
                            </div>
                            <span className="text-[10px] font-mono font-black uppercase tracking-widest text-slate-700">
                              {doc.code}
                            </span>
                          </div>
                          <span className={`w-2 h-2 rounded-full ${doc.accentDotClass}`} />
                        </div>

                        {/* Preview Clicável da Imagem */}
                        <button
                          type="button"
                          onClick={() => setLightboxItem(doc)}
                          aria-label={`Ampliar preview de ${doc.title}`}
                          className="relative block w-full aspect-video rounded-xl overflow-hidden border border-black/10 bg-slate-100 cursor-zoom-in group/img focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gn-highlight"
                        >
                          <img
                            src={doc.imageUrl}
                            alt={doc.title}
                            loading="lazy"
                            decoding="async"
                            className="w-full h-full object-cover transition-transform duration-500 group-hover/img:scale-105"
                          />
                          <div className="absolute inset-0 bg-black/0 group-hover/img:bg-black/25 transition-colors flex items-center justify-center">
                            <span className="opacity-0 group-hover/img:opacity-100 transition-opacity inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/95 text-slate-900 text-[10px] font-mono font-bold uppercase tracking-wider shadow-md">
                              <Expand size={12} /> Ampliar
                            </span>
                          </div>
                        </button>

                        {/* Título & Lista Objetiva */}
                        <div className="space-y-2.5">
                          <h3 className="text-base font-bold text-slate-900 leading-snug">
                            {doc.title}
                          </h3>
                          <ul className="space-y-2">
                            {doc.items.map((bullet) => (
                              <li
                                key={bullet}
                                className="flex items-start gap-2 text-xs text-slate-700 font-normal leading-relaxed"
                              >
                                <CheckCircle2
                                  size={13}
                                  className="shrink-0 mt-0.5 text-slate-900"
                                />
                                <span>{bullet}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      {/* Mini-badge de Impacto na Base */}
                      <div className="pt-3 border-t border-black/10 flex items-center justify-between gap-2">
                        <span className="text-[9px] font-mono font-bold uppercase tracking-wider px-2.5 py-1 rounded-md bg-gn-surface/15 border border-black/10 text-slate-900">
                          {doc.impactBadge}
                        </span>
                        <button
                          type="button"
                          onClick={() => setLightboxItem(doc)}
                          className="text-[10px] font-mono font-bold text-slate-700 hover:text-slate-900 underline underline-offset-4 cursor-pointer"
                        >
                          Ver tela
                        </button>
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* MODAL / LIGHTBOX DE AMPLIAÇÃO */}
      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {lightboxItem && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="fixed inset-0 z-[9999] flex items-center justify-center p-3 sm:p-6 bg-black/75 backdrop-blur-sm overflow-y-auto"
                onClick={() => setLightboxItem(null)}
              >
                <motion.div
                  initial={{ opacity: 0, scale: 0.96, y: 12 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96, y: 10 }}
                  transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                  onClick={(e) => e.stopPropagation()}
                  role="dialog"
                  aria-modal="true"
                  aria-label={`Visualização ampliada: ${lightboxItem.title}`}
                  className="w-full max-w-4xl max-h-[90vh] flex flex-col overflow-hidden rounded-2xl bg-white/95 backdrop-blur-xl border border-black/15 shadow-2xl my-auto"
                >
                  <div className={`h-1.5 w-full shrink-0 ${lightboxItem.topStripClass}`} />

                  <div className="shrink-0 p-4 sm:p-5 border-b border-black/10 flex items-center justify-between gap-4 bg-gn-bg/55">
                    <div className="min-w-0">
                      <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-slate-600 block">
                        {lightboxItem.code} • {lightboxItem.categoryBadge}
                      </span>
                      <h3 className="text-base sm:text-xl font-black text-slate-900 truncate">
                        {lightboxItem.title}
                      </h3>
                    </div>

                    <button
                      type="button"
                      onClick={() => setLightboxItem(null)}
                      aria-label="Fechar ampliação"
                      className="p-2 rounded-full border border-black/15 bg-white hover:bg-gn-highlight hover:text-gn-bg text-slate-900 transition-colors shrink-0 cursor-pointer"
                    >
                      <X size={18} />
                    </button>
                  </div>

                  <div className="overflow-y-auto flex-1 overscroll-contain p-4 sm:p-6 space-y-4 bg-slate-50">
                    <div className="rounded-xl overflow-hidden border border-black/15 bg-white shadow-sm">
                      <img
                        src={lightboxItem.imageUrl}
                        alt={lightboxItem.title}
                        loading="lazy"
                        decoding="async"
                        className="w-full max-h-[62vh] object-contain mx-auto"
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                      {lightboxItem.items.map((bullet) => (
                        <div
                          key={bullet}
                          className="p-3 rounded-xl bg-white border border-black/10 flex items-start gap-2 text-xs text-slate-700"
                        >
                          <CheckCircle2
                            size={14}
                            className="shrink-0 mt-0.5 text-slate-900"
                          />
                          <span>{bullet}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body,
        )}
    </section>
  );
}
