# Product Requirements Document (PRD) — `core-engine-portfolio`

---

## 1. Visão do Produto

O **`core-engine-portfolio`** é uma plataforma web pessoal que funciona simultaneamente como:
1. **Vitrine Técnica Interativa** para recrutadores, clientes e parceiros de engenharia avaliarem estudos de caso, trajetória acadêmica, certificações, experiências e stack tecnológica.
2. **CMS Próprio Integrado** para o proprietário (Paulo Gabriel) gerenciar projetos, mídias e histórico profissional diretamente pelo frontend autenticado, sem depender do Django Admin nem sobrecarregar o armazenamento do servidor de backend.

---

## 2. Personas e Perfis de Uso

| Perfil | Objetivo Principal | Acesso |
| :--- | :--- | :--- |
| **Visitante / Recrutador Técnico** | Explorar projetos por área de especialidade, assistir às demonstrações em vídeo, ler arquitetura/métricas e entrar em contato. | Público (`/`) |
| **Administrador (Proprietário)** | Cadastrar/editar/excluir projetos com links do Google Drive e manter atualizadas as seções de formação, certificações, experiências e habilidades. | Restrito via `Ctrl + Alt + A` (`/login` → `/admin`) |

---

## 3. Requisitos Funcionais (Estado Atual Implementado)

### 3.1 Vitrine Pública (`/`)
- **RF01 — Apresentação & Bio (`HeroSection`, `AboutSection`)**:
  - Exibir apresentação principal, tickers de posicionamento profissional, cartões de experiência resumida e mídia interativa (`HeroMedia`).
  - Exibir biografia com efeito máquina de escrever (`TypewriterBio`) sem deslocamento de layout (texto fantasma `opacity-0`), resumo rápido de trajetória/especialidade/localização e 4 cards animados de hobbies.
- **RF02 — Formação Acadêmica & Certificações (`EducationSection`)**:
  - Consumir `GET /api/v1/cms/academic/` e `GET /api/v1/cms/certifications/` dinamicamente e exibir em duas colunas simétricas (ocultando a seção apenas se ambas as listas estiverem vazias).
- **RF03 — Experiência Profissional (`ExperienceSection`)**:
  - Consumir `GET /api/v1/cms/experiences/` e listar experiências em ordem configurada (`order`, `-id`).
- **RF04 — Stack & Habilidades (`TechStackSection`, `SkillsRadar`)**:
  - Exibir ticker duplo de tecnologias principais e radar orbital interativo de habilidades específicas.
- **RF05 — Estudos de Caso em 3 Pilares (`ProjectsSection`)**:
  - Agrupar projetos retornados por `GET /api/v1/cases/` em 3 colunas fixas: **Fullstack**, **Machine Learning** e **Hardware** (com normalização de categorias legadas).
  - Abrir dossiê técnico em modal (`createPortal`) contendo vídeo de demonstração, problema, arquitetura da solução, métricas de impacto, links (`github_link`, `live_demo`) e galeria (`ProjectImage`).
  - Suportar vídeos hospedados no **Google Drive** (`video_url`) convertidos para embed (`/preview`) em `<iframe>` dentro do modal, mantendo compatibilidade com vídeos legados (`video_demo`).
- **RF06 — Contato (`ContactSection`)**:
  - Disponibilizar links diretos para LinkedIn, GitHub, e-mail e CTA principal para conversa via WhatsApp.

### 3.2 Painel Administrativo (`/login`, `/admin`, `/admin/new`, `/admin/edit/:id`)
- **RF07 — Acesso Oculto & Autenticação JWT**:
  - Redirecionar para `/login` via atalho de teclado `Ctrl + Alt + A` (`Cmd + Alt + A`), sem botões administrativos visíveis na navegação pública.
  - Autenticar via `POST /api/v1/login` e proteger rotas administrativas com `PrivateRoute` + interceptor `Bearer`.
- **RF08 — Gestão de Projetos (`AdminDashboard`, `ProjectForm`)**:
  - Listar projetos com contagem total, filtro por categoria (`Todos`, `Fullstack`, `Machine Learning`, `Hardware`), edição e exclusão permanente.
  - Permitir criar/editar projetos com título, categoria, status, tecnologias, métricas, problema, arquitetura, links GitHub/Live Demo, capa (`cover_image`), galeria (`gallery_images`) e link de vídeo do Google Drive (`video_url`) com validação instantânea de ID e atalho `"Testar player"`.
- **RF09 — Master CMS Access no Frontend (`MasterCmsPanel`, `CmsFormModal`)**:
  - Gerenciar **Jornada Acadêmica**, **Certificações**, **Experiências** e **Habilidades** diretamente dentro de `/admin` por meio de abas interativas com contadores e modal de criação/edição, eliminando redirecionamentos ao Django Admin.

---

## 4. Requisitos Não-Funcionais e Restrições de Infraestrutura

- **RNF01 — Economia de Armazenamento no Backend**:
  - O backend roda no PythonAnywhere com limite rígido de disco. Vídeos de demonstração não devem ser enviados como arquivos binários para o Django; devem ser armazenados no Google Drive (permissão *"Qualquer pessoa com o link (Leitor)"*) e vinculados por URL (`video_url`).
- **RNF02 — Estabilidade Visual e Acessibilidade**:
  - Prevenir *Cumulative Layout Shift* no `TypewriterBio` e manter altura uniforme nos cards das colunas.
  - Respeitar `prefers-reduced-motion: reduce` para desativar animações contínuas de ticker quando solicitado pelo usuário.
- **RNF03 — Segurança**:
  - Rotas de escrita (`POST`, `PUT`, `DELETE`) exigem `auth_bearer` JWT válido.
  - CORS restrito às origens configuradas em `CORS_ALLOWED_ORIGINS` e cabeçalhos de proteção XSS/Content-Sniffing/Clickjacking habilitados.
- **RNF04 — Confiabilidade de Build e Regressão**:
  - Alterações devem manter a suíte Django (`manage.py test engine`) passando e o build de produção (`vite build`) sem erros de compilação ou bundling.

---

## 5. Limitações Conhecidas e Evoluções Futuras (Roadmap)

1. **Integração Dinâmica de Habilidades na Vitrine**: atualmente o CRUD de `Skill` (`/cms/skills/`) já é gerenciado pelo `MasterCmsPanel`, mas `TechStackSection` e `SkillsRadar` ainda exibem listas estáticas de ícones. Próxima evolução natural: conectar a vitrine pública ao endpoint `/cms/skills/`.
2. **Contato Dinâmico**: `ContactInfo` existe no backend (`/cms/contact/`), enquanto `ContactSection` ainda utiliza links diretos estáticos e formulário simulado; pode ser conectado ao endpoint `/cms/contact/` e/ou a um serviço de envio de e-mail.
3. **Telemetria Real**: `/api/v1/telemetry/live` hoje retorna métricas simuladas; pode ser integrado ao banco (`DeviceStatus`) ou broker MQTT de projetos IoT.
4. **Higiene de TypeScript Estrito**: há avisos pré-existentes de `noUnusedLocals` e tipos `JSX`/`NodeJS` ao rodar `tsc -b` em componentes legados não usados (`CreateProjectModal`, `EditProjectModal`, `ProjectCard`, `EngineeringBio`, `ProjectDetails`, `ContactSection`, `App.tsx`). Limpar esses imports/arquivos obsoletos permitirá habilitar `tsc -b && vite build` no pipeline da Vercel.
