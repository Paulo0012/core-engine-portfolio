import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { Award, ExternalLink, GraduationCap, X } from 'lucide-react';
import api from '../../services/api';
import GlowCard from '../ui/GlowCard';
import FadeUp from '../ui/FadeUp';
import { getGoogleDriveEmbedUrl } from '../../utils/videoUrl';

interface Academic {
  id: number;
  course: string;
  institution: string;
  period: string;
  status: string;
}

interface Certification {
  id: number;
  name: string;
  issuer: string;
  date_info?: string | null;
  certificate_file?: string | null;
  link?: string | null;
}

const getMediaUrl = (path?: string | null): string => {
  if (!path) return '';
  const baseUrl = import.meta.env.VITE_API_URL
    ? import.meta.env.VITE_API_URL.replace('/api/v1', '')
    : 'http://localhost:8000';
  return path.startsWith('http') ? path : `${baseUrl}${path}`;
};

export default function EducationSection() {
  const [academics, setAcademics] = useState<Academic[]>([]);
  const [certs, setCerts] = useState<Certification[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCert, setSelectedCert] = useState<Certification | null>(null);

  useEffect(() => {
    Promise.all([
      api.get('/cms/academic/').then((res) => setAcademics(res.data)).catch((err) => console.error(err)),
      api.get('/cms/certifications/').then((res) => setCerts(res.data)).catch((err) => console.error(err)),
    ]).finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    if (!selectedCert) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedCert(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedCert]);

  if (!loading && academics.length === 0 && certs.length === 0) return null;

  const certHref = selectedCert
    ? selectedCert.link || getMediaUrl(selectedCert.certificate_file)
    : '';
  const certDriveEmbed = selectedCert ? getGoogleDriveEmbedUrl(selectedCert.link) : null;
  const isImageFile = Boolean(
    certHref && /\.(png|jpe?g|webp|gif)(\?|$)/i.test(certHref),
  );

  return (
    <section id="formacoes" className="scroll-mt-32 pt-16">
      <div className="flex items-center gap-4 mb-12">
        <h2 className="text-2xl font-medium text-gn-highlight tracking-tight flex items-center gap-3">
          <GraduationCap className="text-gn-highlight" size={28} />
          Formação Acadêmica & Certificações
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Academic Journey */}
        <div className="space-y-6">
          <h3 className="text-lg font-mono text-gn-accent uppercase tracking-widest mb-6">Jornada Acadêmica</h3>
          <div className="space-y-4">
            {loading
              ? [0, 1].map((idx) => (
                  <div
                    key={idx}
                    className="p-6 border border-black/10 bg-white/30 rounded-xl h-44 animate-pulse flex flex-col justify-between"
                  >
                    <div className="space-y-3">
                      <div className="h-3 w-32 bg-gn-surface/30 rounded" />
                      <div className="h-5 w-3/4 bg-gn-surface/30 rounded" />
                    </div>
                    <div className="h-3 w-1/2 bg-gn-surface/20 rounded" />
                  </div>
                ))
              : academics.map((acad, i) => (
                  <FadeUp key={acad.id} delay={i * 0.05}>
                    <div
                      className={`card-gn-beam rounded-xl ${
                        acad.status === 'Cursando' ? 'card-gn-beam--active' : ''
                      }`}
                    >
                      <div className="card-gn-beam-inner rounded-[11px] overflow-hidden">
                        <GlowCard className="rounded-[11px]" glowColor="rgba(92, 78, 78, 0.16)">
                          <div className="group p-6 hover:bg-white/30 flex flex-col justify-between relative overflow-hidden h-44 transition-colors duration-300">
                            {acad.status === 'Cursando' && (
                              <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gn-text to-transparent opacity-25" />
                            )}

                            <div>
                              <div className="flex items-center justify-between mb-2">
                                <h4 className="text-[10px] font-mono tracking-widest text-gn-accent uppercase group-hover:text-gn-highlight transition-colors duration-300">
                                  {acad.period} / {acad.status}
                                </h4>
                                <div
                                  className={`w-2 h-2 rounded-full ${
                                    acad.status === 'Cursando'
                                      ? 'bg-gn-highlight animate-pulse'
                                      : 'bg-gn-accent group-hover:bg-gn-highlight transition-colors duration-300'
                                  }`}
                                />
                              </div>
                              <h3 className="text-lg font-medium text-gn-highlight line-clamp-2">{acad.course}</h3>
                            </div>
                            <p className="text-xs text-gn-text truncate opacity-80 group-hover:opacity-100 transition-opacity duration-300">
                              {acad.institution}
                            </p>
                          </div>
                        </GlowCard>
                      </div>
                    </div>
                  </FadeUp>
                ))}
          </div>
        </div>

        {/* Certifications */}
        <div className="space-y-6">
          <h3 className="text-lg font-mono text-gn-accent uppercase tracking-widest mb-6">Certificações</h3>
          <div className="space-y-4">
            {loading
              ? [0, 1].map((idx) => (
                  <div
                    key={idx}
                    className="p-6 border border-black/10 bg-white/30 rounded-xl h-44 animate-pulse flex flex-col justify-between"
                  >
                    <div className="space-y-3">
                      <div className="h-3 w-24 bg-gn-surface/30 rounded" />
                      <div className="h-5 w-4/5 bg-gn-surface/30 rounded" />
                    </div>
                    <div className="h-3 w-1/3 bg-gn-surface/20 rounded" />
                  </div>
                ))
              : certs.map((cert, i) => {
                  const hasEvidence = Boolean(cert.link || cert.certificate_file);
                  return (
                    <FadeUp key={cert.id} delay={i * 0.05}>
                      <div className="card-gn-beam rounded-xl">
                        <div className="card-gn-beam-inner rounded-[11px] overflow-hidden">
                          <GlowCard className="rounded-[11px]" glowColor="rgba(92, 78, 78, 0.16)">
                            <div
                              onClick={hasEvidence ? () => setSelectedCert(cert) : undefined}
                              className={`group p-6 hover:bg-white/30 flex flex-col justify-between h-44 transition-colors duration-300 ${
                                hasEvidence ? 'cursor-pointer' : ''
                              }`}
                            >
                              <div>
                                <div className="flex items-center justify-between gap-2 mb-2">
                                  <h4 className="text-[10px] font-mono tracking-widest text-gn-accent uppercase group-hover:text-gn-highlight transition-colors duration-300">
                                    {cert.date_info}
                                  </h4>
                                  {hasEvidence && (
                                    <span className="inline-flex items-center gap-1 text-[10px] font-mono font-bold text-gn-accent group-hover:text-gn-highlight transition-colors">
                                      Ver Certificado <ExternalLink size={11} />
                                    </span>
                                  )}
                                </div>
                                <h3 className="text-lg font-medium text-gn-highlight line-clamp-2">{cert.name}</h3>
                              </div>
                              <p className="text-xs text-gn-text truncate opacity-80 group-hover:opacity-100 transition-opacity duration-300">
                                {cert.issuer}
                              </p>
                            </div>
                          </GlowCard>
                        </div>
                      </div>
                    </FadeUp>
                  );
                })}
          </div>
        </div>
      </div>

      {/* Modal de Visualização de Certificado */}
      {selectedCert &&
        createPortal(
          <div
            className="fixed inset-0 z-[9999] flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-sm"
            onClick={() => setSelectedCert(null)}
          >
            <div
              className="bg-gn-bg border border-gn-surface rounded-2xl w-full max-w-3xl max-h-[90vh] overflow-y-auto shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-start justify-between gap-4 p-6 border-b border-gn-surface/40">
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-[10px] font-mono uppercase tracking-widest text-gn-accent">
                    <Award size={14} /> {selectedCert.issuer} {selectedCert.date_info ? `• ${selectedCert.date_info}` : ''}
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold text-gn-highlight">{selectedCert.name}</h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedCert(null)}
                  className="p-2 rounded-full hover:bg-gn-surface/30 text-gn-text hover:text-gn-highlight transition-colors"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="p-6 space-y-5">
                {certDriveEmbed ? (
                  <div className="rounded-xl overflow-hidden border border-gn-surface bg-black aspect-video w-full">
                    <iframe
                      src={certDriveEmbed}
                      title={selectedCert.name}
                      className="w-full h-full border-0"
                      allowFullScreen
                    />
                  </div>
                ) : isImageFile ? (
                  <div className="rounded-xl overflow-hidden border border-gn-surface bg-black/10 flex justify-center">
                    <img src={certHref} alt={selectedCert.name} className="max-h-[60vh] object-contain" />
                  </div>
                ) : (
                  <div className="p-6 rounded-xl border border-gn-surface/40 bg-white/40 text-xs font-mono text-gn-text">
                    Comprovante externo vinculado a esta certificação. Clique no botão abaixo para abrir em nova aba.
                  </div>
                )}

                {certHref && (
                  <div className="flex justify-end">
                    <a
                      href={certHref}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gn-highlight text-gn-bg text-xs font-mono font-bold uppercase hover:bg-gn-accent transition-colors"
                    >
                      Abrir Certificado Original <ExternalLink size={14} />
                    </a>
                  </div>
                )}
              </div>
            </div>
          </div>,
          document.body,
        )}
    </section>
  );
}
