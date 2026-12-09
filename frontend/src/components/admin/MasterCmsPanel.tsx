import { useState } from 'react';
import {
  AlertTriangle,
  Award,
  Briefcase,
  CheckCircle2,
  Cpu,
  Database,
  Edit,
  ExternalLink,
  Globe,
  GraduationCap,
  Plus,
  RefreshCw,
  Trash2,
} from 'lucide-react';
import type {
  AcademicJourneyItem,
  CertificationItem,
  CmsTabKey,
  ContactInfoItem,
  MasterCmsTabKey,
  ProfessionalExperienceItem,
  SkillItem,
} from '../../services/cms.api';
import { useCmsManager } from '../../hooks/useCmsManager';
import type { CmsEntityItem } from '../../hooks/useCmsManager';
import CmsFormModal from './CmsFormModal';

interface TabDef {
  key: MasterCmsTabKey;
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
  {
    key: 'contact',
    label: 'Contato',
    singular: 'Contato',
    icon: <Globe size={16} />,
  },
];

function ContactCmsForm({
  initialContact,
  saving,
  onSave,
}: {
  initialContact: ContactInfoItem | null;
  saving: boolean;
  onSave: (payload: Omit<ContactInfoItem, 'id'>) => Promise<boolean>;
}) {
  const [email, setEmail] = useState(initialContact?.email || '');
  const [phone, setPhone] = useState(initialContact?.phone || '');
  const [linkedin, setLinkedin] = useState(initialContact?.linkedin || '');
  const [github, setGithub] = useState(initialContact?.github || '');
  const [lattes, setLattes] = useState(initialContact?.lattes || '');
  const [savedOk, setSavedOk] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavedOk(false);
    const ok = await onSave({
      email: email.trim() || null,
      phone: phone.trim() || null,
      linkedin: linkedin.trim() || null,
      github: github.trim() || null,
      lattes: lattes.trim() || null,
    });
    if (ok) setSavedOk(true);
  };

  const inputClass =
    'w-full bg-gn-bg border border-gn-surface/50 p-3 text-sm text-gn-highlight focus:border-gn-accent outline-none rounded-xl transition-all';
  const labelClass = 'text-[11px] font-bold text-gn-text uppercase tracking-widest block';

  return (
    <form onSubmit={handleSubmit} className="p-6 space-y-5">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <label className={labelClass}>E-mail</label>
          <input
            type="email"
            className={inputClass}
            placeholder="paulo@exemplo.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
        <div className="space-y-2">
          <label className={labelClass}>WhatsApp / Telefone</label>
          <input
            type="text"
            className={inputClass}
            placeholder="(98) 98713-1757"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />
        </div>
        <div className="space-y-2">
          <label className={labelClass}>LinkedIn URL</label>
          <input
            type="url"
            className={inputClass}
            placeholder="https://www.linkedin.com/in/..."
            value={linkedin}
            onChange={(e) => setLinkedin(e.target.value)}
          />
        </div>
        <div className="space-y-2">
          <label className={labelClass}>GitHub URL</label>
          <input
            type="url"
            className={inputClass}
            placeholder="https://github.com/..."
            value={github}
            onChange={(e) => setGithub(e.target.value)}
          />
        </div>
        <div className="space-y-2 md:col-span-2">
          <label className={labelClass}>Currículo Lattes URL (Opcional)</label>
          <input
            type="url"
            className={inputClass}
            placeholder="https://lattes.cnpq.br/..."
            value={lattes}
            onChange={(e) => setLattes(e.target.value)}
          />
        </div>
      </div>

      <div className="flex items-center justify-between gap-4 pt-2 border-t border-gn-surface/30">
        <span className="text-xs text-gn-accent font-bold">
          {savedOk ? 'Informações de contato atualizadas ✅' : 'Exibido dinamicamente na seção Contato do portfólio.'}
        </span>
        <button
          type="submit"
          disabled={saving}
          className="bg-gn-highlight text-gn-bg px-6 py-2.5 font-black uppercase text-xs hover:bg-gn-accent transition-all flex items-center gap-2 rounded-lg disabled:opacity-50"
        >
          <CheckCircle2 size={15} />
          {saving ? 'Salvando...' : 'Salvar Contato'}
        </button>
      </div>
    </form>
  );
}

export default function MasterCmsPanel() {
  const { data, loading, saving, error, setError, reload, saveItem, deleteItem, saveContact } =
    useCmsManager();
  const [activeTab, setActiveTab] = useState<MasterCmsTabKey>('academic');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<CmsEntityItem | null>(null);

  const currentTab = TABS.find((t) => t.key === activeTab) || TABS[0];
  const isListTab = activeTab !== 'contact';
  const listTabKey: CmsTabKey = isListTab ? activeTab : 'academic';
  const currentItems = isListTab ? data[listTabKey] : [];

  const openCreateModal = () => {
    setEditingItem(null);
    setModalOpen(true);
  };

  const openEditModal = (item: CmsEntityItem) => {
    setEditingItem(item);
    setModalOpen(true);
  };

  const handleDelete = async (id: number | undefined, label: string) => {
    if (!id || !isListTab) return;
    if (window.confirm(`SISTEMA: Confirmar exclusão permanente de [${label}]?`)) {
      await deleteItem(listTabKey, id);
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
          {isListTab && (
            <button
              type="button"
              onClick={openCreateModal}
              className="bg-gn-highlight text-gn-bg px-4 py-2.5 text-xs font-black uppercase hover:bg-gn-accent transition-all flex items-center gap-2 rounded-lg shadow-sm"
            >
              <Plus size={15} /> Adicionar {currentTab.singular}
            </button>
          )}
        </div>
      </div>

      {/* Abas de Seleção */}
      <div className="flex flex-wrap gap-2">
        {TABS.map((tab) => {
          const isActive = tab.key === activeTab;
          const count = tab.key === 'contact' ? null : data[tab.key].length;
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
              {count !== null && (
                <span
                  className={`px-1.5 py-0.5 rounded text-[10px] ${
                    isActive ? 'bg-gn-bg/20 text-gn-bg' : 'bg-gn-surface/30 text-gn-accent'
                  }`}
                >
                  {count}
                </span>
              )}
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
        ) : activeTab === 'contact' ? (
          <ContactCmsForm
            key={`contact-${data.contact?.id ?? 'singleton'}-${data.contact?.email ?? ''}-${data.contact?.phone ?? ''}`}
            initialContact={data.contact}
            saving={saving}
            onSave={saveContact}
          />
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

      {modalOpen && isListTab && (
        <CmsFormModal
          key={`${listTabKey}-${editingItem?.id ?? 'new'}`}
          tab={listTabKey}
          initialItem={editingItem}
          saving={saving}
          onClose={() => setModalOpen(false)}
          onSave={(payload, editingId, certFile) => saveItem(listTabKey, payload, editingId, certFile)}
        />
      )}
    </div>
  );
}
