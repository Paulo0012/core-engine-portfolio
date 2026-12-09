import type { ComponentType } from 'react';
import { FaPython, FaReact, FaPhp, FaDatabase } from 'react-icons/fa';
import { SiDjango, SiTypescript, SiCplusplus, SiOpencv } from 'react-icons/si';
import { Code2 } from 'lucide-react';
import GlowCard from '../ui/GlowCard';
import FadeUp from '../ui/FadeUp';

interface TechItem {
  name: string;
  role: string;
  icon: ComponentType<{ className?: string }>;
}

const TECHNOLOGIES: TechItem[] = [
  { name: 'Python', role: 'Backend & IA', icon: FaPython },
  { name: 'Django', role: 'APIs & Arquitetura', icon: SiDjango },
  { name: 'React', role: 'Interfaces SPA', icon: FaReact },
  { name: 'TypeScript', role: 'Tipagem Estrita', icon: SiTypescript },
  { name: 'SQL', role: 'Modelagem & Dados', icon: FaDatabase },
  { name: 'C++', role: 'Sistemas & Embarcados', icon: SiCplusplus },
  { name: 'OpenCV', role: 'Visão Computacional', icon: SiOpencv },
  { name: 'PHP', role: 'Integrações Web', icon: FaPhp },
];

export default function TechStackSection() {
  return (
    <section id="linguagens" className="scroll-mt-32 pt-16">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
        <h2 className="text-2xl font-medium text-gn-highlight tracking-tight flex items-center gap-3">
          <Code2 className="text-gn-highlight" size={28} />
          Stack & Tecnologias
        </h2>
        <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-gn-accent">
          {TECHNOLOGIES.length} tecnologias centrais
        </span>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-5">
        {TECHNOLOGIES.map(({ name, role, icon: Icon }, index) => (
          <FadeUp key={name} delay={index * 0.04}>
            <GlowCard className="rounded-2xl h-full" glowColor="rgba(92, 78, 78, 0.16)">
              <div className="p-6 border border-black/10 bg-white/40 backdrop-blur-md rounded-2xl flex flex-col items-center justify-center text-center gap-3 h-full hover:-translate-y-1 hover:border-gn-highlight/40 hover:bg-gn-surface/15 hover:shadow-lg hover:shadow-gn-surface/15 transition-all duration-300 group">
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
          </FadeUp>
        ))}
      </div>
    </section>
  );
}
