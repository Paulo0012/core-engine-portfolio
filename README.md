# core-engine-portfolio

Portfólio pessoal e interativo de Engenharia de Software com arquitetura fullstack (React + Django Ninja) e estética minimalista **Gothic Noir**, estruturado em três pilares técnicos: **Fullstack**, **Machine Learning** e **Hardware**.

---

## Principais Funcionalidades

- **Vitrine em 3 Pilares**: exibição dos estudos de caso organizados em colunas para **Fullstack** (`FULLSTACK`), **Machine Learning** (`MACHINE_LEARNING`) e **Hardware** (`HARDWARE`), com modal de dossiê técnico (problema, arquitetura da solução, métricas de impacto, galeria e links).
- **Vídeos de Demonstração via Google Drive**: cadastro e edição por URL de compartilhamento do Google Drive (`video_url`), convertida automaticamente para embed (`/preview`) em `<iframe>` no modal do projeto (evitando consumo de disco no servidor de backend), com suporte legado a `video_demo`.
- **Painel Administrativo Integrado (`/admin`)**:
  - Acesso oculto na barra pública, acionado pelo atalho global `Ctrl + Alt + A` (ou `Cmd + Alt + A` no macOS) para `/login`.
  - Filtro rápido de projetos por categoria e CRUD completo de projetos (`/admin/new` e `/admin/edit/:id`).
  - **Master CMS Access** direto no frontend (sem redirecionar para o Django Admin) com abas interativas para criar, editar e excluir **Jornada Acadêmica**, **Certificações**, **Experiências** e **Habilidades**.

---

## Tech Stack

### Frontend (`frontend/`)
- **React 19** + **TypeScript** + **Vite 8**
- **Tailwind CSS v4** (tokens temáticos `--color-gn-*` em `src/index.css`)
- **Framer Motion** (animações de entrada e levitação)
- **Lucide React** & **React Icons**
- **Axios** (interceptors com autenticação JWT `Bearer`) & **React Router DOM**

### Backend (`backend/`)
- **Django** + **Django Ninja** (API REST em `/api/v1/`)
- **SQLite** (`db.sqlite3`)
- **Pillow** (manipulação de imagens) & **JWT customizado** (`core/auth.py`)

---

## Estrutura do Projeto

```text
core-engine-portfolio/
├── backend/
│   ├── core/          # Configurações Django, auth JWT e roteador principal da API
│   ├── engine/        # Models, migrations, schemas, CRUD de projetos e CMS API
│   ├── telemetry/     # Endpoint de telemetria (/api/v1/telemetry/live)
│   ├── manage.py
│   └── requirements.txt
├── frontend/
│   ├── src/
│   │   ├── components/  # Seções do portfólio, UI e MasterCmsPanel / CmsFormModal
│   │   ├── hooks/       # useProjectSubmit, useCmsManager
│   │   ├── pages/       # Dashboard, Login, AdminDashboard, ProjectForm
│   │   ├── services/    # api.ts e cms.api.ts
│   │   └── utils/       # videoUrl.ts (parser/embed do Google Drive)
│   └── package.json
├── contexto.md        # Contexto arquitetural e diretrizes visuais
└── historico.md       # Registro das implementações recentes
```

---

## Como Rodar Localmente

### 1. Backend (Django)

```bash
# Na raiz do repositório, ative o ambiente virtual
# Windows (PowerShell):
.\venv\Scripts\Activate.ps1
# Linux / macOS:
source venv/bin/activate

# Instale as dependências (se necessário)
pip install -r backend/requirements.txt

# Aplique as migrações e suba o servidor
cd backend
python manage.py migrate
python manage.py runserver
```

API disponível em `http://localhost:8000/api/v1/` (documentação interativa em `http://localhost:8000/api/v1/docs`).

### 2. Frontend (Vite + React)

```bash
cd frontend
npm install
npm run dev
```

Por padrão, o frontend aponta para `http://localhost:8000/api/v1` caso `VITE_API_URL` não esteja definida. Para apontar para outra URL da API, defina `VITE_API_URL` no ambiente do frontend (ex.: `https://seu-backend.com/api/v1`).

---

## Testes e Verificação

```bash
# Testes de integração do backend (projetos + CMS)
.\venv\Scripts\python.exe backend\manage.py test engine

# Lint e build de produção do frontend
cd frontend
npm run lint
npm run build
```

---

## Principais Endpoints (`/api/v1`)

| Módulo | Rotas principais | Autenticação |
| :--- | :--- | :--- |
| **Auth** | `POST /login` | Pública |
| **Cases (Projetos)** | `GET /cases/`, `GET /cases/{id}` | Pública |
| **Cases (Admin)** | `POST /cases/`, `POST /cases/{id}`, `DELETE /cases/{id}` | Bearer JWT |
| **CMS (Leitura)** | `GET /cms/academic/`, `GET /cms/certifications/`, `GET /cms/experiences/`, `GET /cms/skills/`, `GET /cms/contact/` | Pública |
| **CMS (Admin)** | `POST` / `PUT` / `DELETE` nos recursos acima (`POST /cms/certifications/{id}` para `multipart/form-data`) | Bearer JWT |
| **Telemetria** | `GET /telemetry/live` | Pública |

---

## Deploy em Produção

- **Frontend (Vercel)**: deploy contínuo automático a partir da branch `main` (diretório raiz configurado para `frontend/`, build via `npm run build`).
- **Backend (PythonAnywhere)**:
  1. No console Bash: `cd ~/backend && git stash && git pull origin main`
  2. Ativar virtualenv: `source ~/.virtualenvs/venv/bin/activate`
  3. Aplicar migrações (quando houver): `cd backend && python manage.py migrate`
  4. Na aba **Web** do PythonAnywhere, clicar em **Reload**.
