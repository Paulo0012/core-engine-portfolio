# 06 — Stepper Animado, Status Ativo no Hover, ScrollSpy & Barra de Leitura

Efeitos de feedback estrutural que comunicam progresso, interatividade técnica e localização do usuário na página.

---

## 1. Pipeline de Execução Interativo (`EngineeringPipeline.tsx`)
- **Arquivo**: `frontend/src/components/EngineeringPipeline.tsx`
- **Técnica**:
  - Estado `activeStep` (`0..4`) atualizado no clique ou `onMouseEnter`.
  - No desktop, uma linha horizontal atrás dos nós anima `width: ${(activeStep / 4) * 100}%` via `framer-motion` (`cubic-bezier(0.22, 1, 0.36, 1)`).
  - O nó ativo recebe `scale-110` e um anel `animate-ping` sutil.
  - No mobile, uma linha vertical acompanha a rolagem com `whileInView={{ height: '100%' }}`.

## 2. Indicador de Status Ativo no Hover (`SkillsSection.tsx`)
- **Arquivo**: `frontend/src/components/SkillsSection.tsx`
- **Técnica**:
  - Cada card de pilar exibe uma pílula discreta (`opacity-0 translate-y-0.5 group-hover:opacity-100 group-hover:translate-y-0`) com ponto pulsante (`w-1.5 h-1.5 rounded-full bg-gn-highlight animate-pulse`) e rótulo `Ativo`.

## 3. ScrollSpy + Barra de Progresso na Navbar (`Sidebar.tsx`)
- **Arquivo**: `frontend/src/layout/Sidebar.tsx`
- **Técnica**:
  - Barra fixa no topo (`h-1 bg-gn-highlight`) com largura dinâmica `${scrollProgress}%`.
  - Listener passivo de scroll calcula `getBoundingClientRect().top <= 180` nas seções âncora e destaca o link correspondente com sublinhado animado (`w-full` vs `w-0 group-hover:w-full`).
