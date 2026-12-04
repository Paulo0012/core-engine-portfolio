# Design System — Gothic Noir (`core-engine-portfolio`)

Este documento especifica os tokens visuais, diretrizes cromáticas, tipografia, animações e padrões de componentes que definem a estética **Gothic Noir** do portfólio e do painel administrativo.

---

## 1. Filosofia Visual

- **Conceito**: minimalismo técnico monocromático com superfícies translúcidas (*glassmorphism*), tipografia editorial de alto contraste para títulos públicos e tipografia monoespaçada para telemetria, metadados técnicos e administração.
- **Regra de Sobriedade (Obrigatória)**:
  - Os três pilares de projetos (**Fullstack**, **Machine Learning**, **Hardware**) e o painel `/admin` **não devem utilizar cores saturadas** (como azul, verde ou âmbar puros) em cabeçalhos, ícones ou badges.
  - Toda diferenciação visual deve acontecer por opacidade de superfície (`bg-gn-surface/10` a `25`), bordas (`border-gn-surface/30` a `60`), contraste tipográfico e iconografia.
  - *Exceção documentada*: o botão de CTA externo do WhatsApp em `ContactSection.tsx` utiliza `#25D366` para reconhecimento imediato da plataforma.

---

## 2. Tokens de Tema (`frontend/src/index.css`)

Definidos via `@theme` no **Tailwind CSS v4**:

| Token CSS | Classe Tailwind | Valor | Uso Principal |
| :--- | :--- | :--- | :--- |
| `--color-gn-bg` | `bg-gn-bg` / `text-gn-bg` | `#D1D0D0` | Fundo principal da aplicação e texto invertido sobre botões escuros |
| `--color-gn-surface` | `bg-gn-surface` / `border-gn-surface` | `#988686` | Bordas, superfícies secundárias, subtítulos suaves e badges |
| `--color-gn-accent` | `text-gn-accent` / `bg-gn-accent` | `#5C4E4E` | Textos técnicos secundários, hover de botões e ícones de destaque |
| `--color-gn-text` | `text-gn-text` | `#000000` | Texto padrão de leitura e rótulos administrativos |
| `--color-gn-highlight` | `text-gn-highlight` / `bg-gn-highlight` | `#000000` | Títulos, botões primários (`Finalizar_Ativo`, `Trabalhe Comigo`) e alto contraste |
| `--font-mono` | `font-mono` | `"JetBrains Mono", monospace` | Tags tecnológicas, métricas, badges de status e todo o painel `/admin` |
| `--animate-rotate-full` | `animate-rotate-full` | `rotate-full 20s linear infinite` | Órbita contínua do `SkillsRadar` (com rotação reversa nos ícones) |

---

## 3. Tipografia e Escala

- **Base**: `html { font-size: 16px; -webkit-font-smoothing: antialiased; }`
- **Hierarquia Pública**:
  - **Display Hero**: `text-4xl lg:text-6xl font-black tracking-tighter` (`HeroSection.tsx`).
  - **Títulos de Seção**: `text-2xl` a `text-4xl font-bold tracking-tight`.
  - **Micro-rótulos e Metadados**: `text-[10px]` / `text-[11px] font-mono uppercase tracking-widest`.
- **Painel Admin (`/admin`, `/admin/new`, `/admin/edit/:id`)**:
  - Usa `font-mono` global no container com títulos `font-black uppercase tracking-tighter italic` e rótulos técnicos (`System_Root_Authorized`, `Master CMS Access`, `Admin_Vault`).

---

## 4. Superfícies, Glassmorphism e Cursores

- **Navbar Fixa (`Sidebar.tsx`)**:
  - Topo transparente no repouso; ao rolar (`totalScroll > 50`), transita para `bg-white/40 backdrop-blur-xl border-b border-white/20 shadow-sm`, com barra de progresso superior (`h-1 bg-gn-highlight`).
- **Cards e Painéis**:
  - Vitrine pública: `bg-gn-bg border border-gn-surface/30 rounded-3xl` (projetos) ou `rounded-xl` (formações/experiências) com hover `hover:bg-gn-surface/10`.
  - Bio (`AboutSection.tsx`): `bg-white/30 backdrop-blur-md border border-white/40 rounded-3xl`.
  - Formulários Admin (`ProjectForm.tsx`, `MasterCmsPanel.tsx`): blocos `bg-white/50 border border-gn-surface/50 rounded-2xl` com inputs em `bg-gn-bg`.
- **Cursores Customizados (`index.css`)**:
  - Padrão: `cursor: url('./assets/cursor.png'), auto;`
  - Elementos interativos (`a`, `button`, `[role="button"]`, `input`, `select`, `textarea`, `.cursor-pointer`): `cursor: url('./assets/pointer.png'), pointer;`

---

## 5. Grid, Simetria e Alinhamento

### 5.1 Vitrine de Projetos (`ProjectsSection.tsx`)
- **Layout**: `grid-cols-1 lg:grid-cols-3 gap-8 items-start` (1 coluna por pilar no desktop, empilhado no mobile).
- **Cabeçalhos de Coluna**: altura mínima padronizada (`min-h-[135px]`) com gradiente sutil `from-gn-surface/20 via-gn-surface/10 to-transparent` e contador de cases (`N case(s)`).
- **Alinhamento Interno dos Cards**:
  - Área de mídia fixa em `aspect-video` (`rounded-2xl bg-[#050505]`).
  - Título limitado a 2 linhas com altura fixa (`line-clamp-2 h-12`).
  - Resumo técnico limitado a 2 linhas (`line-clamp-2 h-10`).
  - Métrica de impacto em caixa fixa (`h-8`).
  - Tags sanitizadas por `formatTechTag` (máximo de 18 caracteres por tag, até 3 visíveis + indicador `+N`).

### 5.2 Formação & Certificações (`EducationSection.tsx`)
- Cards em `grid-cols-1 lg:grid-cols-2 gap-12` com altura fixa `h-44` para simetria vertical entre **Jornada Acadêmica** e **Certificações**.

---

## 6. Movimento, Interatividade e Acessibilidade

- **Vídeo de Fundo (`Dashboard.tsx`)**: loop de fundo `transicao.mp4` com `opacity-20` após `onCanPlayThrough` + overlay `bg-gn-bg/80 mix-blend-multiply`.
- **Glow & Elevação (`GlowCard.tsx`, `FadeUp.tsx`)**: resposta ao ponteiro do mouse e revelação progressiva na rolagem.
- **Ticker Contínuo (`index.css`)**: `.ticker-track` com `translate3d(-50%, 0, 0)` em `75s linear infinite` e pausa automática no `:hover`, usada no Hero e em `TechStackSection.tsx`.
- **Hobby Cards (`AboutSection.tsx`)**: avatares 3D com `mix-blend-multiply` e animação contínua de levitação via Framer Motion (`scale-110` no hover).
- **Modais (`ProjectsSection.tsx`, `CmsFormModal.tsx`)**: renderizados via `createPortal(..., document.body)` com backdrop `backdrop-blur-sm`/`backdrop-blur-md` para evitar conflitos de `z-index` e `transform` dos cards pai.
- **Acessibilidade (`prefers-reduced-motion`)**: `.ticker-track` desativa animações automaticamente quando o sistema operacional solicita movimento reduzido.
