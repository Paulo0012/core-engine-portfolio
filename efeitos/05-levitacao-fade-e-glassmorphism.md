# 05 — Levitação 3D, FadeUp, Glassmorphism & Cursores Customizados

Conjunto de efeitos que dão profundidade física e fluidez ao tema **Gothic Noir**.

---

## 1. FadeUp (Revelação na Rolagem)
- **Arquivo**: `frontend/src/components/ui/FadeUp.tsx`
- **Técnica**: `motion.div` do `framer-motion` com `initial={{ opacity: 0, y: 16 }}` e `whileInView={{ opacity: 1, y: 0 }}` (`viewport={{ once: true, margin: "100px" }}`).

## 2. Levitação 3D + `mix-blend-multiply` (Hobby Cards)
- **Arquivo**: `frontend/src/components/dashboard/AboutSection.tsx`
- **Técnica**:
  - Cada avatar 3D possui uma curva contínua própria (`animate={{ y: [-8, 8, -8], rotate: [-2, 2, -2] }}`, `repeat: Infinity`, tempos distintos de `3.5s` a `5s` para quebrar simetria).
  - `mix-blend-multiply` funde o fundo claro da imagem com a superfície do card.
  - No hover do card (`group-hover/hobby:scale-110`), o avatar faz micro-zoom suave.

## 3. Glassmorphism e Vídeo de Fundo
- **Arquivos**: `frontend/src/pages/Dashboard.tsx`, `frontend/src/layout/Sidebar.tsx`, cards de `SkillsSection`, `EngineeringPipeline` e `ContactSection`.
- **Técnica**:
  - Superfícies translúcidas (`bg-white/40 backdrop-blur-md border border-black/10`).
  - Vídeo de fundo `transicao.mp4` com transição suave de opacidade (`opacity-0` → `opacity-20` no `onCanPlayThrough`) e overlay `bg-gn-bg/80 mix-blend-multiply`.

## 4. Cursores Customizados
- **Arquivo**: `frontend/src/index.css`
- **Técnica**:
  - Padrão: `cursor: url('./assets/cursor.png'), auto;`
  - Interativos (`a`, `button`, `input`, `select`, `textarea`, `.cursor-pointer`): `cursor: url('./assets/pointer.png'), pointer;`
