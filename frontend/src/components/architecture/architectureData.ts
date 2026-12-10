export type ArchitectureTabId = 'database' | 'automation' | 'cicd' | 'data';

export interface DeliverableItem {
  title: string;
  detail: string;
}

export interface ArchitectureTabConfig {
  id: ArchitectureTabId;
  code: string;
  label: string;
  shortLabel: string;
  stackBadge: string;
  strategyTitle: string;
  strategySummary: string;
  deliverables: DeliverableItem[];
  metricHighlight: string;
}

export const ARCHITECTURE_TABS: ArchitectureTabConfig[] = [
  {
    id: 'database',
    code: '01',
    label: '01. Banco de Dados (MER & DER)',
    shortLabel: 'Banco de Dados',
    stackBadge: 'PostgreSQL / SQLite / ORM / B-Tree',
    strategyTitle: 'Modelagem Relacional Resiliente & Baixa Latência',
    strategySummary:
      'Estruturação em 3ª Forma Normal com chaves estrangeiras íntegras, índices compostos e rastreabilidade completa de transações.',
    metricHighlight: 'Integridade ACID + Consultas Indexadas',
    deliverables: [
      {
        title: '3FN Normalização',
        detail: 'Eliminação de redundâncias e anomalias de atualização com entidades bem delimitadas.',
      },
      {
        title: 'Integridade Referencial',
        detail: 'Relacionamentos 1:N e N:M protegidos por constraints, cascades controlados e validação estrita.',
      },
      {
        title: 'Indexação B-Tree',
        detail: 'Planos de execução otimizados para filtros frequentes, ordenações e joins críticos.',
      },
      {
        title: 'Logs de Auditoria',
        detail: 'Timestamps, autoria e histórico rastreável de mutações para conformidade operacional.',
      },
    ],
  },
  {
    id: 'automation',
    code: '02',
    label: '02. Automação & Scripts',
    shortLabel: 'Automação & Scripts',
    stackBadge: 'Python / Redis / Celery / Webhooks',
    strategyTitle: 'Orquestração Assíncrona & Workers Orientados a Eventos',
    strategySummary:
      'Substituição de rotinas manuais por agendamentos Cron, filas distribuídas com retentativas e notificações em tempo real.',
    metricHighlight: 'Execução Desacoplada + Retentativa Segura',
    deliverables: [
      {
        title: 'Cronjobs Agendados',
        detail: 'Disparos determinísticos de coleta, conciliação e geração de relatórios sem intervenção humana.',
      },
      {
        title: 'Filas com Redis/Celery',
        detail: 'Processamento paralelo em workers dedicados para não bloquear requisições da API.',
      },
      {
        title: 'Notificações Assíncronas',
        detail: 'Webhooks e alertas instantâneos disparados ao concluir eventos críticos de negócio.',
      },
      {
        title: 'Fallbacks de Erro',
        detail: 'Backoff exponencial, dead-letter queues e logs estruturados para recuperação automática.',
      },
    ],
  },
  {
    id: 'cicd',
    code: '03',
    label: '03. Esteira CI/CD',
    shortLabel: 'Esteira CI/CD',
    stackBadge: 'Git / GitHub Actions / Docker / Cloud',
    strategyTitle: 'Entrega Contínua Padronizada & Zero-Downtime',
    strategySummary:
      'Pipeline automatizado que valida cada commit com testes de integração, empacota em containers reproduzíveis e publica com segurança.',
    metricHighlight: 'Build Reproduzível + 100% Uptime',
    deliverables: [
      {
        title: 'Versionamento Git',
        detail: 'Branches dedicadas por feature/fix, histórico limpo e revisão automatizada antes da main.',
      },
      {
        title: 'Testes Unitários/Integração',
        detail: 'Suíte automatizada de contratos de API, banco e tipagem estrita bloqueando regressões.',
      },
      {
        title: 'Dockerization',
        detail: 'Ambientes isolados e previsíveis entre desenvolvimento local, homologação e produção.',
      },
      {
        title: 'Zero-Downtime Deploy',
        detail: 'Rollouts verificados por health-check e rollback imediato caso algum indicador oscile.',
      },
    ],
  },
  {
    id: 'data',
    code: '04',
    label: '04. Engenharia de Dados',
    shortLabel: 'Eng. de Dados',
    stackBadge: 'IoT / Python ETL / Data Warehouse / BI',
    strategyTitle: 'Arquitetura Medalhão (Raw → Processed → Gold)',
    strategySummary:
      'Ingestão contínua de sensores IoT e APIs heterogêneas com saneamento progressivo até métricas executivas prontas para decisão.',
    metricHighlight: 'Qualidade de Dados + BI em Tempo Real',
    deliverables: [
      {
        title: 'Ingestão de Sensores/APIs',
        detail: 'Captura confiável via MQTT, webhooks e conectores REST com controle de duplicidade.',
      },
      {
        title: 'Camadas Raw/Processed/Gold',
        detail: 'Separação clara entre dado bruto imutável, dado limpo tipado e visões analíticas agregadas.',
      },
      {
        title: 'Tratamento de Qualidade',
        detail: 'Normalização de esquemas, validação de nulos/outliers e rastreabilidade de linhagem.',
      },
      {
        title: 'Dashboards BI',
        detail: 'Indicadores operacionais e executivos alimentados diretamente da camada Gold.',
      },
    ],
  },
];
