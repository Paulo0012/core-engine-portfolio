import { useState } from 'react';
import { createPortal } from 'react-dom';
import { CheckCircle2, FileUp, X } from 'lucide-react';
import type {
  AcademicJourneyItem,
  CertificationItem,
  CmsTabKey,
  ProfessionalExperienceItem,
  SkillItem,
} from '../../services/cms.api';
import type { CmsEntityItem } from '../../hooks/useCmsManager';

interface CmsFormModalProps {
  tab: CmsTabKey;
  initialItem: CmsEntityItem | null;
  saving: boolean;
  onClose: () => void;
  onSave: (
    payload: CmsEntityItem,
    editingId?: number,
    certificateFile?: File | null,
  ) => Promise<boolean>;
}

const TAB_TITLES: Record<CmsTabKey, string> = {
  academic: 'Jornada Acadêmica',
  certifications: 'Certificação',
  experiences: 'Experiência Profissional',
  skills: 'Habilidade',
};

const INPUT_CLASS =
  'w-full bg-gn-bg border border-gn-surface/50 p-3.5 text-sm text-gn-highlight focus:border-gn-accent outline-none rounded-xl transition-all';
const LABEL_CLASS = 'text-[11px] font-bold text-gn-text uppercase tracking-widest block';

export default function CmsFormModal({
  tab,
  initialItem,
  saving,
  onClose,
  onSave,
}: CmsFormModalProps) {
  const acadInit = tab === 'academic' ? (initialItem as AcademicJourneyItem | null) : null;
  const certInit = tab === 'certifications' ? (initialItem as CertificationItem | null) : null;
  const expInit = tab === 'experiences' ? (initialItem as ProfessionalExperienceItem | null) : null;
  const skillInit = tab === 'skills' ? (initialItem as SkillItem | null) : null;

  const [order, setOrder] = useState(initialItem?.order ?? 0);

  // Academic
  const [course, setCourse] = useState(acadInit?.course || '');
  const [institution, setInstitution] = useState(acadInit?.institution || '');
  const [acadPeriod, setAcadPeriod] = useState(acadInit?.period || '');
  const [status, setStatus] = useState(acadInit?.status || 'Concluído');

  // Certification
  const [certName, setCertName] = useState(certInit?.name || '');
  const [issuer, setIssuer] = useState(certInit?.issuer || '');
  const [dateInfo, setDateInfo] = useState(certInit?.date_info || '');
  const [certLink, setCertLink] = useState(certInit?.link || '');
  const [certificateFile, setCertificateFile] = useState<File | null>(null);
  const existingCertFile = certInit?.certificate_file || null;

  // Experience
  const [role, setRole] = useState(expInit?.role || '');
  const [company, setCompany] = useState(expInit?.company || '');
  const [expPeriod, setExpPeriod] = useState(expInit?.period || '');
  const [description, setDescription] = useState(expInit?.description || '');

  // Skill
  const [skillCategory, setSkillCategory] = useState(skillInit?.category || '');
  const [skillName, setSkillName] = useState(skillInit?.name || '');
  const [skillLevel, setSkillLevel] = useState(skillInit?.level || '');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const numericOrder = Number.isFinite(order) ? order : 0;

    let payload: CmsEntityItem;
    if (tab === 'academic') {
      payload = {
        course: course.trim(),
        institution: institution.trim(),
        period: acadPeriod.trim(),
        status,
        order: numericOrder,
      };
    } else if (tab === 'certifications') {
      payload = {
        name: certName.trim(),
        issuer: issuer.trim(),
        date_info: dateInfo.trim() || null,
        link: certLink.trim() || null,
        order: numericOrder,
      };
    } else if (tab === 'experiences') {
      payload = {
        role: role.trim(),
        company: company.trim(),
        period: expPeriod.trim(),
        description: description.trim() || null,
        order: numericOrder,
      };
    } else {
      payload = {
        category: skillCategory.trim(),
        name: skillName.trim(),
        level: skillLevel.trim() || null,
        order: numericOrder,
      };
    }

    const ok = await onSave(payload, initialItem?.id, certificateFile);
    if (ok) onClose();
  };

  return createPortal(
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4 font-mono"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl bg-gn-bg border border-gn-surface rounded-2xl shadow-2xl overflow-hidden text-gn-text"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-gn-surface/40 bg-gn-surface/15">
          <h3 className="text-base font-black text-gn-highlight uppercase tracking-wider">
            {initialItem?.id ? 'Editar' : 'Adicionar'} {TAB_TITLES[tab]}
          </h3>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-gn-text hover:text-gn-highlight hover:bg-gn-surface/20 transition-colors"
          >
            <X size={18} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-5 max-h-[80vh] overflow-y-auto">
          {tab === 'academic' && (
            <>
              <div className="space-y-2">
                <label className={LABEL_CLASS}>Curso / Formação *</label>
                <input
                  required
                  className={INPUT_CLASS}
                  placeholder="Ex: Engenharia da Computação"
                  value={course}
                  onChange={(e) => setCourse(e.target.value)}
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className={LABEL_CLASS}>Instituição *</label>
                  <input
                    required
                    className={INPUT_CLASS}
                    placeholder="Ex: UFMA / IFMA"
                    value={institution}
                    onChange={(e) => setInstitution(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <label className={LABEL_CLASS}>Período *</label>
                  <input
                    required
                    className={INPUT_CLASS}
                    placeholder="Ex: 2020 - 2026"
                    value={acadPeriod}
                    onChange={(e) => setAcadPeriod(e.target.value)}
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className={LABEL_CLASS}>Status *</label>
                <select
                  required
                  className={INPUT_CLASS}
                  value={status}
                  onChange={(e) => setStatus(e.target.value)}
                >
                  <option value="Cursando">Cursando</option>
                  <option value="Concluído">Concluído</option>
                  <option value="Trancado">Trancado</option>
                </select>
              </div>
            </>
          )}

          {tab === 'certifications' && (
            <>
              <div className="space-y-2">
                <label className={LABEL_CLASS}>Nome da Certificação *</label>
                <input
                  required
                  className={INPUT_CLASS}
                  placeholder="Ex: Residência Tecnológica em Embarcados"
                  value={certName}
                  onChange={(e) => setCertName(e.target.value)}
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className={LABEL_CLASS}>Emissor *</label>
                  <input
                    required
                    className={INPUT_CLASS}
                    placeholder="Ex: IFMA / AWS"
                    value={issuer}
                    onChange={(e) => setIssuer(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <label className={LABEL_CLASS}>Data / Carga Horária</label>
                  <input
                    className={INPUT_CLASS}
                    placeholder="Ex: 40h, 2025"
                    value={dateInfo}
                    onChange={(e) => setDateInfo(e.target.value)}
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className={LABEL_CLASS}>Link do Certificado (Opcional)</label>
                <input
                  type="url"
                  className={INPUT_CLASS}
                  placeholder="https://drive.google.com/... ou URL de validação"
                  value={certLink}
                  onChange={(e) => setCertLink(e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <label className={LABEL_CLASS}>Arquivo do Certificado (Opcional)</label>
                <label className="flex items-center gap-3 p-3.5 border border-dashed border-gn-surface/60 rounded-xl bg-white/40 hover:border-gn-accent cursor-pointer text-xs text-gn-highlight">
                  <FileUp size={16} className="text-gn-accent shrink-0" />
                  <span className="truncate">
                    {certificateFile
                      ? certificateFile.name
                      : existingCertFile
                        ? 'Arquivo atual salvo (clique para substituir)'
                        : 'Selecionar PDF ou imagem (opcional)'}
                  </span>
                  <input
                    type="file"
                    hidden
                    accept=".pdf,image/*"
                    onChange={(e) => setCertificateFile(e.target.files?.[0] || null)}
                  />
                </label>
              </div>
            </>
          )}

          {tab === 'experiences' && (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className={LABEL_CLASS}>Cargo / Função *</label>
                  <input
                    required
                    className={INPUT_CLASS}
                    placeholder="Ex: Desenvolvedor Fullstack"
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <label className={LABEL_CLASS}>Empresa / Instituição *</label>
                  <input
                    required
                    className={INPUT_CLASS}
                    placeholder="Ex: EQUATORIAL / IFMA"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className={LABEL_CLASS}>Período *</label>
                <input
                  required
                  className={INPUT_CLASS}
                  placeholder="Ex: 2024 – Atual"
                  value={expPeriod}
                  onChange={(e) => setExpPeriod(e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <label className={LABEL_CLASS}>Descrição / Atividades</label>
                <textarea
                  rows={4}
                  className={`${INPUT_CLASS} resize-none`}
                  placeholder="Descreva suas responsabilidades e entregas..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                />
              </div>
            </>
          )}

          {tab === 'skills' && (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className={LABEL_CLASS}>Categoria *</label>
                  <input
                    required
                    className={INPUT_CLASS}
                    placeholder="Ex: Linguagens & Web"
                    value={skillCategory}
                    onChange={(e) => setSkillCategory(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <label className={LABEL_CLASS}>Habilidade *</label>
                  <input
                    required
                    className={INPUT_CLASS}
                    placeholder="Ex: Python, C++, OpenCV"
                    value={skillName}
                    onChange={(e) => setSkillName(e.target.value)}
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className={LABEL_CLASS}>Nível (Opcional)</label>
                <input
                  className={INPUT_CLASS}
                  placeholder="Ex: Avançado, Intermediário"
                  value={skillLevel}
                  onChange={(e) => setSkillLevel(e.target.value)}
                />
              </div>
            </>
          )}

          <div className="space-y-2">
            <label className={LABEL_CLASS}>Ordem de Exibição</label>
            <input
              type="number"
              className={INPUT_CLASS}
              value={order}
              onChange={(e) => setOrder(Number(e.target.value))}
            />
          </div>

          <div className="flex justify-end gap-3 pt-2 border-t border-gn-surface/30">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 border border-gn-surface text-gn-highlight font-bold uppercase text-xs hover:bg-gn-surface/20 rounded-lg transition-all"
            >
              Cancelar
            </button>
            <button
              type="submit"
              disabled={saving}
              className="bg-gn-highlight text-gn-bg px-6 py-2.5 font-black uppercase text-xs hover:bg-gn-accent transition-all flex items-center gap-2 rounded-lg disabled:opacity-50"
            >
              <CheckCircle2 size={15} />
              {saving ? 'Salvando...' : 'Salvar'}
            </button>
          </div>
        </form>
      </div>
    </div>,
    document.body,
  );
}
