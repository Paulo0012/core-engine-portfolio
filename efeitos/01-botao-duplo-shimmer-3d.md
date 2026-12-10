# 01 — Botão Duplo: Shimmer Diagonal + Volume 3D Vítreo + Halo Pulsante

Inspirado em CTAs de alta conversão, este efeito combina **duas camadas animadas simultâneas** sobre qualquer botão arredondado (`rounded-full` ou `rounded-xl`), mantendo a paleta do projeto.

---

## Como Funciona

1. **Varredura de Brilho Diagonal (`::before` + `@keyframes btn-shimmer-sweep`)**:
   - Um pseudo-elemento inclinado (`skewX(-20deg)`) com gradiente branco translúcido cruza o interior do botão da esquerda para a direita em ~45% do ciclo e pausa no restante até o próximo loop.
   - `isolation: isolate` + `> * { position: relative; z-index: 2; }` garantem que o texto e os ícones fiquem nítidos acima do reflexo (`z-index: 1`).
2. **Volume 3D Vítreo + Halo Pulsante (`background-image` + `@keyframes btn-ambient-pulse`)**:
   - Gradiente vertical sutil cria sensação de superfície abaulada.
   - `inset 0 1px 1px` na borda superior e `inset 0 -3px 8px` na base dão profundidade tátil.
   - A sombra externa oscila suavemente em `3.2s` para dar vida ao CTA sem poluir a tela.
3. **Micro-Vibração / Pulso de Atenção (`@keyframes btn-micro-vibe`)**:
   - A cada ciclo de `3.8s`, após ficar estável na maior parte do tempo, o botão executa um leve pulso + micro-vibração (`scale(1.025)` + `rotate(±0.5deg)`), pausando no `:hover` para clique preciso.

---

## Onde Está Aplicado

- `frontend/src/index.css` (classe `.btn-gn-shimmer`)
- `frontend/src/components/dashboard/HeroSection.tsx` (**Ver Estudos de Caso**)
- `frontend/src/components/EngineeringPipeline.tsx` (**Agendar Discovery**)
- `frontend/src/components/dashboard/ContactSection.tsx` (**Enviar Briefing** e **Vamos Conversar**)
- `frontend/src/layout/Sidebar.tsx` (**Trabalhe Comigo**)

---

## Código de Referência (CSS)

```css
.btn-gn-shimmer {
  position: relative;
  overflow: hidden;
  isolation: isolate;
  background-image: linear-gradient(
    180deg,
    rgba(255, 255, 255, 0.16) 0%,
    rgba(255, 255, 255, 0.02) 48%,
    rgba(0, 0, 0, 0.16) 100%
  );
  animation: btn-ambient-pulse 3.2s ease-in-out infinite;
}

.btn-gn-shimmer::before {
  content: "";
  position: absolute;
  top: -15%;
  bottom: -15%;
  left: 0;
  width: 45%;
  z-index: 1;
  pointer-events: none;
  background: linear-gradient(
    105deg,
    transparent 0%,
    rgba(255, 255, 255, 0.08) 30%,
    rgba(255, 255, 255, 0.48) 50%,
    rgba(255, 255, 255, 0.08) 70%,
    transparent 100%
  );
  transform: translateX(-160%) skewX(-20deg);
  animation: btn-shimmer-sweep 3.8s cubic-bezier(0.25, 0.8, 0.25, 1) infinite;
}

.btn-gn-shimmer > * {
  position: relative;
  z-index: 2;
}

@keyframes btn-shimmer-sweep {
  0% {
    transform: translateX(-160%) skewX(-20deg);
  }
  45%, 100% {
    transform: translateX(340%) skewX(-20deg);
  }
}

@keyframes btn-ambient-pulse {
  0%, 100% {
    box-shadow:
      inset 0 1px 1px rgba(255, 255, 255, 0.35),
      inset 0 -3px 8px rgba(0, 0, 0, 0.25),
      0 6px 18px rgba(0, 0, 0, 0.16);
  }
  50% {
    box-shadow:
      inset 0 1px 1.5px rgba(255, 255, 255, 0.48),
      inset 0 -3px 8px rgba(0, 0, 0, 0.22),
      0 10px 28px rgba(92, 78, 78, 0.34);
  }
}

@media (prefers-reduced-motion: reduce) {
  .btn-gn-shimmer,
  .btn-gn-shimmer::before {
    animation: none !important;
  }
}
```

## Como Usar em React / JSX

> **Dica importante**: envolva o texto do botão em `<span>` para que o seletor `.btn-gn-shimmer > *` mantenha o texto acima do brilho (`z-index: 2`).

```tsx
<button
  type="button"
  className="btn-gn-shimmer px-6 py-3.5 rounded-full bg-gn-highlight text-gn-bg text-xs font-mono font-black uppercase tracking-wider flex items-center gap-2"
>
  <span>Ver Estudos de Caso</span>
</button>
```
