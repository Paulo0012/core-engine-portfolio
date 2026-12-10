import type { ComponentType } from 'react';
import {
  ArrowDownRight,
  BarChart3,
  CheckCircle2,
  Clock,
  ShieldCheck,
  TrendingUp,
  XCircle,
} from 'lucide-react';
import BeamCard from './ui/BeamCard';
import FadeUp from './ui/FadeUp';

interface ImpactPillar {
  code: string;
  title: string;
  description: string;
  icon: ComponentType<{ size?: number; className?: string }>;
}

const IMPROVISED_POINTS: string[] = [
  'Foco apenas em telas, sem arquitetura de dados sustentável.',
  'Planilhas paralelas, retrabalho manual e processos desconectados.',
  'Lentidão e falhas críticas conforme o volume de clientes cresce.',
  'Código difícil de manter que prende o negócio a soluções temporárias.',
];

const ENGINEERING_POINTS: string[] = [
  'Arquitetura planejada para escalar com segurança e alta disponibilidade.',
  'Automação inteligente que elimina gargalos e trabalho repetitivo.',
  'Dados centralizados e auditáveis para decisões rápidas e precisas.',
  'Código limpo, documentado e 100% pertencente à sua empresa.',
];

const IMPACT_PILLARS: ImpactPillar[] = [
  {
    code: '01',
    title: 'Escala Operacional sem Inchar a Equipe',
    description:
      'Sistemas sob medida e fluxos automatizados absorvem o aumento de demanda (mais clientes, pedidos e operações) sem exigir contratações proporcionais para tarefas repetitivas.',
    icon: TrendingUp,
  },
  {
    code: '02',
    title: 'Redução de Custos & Erro Humano',
    description:
      'Substituição de controles manuais e processos fragmentados por regras de negócio validadas pelo sistema, reduzindo perdas financeiras e retrabalho.',
    icon: Clock,
  },
  {
    code: '03',
    title: 'Decisões Guiadas por Dados Reais',
    description:
      'Estruturação de bancos de dados e painéis executivos que entregam visibilidade imediata sobre gargalos, produtividade e indicadores-chave da operação.',
    icon: BarChart3,
  },
  {
    code: '04',
    title: 'Ativo Proprietário & Vantagem Competitiva',
    description:
      'Diferente de ferramentas genéricas engessadas, um software construído sob medida se adapta ao seu modelo de negócio e aumenta o valor patrimonial da empresa.',
    icon: ShieldCheck,
  },
];

export default function BusinessImpactSection() {
  const scrollToContact = () => {
    document.getElementById('contato')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="impacto" className="scroll-mt-32 pt-16 space-y-12">
      {/* 1. CABEÇALHO & MANIFESTO CENTRAL */}
      <div className="max-w-3xl space-y-4">
        <span className="inline-flex items-center px-3.5 py-1.5 rounded-full bg-white/50 backdrop-blur-sm border border-black/10 text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-gn-highlight">
          IMPACTO NO NEGÓCIO // PROPOSTA DE VALOR
        </span>
        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-gn-highlight tracking-tight leading-tight">
          Não entrego apenas código — entrego valor real para o crescimento do seu negócio.
        </h2>
        <p className="text-sm sm:text-base text-gn-highlight/85 font-normal leading-relaxed">
          Software não é custo operacional; quando projetado com rigor de engenharia, torna-se o principal ativo para escalar sua operação, reduzir falhas manuais e transformar dados em lucro.
        </p>
      </div>

      {/* 2. BLOCO A — COMPARATIVO ESTRATÉGICO */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
        {/* Coluna 1 — Desenvolvimento Improvisado */}
        <FadeUp delay={0.04} className="h-full">
          <div className="h-full p-6 sm:p-8 rounded-2xl border border-black/10 bg-white/30 backdrop-blur-md flex flex-col justify-between gap-6">
            <div className="space-y-2">
              <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-gn-accent block">
                Abordagem Reativa
              </span>
              <h3 className="text-lg sm:text-xl font-bold text-gn-highlight/85">
                Desenvolvimento Improvisado (Custo Oculto)
              </h3>
            </div>

            <ul className="space-y-4 flex-1">
              {IMPROVISED_POINTS.map((point) => (
                <li key={point} className="flex items-start gap-3 text-xs sm:text-sm text-gn-text/80 leading-relaxed">
                  <XCircle size={17} className="text-gn-accent shrink-0 mt-0.5" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </FadeUp>

        {/* Coluna 2 — Engenharia de Software Aplicada [Card Destacado] */}
        <FadeUp delay={0.08} className="h-full">
          <BeamCard variant="ambient" active radius="2xl" className="h-full">
            <div className="h-full p-6 sm:p-8 flex flex-col justify-between gap-6">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="space-y-2">
                  <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-gn-accent block">
                    Abordagem Estruturada
                  </span>
                  <h3 className="text-lg sm:text-xl font-black text-gn-highlight">
                    Engenharia de Software Aplicada (Ativo de Negócio)
                  </h3>
                </div>
                <span className="px-3 py-1 rounded-full bg-gn-highlight text-gn-bg text-[10px] font-mono font-bold uppercase tracking-wider shrink-0">
                  Valor Real
                </span>
              </div>

              <ul className="space-y-4 flex-1">
                {ENGINEERING_POINTS.map((point) => (
                  <li key={point} className="flex items-start gap-3 text-xs sm:text-sm text-gn-highlight font-medium leading-relaxed">
                    <CheckCircle2 size={17} className="text-gn-highlight shrink-0 mt-0.5" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </BeamCard>
        </FadeUp>
      </div>

      {/* 3. BLOCO B — OS 4 PILARES DE IMPACTO NO CRESCIMENTO */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {IMPACT_PILLARS.map((pillar, index) => {
          const Icon = pillar.icon;
          return (
            <FadeUp key={pillar.code} delay={index * 0.05} className="h-full">
              <BeamCard variant="hover" radius="2xl" className="h-full">
                <article className="group h-full p-6 hover:bg-white/30 transition-colors duration-300 flex flex-col justify-between gap-4">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <div className="p-2.5 rounded-xl bg-gn-surface/15 border border-black/10 text-gn-highlight group-hover:bg-gn-highlight group-hover:text-gn-bg transition-colors duration-300">
                        <Icon size={18} />
                      </div>
                      <span className="text-[10px] font-mono font-bold text-gn-accent tracking-widest">
                        /{pillar.code}
                      </span>
                    </div>

                    <h3 className="text-sm sm:text-base font-bold text-gn-highlight leading-snug">
                      {pillar.title}
                    </h3>

                    <p className="text-xs text-gn-text/85 font-normal leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>
                </article>
              </BeamCard>
            </FadeUp>
          );
        })}
      </div>

      {/* 4. BLOCO C — FAIXA DE CONVERSÃO FINAL */}
      <FadeUp delay={0.1}>
        <BeamCard variant="hover" radius="2xl">
          <div className="p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-1.5 max-w-2xl">
              <span className="text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-gn-accent block">
                Próximo Passo // Diagnóstico
              </span>
              <p className="text-sm sm:text-base font-bold text-gn-highlight leading-relaxed">
                Tem um gargalo operacional ou uma ideia de produto digital? Vamos desenhar a arquitetura ideal para o seu cenário.
              </p>
            </div>

            <button
              type="button"
              onClick={scrollToContact}
              className="btn-gn-shimmer shrink-0 w-full md:w-auto px-6 py-3.5 rounded-xl bg-gn-highlight text-gn-bg text-xs font-mono font-black uppercase tracking-wider hover:bg-gn-accent transition-all flex items-center justify-center gap-2"
            >
              <span>Agendar Diagnóstico Técnico</span>
              <ArrowDownRight size={15} />
            </button>
          </div>
        </BeamCard>
      </FadeUp>
    </section>
  );
}
