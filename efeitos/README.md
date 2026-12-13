# Catálogo de Efeitos Visuais — `core-engine-portfolio`

Esta pasta documenta **todos os efeitos visuais, micro-interações e animações** utilizados atualmente no portfólio, servindo como guia técnico e biblioteca de referência para reutilização em projetos futuros.

---

## Índice de Efeitos

| # | Efeito | Onde é usado no projeto | Arquivo de Referência |
| :--- | :--- | :--- | :--- |
| **01** | **Botão Duplo: Shimmer Diagonal + Volume 3D Vítreo + Halo Pulsante** | `HeroSection`, `EngineeringPipeline`, `ContactSection`, `Sidebar` (`.btn-gn-shimmer`) | [01-botao-duplo-shimmer-3d.md](./01-botao-duplo-shimmer-3d.md) |
| **02** | **GlowCard (Iluminação Radial Seguindo o Cursor)** | `AboutSection`, `EducationSection`, `ExperienceSection`, `TechStackSection`, `SkillsSection`, `EngineeringPipeline`, `ProjectsSection` | [02-glow-card-cursor.md](./02-glow-card-cursor.md) |
| **03** | **Ticker Bidirecional Infinito com Fade Mask** | `HeroSection`, `TechStackSection` (`.ticker-wrapper` / `.ticker-track`) | [03-ticker-bidirecional.md](./03-ticker-bidirecional.md) |
| **04** | **Typewriter Zero-CLS (Máquina de Escrever sem Pulo)** | `AboutSection` (`TypewriterBio.tsx`) | [04-typewriter-zero-cls.md](./04-typewriter-zero-cls.md) |
| **05** | **Levitação 3D, FadeUp, Glassmorphism & Cursores Customizados** | `AboutSection`, `Dashboard`, `Sidebar`, `index.css` | [05-levitacao-fade-e-glassmorphism.md](./05-levitacao-fade-e-glassmorphism.md) |
| **06** | **Stepper Animado, Status Ativo no Hover, ScrollSpy & Barra de Leitura** | `EngineeringPipeline`, `SkillsSection`, `Sidebar` | [06-pipeline-stepper-scrollspy-e-status.md](./06-pipeline-stepper-scrollspy-e-status.md) |
| **07** | **Borda Luminosa Rotativa (Border Beam) — Contínuo & Hover** | `BeamCard` (`Education`, `About`, `Skills`, `Pipeline`, `Projects`) | [07-borda-luminosa-card-beam.md](./07-borda-luminosa-card-beam.md) |
| **08** | **Crachá Interativo 3D (Flip Frente/Verso + Reflexo Acrílico)** | `ExperienceSection` (`.id-badge-scene` / `.id-badge-card`) | [08-cracha-3d-flip-acrilico.md](./08-cracha-3d-flip-acrilico.md) |

---

## Princípios Compartilhados

- **Aceleração por GPU**: animações contínuas usam `transform` (`translate3d`, `translateX`, `scale`, `rotate`) e `opacity`, evitando recálculo de layout (*reflow*).
- **Acessibilidade (`prefers-reduced-motion`)**: animações contínuas em CSS (`.ticker-track`, `.btn-gn-shimmer`) são desativadas automaticamente quando o sistema operacional solicita movimento reduzido.
- **Identidade Gothic Noir**: os efeitos respeitam a paleta monocromática (`#D1D0D0`, `#988686`, `#5C4E4E`, `#000000`), usando transparência, luz especular branca e profundidade de sombra em vez de cores saturadas.
