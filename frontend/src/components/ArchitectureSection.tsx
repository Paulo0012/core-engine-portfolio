import { useState } from 'react';
import type { ComponentType } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Activity,
  ArrowDownRight,
  CheckCircle2,
  Cpu,
  Database,
  GitBranch,
  Layers,
  Pause,
  Play,
} from 'lucide-react';
import BeamCard from './ui/BeamCard';
import { ARCHITECTURE_TABS } from './architecture/architectureData';
import type { ArchitectureTabId } from './architecture/architectureData';
import MerDerDiagram from './architecture/MerDerDiagram';
import AutomationDiagram from './architecture/AutomationDiagram';
import CicdDiagram from './architecture/CicdDiagram';
import DataEngineeringDiagram from './architecture/DataEngineeringDiagram';

const TAB_ICONS: Record<ArchitectureTabId, ComponentType<{ size?: number; className?: string }>> = {
  database: Database,
  automation: Cpu,
  cicd: GitBranch,
  data: Activity,
};

export default function ArchitectureSection() {
  const [activeTabId, setActiveTabId] = useState<ArchitectureTabId>('database');
  const [paused, setPaused] = useState(false);

  const activeTab =
    ARCHITECTURE_TABS.find((tab) => tab.id === activeTabId) || ARCHITECTURE_TABS[0];

  const renderDiagram = () => {
    if (activeTabId === 'database') return <MerDerDiagram paused={paused} />;
    if (activeTabId === 'automation') return <AutomationDiagram paused={paused} />;
    if (activeTabId === 'cicd') return <CicdDiagram paused={paused} />;
    return <DataEngineeringDiagram paused={paused} />;
  };

  const scrollToProjects = () => {
    document.getElementById('projetos')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="arquitetura" className="scroll-mt-32 pt-16 space-y-10">
      {/* Cabeçalho */}
      <div className="space-y-3 max-w-3xl">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/40 backdrop-blur-md border border-black/10 text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-gn-highlight">
          <Layers size={13} /> Central Interativa // 60fps SVG
        </div>
        <h2 className="text-2xl sm:text-3xl font-black font-mono text-gn-highlight tracking-tight">
          {'{_ ARQUITETURA DE SISTEMAS & DADOS }'}
        </h2>
        <p className="text-sm text-gn-accent font-light leading-relaxed">
          Infraestrutura e engenharia em movimento: modelagem relacional, automação de processos, esteiras CI/CD e pipelines de dados
        </p>
      </div>

      {/* Menu com 4 Abas */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {ARCHITECTURE_TABS.map((tab) => {
          const Icon = TAB_ICONS[tab.id];
          const isActive = tab.id === activeTabId;

          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTabId(tab.id)}
              className={`group px-4 py-3.5 rounded-xl border text-left font-mono transition-all duration-300 flex items-center gap-3 ${
                isActive
                  ? 'bg-gn-highlight text-gn-bg border-gn-highlight shadow-lg shadow-black/15 -translate-y-0.5'
                  : 'bg-white/40 backdrop-blur-md text-gn-highlight border-black/10 hover:bg-white/70 hover:border-gn-highlight/30'
              }`}
            >
              <div
                className={`p-2 rounded-lg border shrink-0 transition-colors ${
                  isActive
                    ? 'bg-white/15 border-white/25 text-gn-bg'
                    : 'bg-gn-surface/15 border-black/10 text-gn-accent group-hover:text-gn-highlight'
                }`}
              >
                <Icon size={17} />
              </div>
              <span className="text-xs font-bold leading-snug">{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Grid Principal: Coluna Esquerda (Diagrama Vivo) + Coluna Direita (Cartão de Engenharia) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* COLUNA ESQUERDA: DIAGRAMA SVG ANIMADO */}
        <div className="lg:col-span-7 flex flex-col">
          <BeamCard variant="ambient" active={!paused} radius="2xl" className="h-full">
            <div className="h-full bg-[#111010] text-gn-bg p-4 sm:p-6 flex flex-col justify-between gap-4">
              {/* Barra superior do Canvas Técnico */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-3">
                <div className="flex items-center gap-2 font-mono text-[11px] text-[#D1D0D0]">
                  <span
                    className={`w-2 h-2 rounded-full ${
                      paused ? 'bg-[#988686]' : 'bg-white animate-pulse'
                    }`}
                  />
                  <span className="uppercase tracking-widest font-bold">
                    LIVE_DIAGRAM // {activeTab.code}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => setPaused((prev) => !prev)}
                  className="px-3 py-1.5 rounded-lg border border-white/15 bg-white/5 hover:bg-white/15 text-[10px] font-mono font-bold uppercase tracking-wider text-white flex items-center gap-1.5 transition-colors"
                >
                  {paused ? <Play size={12} /> : <Pause size={12} />}
                  <span>{paused ? 'Retomar' : 'Pausar'}</span>
                </button>
              </div>

              {/* Viewport SVG Animado */}
              <div className="flex-1 flex items-center justify-center">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeTabId}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.25 }}
                    className="w-full"
                  >
                    {renderDiagram()}
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </BeamCard>
        </div>

        {/* COLUNA DIREITA: CARTÃO DE ENGENHARIA & MÉTRICAS */}
        <div className="lg:col-span-5 flex flex-col">
          <BeamCard variant="hover" radius="2xl" className="h-full">
            <div className="h-full p-6 sm:p-7 flex flex-col justify-between gap-6">
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="px-3 py-1 rounded-full bg-gn-surface/20 border border-black/10 text-[10px] font-mono font-bold uppercase tracking-wider text-gn-highlight">
                    {activeTab.stackBadge}
                  </span>
                </div>

                <div className="space-y-2">
                  <h3 className="text-lg sm:text-xl font-bold text-gn-highlight leading-snug">
                    {activeTab.strategyTitle}
                  </h3>
                  <p className="text-xs sm:text-sm text-gn-text/85 font-light leading-relaxed">
                    {activeTab.strategySummary}
                  </p>
                </div>

                <div className="px-3.5 py-2.5 rounded-xl bg-gn-surface/15 border border-black/10 flex items-center justify-between gap-2">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-gn-accent font-bold">
                    Garantia Técnica
                  </span>
                  <span className="text-[11px] font-mono font-bold text-gn-highlight">
                    {activeTab.metricHighlight}
                  </span>
                </div>

                {/* Cards Interativos de Entregáveis */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2.5 pt-1">
                  {activeTab.deliverables.map((item) => (
                    <div
                      key={item.title}
                      className="group p-3.5 rounded-xl border border-black/10 bg-white/45 hover:bg-white/75 hover:border-gn-highlight/35 hover:-translate-y-0.5 transition-all duration-200"
                    >
                      <div className="flex items-center gap-2 mb-1">
                        <CheckCircle2 size={14} className="text-gn-accent group-hover:text-gn-highlight shrink-0 transition-colors" />
                        <span className="text-xs font-mono font-bold text-gn-highlight">
                          {item.title}
                        </span>
                      </div>
                      <p className="text-[11px] text-gn-text/80 font-light leading-relaxed pl-5">
                        {item.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={scrollToProjects}
                className="btn-gn-shimmer w-full py-3.5 px-5 rounded-xl bg-gn-highlight text-gn-bg text-xs font-mono font-black uppercase tracking-wider hover:bg-gn-accent transition-all flex items-center justify-center gap-2"
              >
                <span>Ver Arquitetura de Produção</span>
                <ArrowDownRight size={15} />
              </button>
            </div>
          </BeamCard>
        </div>
      </div>
    </section>
  );
}
