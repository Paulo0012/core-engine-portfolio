# 07 — Borda Luminosa Rotativa (Border Beam) + Aura Externa + Gloss Interno

Inspirado em cards de destaque de alta conversão, este efeito cria uma borda viva de `1.5px` percorrida por um feixe de luz contínuo, combinada com superfície vítrea translúcida e halo externo suave — adaptada à paleta **Gothic Noir** (`#FFFFFF` especular → `#988686` taupe → `#5C4E4E` grafite).

---

## Como Funciona

1. **Moldura com Feixe Rotativo (`.card-gn-beam::before`)**:
   - O container externo usa `padding: 1.5px` e `overflow: hidden`.
   - Um pseudo-elemento quadrado centralizado (`width: 240%; aspect-ratio: 1`) gira `360deg` continuamente com um `conic-gradient`, expondo apenas a faixa de `1.5px` na borda do card.
   - Funciona sem depender de `@property` ou `mask-composite`, garantindo compatibilidade ampla entre navegadores.
2. **Superfície Interna com Gloss (`.card-gn-beam-inner`)**:
   - Cobre o miolo do container com gradiente claro translúcido (`backdrop-filter: blur(12px)`) e brilho superior interno (`inset 0 1px 1px rgba(255, 255, 255, 0.7)`).
3. **Modos de Operação (`BeamCard.tsx`)**:
   - **Modo Contínuo (`variant="ambient"`)**: usado em **Formações**, **Certificações** e **Experiências**; o feixe gira continuamente em baixa opacidade e intensifica no hover. O card com status `Cursando` recebe `active` (`.card-gn-beam--active`) com pulso suave na aura externa (`card-aura-pulse`).
   - **Modo Híbrido Hover-Reveal (`variant="hover"`)**: usado em **Sobre/Hobbies**, **Habilidades**, **Pipeline & Garantias** e **Estudos de Caso**; em repouso fica com `animation-play-state: paused` e `opacity: 0` (zero peso extra na GPU) e acende ao passar o mouse (ou quando a etapa do Pipeline está selecionada), somando-se ao `GlowCard`.

---

## Onde Está Aplicado

- CSS: `frontend/src/index.css` (`.card-gn-beam`, `.card-gn-beam--hover`, `.card-gn-beam-inner`, `.card-gn-beam--active`)
- Componente reutilizável: `frontend/src/components/ui/BeamCard.tsx`
- Seções (`ambient`): `EducationSection.tsx`, `ExperienceSection.tsx`
- Seções (`hover`): `AboutSection.tsx`, `SkillsSection.tsx`, `EngineeringPipeline.tsx`, `ProjectsSection.tsx`

---

## Código de Referência

```css
.card-gn-beam {
  position: relative;
  padding: 1.5px;
  overflow: hidden;
  background-color: rgba(152, 134, 134, 0.35);
  box-shadow: 0 6px 24px rgba(92, 78, 78, 0.12);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.card-gn-beam:hover {
  transform: translateY(-4px);
  box-shadow:
    0 14px 32px rgba(92, 78, 78, 0.22),
    0 0 22px rgba(255, 255, 255, 0.28);
}

.card-gn-beam::before {
  content: "";
  position: absolute;
  left: 50%;
  top: 50%;
  width: 240%;
  aspect-ratio: 1 / 1;
  pointer-events: none;
  background: conic-gradient(
    from 0deg,
    transparent 0deg,
    transparent 230deg,
    rgba(92, 78, 78, 0.45) 265deg,
    rgba(152, 134, 134, 0.75) 295deg,
    rgba(255, 255, 255, 0.95) 325deg,
    rgba(152, 134, 134, 0.55) 348deg,
    transparent 360deg
  );
  opacity: 0.65;
  transform: translate(-50%, -50%) rotate(0deg);
  animation: card-beam-spin 8s linear infinite;
}

.card-gn-beam--hover::before {
  opacity: 0;
  animation-play-state: paused;
}

.card-gn-beam--hover:hover::before,
.card-gn-beam--hover.card-gn-beam--active::before {
  opacity: 0.95;
  animation-play-state: running;
}

.card-gn-beam-inner {
  position: relative;
  z-index: 1;
  width: 100%;
  height: 100%;
  background: linear-gradient(180deg, rgba(222, 221, 221, 0.96) 0%, rgba(209, 208, 208, 0.94) 100%);
  backdrop-filter: blur(12px);
  box-shadow: inset 0 1px 1px rgba(255, 255, 255, 0.7);
}
```
