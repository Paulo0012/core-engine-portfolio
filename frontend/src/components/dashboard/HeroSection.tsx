import { ArrowDownRight, FolderGit2, MessageSquare } from 'lucide-react';
import HeroMedia from './HeroMedia';

interface HeroSectionProps {
  projectsCount?: number;
}

export default function HeroSection({ projectsCount = 0 }: HeroSectionProps) {
  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="sobre" className="min-h-[76vh] lg:min-h-[80vh] flex items-center pt-16 pb-10 border-b border-gn-surface">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12 items-center w-full">

        {/* TEXT CONTENT - Text Ticker */}
        <div className="w-full flex flex-col gap-4 py-4 z-10">

          {/* Badge de Disponibilidade */}
          <div className="inline-flex items-center gap-2 self-start px-3.5 py-1.5 rounded-full bg-white/40 backdrop-blur-md border border-black/10 text-[10px] font-mono font-bold uppercase tracking-[0.18em] text-gn-highlight">
            <span className="w-2 h-2 rounded-full bg-gn-highlight animate-pulse" />
            Disponível para projetos & consultoria
          </div>

          {/* Linha 1 Estática */}
          <h1 className="text-4xl lg:text-6xl font-black text-gn-highlight tracking-tighter">
            Olá, Meu nome é Paulo Gabriel.
          </h1>

          <div className="relative overflow-hidden w-[100vw] -ml-6 lg:ml-0 px-6 lg:px-0 lg:w-[140%] max-w-none [mask-image:linear-gradient(to_right,transparent,black_5%,black_100%)] mt-2">


            {/* Linha 2 - Reverse */}
            <div className="ticker-track flex w-max gap-8 group hover:[animation-play-state:paused]" style={{ animationDirection: 'reverse' }}>
              {Array.from({ length: 8 }).map((_, i) => (
                <h2 key={`l2-${i}`} className="text-4xl lg:text-6xl font-black text-gn-surface whitespace-nowrap tracking-tighter">
                  Sou engenheiro da computação <span className="text-gn-accent/50 mx-4">•</span>
                </h2>
              ))}
            </div>

            {/* Linha 3 */}
            <div className="ticker-track flex w-max gap-8 group hover:[animation-play-state:paused] mt-4">
              {Array.from({ length: 8 }).map((_, i) => (
                <h2 key={`l3-${i}`} className="text-4xl lg:text-6xl font-black text-gn-accent whitespace-nowrap tracking-tighter">
                  Te ajudo a criar e automatizar sistemas. <span className="text-gn-surface/50 mx-4">•</span>
                </h2>
              ))}
            </div>

          </div> {/* FIM DO WRAPPER DO CARROSSEL */}

          {/* Info Cards Extras + CTAs */}
          <div className="flex flex-wrap items-center gap-4 mt-5">
            <div className="flex flex-col p-5 bg-white/35 backdrop-blur-md rounded-xl border border-black/10 w-32 hover:bg-gn-surface/20 transition-colors">
              <span className="text-3xl font-light text-gn-highlight tracking-tighter">2+</span>
              <span className="text-[10px] text-gn-accent uppercase tracking-widest mt-1">Anos Exp.</span>
            </div>
            <div className="flex flex-col p-5 bg-white/35 backdrop-blur-md rounded-xl border border-black/10 w-32 hover:bg-gn-surface/20 transition-colors">
              <span className="text-3xl font-light text-gn-highlight tracking-tighter">
                {projectsCount > 0 ? projectsCount : '10+'}
              </span>
              <span className="text-[10px] text-gn-accent uppercase tracking-widest mt-1">
                {projectsCount > 0 ? 'Cases Public.' : 'Projetos'}
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 mt-4">
            <button
              type="button"
              onClick={() => scrollToSection('projetos')}
              className="btn-gn-shimmer px-6 py-3.5 rounded-full bg-gn-highlight text-gn-bg text-xs font-mono font-black uppercase tracking-wider hover:bg-gn-accent transition-all flex items-center gap-2 hover:-translate-y-0.5"
            >
              <FolderGit2 size={15} />
              <span>Ver Estudos de Caso</span>
              <ArrowDownRight size={15} />
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('contato')}
              className="px-6 py-3.5 rounded-full bg-white/40 backdrop-blur-md border border-black/15 text-gn-highlight text-xs font-mono font-bold uppercase tracking-wider hover:bg-white/70 hover:border-gn-highlight/40 transition-all flex items-center gap-2 hover:-translate-y-0.5"
            >
              <MessageSquare size={15} />
              Iniciar Projeto
            </button>
          </div>
        </div>

        {/* INTERACTIVE HERO MEDIA */}
        <div className="flex justify-center lg:justify-end z-10">
          <HeroMedia />
        </div>

      </div>
    </section>
  );
}
