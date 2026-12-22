import { useEffect, useState } from 'react';
import api from '../services/api';
import HeroSection from '../components/dashboard/HeroSection';
import EducationSection from '../components/dashboard/EducationSection';
import ExperienceSection from '../components/dashboard/ExperienceSection';
import TechStackSection from '../components/dashboard/TechStackSection';
import SkillsSection from '../components/SkillsSection';
import EngineeringPipeline from '../components/EngineeringPipeline';
import ArchitectureSection from '../components/ArchitectureSection';
import BusinessImpactSection from '../components/BusinessImpactSection';
import type { DiagnosticPreset } from '../components/BusinessImpactSection';
import ProjectsSection from '../components/dashboard/ProjectsSection';
import DeliverablesFolder from '../components/DeliverablesFolder';
import AboutSection from '../components/dashboard/AboutSection';
import ContactSection from '../components/dashboard/ContactSection';
import Footer from '../components/dashboard/Footer';
import FadeUp from '../components/ui/FadeUp';
import videoSrc from '../assets/transicao.mp4';

export default function Dashboard() {
  const [projects, setProjects] = useState([]);
  const [loadingProjects, setLoadingProjects] = useState(true);
  const [isVideoLoaded, setIsVideoLoaded] = useState(false);
  const [diagnosticPreset, setDiagnosticPreset] = useState<DiagnosticPreset | null>(null);

  const handleSelectDiagnostic = (preset: Omit<DiagnosticPreset, 'revision'>) => {
    setDiagnosticPreset((prev) => ({
      ...preset,
      revision: (prev?.revision ?? 0) + 1,
    }));
  };

  useEffect(() => {
    api.get('/cases/')
      .then(res => setProjects(res.data))
      .catch(e => console.error("Erro na API ao carregar casos:", e))
      .finally(() => setLoadingProjects(false));
  }, []);

  return (
    <div className="relative min-h-screen font-sans overflow-x-clip">
      
      {/* VÍDEO DE FUNDO DA TELA INTEIRA */}
      <div className="fixed inset-0 z-0 pointer-events-none will-change-transform" style={{ transform: 'translateZ(0)' }}>
        <video
          src={videoSrc}
          autoPlay
          muted
          loop
          playsInline
          onCanPlayThrough={() => setIsVideoLoaded(true)}
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${
            isVideoLoaded ? 'opacity-20' : 'opacity-0'
          }`}
        />
        {/* Overlay para escurecer o vídeo levemente e dar contraste com o texto */}
        <div className="absolute inset-0 bg-gn-bg/80 mix-blend-multiply" />
      </div>

      {/* CONTEÚDO PRINCIPAL (z-index maior para ficar acima do vídeo) */}
      <div className="relative z-10 space-y-10 md:space-y-12 pb-12 px-6 lg:px-20 max-w-6xl mx-auto text-gn-text">
        <HeroSection projectsCount={projects.length} />
        <FadeUp><AboutSection /></FadeUp>
        <FadeUp><EducationSection /></FadeUp>
        <FadeUp><ExperienceSection /></FadeUp>
        <FadeUp><TechStackSection projects={projects} /></FadeUp>
        <FadeUp><SkillsSection /></FadeUp>
        <FadeUp><EngineeringPipeline /></FadeUp>
        <FadeUp><ArchitectureSection /></FadeUp>
        <FadeUp><ProjectsSection projects={projects} loading={loadingProjects} /></FadeUp>
        <FadeUp><DeliverablesFolder /></FadeUp>
        <FadeUp><BusinessImpactSection onSelectDiagnostic={handleSelectDiagnostic} /></FadeUp>
        <FadeUp><ContactSection diagnosticPreset={diagnosticPreset} /></FadeUp>
      </div>

      <Footer />
    </div>
  );
}