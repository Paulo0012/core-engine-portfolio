import { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Server, Home, User, GraduationCap, Code, Briefcase, Globe, Cpu, Workflow, Layers, Menu, X } from 'lucide-react';

const MENU_ITEMS = [
  { label: 'Início', id: 'inicio', icon: Home },
  { label: 'Sobre mim', id: 'sobre-detalhe', icon: User },
  { label: 'Formações', id: 'formacoes', icon: GraduationCap },
  { label: 'Linguagens', id: 'linguagens', icon: Code },
  { label: 'Habilidades', id: 'habilidades', icon: Cpu },
  { label: 'Engenharia', id: 'engenharia', icon: Workflow },
  { label: 'Arquitetura', id: 'arquitetura', icon: Layers },
  { label: 'Projetos', id: 'projetos', icon: Briefcase },
  { label: 'Contato', id: 'contato', icon: Globe },
] as const;

export default function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('inicio');
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollTop;
      const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      if (windowHeight > 0) {
        setScrollProgress((totalScroll / windowHeight) * 100);
      }
      setIsScrolled(totalScroll > 50);

      if (location.pathname !== '/') return;
      if (totalScroll < 180) {
        setActiveSection('inicio');
        return;
      }

      const offset = 180;
      let current = 'inicio';
      for (const item of MENU_ITEMS) {
        if (item.id === 'inicio') continue;
        const el = document.getElementById(item.id);
        if (el && el.getBoundingClientRect().top <= offset) {
          current = item.id;
        }
      }
      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [location.pathname]);

  const handleNavigation = (id: string) => {
    setMobileOpen(false);
    if (id === 'inicio') {
      setActiveSection('inicio');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      navigate('/');
      return;
    }

    const element = document.getElementById(id);

    if (element) {
      setActiveSection(id);
      element.scrollIntoView({ behavior: 'smooth' });
    } else {
      navigate('/');
      setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    }
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 h-20 z-50 px-6 lg:px-20 flex items-center justify-between transition-all duration-500 ${
      isScrolled || mobileOpen
        ? 'bg-white/60 backdrop-blur-xl border-b border-white/20 shadow-sm' 
        : 'bg-transparent border-b border-transparent shadow-none'
    }`}>
      
      {/* Progress Bar Topo */}
      <div 
        className={`absolute top-0 left-0 h-1 bg-gn-highlight z-50 transition-all duration-150 ${
          isScrolled ? 'opacity-100' : 'opacity-0'
        }`}
        style={{ width: `${scrollProgress}%` }}
      />

      {/* Brand / Logo */}
      <div 
        className="flex items-center gap-3 cursor-pointer group"
        onClick={() => handleNavigation('inicio')}
      >
        <div className={`p-2 rounded-lg transition-all duration-500 ${
          isScrolled 
            ? 'bg-gn-highlight/5 group-hover:bg-gn-highlight/10 shadow-sm bg-white/60' 
            : 'bg-gn-highlight/10 group-hover:bg-gn-highlight/20'
        }`}>
          <Server size={20} className="text-gn-highlight" />
        </div>
        <h1 className="text-xl font-black text-gn-highlight tracking-tighter uppercase italic drop-shadow-sm hidden sm:block">
          Paulo<span className="text-gn-surface">Gomes</span>
        </h1>
      </div>

      {/* Links de Navegação (Desktop) */}
      <div className="hidden lg:flex items-center gap-3 xl:gap-5">
        {MENU_ITEMS.map(({ label, id, icon: Icon }) => {
          const isActive = location.pathname === '/' && activeSection === id;
          return (
            <button
              key={id}
              onClick={() => handleNavigation(id)}
              className={`flex items-center gap-1.5 text-[10px] xl:text-[11px] font-bold transition-all uppercase tracking-[0.06em] relative group whitespace-nowrap ${
                isActive ? 'text-gn-highlight' : 'text-gn-surface hover:text-gn-highlight'
              }`}
            >
              <Icon size={14} className="transition-transform group-hover:scale-110 shrink-0" />
              <span>{label}</span>
              <span
                className={`absolute -bottom-1.5 left-0 h-[1.5px] bg-gn-highlight transition-all duration-300 ${
                  isActive ? 'w-full' : 'w-0 group-hover:w-full'
                }`}
              />
            </button>
          );
        })}
      </div>

      {/* Botão de Ação (Desktop) + Toggle Mobile */}
      <div className="flex items-center gap-3">
        <button 
          onClick={() => handleNavigation('contato')}
          className="btn-gn-shimmer hidden md:inline-flex px-6 py-2 bg-gn-highlight text-gn-bg text-[10px] font-black uppercase rounded-full hover:bg-gn-surface transition-all"
        >
          <span>Trabalhe Comigo</span>
        </button>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="lg:hidden p-2.5 rounded-xl border border-black/10 bg-white/50 text-gn-highlight hover:bg-white/80 transition-colors"
          aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu'}
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Menu Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden absolute top-20 left-0 right-0 bg-gn-bg/95 backdrop-blur-xl border-b border-black/10 shadow-xl px-6 py-5 space-y-2">
          <div className="grid grid-cols-2 gap-2">
            {MENU_ITEMS.map(({ label, id, icon: Icon }) => {
              const isActive = location.pathname === '/' && activeSection === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => handleNavigation(id)}
                  className={`flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl border text-xs font-mono font-bold uppercase tracking-wider transition-all ${
                    isActive
                      ? 'bg-gn-highlight text-gn-bg border-gn-highlight'
                      : 'bg-white/40 text-gn-highlight border-black/10 hover:bg-white/70'
                  }`}
                >
                  <Icon size={15} />
                  <span className="truncate">{label}</span>
                </button>
              );
            })}
          </div>
          <button
            type="button"
            onClick={() => handleNavigation('contato')}
            className="btn-gn-shimmer w-full py-3 mt-2 rounded-xl bg-gn-highlight text-gn-bg text-xs font-mono font-black uppercase tracking-widest"
          >
            <span>Trabalhe Comigo</span>
          </button>
        </div>
      )}
    </nav>
  );
}