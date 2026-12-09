import api from './api';

export type CmsTabKey = 'academic' | 'certifications' | 'experiences' | 'skills';
export type MasterCmsTabKey = CmsTabKey | 'contact';

export interface AcademicJourneyItem {
  id?: number;
  course: string;
  institution: string;
  period: string;
  status: string;
  order: number;
}

export interface CertificationItem {
  id?: number;
  name: string;
  issuer: string;
  date_info?: string | null;
  certificate_file?: string | null;
  link?: string | null;
  order: number;
}

export interface ProfessionalExperienceItem {
  id?: number;
  role: string;
  company: string;
  period: string;
  description?: string | null;
  order: number;
}

export interface SkillItem {
  id?: number;
  category: string;
  name: string;
  level?: string | null;
  order: number;
}

export interface ContactInfoItem {
  id?: number;
  email?: string | null;
  phone?: string | null;
  linkedin?: string | null;
  github?: string | null;
  lattes?: string | null;
}

export interface CmsDataBundle {
  academic: AcademicJourneyItem[];
  certifications: CertificationItem[];
  experiences: ProfessionalExperienceItem[];
  skills: SkillItem[];
  contact: ContactInfoItem | null;
}

const buildCertificationFormData = (
  payload: Omit<CertificationItem, 'id' | 'certificate_file'>,
  file?: File | null,
): FormData => {
  const form = new FormData();
  form.append('name', payload.name.trim());
  form.append('issuer', payload.issuer.trim());
  form.append('date_info', payload.date_info?.trim() || '');
  form.append('link', payload.link?.trim() || '');
  form.append('order', String(Number.isFinite(payload.order) ? payload.order : 0));
  if (file) {
    form.append('certificate_file', file);
  }
  return form;
};

export const cmsApi = {
  async fetchAll(): Promise<CmsDataBundle> {
    const [academic, certifications, experiences, skills, contact] = await Promise.all([
      api.get<AcademicJourneyItem[]>('/cms/academic/').then((r) => r.data),
      api.get<CertificationItem[]>('/cms/certifications/').then((r) => r.data),
      api.get<ProfessionalExperienceItem[]>('/cms/experiences/').then((r) => r.data),
      api.get<SkillItem[]>('/cms/skills/').then((r) => r.data),
      api.get<ContactInfoItem>('/cms/contact/').then((r) => r.data).catch(() => null),
    ]);
    return { academic, certifications, experiences, skills, contact };
  },

  createAcademic: (payload: Omit<AcademicJourneyItem, 'id'>) =>
    api.post<AcademicJourneyItem>('/cms/academic/', payload).then((r) => r.data),
  updateAcademic: (id: number, payload: Omit<AcademicJourneyItem, 'id'>) =>
    api.put<AcademicJourneyItem>(`/cms/academic/${id}`, payload).then((r) => r.data),
  deleteAcademic: (id: number) => api.delete(`/cms/academic/${id}`),

  createCertification: (
    payload: Omit<CertificationItem, 'id' | 'certificate_file'>,
    file?: File | null,
  ) =>
    api
      .post<CertificationItem>('/cms/certifications/', buildCertificationFormData(payload, file), {
        headers: { 'Content-Type': 'multipart/form-data' },
      })
      .then((r) => r.data),
  updateCertification: (
    id: number,
    payload: Omit<CertificationItem, 'id' | 'certificate_file'>,
    file?: File | null,
  ) =>
    api
      .post<CertificationItem>(`/cms/certifications/${id}`, buildCertificationFormData(payload, file), {
        headers: { 'Content-Type': 'multipart/form-data' },
      })
      .then((r) => r.data),
  deleteCertification: (id: number) => api.delete(`/cms/certifications/${id}`),

  createExperience: (payload: Omit<ProfessionalExperienceItem, 'id'>) =>
    api.post<ProfessionalExperienceItem>('/cms/experiences/', payload).then((r) => r.data),
  updateExperience: (id: number, payload: Omit<ProfessionalExperienceItem, 'id'>) =>
    api.put<ProfessionalExperienceItem>(`/cms/experiences/${id}`, payload).then((r) => r.data),
  deleteExperience: (id: number) => api.delete(`/cms/experiences/${id}`),

  createSkill: (payload: Omit<SkillItem, 'id'>) =>
    api.post<SkillItem>('/cms/skills/', payload).then((r) => r.data),
  updateSkill: (id: number, payload: Omit<SkillItem, 'id'>) =>
    api.put<SkillItem>(`/cms/skills/${id}`, payload).then((r) => r.data),
  deleteSkill: (id: number) => api.delete(`/cms/skills/${id}`),

  getContact: () => api.get<ContactInfoItem>('/cms/contact/').then((r) => r.data),
  updateContact: (payload: Omit<ContactInfoItem, 'id'>) =>
    api.put<ContactInfoItem>('/cms/contact/', payload).then((r) => r.data),
};
