import { useEffect, useState } from 'react';
import { Briefcase } from 'lucide-react';
import api from '../../services/api';
import GlowCard from '../ui/GlowCard';
import FadeUp from '../ui/FadeUp';

interface Experience {
  id: number;
  role: string;
  company: string;
  period: string;
  description: string;
}

export default function ExperienceSection() {
  const [experiences, setExperiences] = useState<Experience[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/cms/experiences/')
      .then(res => setExperiences(res.data))
      .catch(err => console.error("Failed to load experiences", err))
      .finally(() => setLoading(false));
  }, []);

  if (!loading && experiences.length === 0) return null;

  return (
    <section id="experiencia" className="scroll-mt-32 pt-16">
      <div className="flex items-center gap-4 mb-12">
        <h2 className="text-2xl font-medium text-gn-highlight tracking-tight flex items-center gap-3">
          <Briefcase className="text-gn-highlight" size={28} />
          Experiência Profissional
        </h2>
      </div>
      
      <div className="space-y-6">
        {loading
          ? [0, 1].map((idx) => (
              <div
                key={idx}
                className="flex flex-col md:flex-row gap-6 p-8 bg-white/30 border border-black/10 rounded-2xl animate-pulse"
              >
                <div className="md:w-1/4 h-4 bg-gn-surface/30 rounded" />
                <div className="flex-1 space-y-3">
                  <div className="h-5 w-2/3 bg-gn-surface/30 rounded" />
                  <div className="h-3 w-full bg-gn-surface/20 rounded" />
                  <div className="h-3 w-4/5 bg-gn-surface/20 rounded" />
                </div>
              </div>
            ))
          : experiences.map((exp, i) => (
              <FadeUp key={exp.id} delay={i * 0.05}>
                <div className="card-gn-beam rounded-2xl">
                  <div className="card-gn-beam-inner rounded-[14.5px] overflow-hidden">
                    <GlowCard className="rounded-[14.5px]" glowColor="rgba(92, 78, 78, 0.16)">
                      <div className="flex flex-col md:flex-row gap-6 p-8 hover:bg-white/30 transition-colors duration-300 group">
                        <div className="md:w-1/4 shrink-0">
                          <p className="text-xs font-mono tracking-widest text-gn-accent uppercase mt-1 group-hover:text-gn-highlight transition-colors duration-300">{exp.period}</p>
                        </div>
                        <div className="flex-1">
                          <h3 className="text-xl font-medium text-gn-highlight">{exp.role} <span className="text-gn-accent font-light group-hover:text-gn-highlight transition-colors duration-300">@ {exp.company}</span></h3>
                          <p className="text-sm text-gn-text mt-4 leading-relaxed font-light whitespace-pre-line group-hover:opacity-80 transition-opacity duration-300">
                            {exp.description}
                          </p>
                        </div>
                      </div>
                    </GlowCard>
                  </div>
                </div>
              </FadeUp>
            ))}
      </div>
    </section>
  );
}
