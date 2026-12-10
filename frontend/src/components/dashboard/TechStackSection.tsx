import type { ComponentType } from 'react';
import { FaPython, FaReact, FaPhp, FaDatabase } from 'react-icons/fa';
import { SiDjango, SiTypescript, SiCplusplus, SiOpencv } from 'react-icons/si';
import { Code2 } from 'lucide-react';
import GlowCard from '../ui/GlowCard';

interface TechItem {
  name: string;
  role: string;
  icon: ComponentType<{ className?: string }>;
}

const ROW_1_TECH: TechItem[] = [
  { name: 'Python', role: 'Backend & IA', icon: FaPython },
  { name: 'Django', role: 'APIs & Arquitetura', icon: SiDjango },
  { name: 'React', role: 'Interfaces SPA', icon: FaReact },
  { name: 'TypeScript', role: 'Tipagem Estrita', icon: SiTypescript },
];

const ROW_2_TECH: TechItem[] = [
  { name: 'SQL', role: 'Modelagem & Dados', icon: FaDatabase },
  { name: 'C++', role: 'Sistemas & Embarcados', icon: SiCplusplus },
  { name: 'OpenCV', role: 'Visão Computacional', icon: SiOpencv },
  { name: 'PHP', role: 'Integrações Web', icon: FaPhp },
];

const TOTAL_TECH_COUNT = ROW_1_TECH.length + ROW_2_TECH.length;

function TechTrackSet({ items, suffix }: { items: TechItem[]; suffix: string }) {
  return (
    <div className="flex gap-6 pr-6">
      {items.map(({ name, role, icon: Icon }) => (
        <GlowCard
          key={`${name}-${suffix}`}
          className="w-56 sm:w-60 shrink-0 rounded-2xl hover:-translate-y-1 transition-transform duration-300"
          glowColor="rgba(92, 78, 78, 0.16)"
        >
          <div className="p-6 border border-black/10 bg-white/40 backdrop-blur-md rounded-2xl flex flex-col items-center justify-center text-center gap-3 h-full hover:border-gn-highlight/40 hover:bg-gn-surface/15 hover:shadow-lg hover:shadow-gn-surface/15 transition-all duration-300 group">
            <div className="p-3 rounded-xl bg-gn-surface/15 border border-black/10 group-hover:bg-gn-highlight/10 transition-colors duration-300">
              <Icon className="text-3xl text-gn-accent group-hover:text-gn-highlight transition-colors duration-300" />
            </div>
            <div className="space-y-1">
              <span className="font-mono text-sm font-bold text-gn-highlight block">
                {name}
              </span>
              <span className="text-[10px] font-mono uppercase tracking-wider text-gn-accent block">
                {role}
              </span>
            </div>
          </div>
        </GlowCard>
      ))}
    </div>
  );
}

export default function TechStackSection() {
  return (
    <section id="linguagens" className="scroll-mt-32 pt-16 overflow-hidden">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
        <h2 className="text-2xl font-medium text-gn-highlight tracking-tight flex items-center gap-3">
          <Code2 className="text-gn-highlight" size={28} />
          Stack & Tecnologias
        </h2>
        <span className="self-start sm:self-auto px-3 py-1 rounded-full bg-white/45 backdrop-blur-sm border border-black/10 text-[11px] font-mono font-bold uppercase tracking-[0.18em] text-gn-highlight">
          {TOTAL_TECH_COUNT} tecnologias centrais
        </span>
      </div>

      {/* Container com máscara de fade nas bordas e pistas animadas bidirecionais */}
      <div className="ticker-wrapper relative w-full overflow-hidden py-4 flex flex-col gap-6">
        {/* Linha 1 - Move para a Esquerda */}
        <div
          className="ticker-track flex w-max"
          style={{ animationDuration: '28s' }}
        >
          {[0, 1].map((copy) => (
            <TechTrackSet key={`r1-${copy}`} suffix={`r1-${copy}`} items={ROW_1_TECH} />
          ))}
        </div>

        {/* Linha 2 - Move para a Direita */}
        <div
          className="ticker-track flex w-max"
          style={{ animationDirection: 'reverse', animationDuration: '28s' }}
        >
          {[0, 1].map((copy) => (
            <TechTrackSet key={`r2-${copy}`} suffix={`r2-${copy}`} items={ROW_2_TECH} />
          ))}
        </div>
      </div>
    </section>
  );
}
