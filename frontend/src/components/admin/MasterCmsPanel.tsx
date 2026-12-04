import { useState } from 'react';
import {
  AlertTriangle,
  Award,
  Briefcase,
  Cpu,
  Database,
  Edit,
  ExternalLink,
  GraduationCap,
  Plus,
  RefreshCw,
  Trash2,
} from 'lucide-react';
import type {
  AcademicJourneyItem,
  CertificationItem,
  CmsTabKey,
  ProfessionalExperienceItem,
  SkillItem,
} from '../../services/cms.api';
import { useCmsManager } from '../../hooks/useCmsManager';
import type { CmsEntityItem } from '../../hooks/useCmsManager';
import CmsFormModal from './CmsFormModal';

interface TabDef {
  key: CmsTabKey;
  label: string;
  singular: string;
  icon: React.ReactNode;
}

const TABS: TabDef[] = [
  {
    key: 'academic',
    label: 'Jornada Acadêmica',
    singular: 'Formação',
    icon: <GraduationCap size={16} />,
  },
  {
    key: 'certifications',
    label: 'Certificações',
    singular: 'Certificação',
    icon: <Award size={16} />,
  },
  {
    key: 'experiences',
    label: 'Experiências',
    singular: 'Experiência',
    icon: <Briefcase size={16} />,
  },
  {
    key: 'skills',
    label: 'Habilidades',
    singular: 'Habilidade',
    icon: <Cpu size={16} />,
  },
];

export default function MasterCmsPanel() {
  const { data, loading, saving, error, setError, reload, saveItem, deleteItem } = useCmsManager();
  const [activeTab, setActiveTab] = useState<CmsTabKey>('academic');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<CmsEntityItem | null>(null);

  const currentTab = TABS.find((t) => t.key === activeTab) || TABS[0];
  const currentItems = data[activeTab];

  const openCreateModal = () => {
    setEditingItem(null);
    setModalOpen(true);
  };

  const openEditModal = (item: CmsEntityItem) => {
    setEditingItem(item);
    setModalOpen(true);
  };

  const handleDelete = async (id: number | undefined, label: string) => {
    if (!id) return;
    if (window.confirm(`SISTEMA: Confirmar exclusão permanente de [${label}]?`)) {
      await deleteItem(activeTab, id);
    }
  };

  const renderRowSummary = (item: CmsEntityItem) => {
    if (activeTab === 'academic') {
      const acad = item as AcademicJourneyItem;
      return {
        title: acad.course,
        subtitle: `${acad.institution} • ${acad.period}`,
        badge: acad.status,
        link: null,
      };
    }
    if (activeTab === 'certifications') {
      const cert = item as CertificationItem;
      return {
        title: cert.name,
        subtitle: [cert.issuer, cert.date_info].filter(Boolean).join(' • '),
        badge: cert.certificate_file ? 'Arquivo' : null,
        link: cert.link || null,
      };
    }
    if (activeTab === 'experiences') {
      const exp = item as ProfessionalExperienceItem;
      return {
        title: `${exp.role} @ ${exp.company}`,
        subtitle: exp.period,
        badge: null,
        link: null,
      };
    }
    const skill = item as SkillItem;
    return {
      title: skill.name,
      subtitle: skill.category,
      badge: skill.level || null,
      link: null,
    };
  };

  return (
    <div className="border border-gn-surface/50 bg-gn-surface/10 rounded-xl p-6 md:p-8 space-y-6 shadow-sm">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-3">
            <Database size={22} className="text-gn-accent" />
            <h3 className="text-xl font-bold text-gn-highlight uppercase tracking-widest">
              Master CMS Access
            </h3>
          </div>
          <p className="text-xs text-gn-text">
            Gerencie Jornada Acadêmica, Certificações, Experiências e Habilidades diretamente pelo painel.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={reload}
            disabled={loading}
            className="px-3.5 py-2.5 border border-gn-surface/50 hover:border-gn-accent bg-gn-surface/15 text-gn-highlight text-xs font-bold uppercase rounded-lg transition-all flex items-center gap-2 disabled:opacity-50"
            title="Recarregar dados do CMS"
          >
            <RefreshCw size={14} className={loading ? 'animate-spin' : ''} />
            Atualizar
          </button>
          <button
            type="button"
            onClick={openCreateModal}
            className="bg-gn-highlight text-gn-bg px-4 py-2.5 text-xs font-black uppercase hover:bg-gn-accent transition-all flex items-center gap-2 rounded-lg shadow-sm"
          >
            <Plus size={15} /> Adicionar {currentTab.singular}
          </button>
        </div>
      </div>

      {/* Abas de Seleção */}
      <div className="flex flex-wrap gap-2">
        {TABS.map((tab) => {
          const isActive = tab.key === activeTab;
          const count = data[tab.key].length;
          return (
            <button
              key={tab.key}
              type="button"
              onClick={() => setActiveTab(tab.key)}
              className={`px-4 py-2.5 text-xs font-bold uppercase rounded-lg border transition-all flex items-center gap-2 ${
                isActive
                  ? 'bg-gn-highlight text-gn-bg border-gn-highlight shadow-sm'
                  : 'bg-gn-surface/20 text-gn-highlight border-gn-surface/50 hover:border-gn-accent hover:bg-gn-surface/35'
              }`}
            >
              {tab.icon}
              <span>{tab.label}</span>
              <span
                className={`px-1.5 py-0.5 rounded text-[10px] ${
                  isActive ? 'bg-gn-bg/20 text-gn-bg' : 'bg-gn-surface/30 text-gn-accent'
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {error && (
        <div className="flex items-center justify-between gap-3 bg-red-50 border border-red-200 text-red-700 p-3.5 rounded-xl text-xs">
          <div className="flex items-center gap-2">
            <AlertTriangle size={16} className="shrink-0" />
            <span>{error}</span>
          </div>
          <button type="button" onClick={() => setError(null)} className="font-bold underline">
            Fechar
          </button>
        </div>
      )}

      {/* Lista de Registros da Aba Ativa */}
      <div className="border border-gn-surface/40 bg-white/50 rounded-xl overflow-hidden">
        {loading ? (
          <div className="p-10 text-center text-xs text-gn-accent uppercase tracking-widest flex items-center justify-center gap-2">
            <RefreshCw size={15} className="animate-spin" /> Carregando {currentTab.label}...
          </div>
        ) : currentItems.length === 0 ? (
          <div className="p-10 text-center text-xs text-gn-text lowercase">
            nenhum registro cadastrado em {currentTab.label.toLowerCase()}.
          </div>
        ) : (
          <div className="divide-y divide-gn-surface/30">
            {currentItems.map((item) => {
              const summary = renderRowSummary(item);
              return (
                <div
                  key={item.id}
                  className="p-4 md:px-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-gn-surface/10 transition-colors"
                >
                  <div className="min-w-0 space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-[10px] font-bold text-gn-accent bg-gn-surface/20 px-2 py-0.5 rounded">
                        #{item.order ?? 0}
                      </span>
                      <span className="text-sm font-bold text-gn-highlight truncate">
                        {summary.title}
                      </span>
                      {summary.badge && (
                        <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded-full border border-gn-surface/40 bg-gn-surface/15 text-gn-highlight">
                          {summary.badge}
                        </span>
                      )}
                    </div>
                    {summary.subtitle && (
                      <p className="text-xs text-gn-text truncate">{summary.subtitle}</p>
                    )}
                  </div>

                  <div className="flex items-center gap-4 shrink-0 self-end sm:self-center">
                    {summary.link && (
                      <a
                        href={summary.link}
                        target="_blank"
                        rel="noreferrer"
                        className="text-gn-accent hover:text-gn-highlight transition-colors"
                        title="Abrir link externo"
                      >
                        <ExternalLink size={16} />
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={() => openEditModal(item)}
                      className="text-gn-text hover:text-gn-accent transition-transform hover:scale-110"
                      title="Editar registro"
                    >
                      <Edit size={17} />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(item.id, summary.title)}
                      className="text-gn-text hover:text-red-500 transition-transform hover:scale-110"
                      title="Excluir registro"
                    >
                      <Trash2 size={17} />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {modalOpen && (
        <CmsFormModal
          key={`${activeTab}-${editingItem?.id ?? 'new'}`}
          tab={activeTab}
          initialItem={editingItem}
          saving={saving}
          onClose={() => setModalOpen(false)}
          onSave={(payload, editingId, certFile) => saveItem(activeTab, payload, editingId, certFile)}
        />
      )}
    </div>
  );
}
