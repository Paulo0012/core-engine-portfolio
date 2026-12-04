# AGENTS.md — Diretrizes para Agentes e Desenvolvedores

Este arquivo define as regras operacionais, padrões técnicos e protocolos de verificação para qualquer agente de IA ou desenvolvedor trabalhando no repositório **`core-engine-portfolio`**.

---

## 1. Contexto do Projeto

- **Propósito**: Portfólio técnico e CMS próprio de Engenharia de Software estruturado em **3 pilares oficiais**:
  - `FULLSTACK` ("Fullstack")
  - `MACHINE_LEARNING` ("Machine Learning")
  - `HARDWARE` ("Hardware")
- **Arquitetura**: Monorepo desacoplado com frontend **React + TypeScript + Vite + Tailwind CSS v4** (`frontend/`, hospedado na **Vercel**) e backend **Django + Django Ninja + SQLite** (`backend/`, hospedado no **PythonAnywhere**).
- **Documentação Base**:
  - Visão de Produto: [docs/PRD.md](./docs/PRD.md)
  - Arquitetura & API: [docs/ARCHITECTURE.md](./docs/ARCHITECTURE.md)
  - Sistema Visual (Gothic Noir): [docs/DESIGN_SYSTEM.md](./docs/DESIGN_SYSTEM.md)
  - Memória e regras internas de agentes: [.agents/memory/MEMORY.md](./.agents/memory/MEMORY.md) e [.agents/rules/](./.agents/rules/)

---

## 2. Fluxo Git e Branches

1. **Branches dedicadas para mudanças maiores**: crie uma branch antes de implementar features ou correções estruturais, usando o padrão `feature/<task-slug>` ou `fix/<bug-slug>`.
2. **Branch `main` é produção na Vercel**: todo push na `main` dispara deploy contínuo do frontend na Vercel (Root Directory: `frontend/`). Evite pushes simultâneos em duas branches diferentes se quiser garantir o trigger imediato de produção na `main`.
3. **Não comitar artefatos locais/sensíveis**: `.env`, `db.sqlite3`, `media/`, `venv/`, `node_modules/` e `dist/` são ignorados pelo `.gitignore`.

---

## 3. Regras de Engenharia — Backend (`backend/`)

- **Camadas**:
  - `engine/models.py`: modelos Django (`Project`, `ProjectImage`, `AcademicJourney`, `Certification`, `ProfessionalExperience`, `Skill`, `ContactInfo`).
  - `engine/schemas.py`: contratos Pydantic/Ninja (`ProjectIn`, `ProjectOut` e schemas do CMS).
  - `engine/api.py`: endpoints de cases (`/api/v1/cases/`).
  - `engine/cms_api.py`: endpoints do CMS (`/api/v1/cms/`).
- **Normalização de Categorias**: sempre preservar o mapeamento defensivo de categorias legadas (`BE`/`AT` -> `FULLSTACK`, `CV` -> `MACHINE_LEARNING`, `IOT` -> `HARDWARE`).
- **Uploads `multipart/form-data`**: o Django não popula `request.POST` / `request.FILES` em requisições `PUT`. Rotas de atualização que recebem arquivos (`POST /cases/{project_id}` e `POST /cms/certifications/{item_id}`) devem aceitar `POST`.
- **Armazenamento de Vídeos (Regra Crítica de Disco)**:
  - O servidor no PythonAnywhere tem cota de disco restrita. **Não** incentive ou restaure upload binário de vídeos no frontend.
  - Novos vídeos devem usar o campo `video_url` (link de compartilhamento do Google Drive). `video_demo` (`FileField`) permanece apenas por compatibilidade legada.
- **Integridade de Dados no CMS**: `order` é `IntegerField(default=0)` (não nulo); normalize valores nulos/ausentes para `0` antes de persistir.

---

## 4. Regras de Engenharia — Frontend (`frontend/`)

- **Separação de Responsabilidades**:
  - `src/services/`: clientes HTTP e contratos de tipos (`api.ts`, `cms.api.ts`). Não espalhar chamadas `axios` soltas quando existir serviço dedicado.
  - `src/hooks/`: estado e fluxos assíncronos (`useProjectSubmit.ts`, `useCmsManager.ts`).
  - `src/components/`: UI modular (`dashboard/`, `admin/`, `ui/`).
  - `src/pages/`: telas roteadas em `src/App.tsx`.
- **TypeScript (`verbatimModuleSyntax`)**: use `import type { ... }` para importar interfaces e types, evitando erros de bundling no Vite 8 / Rolldown e respeitando `tsconfig.app.json`.
- **React 19 / ESLint**: evite `setState` síncrono dentro de `useEffect` (`react-hooks/set-state-in-effect`). Para resetar formulários em modais, monte o componente condicionalmente com `key` única.
- **Identidade Visual Gothic Noir (Proibição de Cores Saturadas)**:
  - Use exclusivamente os tokens `--color-gn-*` (`bg-gn-bg`, `bg-gn-surface`, `text-gn-accent`, `text-gn-highlight`, `text-gn-text`).
  - **Não** use cores saturadas (azul, verde, âmbar, roxo) nos cards, badges ou cabeçalhos dos 3 pilares.
- **Vídeos do Google Drive**: nunca passe links de compartilhamento do Drive diretamente para `<video src>`. Converta via `getGoogleDriveEmbedUrl` (`src/utils/videoUrl.ts`) e renderize em `<iframe>` no modal do projeto.
- **Acesso Admin Oculto**: não adicione botões visíveis de "Admin" ou "Login" na barra de navegação pública (`Sidebar.tsx`); o acesso continua via atalho global `Ctrl + Alt + A` (`Cmd + Alt + A` no macOS).

---

## 5. Checklist Obrigatório de Verificação

Antes de considerar qualquer alteração concluída, execute os comandos correspondentes na raiz do projeto:

```powershell
# 1. Testes de integração do Backend (Django)
.\venv\Scripts\python.exe backend\manage.py test engine

# 2. Lint e Build de produção do Frontend
cd frontend
npm run lint
npm run build
```

Se houver alterações em `backend/engine/models.py`, gere e aplique migrações antes dos testes:

```powershell
.\venv\Scripts\python.exe backend\manage.py makemigrations engine
.\venv\Scripts\python.exe backend\manage.py migrate
```

---

## 6. Procedimento de Deploy em Produção

- **Frontend (Vercel)**: automático em cada push na branch `main`.
- **Backend (PythonAnywhere)**:
  1. No console Bash: `cd ~/backend && git stash && git pull origin main`
  2. Ativar virtualenv: `source ~/.virtualenvs/venv/bin/activate`
  3. Entrar na pasta do projeto Django e migrar: `cd backend && python manage.py migrate`
  4. Na aba **Web** do PythonAnywhere, clicar no botão verde **Reload**.
