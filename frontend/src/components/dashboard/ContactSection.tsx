import { useEffect, useState } from 'react';
import { Check, Code2, Copy, GraduationCap, Mail, MessageCircle, Send, User } from 'lucide-react';
import api from '../../services/api';
import type { ContactInfoItem } from '../../services/cms.api';
import type { DiagnosticPreset } from '../BusinessImpactSection';

interface ContactSectionProps {
  diagnosticPreset?: DiagnosticPreset | null;
}

const FALLBACK_CONTACT: ContactInfoItem = {
  email: 'paulo.gabriel1019@gmail.com',
  phone: '(98) 98713-1757',
  linkedin: 'https://www.linkedin.com/in/paulo-gabriel-b0511b255',
  github: 'https://github.com/Paulo0012',
  lattes: null,
};

const PILLARS = ['Fullstack & APIs', 'Machine Learning & Dados', 'Hardware & IoT'] as const;

const buildWhatsAppBaseUrl = (phone?: string | null): string => {
  const digits = (phone || FALLBACK_CONTACT.phone || '').replace(/\D/g, '');
  if (!digits) return 'https://wa.me/5598987131757';
  const normalized = digits.startsWith('55') ? digits : `55${digits}`;
  return `https://wa.me/${normalized}`;
};

function ContactBriefingForm({
  initialPillar,
  initialMessage,
  waBase,
}: {
  initialPillar: string;
  initialMessage: string;
  waBase: string;
}) {
  const [name, setName] = useState('');
  const [pillar, setPillar] = useState<string>(initialPillar);
  const [message, setMessage] = useState<string>(initialMessage);

  const handleBriefingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const lines = [
      `Olá Paulo! Vim pelo seu portfólio.`,
      name.trim() ? `Nome: ${name.trim()}` : null,
      `Área de interesse: ${pillar}`,
      message.trim() ? `Desafio/Objetivo: ${message.trim()}` : null,
    ].filter(Boolean);

    const url = `${waBase}?text=${encodeURIComponent(lines.join('\n'))}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <form
      onSubmit={handleBriefingSubmit}
      className="w-full p-6 sm:p-8 rounded-3xl border border-black/15 bg-white/80 hover:bg-white/95 backdrop-blur-md space-y-5 shadow-sm transition-colors duration-300"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-2">
          {PILLARS.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setPillar(item)}
              className={`px-3.5 py-1.5 rounded-full text-[11px] font-mono font-bold uppercase tracking-wider border transition-all ${
                pillar === item
                  ? 'bg-gn-highlight text-gn-bg border-gn-highlight'
                  : 'bg-gn-bg/70 text-gn-highlight border-black/10 hover:border-gn-highlight/40'
              }`}
            >
              {item}
            </button>
          ))}
        </div>

        {initialMessage && (
          <span className="text-[10px] font-mono font-bold text-gn-highlight bg-white/70 border border-black/10 px-2.5 py-1 rounded-full">
            Cenário do simulador carregado ✅
          </span>
        )}
      </div>

      <div className="grid grid-cols-1 gap-4">
        <input
          type="text"
          placeholder="Seu nome ou empresa"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full bg-gn-bg/80 border border-black/10 rounded-xl px-4 py-3 text-sm text-gn-highlight placeholder:text-gn-accent/60 focus:border-gn-highlight outline-none transition-colors"
        />
        <textarea
          rows={2}
          placeholder="Descreva rapidamente sua demanda..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="w-full bg-gn-bg/80 border border-black/10 rounded-xl px-4 py-3 text-sm text-gn-highlight placeholder:text-gn-accent/60 focus:border-gn-highlight outline-none transition-colors resize-none"
        />
      </div>

      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-1">
        <span className="text-[11px] font-mono text-gn-accent">
          Abre o WhatsApp já com o contexto preenchido para agilizarmos o atendimento.
        </span>
        <button
          type="submit"
          className="btn-gn-shimmer w-full sm:w-auto px-6 py-3 rounded-xl bg-gn-highlight text-gn-bg text-xs font-mono font-black uppercase tracking-wider hover:bg-gn-accent transition-all flex items-center justify-center gap-2 shrink-0"
        >
          <Send size={14} /> <span>Enviar Briefing</span>
        </button>
      </div>
    </form>
  );
}

export default function ContactSection({ diagnosticPreset }: ContactSectionProps) {
  const [contact, setContact] = useState<ContactInfoItem>(FALLBACK_CONTACT);
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    api
      .get<ContactInfoItem>('/cms/contact/')
      .then((res) => {
        if (res.data) {
          setContact({
            email: res.data.email || FALLBACK_CONTACT.email,
            phone: res.data.phone || FALLBACK_CONTACT.phone,
            linkedin: res.data.linkedin || FALLBACK_CONTACT.linkedin,
            github: res.data.github || FALLBACK_CONTACT.github,
            lattes: res.data.lattes || null,
          });
        }
      })
      .catch(() => {
        // Mantém fallback caso a API esteja acordando
      });
  }, []);

  const waBase = buildWhatsAppBaseUrl(contact.phone);

  const handleCopyEmail = async () => {
    if (!contact.email) return;
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2500);
    } catch {
      // Clipboard indisponível
    }
  };

  return (
    <section id="contato" className="scroll-mt-24 pt-9 md:pt-11 pb-12">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
        <div className="space-y-2">
          <h2 className="text-2xl font-medium text-gn-highlight tracking-tight">
            Contato
          </h2>
          <p className="inline-block px-3.5 py-1.5 rounded-xl bg-white/75 backdrop-blur-md border border-black/10 text-sm text-slate-800 font-normal leading-relaxed">
            Envie um briefing rápido ou conecte-se pelos canais oficiais abaixo.
          </p>
        </div>
        <span className="self-start sm:self-auto px-3 py-1 rounded-full bg-white/75 backdrop-blur-md border border-black/15 text-[11px] font-mono font-bold uppercase tracking-[0.18em] text-gn-highlight">
          Canal Direto
        </span>
      </div>

      <div className="max-w-3xl mx-auto flex flex-col items-center gap-10">
        {/* Mini-Briefing Rápido */}
        <ContactBriefingForm
          key={diagnosticPreset?.revision ?? 0}
          initialPillar={diagnosticPreset?.pillar || PILLARS[0]}
          initialMessage={diagnosticPreset?.message || ''}
          waBase={waBase}
        />

        {/* Links Oficiais Dinâmicos do CMS */}
        <div className="w-full flex flex-col items-center gap-6">
          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 text-sm font-mono text-gn-highlight w-full">
            {contact.linkedin && (
              <a
                href={contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/80 hover:bg-white/95 backdrop-blur-md border border-black/10 hover:border-black/25 transition-all shadow-xs"
              >
                <User size={16} /> LinkedIn
              </a>
            )}
            {contact.github && (
              <a
                href={contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/80 hover:bg-white/95 backdrop-blur-md border border-black/10 hover:border-black/25 transition-all shadow-xs"
              >
                <Code2 size={16} /> GitHub
              </a>
            )}
            {contact.lattes && (
              <a
                href={contact.lattes}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/80 hover:bg-white/95 backdrop-blur-md border border-black/10 hover:border-black/25 transition-all shadow-xs"
              >
                <GraduationCap size={16} /> Lattes
              </a>
            )}
            {contact.email && (
              <div className="flex flex-wrap items-center justify-center gap-2 px-4 py-2 rounded-full bg-white/80 backdrop-blur-md border border-black/10 shadow-xs">
                <a
                  href={`mailto:${contact.email}`}
                  className="flex items-center gap-2 hover:text-gn-accent transition-colors"
                >
                  <Mail size={16} /> {contact.email}
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  title="Copiar e-mail"
                  className="px-2 py-0.5 rounded-full border border-black/15 bg-gn-bg/80 hover:bg-gn-highlight hover:text-gn-bg text-[10px] font-mono font-bold text-gn-highlight flex items-center gap-1 transition-colors"
                >
                  {copiedEmail ? <Check size={11} /> : <Copy size={11} />}
                  <span>{copiedEmail ? 'Copiado' : 'Copiar'}</span>
                </button>
              </div>
            )}
          </div>
        </div>

        {/* CTA WHATSAPP DIRETO */}
        <div className="relative group mt-2 w-full sm:w-auto">
          <div className="absolute -inset-1 bg-[#25D366] rounded-full blur opacity-40 group-hover:opacity-75 transition duration-1000 group-hover:duration-200" />
          <a
            href={`${waBase}?text=${encodeURIComponent('Olá Paulo! Vim pelo seu portfólio.')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-gn-shimmer relative flex items-center justify-center gap-3 w-full sm:w-auto px-12 py-5 bg-[#25D366] text-black text-sm font-black uppercase tracking-widest rounded-full hover:bg-[#20bd5a] hover:-translate-y-1 transition-all duration-300"
          >
            <span>Vamos Conversar</span> <MessageCircle size={20} />
          </a>
        </div>
      </div>
    </section>
  );
}
