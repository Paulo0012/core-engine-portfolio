import { useEffect, useState } from 'react';
import type { ComponentType } from 'react';
import {
  ArrowRightLeft,
  Compass,
  Cpu,
  Database,
  Layers,
  ScanEye,
  Workflow,
} from 'lucide-react';
import api from '../services/api';
import type { SkillItem } from '../services/cms.api';
import FadeUp from './ui/FadeUp';
import BeamCard from './ui/BeamCard';

interface SkillPillar {
  code: string;
  title: string;
  description: string;
  tags: string[];
  icon: ComponentType<{ size?: number; className?: string }>;
  wide?: boolean;
}

const SKILL_PILLARS: SkillPillar[] = [
  {
    code: '01',
    title: 'Engenharia de Software',
    description:
      'Arquitetura limpa, APIs RESTful escaláveis, design patterns, controle de acesso (RBAC) e testes automatizados.',
    tags: ['Clean Architecture', 'REST APIs', 'RBAC', 'Testes'],
    icon: Layers,
  },
  {
    code: '02',
    title: 'Automação de Processos',
    description:
      'Eliminação de gargalos operacionais manuais com scripts inteligentes, bots, integrações de sistemas e filas assíncronas.',
    tags: ['Bots & Scripts', 'Integrações', 'Filas Assíncronas', 'RPA'],
    icon: Workflow,
  },
  {
    code: '03',
    title: 'Engenharia & Análise de Dados',
    description:
      'Modelagem relacional, otimização de consultas SQL, construção de data warehouses e dashboards executivos de decisão.',
    tags: ['Modelagem SQL', 'Data Warehouse', 'Dashboards', 'Performance'],
    icon: Database,
  },
  {
    code: '04',
    title: 'Pipelines ETL & ELT',
    description:
      'Extração, transformação e carregamento de grandes volumes de dados heterogêneos com tratamento de qualidade e consistência.',
    tags: ['Extração', 'Transformação', 'Data Quality', 'Ingestão'],
    icon: ArrowRightLeft,
  },
  {
    code: '05',
    title: 'Machine Learning & Visão Computacional',
    description:
      'Treinamento, validação e deploy em produção de modelos preditivos e detecção de objetos em tempo real.',
    tags: ['YOLOv11', 'OpenCV', 'Deploy ML', 'Tempo Real'],
    icon: ScanEye,
  },
  {
    code: '06',
    title: 'Metodologia CRISP-DM',
    description:
      'Estruturação rigorosa de projetos de dados e IA, desde o entendimento do negócio e preparação dos dados até o monitoramento contínuo.',
    tags: ['Business Goal', 'Data Prep', 'Validação', 'Monitoramento'],
    icon: Compass,
  },
  {
    code: '07',
    title: 'Sistemas Embarcados & IoT',
    description:
      'Integração hardware-software, telemetria, protocolos industriais e prototipagem eletrônica resiliente.',
    tags: ['MQTT', 'FPGA / MCU', 'Telemetria', 'Prototipagem'],
    icon: Cpu,
    wide: true,
  },
];

export default function SkillsSection() {
  const [cmsSkills, setCmsSkills] = useState<SkillItem[]>([]);

  useEffect(() => {
    api
      .get<SkillItem[]>('/cms/skills/')
      .then((res) => {
        if (Array.isArray(res.data)) setCmsSkills(res.data);
      })
      .catch(() => {
        // Falha silenciosa mantendo os 7 pilares visíveis
      });
  }, []);

  const groupedCmsSkills = cmsSkills.reduce<Record<string, SkillItem[]>>((acc, item) => {
    const key = item.category || 'Outras';
    if (!acc[key]) acc[key] = [];
    acc[key].push(item);
    return acc;
  }, {});
  const cmsCategories = Object.entries(groupedCmsSkills);

  return (
    <section id="habilidades" className="scroll-mt-32 pt-16">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
        <div className="space-y-2">
          <h2 className="text-2xl font-medium text-gn-highlight tracking-tight flex items-center gap-3">
            <Cpu className="text-gn-highlight" size={28} />
            Habilidades Específicas
          </h2>
          <p className="text-sm text-gn-highlight/85 font-normal leading-relaxed max-w-2xl">
            Competências multidisciplinares aplicadas do levantamento de dados e software corporativo até sistemas embarcados em produção.
          </p>
        </div>
        <span className="self-start md:self-auto px-3 py-1 rounded-full bg-white/45 backdrop-blur-sm border border-black/10 text-[11px] font-mono font-bold uppercase tracking-[0.18em] text-gn-highlight shrink-0">
          07 Pilares Técnicos
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {SKILL_PILLARS.map((pillar, index) => {
          const Icon = pillar.icon;
          return (
            <FadeUp
              key={pillar.code}
              delay={index * 0.05}
              className={pillar.wide ? 'md:col-span-2 lg:col-span-3' : ''}
            >
              <BeamCard variant="hover" radius="2xl" className="h-full">
                <article
                  className={`group h-full p-6 hover:bg-white/30 transition-colors duration-300 flex flex-col justify-between gap-5 ${
                    pillar.wide ? 'lg:flex-row lg:items-center lg:gap-8' : ''
                  }`}
                >
                  <div className={`space-y-4 ${pillar.wide ? 'lg:flex-1' : ''}`}>
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <div className="p-2.5 rounded-xl bg-gn-surface/15 border border-black/10 text-gn-highlight group-hover:bg-gn-highlight group-hover:text-gn-bg transition-colors duration-300">
                          <Icon size={20} />
                        </div>
                        <span className="text-[11px] font-mono font-bold text-gn-accent tracking-widest">
                          /{pillar.code}
                        </span>
                      </div>

                      <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full border border-black/10 bg-gn-bg/80 opacity-0 translate-y-0.5 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                        <span className="w-1.5 h-1.5 rounded-full bg-gn-highlight animate-pulse" />
                        <span className="text-[9px] font-mono font-bold uppercase tracking-widest text-gn-highlight">
                          Ativo
                        </span>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <h3 className="text-lg font-bold text-gn-highlight tracking-tight">
                        {pillar.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-gn-text/85 font-light leading-relaxed">
                        {pillar.description}
                      </p>
                    </div>
                  </div>

                  <div
                    className={`flex flex-wrap gap-2 ${
                      pillar.wide ? 'lg:w-80 lg:justify-end shrink-0' : 'pt-2 border-t border-black/10'
                    }`}
                  >
                    {pillar.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 rounded-md text-[10px] font-mono font-medium bg-gn-surface/15 border border-black/10 text-gn-highlight group-hover:border-gn-accent/40 transition-colors"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </article>
              </BeamCard>
            </FadeUp>
          );
        })}
      </div>

      {/* Habilidades Dinâmicas cadastradas pelo Admin CMS */}
      {cmsCategories.length > 0 && (
        <div className="mt-10 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-mono font-bold uppercase tracking-[0.25em] text-gn-accent">
              Competências Complementares
            </h3>
            <span className="text-[11px] font-mono text-gn-accent">
              {cmsSkills.length} {cmsSkills.length === 1 ? 'registro' : 'registros'}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {cmsCategories.map(([category, items]) => (
              <BeamCard key={category} variant="hover" radius="2xl" className="h-full">
                <div className="p-5 space-y-3 h-full">
                  <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-gn-highlight">
                    {category}
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {items.map((skill) => (
                      <span
                        key={skill.id ?? `${category}-${skill.name}`}
                        className="px-2.5 py-1 rounded-md text-[11px] font-mono bg-gn-surface/15 border border-black/10 text-gn-highlight"
                      >
                        {skill.name}
                        {skill.level ? (
                          <span className="text-gn-accent"> • {skill.level}</span>
                        ) : null}
                      </span>
                    ))}
                  </div>
                </div>
              </BeamCard>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
