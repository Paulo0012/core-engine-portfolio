# 08 — Crachá Interativo 3D (Flip Frente/Verso + Reflexo Acrílico)

Transforma cards de credenciais e experiências profissionais em crachás institucionais de acrílico/vidro com inclinação 3D no hover, brilho diagonal especular e rotação completa `rotateY(180deg)` ao clicar para revelar o verso técnico.

---

## Como Funciona

1. **Perspectiva & Preservação 3D (`.id-badge-scene` / `.id-badge-card`)**:
   - O container externo define `perspective: 1200px`.
   - O cartão interno usa `transform-style: preserve-3d` e transição `0.65s cubic-bezier(0.22, 1, 0.36, 1)`.
   - Ambas as faces (`.id-badge-face`) têm `position: absolute; inset: 0; backface-visibility: hidden;`.
   - O verso (`.id-badge-back`) começa rotacionado com `transform: rotateY(180deg)` e aparece quando a classe `.is-flipped` aplica `rotateY(180deg)` no cartão.
2. **Hover 3D & Reflexo Acrílico (`.id-badge-sheen::after`)**:
   - Ao passar o mouse (quando não está virado), o crachá executa `translateY(-8px) rotateX(2.5deg) rotateY(-3deg)`.
   - Um reflexo diagonal translúcido atravessa a superfície acrílica da esquerda para a direita.

---

## Onde Está Aplicado

- CSS: `frontend/src/index.css` (`.id-badge-scene`, `.id-badge-card`, `.id-badge-face`, `.id-badge-back`, `.id-badge-sheen`)
- Seção: `frontend/src/components/dashboard/ExperienceSection.tsx`

---

## Código de Referência

```css
.id-badge-scene {
  perspective: 1200px;
}

.id-badge-card {
  position: relative;
  width: 100%;
  height: 430px;
  transform-style: preserve-3d;
  transition: transform 0.65s cubic-bezier(0.22, 1, 0.36, 1);
}

.id-badge-scene:hover .id-badge-card:not(.is-flipped) {
  transform: translateY(-8px) rotateX(2.5deg) rotateY(-3deg);
}

.id-badge-card.is-flipped {
  transform: rotateY(180deg);
}

.id-badge-face {
  position: absolute;
  inset: 0;
  backface-visibility: hidden;
  -webkit-backface-visibility: hidden;
  overflow: hidden;
}

.id-badge-back {
  transform: rotateY(180deg);
}
```
