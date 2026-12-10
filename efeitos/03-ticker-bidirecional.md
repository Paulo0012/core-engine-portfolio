# 03 — Ticker Bidirecional Infinito com Fade Mask

Efeito de esteira contínua usada no **Hero** (`Sou engenheiro da computação • Te ajudo a criar e automatizar sistemas.`) e na seção **Stack & Tecnologias** (`Python`, `Django`, `React`, `TypeScript` / `SQL`, `C++`, `OpenCV`, `PHP`).

---

## Como Funciona

1. **Máscara de Fade nas Bordas (`.ticker-wrapper`)**: `mask-image: linear-gradient(to right, transparent, black 15%, black 85%, transparent)` suaviza entrada e saída nas extremidades sem precisar de gradientes sobrepostos.
2. **Loop Contínuo por GPU (`.ticker-track`)**:
   - A pista contém 2 cópias idênticas do conjunto (`[0, 1]`) e anima `translate3d(0, 0, 0)` até `translate3d(-50%, 0, 0)`, criando emenda invisível.
   - **Direção reversa**: aplicar `style={{ animationDirection: 'reverse' }}` na segunda linha faz as duas faixas correrem em sentidos opostos.
   - **Pausa interativa**: `.ticker-track:hover { animation-play-state: paused; }` permite ler ou interagir com qualquer card com calma.
   - **Evitar duplicados visuais na mesma tela**: quando usado com cards (ex.: `TechStackSection`), dimensionar a largura dos cards (`w-56 sm:w-60`) para que 1 conjunto preencha toda a largura visível antes da segunda cópia entrar.

---

## Onde Está Aplicado

- CSS: `frontend/src/index.css` (`.ticker-wrapper`, `.ticker-track`, `@keyframes ticker-slide`)
- Texto Hero: `frontend/src/components/dashboard/HeroSection.tsx`
- Cards de Tecnologias: `frontend/src/components/dashboard/TechStackSection.tsx`

---

## Código de Referência

```css
.ticker-wrapper {
  -webkit-mask-image: linear-gradient(to right, transparent, black 15%, black 85%, transparent);
  mask-image: linear-gradient(to right, transparent, black 15%, black 85%, transparent);
}

.ticker-track {
  animation: ticker-slide 75s linear infinite;
}

.ticker-track:hover {
  animation-play-state: paused;
}

@keyframes ticker-slide {
  0% {
    transform: translate3d(0, 0, 0);
  }
  100% {
    transform: translate3d(-50%, 0, 0);
  }
}

@media (prefers-reduced-motion: reduce) {
  .ticker-track {
    animation: none !important;
  }
}
```
