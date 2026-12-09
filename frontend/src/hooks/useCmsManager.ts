import { useCallback, useEffect, useState } from 'react';
import axios from 'axios';
import type {
  AcademicJourneyItem,
  CertificationItem,
  CmsDataBundle,
  CmsTabKey,
  ContactInfoItem,
  ProfessionalExperienceItem,
  SkillItem,
} from '../services/cms.api';
import { cmsApi } from '../services/cms.api';

export type CmsEntityItem =
  | AcademicJourneyItem
  | CertificationItem
  | ProfessionalExperienceItem
  | SkillItem;

const EMPTY_DATA: CmsDataBundle = {
  academic: [],
  certifications: [],
  experiences: [],
  skills: [],
  contact: null,
};

const extractErrorMessage = (err: unknown): string => {
  if (!axios.isAxiosError(err)) return 'Erro inesperado ao comunicar com a API.';
  const detail = err.response?.data?.detail;
  if (Array.isArray(detail) && detail[0]?.msg) {
    return `${detail[0].loc?.join('.') || 'campo'}: ${detail[0].msg}`;
  }
  return err.response?.data?.message || 'Falha na operação CMS. Verifique os dados informados.';
};

export function useCmsManager() {
  const [data, setData] = useState<CmsDataBundle>(EMPTY_DATA);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const reload = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const bundle = await cmsApi.fetchAll();
      setData(bundle);
    } catch (err) {
      setError(extractErrorMessage(err));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    reload();
  }, [reload]);

  const saveItem = async (
    tab: CmsTabKey,
    payload: CmsEntityItem,
    editingId?: number,
    certificateFile?: File | null,
  ): Promise<boolean> => {
    setSaving(true);
    setError(null);
    try {
      if (tab === 'academic') {
        const body = payload as Omit<AcademicJourneyItem, 'id'>;
        if (editingId) await cmsApi.updateAcademic(editingId, body);
        else await cmsApi.createAcademic(body);
      } else if (tab === 'certifications') {
        const body = payload as Omit<CertificationItem, 'id' | 'certificate_file'>;
        if (editingId) await cmsApi.updateCertification(editingId, body, certificateFile);
        else await cmsApi.createCertification(body, certificateFile);
      } else if (tab === 'experiences') {
        const body = payload as Omit<ProfessionalExperienceItem, 'id'>;
        if (editingId) await cmsApi.updateExperience(editingId, body);
        else await cmsApi.createExperience(body);
      } else if (tab === 'skills') {
        const body = payload as Omit<SkillItem, 'id'>;
        if (editingId) await cmsApi.updateSkill(editingId, body);
        else await cmsApi.createSkill(body);
      }
      await reload();
      return true;
    } catch (err) {
      setError(extractErrorMessage(err));
      return false;
    } finally {
      setSaving(false);
    }
  };

  const deleteItem = async (tab: CmsTabKey, id: number): Promise<boolean> => {
    setError(null);
    try {
      if (tab === 'academic') await cmsApi.deleteAcademic(id);
      else if (tab === 'certifications') await cmsApi.deleteCertification(id);
      else if (tab === 'experiences') await cmsApi.deleteExperience(id);
      else if (tab === 'skills') await cmsApi.deleteSkill(id);
      await reload();
      return true;
    } catch (err) {
      setError(extractErrorMessage(err));
      return false;
    }
  };

  const saveContact = async (payload: Omit<ContactInfoItem, 'id'>): Promise<boolean> => {
    setSaving(true);
    setError(null);
    try {
      await cmsApi.updateContact(payload);
      await reload();
      return true;
    } catch (err) {
      setError(extractErrorMessage(err));
      return false;
    } finally {
      setSaving(false);
    }
  };

  return { data, loading, saving, error, setError, reload, saveItem, deleteItem, saveContact };
}
