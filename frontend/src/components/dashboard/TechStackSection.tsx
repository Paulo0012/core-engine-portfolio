import { useEffect, useMemo, useState } from 'react';
import type { ComponentType } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { FaPython, FaReact, FaPhp, FaDatabase } from 'react-icons/fa';
import { SiDjango, SiTypescript, SiCplusplus, SiOpencv } from 'react-icons/si';
import { ArrowDownRight, CheckCircle2, Code2, FolderGit2, Layers, X } from 'lucide-react';
import GlowCard from '../ui/GlowCard';

interface TechProjectRef {
  id: string | number;
  title: string;
  category?: string;
  technologies?: string[];
}

interface TechStackSectionProps {
  projects?: TechProjectRef[];
}

interface TechItem {
  name: string;
  role: string;
  summary: string;
  builds: string[];
  matchKeywords: string[];
  fallbackCases: string[];
  icon: ComponentType<{ className?: string }>;
}

const ROW_1_TECH: TechItem[] = [
  {
    name: 'Python',
    role: 'BACKEND & IA',
    summary:
      'Linguagem principal para APIs de alto desempenho, automação operacional, ciência de dados e pipelines de visão computacional.',
    builds: [
      'APIs REST escaláveis com Django Ninja / FastAPI e autenticação JWT/RBAC',
      'Automação de processos, bots e rotinas assíncronas que eliminam planilhas manuais',
      'Pipelines ETL/ELT com saneamento, validação e consolidação de dados',
      'Modelos preditivos e inferência em produção integrados a visão computacional',
    ],
    matchKeywords: ['python', 'fastapi', 'django', 'yolo', 'opencv', 'pandas'],
    fallbackCases: ['SGV (SEAP-MA)', 'Classificador de Isoladores', 'Libras Tour IA'],
    icon: FaPython,
  },
  {
    name: 'Django',
    role: 'APIS & ARQUITETURA',
    summary:
      'Framework robusto para sistemas corporativos, modelagem relacional segura, CMS proprietário e painéis administrativos completos.',
    builds: [
      'Arquitetura desacoplada com Django Ninja, schemas Pydantic e endpoints tipados',
      'Sistemas multi-módulo com controle de acesso por perfil e logs de auditoria',
      'Painéis CMS administrativos próprios sem depender de ferramentas engessadas',
      'Testes de integração automatizados para regras críticas de negócio e uploads',
    ],
    matchKeywords: ['django'],
    fallbackCases: ['Core Engine CMS', 'SGV (SEAP-MA)', 'Plataforma Folgas Master'],
    icon: SiDjango,
  },
  {
    name: 'React',
    role: 'INTERFACES SPA',
    summary:
      'Construção de aplicações web reativas, painéis executivos e experiências interativas fluidas a 60fps.',
    builds: [
      'SPAs modulares com hooks customizados, separação de serviços HTTP e estado limpo',
      'Dashboards operacionais com filtros dinâmicos, modais e previews multimídia',
      'Interfaces interativas de alta conversão com animações em Framer Motion',
      'Fluxos administrativos de CRUD completo integrados a APIs REST',
    ],
    matchKeywords: ['react'],
    fallbackCases: ['Core Engine Portfolio', 'Painel Master CMS', 'Dashboards SGV'],
    icon: FaReact,
  },
  {
    name: 'TypeScript',
    role: 'TIPAGEM ESTRITA',
    summary:
      'Segurança em tempo de compilação para manter frontends grandes previsíveis, legíveis e livres de regressões silenciosas.',
    builds: [
      'Contratos estritos entre frontend e backend alinhados aos schemas Pydantic',
      'Componentes reutilizáveis tipados sem uso de any com verbatimModuleSyntax',
      'Hooks genéricos e camadas de serviço HTTP fáceis de manter e refatorar',
      'Build validado com checagem estrita de tipos (tsc -b) antes do deploy',
    ],
    matchKeywords: ['typescript', 'ts', 'tysript'],
    fallbackCases: ['Core Engine Frontend', 'Sistemas SaaS Tipados', 'Admin Vault'],
    icon: SiTypescript,
  },
];

const ROW_2_TECH: TechItem[] = [
  {
    name: 'SQL',
    role: 'MODELAGEM & DADOS',
    summary:
      'Estruturação relacional normalizada, tuning de consultas críticas e base confiável para análises e tomada de decisão.',
    builds: [
      'Modelagem MER/DER normalizada (3FN) com integridade referencial rigorosa',
      'Consultas analíticas otimizadas, agregações e indexação para baixa latência',
      'Camadas Raw, Processed e Gold para relatórios executivos sem retrabalho',
      'Migrações seguras e auditoria consistente em SQLite e PostgreSQL',
    ],
    matchKeywords: ['sql', 'postgres', 'postgresql', 'sqlite', 'mysql'],
    fallbackCases: ['Data Modeling SGV', 'Relatórios Operacionais', 'Banco Relacional CMS'],
    icon: FaDatabase,
  },
  {
    name: 'C++',
    role: 'SISTEMAS & EMBARCADOS',
    summary:
      'Programação de baixo nível para firmware resiliente, controle de hardware e processamento crítico com restrição de memória.',
    builds: [
      'Firmware embarcado para ESP32 e microcontroladores em sistemas conectados',
      'Aquisição de sensores, acionamento eletrônico e telemetria contínua via Wi-Fi/MQTT',
      'Estruturas determinísticas para prototipagem e controle em tempo real',
      'Integração eficiente entre camada física de hardware e interfaces web',
    ],
    matchKeywords: ['c++', 'cpp', 'esp32', 'iot', 'fpga', 'arduino', 'embarcados'],
    fallbackCases: ['Automação de Mini Bomba Wi-Fi', 'NeoControlLab', 'EmbarcaTech IFMA'],
    icon: SiCplusplus,
  },
  {
    name: 'OpenCV',
    role: 'VISÃO COMPUTACIONAL',
    summary:
      'Processamento de imagem e vídeo em tempo real combinado a redes neurais para automação visual e inspeção técnica.',
    builds: [
      'Pipelines de captura, pré-processamento e anotação visual sobre frames de vídeo',
      'Integração com YOLOv11 e MediaPipe para detecção de defeitos e gestos',
      'Otimização de inferência em tempo real para fluxos operacionais e pesquisa (P&D)',
      'Geração automática de evidências visuais e métricas de acurácia para análise',
    ],
    matchKeywords: ['opencv', 'yolo', 'mediapipe', 'visão', 'cv'],
    fallbackCases: ['Classificador de Isoladores (P&D)', 'Libras Tour IA', 'Biometria por Gestos'],
    icon: SiOpencv,
  },
  {
    name: 'PHP',
    role: 'INTEGRAÇÕES WEB',
    summary:
      'Desenvolvimento, manutenção e integração de sistemas web legados ou corporativos com foco em estabilidade e entrega rápida.',
    builds: [
      'Manutenção evolutiva e novas rotas em portais e aplicações corporativas',
      'Integrações REST, consumo de webhooks e conectores entre sistemas externos',
      'Automação de rotinas web e formulários conectados a bancos relacionais',
      'Refatoração gradual de fluxos legados garantindo compatibilidade contínua',
    ],
    matchKeywords: ['php', 'laravel'],
    fallbackCases: ['Integrações Corporativas', 'Conectores Web', 'Sistemas Legados'],
    icon: FaPhp,
  },
];

const TOTAL_TECH_COUNT = ROW_1_TECH.length + ROW_2_TECH.length;

function TechTrackSet({
  items,
  suffix,
  onSelectTech,
}: {
  items: TechItem[];
  suffix: string;
  onSelectTech: (tech: TechItem) => void;
}) {
  return (
    <div className="flex gap-6 pr-6">
      {items.map((tech) => {
        const Icon = tech.icon;
        return (
          <GlowCard
            key={`${tech.name}-${suffix}`}
            className="w-56 sm:w-60 shrink-0 rounded-2xl hover:-translate-y-1 transition-transform duration-300"
            glowColor="rgba(92, 78, 78, 0.16)"
          >
            <button
              type="button"
              onClick={() => onSelectTech(tech)}
              aria-label={`Inspecionar aplicações em ${tech.name}`}
              className="w-full p-6 border border-black/15 bg-white/80 hover:bg-white/95 backdrop-blur-md rounded-2xl flex flex-col items-center justify-center text-center gap-3 h-full hover:border-gn-highlight/50 hover:shadow-lg hover:shadow-gn-surface/15 transition-all duration-300 group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gn-highlight"
            >
              <div className="p-3 rounded-xl bg-gn-surface/15 border border-black/10 group-hover:bg-gn-highlight group-hover:text-gn-bg transition-colors duration-300">
                <Icon className="text-3xl text-gn-highlight group-hover:text-gn-bg transition-colors duration-300" />
              </div>
              <div className="space-y-1">
                <span className="font-mono text-sm font-bold text-gn-highlight block">
                  {tech.name}
                </span>
                <span className="text-[10px] font-mono uppercase tracking-wider text-slate-700 block">
                  {tech.role}
                </span>
              </div>
              <span className="text-[9px] font-mono font-bold uppercase tracking-widest px-2.5 py-0.5 rounded-full bg-gn-surface/15 border border-black/10 text-gn-highlight opacity-75 group-hover:opacity-100 group-hover:bg-gn-highlight group-hover:text-gn-bg transition-all duration-300">
                Ver usos ↗
              </span>
            </button>
          </GlowCard>
        );
      })}
    </div>
  );
}

export default function TechStackSection({ projects = [] }: TechStackSectionProps) {
  const [selectedTech, setSelectedTech] = useState<TechItem | null>(null);

  useEffect(() => {
    if (!selectedTech) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedTech(null);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedTech]);

  const relatedProjects = useMemo(() => {
    if (!selectedTech) return [];
    const keywords = selectedTech.matchKeywords;

    return projects
      .filter((project) => {
        const haystack = [
          project.title,
          project.category || '',
          ...(project.technologies || []),
        ]
          .join(' ')
          .toLowerCase();

        return keywords.some((kw) => haystack.includes(kw));
      })
      .slice(0, 4);
  }, [projects, selectedTech]);

  const scrollToCases = () => {
    setSelectedTech(null);
    window.setTimeout(() => {
      document.getElementById('projetos')?.scrollIntoView({ behavior: 'smooth' });
    }, 120);
  };

  const SelectedIcon = selectedTech?.icon;

  return (
    <section id="linguagens" className="scroll-mt-24 pt-9 md:pt-11 overflow-hidden">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-7">
        <div className="space-y-2">
          <h2 className="text-2xl font-medium text-gn-highlight tracking-tight flex items-center gap-3">
            <Code2 className="text-gn-highlight" size={28} />
            Stack & Tecnologias
          </h2>
          <p className="inline-block px-3.5 py-1.5 rounded-xl bg-white/75 backdrop-blur-md border border-black/10 text-sm text-slate-800 font-normal leading-relaxed">
            Passe o mouse para pausar o fluxo e clique em qualquer tecnologia para ver o que construo com ela.
          </p>
        </div>
        <span className="self-start sm:self-auto px-3 py-1 rounded-full bg-white/75 backdrop-blur-md border border-black/15 text-[11px] font-mono font-bold uppercase tracking-[0.18em] text-gn-highlight shrink-0">
          {TOTAL_TECH_COUNT} tecnologias centrais
        </span>
      </div>

      {/* Container com máscara de fade nas bordas e pistas animadas bidirecionais (efeito original preservado) */}
      <div className="ticker-wrapper relative w-full overflow-hidden py-4 flex flex-col gap-6">
        {/* Linha 1 - Move para a Esquerda */}
        <div
          className="ticker-track flex w-max"
          style={{
            animationDuration: '28s',
            animationPlayState: selectedTech ? 'paused' : undefined,
          }}
        >
          {[0, 1].map((copy) => (
            <TechTrackSet
              key={`r1-${copy}`}
              suffix={`r1-${copy}`}
              items={ROW_1_TECH}
              onSelectTech={setSelectedTech}
            />
          ))}
        </div>

        {/* Linha 2 - Move para a Direita */}
        <div
          className="ticker-track flex w-max"
          style={{
            animationDirection: 'reverse',
            animationDuration: '28s',
            animationPlayState: selectedTech ? 'paused' : undefined,
          }}
        >
          {[0, 1].map((copy) => (
            <TechTrackSet
              key={`r2-${copy}`}
              suffix={`r2-${copy}`}
              items={ROW_2_TECH}
              onSelectTech={setSelectedTech}
            />
          ))}
        </div>
      </div>

      {/* MODAL COMPACTO DE APLICAÇÕES DA TECNOLOGIA */}
      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {selectedTech && SelectedIcon && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="fixed inset-0 z-[9999] flex items-center justify-center p-3 sm:p-6 bg-black/50 backdrop-blur-sm overflow-y-auto"
                onClick={() => setSelectedTech(null)}
              >
                <motion.div
                  initial={{ opacity: 0, y: 16, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 12, scale: 0.97 }}
                  transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                  onClick={(e) => e.stopPropagation()}
                  role="dialog"
                  aria-modal="true"
                  aria-label={`Detalhes técnicos de ${selectedTech.name}`}
                  className="w-full max-w-lg max-h-[90vh] flex flex-col overflow-hidden rounded-2xl bg-white/95 backdrop-blur-xl border border-black/15 shadow-2xl text-gn-text my-auto"
                >
                  {/* Cabeçalho Fixo do Modal */}
                  <div className="shrink-0 p-4 sm:p-6 border-b border-black/10 flex items-center justify-between gap-4 bg-gn-bg/60">
                    <div className="flex items-center gap-3.5 min-w-0">
                      <div className="p-3 rounded-2xl bg-gn-highlight text-gn-bg shadow-sm shrink-0">
                        <SelectedIcon className="text-2xl sm:text-3xl" />
                      </div>
                      <div className="space-y-1 min-w-0">
                        <span className="inline-block text-[10px] font-mono font-bold uppercase tracking-widest px-2.5 py-0.5 rounded-full bg-white border border-black/15 text-gn-highlight">
                          {selectedTech.role}
                        </span>
                        <h3 className="text-xl sm:text-2xl font-black text-gn-highlight tracking-tight truncate">
                          {selectedTech.name}
                        </h3>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => setSelectedTech(null)}
                      aria-label="Fechar modal"
                      className="p-2.5 rounded-full border border-black/15 bg-white hover:bg-gn-highlight hover:text-gn-bg text-gn-highlight transition-colors shrink-0 cursor-pointer"
                    >
                      <X size={18} />
                    </button>
                  </div>

                  {/* Corpo Rolável do Modal */}
                  <div className="overflow-y-auto flex-1 overscroll-contain p-4 sm:p-6 space-y-5">
                    <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                      {selectedTech.summary}
                    </p>

                    <div className="space-y-2.5">
                      <h4 className="text-[11px] font-mono font-black uppercase tracking-[0.2em] text-gn-highlight flex items-center gap-2">
                        <Layers size={14} /> O que eu construo com isso:
                      </h4>
                      <ul className="grid grid-cols-1 gap-2">
                        {selectedTech.builds.map((item) => (
                          <li
                            key={item}
                            className="p-3 rounded-xl bg-gn-bg/60 border border-black/10 flex items-start gap-2.5 text-xs sm:text-sm text-slate-800"
                          >
                            <CheckCircle2 size={16} className="shrink-0 mt-0.5 text-gn-highlight" />
                            <span className="leading-snug">{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="space-y-2.5 pt-2 border-t border-black/10">
                      <h4 className="text-[11px] font-mono font-black uppercase tracking-[0.2em] text-gn-accent flex items-center gap-2">
                        <FolderGit2 size={14} /> Projetos & Casos de Uso Relacionados
                      </h4>

                      <div className="flex flex-wrap gap-2">
                        {relatedProjects.length > 0
                          ? relatedProjects.map((project) => (
                              <button
                                key={project.id}
                                type="button"
                                onClick={scrollToCases}
                                className="px-3 py-1.5 rounded-full bg-white border border-black/15 hover:border-gn-highlight hover:bg-gn-highlight hover:text-gn-bg text-[11px] font-mono font-bold text-gn-highlight transition-colors"
                              >
                                {project.title}
                              </button>
                            ))
                          : selectedTech.fallbackCases.map((caseName) => (
                              <span
                                key={caseName}
                                className="px-3 py-1.5 rounded-full bg-gn-bg/70 border border-black/10 text-[11px] font-mono font-semibold text-gn-highlight"
                              >
                                {caseName}
                              </span>
                            ))}
                      </div>
                    </div>
                  </div>

                  {/* Rodapé Fixo do Modal */}
                  <div className="shrink-0 px-4 py-3.5 sm:px-6 sm:py-4 bg-gn-bg/60 border-t border-black/10 flex flex-wrap items-center justify-between gap-2.5">
                    <span className="hidden sm:inline text-[10px] font-mono text-slate-600 uppercase tracking-wider">
                      Pressione ESC ou clique fora para fechar
                    </span>
                    <button
                      type="button"
                      onClick={() => setSelectedTech(null)}
                      className="sm:hidden px-3.5 py-2 rounded-xl border border-black/15 bg-white text-gn-highlight text-xs font-mono font-bold uppercase tracking-wider"
                    >
                      Fechar
                    </button>

                    <button
                      type="button"
                      onClick={scrollToCases}
                      className="btn-gn-shimmer px-4 py-2 rounded-xl bg-gn-highlight text-gn-bg text-xs font-mono font-black uppercase tracking-wider hover:bg-gn-accent transition-all inline-flex items-center gap-1.5 ml-auto"
                    >
                      <span>Ver em Estudos de Caso</span>
                      <ArrowDownRight size={14} />
                    </button>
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
