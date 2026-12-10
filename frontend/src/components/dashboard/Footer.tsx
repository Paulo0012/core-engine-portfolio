import { ArrowUp, Server } from 'lucide-react';

const QUICK_LINKS = [
  { label: 'Sobre', id: 'sobre-detalhe' },
  { label: 'Formações', id: 'formacoes' },
  { label: 'Habilidades', id: 'habilidades' },
  { label: 'Engenharia', id: 'engenharia' },
  { label: 'Arquitetura', id: 'arquitetura' },
  { label: 'Projetos', id: 'projetos' },
  { label: 'Contato', id: 'contato' },
] as const;

export default function Footer() {
  const year = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="relative z-10 border-t border-black/10 bg-white/30 backdrop-blur-md">
      <div className="max-w-6xl mx-auto px-6 lg:px-20 py-10 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-gn-highlight/10 text-gn-highlight">
            <Server size={18} />
          </div>
          <div>
            <p className="text-sm font-black uppercase tracking-tight text-gn-highlight">
              Paulo<span className="text-gn-accent">Gomes</span>
            </p>
            <p className="text-[11px] font-mono text-gn-accent">
              Engenheiro da Computação • © {year}
            </p>
          </div>
        </div>

        <nav aria-label="Navegação do rodapé" className="flex flex-wrap items-center justify-center gap-4 sm:gap-6">
          {QUICK_LINKS.map((link) => (
            <button
              key={link.id}
              type="button"
              onClick={() => scrollToSection(link.id)}
              className="text-[11px] font-mono font-bold uppercase tracking-wider text-gn-accent hover:text-gn-highlight transition-colors"
            >
              {link.label}
            </button>
          ))}
        </nav>

        <button
          type="button"
          onClick={scrollToTop}
          className="px-4 py-2 rounded-full border border-black/10 bg-white/50 hover:bg-gn-highlight hover:text-gn-bg text-gn-highlight text-[11px] font-mono font-bold uppercase tracking-wider transition-all flex items-center gap-1.5"
        >
          <span>Voltar ao topo</span>
          <ArrowUp size={13} />
        </button>
      </div>
    </footer>
  );
}
