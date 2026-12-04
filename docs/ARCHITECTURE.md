# Arquitetura do Sistema — `core-engine-portfolio`

Este documento descreve a arquitetura técnica, organização de módulos, modelagem de dados, contratos de API, segurança e fluxos de deploy do **`core-engine-portfolio`**.

---

## 1. Visão Geral (Arquitetura Desacoplada)

O sistema adota uma arquitetura **monorepo** com separação estrita entre cliente SPA e API REST:

- **Frontend (SPA)**: React 19 + TypeScript + Vite 8 + Tailwind CSS v4, hospedado na **Vercel**.
- **Backend (API REST)**: Django + Django Ninja + SQLite (`db.sqlite3`), hospedado no **PythonAnywhere**.
- **Armazenamento de Vídeos**: Google Drive (referenciado por URL no banco e reproduzido via `<iframe>` `/preview`), evitando consumo de disco no PythonAnywhere.

```mermaid
flowchart LR
  User["Visitante / Admin (Browser)"] -->|"HTTPS (SPA)"| Vercel["Frontend React + Vite (Vercel)"]
  Vercel -->|"REST JSON / FormData + JWT Bearer (/api/v1)"| PA["Backend Django Ninja (PythonAnywhere)"]
  PA -->|"ORM"| DB[("SQLite (db.sqlite3)")]
  PA -->|"Imagens / Certificados"| Media["MEDIA_ROOT (media/)"]
  User -->|"Embed iframe (/preview)"| GDrive["Google Drive (Vídeos Demo)"]
```

---

## 2. Estrutura de Diretórios

```text
core-engine-portfolio/
├── backend/
│   ├── core/
│   │   ├── api.py          # Instância NinjaAPI, rota /login e registro dos routers
│   │   ├── auth.py         # JWTAuth (HttpBearer HS256) e create_token()
│   │   ├── settings.py     # CORS, OWASP headers, SQLite, MEDIA_ROOT, NINJA_JWT
│   │   └── urls.py         # /admin/ e /api/v1/
│   ├── engine/
│   │   ├── models.py       # Modelos de Projetos e CMS
│   │   ├── schemas.py      # Schemas Pydantic/Ninja (entrada e saída)
│   │   ├── api.py          # Router /api/v1/cases (CRUD de Projetos)
│   │   ├── cms_api.py      # Router /api/v1/cms (CRUD de Academic, Certs, Exp, Skills, Contact)
│   │   ├── admin.py        # Registro no Django Admin
│   │   ├── migrations/     # Histórico de migrações (0001..0009)
│   │   └── tests.py        # Testes de integração (Cases + CMS)
│   └── telemetry/
│       ├── api.py          # Router /api/v1/telemetry/live
│       └── models.py       # DeviceStatus
├── frontend/
│   └── src/
│       ├── App.tsx         # Roteamento, PrivateRoute e AdminShortcutListener (Ctrl+Alt+A)
│       ├── index.css       # Tokens Tailwind CSS v4 (--color-gn-*), cursores e keyframes
│       ├── layout/
│       │   └── Sidebar.tsx # Navbar fixa superior com scroll progress e âncoras
│       ├── pages/
│       │   ├── Dashboard.tsx       # Vitrine pública única
│       │   ├── Login.tsx           # Autenticação JWT (/login)
│       │   ├── AdminDashboard.tsx  # Painel admin + filtros + MasterCmsPanel
│       │   └── ProjectForm.tsx     # Cadastro e edição de projetos (/admin/new, /admin/edit/:id)
│       ├── components/
│       │   ├── admin/
│       │   │   ├── MasterCmsPanel.tsx # Abas CRUD no frontend para as 4 entidades CMS
│       │   │   └── CmsFormModal.tsx   # Modal de formulário dinâmico do CMS
│       │   ├── dashboard/             # Hero, About, Education, Experience, TechStack, Projects, Contact
│       │   ├── ui/                    # FadeUp, GlowCard, TypewriterBio
│       │   └── SkillsRadar.tsx        # Radar orbital de habilidades
│       ├── hooks/
│       │   ├── useProjectSubmit.ts    # Envio multipart/form-data de projetos
│       │   └── useCmsManager.ts       # Estado e ações CRUD do Master CMS
│       ├── services/
│       │   ├── api.ts                 # Instância Axios + interceptors JWT
│       │   └── cms.api.ts             # Endpoints tipados do CMS
│       └── utils/
│           └── videoUrl.ts            # Parser de ID e conversor para embed do Google Drive
├── docs/                   # ARCHITECTURE.md, DESIGN_SYSTEM.md, PRD.md
├── AGENTS.md               # Diretrizes operacionais para agentes/devs
└── README.md               # Visão geral e setup rápido
```

---

## 3. Modelagem de Dados (`backend/engine/models.py`)

### 3.1 Núcleo de Projetos
- **`Project`**:
  - Identificação: `title`, `slug` (gerado automaticamente com sufixo anti-colisão), `category` (`FULLSTACK`, `MACHINE_LEARNING`, `HARDWARE`), `status` (`Em construção`, `Concluído`).
  - Conteúdo técnico: `technologies` (`JSONField`), `problem_statement`, `solution_architecture`, `impact_metrics`.
  - Mídia e links: `cover_image` (`ImageField`), `video_url` (`URLField`, preferencial — Google Drive), `video_demo` (`FileField` MP4/MOV/AVI legado), `github_link`, `live_demo`.
  - Ordenação padrão: `-created_at`.
- **`ProjectImage`**:
  - Relação `1:N` (`related_name='gallery'`) para evidências adicionais (`image`, `caption`).

### 3.2 Entidades de CMS
- **`AcademicJourney`**: `course`, `institution`, `period`, `status` (`Cursando`, `Concluído`, `Trancado`), `order`.
- **`Certification`**: `name`, `issuer`, `date_info`, `certificate_file` (`FileField` opcional), `link` (`URLField` opcional), `order`.
- **`ProfessionalExperience`**: `role`, `company`, `period`, `description`, `order`.
- **`Skill`**: `category`, `name`, `level`, `order`.
- **`ContactInfo`**: `email`, `phone`, `linkedin`, `github`, `lattes` (padrão singleton).

---

## 4. Fluxo de Autenticação, Roteamento e Segurança

1. **Acesso Restrito Oculto**:
   - A navbar pública (`Sidebar.tsx`) não expõe botões de login ou administração.
   - `AdminShortcutListener` em `App.tsx` escuta `Ctrl + Alt + A` (ou `Cmd + Alt + A`) globalmente e redireciona para `/login`.
2. **Autenticação JWT (`backend/core/auth.py`)**:
   - `POST /api/v1/login` valida usuário Django via `authenticate()` e retorna `{ "token": ... }` assinado com `HS256` usando `settings.SECRET_KEY` (validade de 7 dias em `create_token`).
   - O frontend salva o token em `localStorage.getItem('token')`.
   - `api.ts` injeta `Authorization: Bearer <token>` em todas as requisições e redireciona para `/login` em respostas `401`.
   - `PrivateRoute` em `App.tsx` protege `/admin`, `/admin/new` e `/admin/edit/:id`.
3. **Hardening HTTP (`backend/core/settings.py`)**:
   - `CORS_ALLOWED_ORIGINS` configurável via `.env`.
   - Headers `SECURE_BROWSER_XSS_FILTER`, `SECURE_CONTENT_TYPE_NOSNIFF` e `X_FRAME_OPTIONS = 'DENY'`.
   - Limite de upload configurado em 50 MB (`52428800` bytes).

---

## 5. Contratos de API (`/api/v1/`)

Roteador raiz definido em `backend/core/api.py`:

- **Auth**:
  - `POST /api/v1/login` → retorna `TokenSchema` (`200`) ou `MessageSchema` (`401`).
- **Cases (`/api/v1/cases`)**:
  - `GET /` (público) e `GET /{project_id}` (público) → retorna `ProjectOut` com `gallery` pré-carregada (`prefetch_related`).
  - `POST /` (auth) → cria projeto via `multipart/form-data` (aceita `video_url`, `cover_image`, `gallery_images` e normaliza categorias legadas).
  - `POST /{project_id}` (auth) → atualiza projeto via `multipart/form-data`.
  - `DELETE /{project_id}` (auth) → remove projeto (`204`).
- **CMS (`/api/v1/cms`)**:
  - `GET /academic/`, `GET /certifications/`, `GET /experiences/`, `GET /skills/`, `GET /contact/` (públicos).
  - `POST` / `PUT` / `DELETE` autenticados com `auth_bearer`.
  - **Nota técnica**: `Certification` utiliza `POST /cms/certifications/{item_id}` (além de `PUT`) no frontend para suportar `multipart/form-data` com upload opcional de `certificate_file`, pois o Django não popula `request.FILES` em `PUT`.
- **Telemetria (`/api/v1/telemetry`)**:
  - `GET /live` → retorna `TelemetryOut` (`device_name`, `cpu_usage`, `memory_usage`, `is_online`).

---

## 6. Decisões Arquiteturais Relevantes

1. **Google Drive `<iframe>` para Vídeos (`frontend/src/utils/videoUrl.ts`)**:
   - Links diretos do Google Drive (`/uc?export=download`) sofrem bloqueio de CORS e instabilidade em `<video>`.
   - `extractGoogleDriveFileId` extrai o `FILE_ID` de URLs do Drive (`/file/d/<ID>/...` ou `?id=<ID>`, ignorando pastas) e converte para `https://drive.google.com/file/d/<ID>/preview`.
   - Nos cards da vitrine (`ProjectsSection.tsx`), projetos com `video_url` exibem `cover_image` com overlay `PlayCircle`; o player `<iframe>` 16:9 carrega apenas dentro do modal ao abrir o dossiê, reduzindo tráfego inicial e preservando o layout.
2. **CMS Integrado no Frontend (`MasterCmsPanel.tsx`)**:
   - Substituiu os links externos para o Django Admin no PythonAnywhere (que exigiam segundo login e sofriam ausência de arquivos estáticos CSS em produção), centralizando o CRUD de projetos e entidades de carreira/formação na mesma interface React autenticada por JWT.
3. **Build & Tipagem**:
   - `frontend/package.json` executa `vite build` em produção. `tsconfig.app.json` ativa `verbatimModuleSyntax`, exigindo `import type` para tipos/interfaces.
