import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

interface DiagramProps {
  paused: boolean;
}

const TERMINAL_LINES = [
  '$ python worker_sync.py --batch',
  '> [CRON] Trigger recebido',
  '> [QUEUE] 18 tarefas enfileiradas',
  '> [OK] Webhook 200 OK (42ms)',
];

export default function AutomationDiagram({ paused }: DiagramProps) {
  const [activeLine, setActiveLine] = useState(0);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setActiveLine((prev) => (prev + 1) % TERMINAL_LINES.length);
    }, 1100);
    return () => clearInterval(timer);
  }, [paused]);

  return (
    <div className={`w-full select-none ${paused ? 'arch-paused' : ''}`}>
      <svg
        viewBox="0 0 640 380"
        className="w-full h-auto"
        role="img"
        aria-label="Diagrama animado de Automação, Cron, Filas Redis/Celery e Webhook"
      >
        <defs>
          <filter id="auto-glow" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <pattern id="auto-grid" width="24" height="24" patternUnits="userSpaceOnUse">
          <path d="M 24 0 L 0 0 0 24" fill="none" stroke="rgba(209,208,208,0.06)" strokeWidth="1" />
        </pattern>
        <rect width="640" height="380" fill="url(#auto-grid)" rx="16" />

        {/* BLOCO 1: RELÓGIO CRON */}
        <g transform="translate(26, 52)">
          <rect x="0" y="0" width="124" height="122" rx="14" fill="#161414" stroke="#988686" strokeOpacity="0.6" />
          <text x="62" y="24" textAnchor="middle" fill="#D1D0D0" fontSize="10" fontFamily="monospace" fontWeight="bold">
            CRON TRIGGER
          </text>
          <circle cx="62" cy="68" r="26" fill="#1F1B1B" stroke="#FFFFFF" strokeWidth="1.5" />
          <circle cx="62" cy="68" r="3" fill="#FFFFFF" />
          <line x1="62" y1="68" x2="62" y2="54" stroke="#988686" strokeWidth="2" strokeLinecap="round" />
          <g transform="translate(62, 68)">
            <g className="animate-spin-slow">
              <line x1="0" y1="0" x2="0" y2="-19" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
            </g>
          </g>
          <text x="62" y="110" textAnchor="middle" fill="#988686" fontSize="9" fontFamily="monospace">
            */5 * * * *
          </text>
        </g>

        {/* Pulso elétrico: Cron -> Script Python */}
        <path d="M 150 113 L 196 113" stroke="#988686" strokeWidth="2" className="arch-dash-flow" />
        {!paused && (
          <motion.circle
            cy="113"
            r="4.5"
            fill="#FFFFFF"
            filter="url(#auto-glow)"
            animate={{ cx: [152, 194], opacity: [0.3, 1, 0.3] }}
            transition={{ duration: 1.1, repeat: Infinity, ease: 'linear' }}
          />
        )}

        {/* BLOCO 2: SCRIPT PYTHON (TERMINAL) */}
        <g transform="translate(196, 40)">
          <rect x="0" y="0" width="234" height="146" rx="14" fill="#131111" stroke="#D1D0D0" strokeOpacity="0.65" />
          <rect x="0" y="0" width="234" height="28" rx="14" fill="#231F1F" />
          <circle cx="16" cy="14" r="3.5" fill="#988686" />
          <circle cx="28" cy="14" r="3.5" fill="#988686" />
          <circle cx="40" cy="14" r="3.5" fill="#D1D0D0" />
          <text x="128" y="18" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontFamily="monospace" fontWeight="bold">
            Script Python
          </text>

          {TERMINAL_LINES.map((line, i) => {
            const isActive = i === activeLine;
            return (
              <text
                key={line}
                x="14"
                y={52 + i * 22}
                fill={isActive ? '#FFFFFF' : '#988686'}
                fontSize="10"
                fontFamily="monospace"
                fontWeight={isActive ? 'bold' : 'normal'}
              >
                {line}
              </text>
            );
          })}
        </g>

        {/* Ligação Script -> Fila */}
        <path d="M 313 186 L 313 224" stroke="#988686" strokeWidth="2" className="arch-dash-flow" />

        {/* BLOCO 3: FILA DE MENSAGENS REDIS / CELERY */}
        <g transform="translate(26, 224)">
          <rect x="0" y="0" width="374" height="114" rx="14" fill="#161414" stroke="#988686" strokeOpacity="0.6" />
          <text x="18" y="24" fill="#FFFFFF" fontSize="10" fontFamily="monospace" fontWeight="bold">
            FILA REDIS / CELERY
          </text>
          <text x="356" y="24" textAnchor="end" fill="#988686" fontSize="9" fontFamily="monospace">
            BROKER_STREAM
          </text>

          {/* Duto de transporte */}
          <rect x="18" y="38" width="250" height="54" rx="10" fill="#0E0D0D" stroke="rgba(209,208,208,0.22)" />

          {/* Envelopes/blocos deslizando no duto */}
          {!paused ? (
            [0, 1, 2].map((idx) => (
              <motion.g
                key={idx}
                animate={{ x: [24, 214], opacity: [0, 1, 1, 0] }}
                transition={{
                  duration: 2.6,
                  delay: idx * 0.85,
                  repeat: Infinity,
                  ease: 'linear',
                }}
              >
                <rect y="49" width="44" height="32" rx="6" fill="#2A2525" stroke="#D1D0D0" strokeWidth="1.2" />
                <path d="M 4 53 L 22 66 L 40 53" fill="none" stroke="#FFFFFF" strokeWidth="1.2" />
              </motion.g>
            ))
          ) : (
            <g transform="translate(96, 49)">
              <rect width="44" height="32" rx="6" fill="#2A2525" stroke="#D1D0D0" strokeWidth="1.2" />
              <path d="M 4 4 L 22 17 L 40 4" fill="none" stroke="#FFFFFF" strokeWidth="1.2" />
            </g>
          )}

          {/* Engrenagens dos Workers */}
          <g transform="translate(318, 65)">
            <g className="animate-spin-slow">
              <circle r="16" fill="none" stroke="#FFFFFF" strokeWidth="3" strokeDasharray="5 3" />
              <circle r="6" fill="#2A2525" stroke="#D1D0D0" strokeWidth="1.5" />
            </g>
            <g transform="translate(26, -16)">
              <g className="animate-spin-slow">
                <circle r="9" fill="none" stroke="#988686" strokeWidth="2.5" strokeDasharray="4 2" />
              </g>
            </g>
            <text x="0" y="33" textAnchor="middle" fill="#D1D0D0" fontSize="9" fontFamily="monospace">
              WORKERS
            </text>
          </g>
        </g>

        {/* Pulso Webhook: Fila -> Notificação */}
        <path d="M 400 281 L 468 281" stroke="#FFFFFF" strokeWidth="2" className="arch-dash-flow" />
        {!paused && (
          <motion.circle
            cy="281"
            r="4.5"
            fill="#FFFFFF"
            filter="url(#auto-glow)"
            animate={{ cx: [404, 466], opacity: [0.2, 1, 0.2] }}
            transition={{ duration: 1.2, repeat: Infinity, ease: 'linear' }}
          />
        )}
        <text x="434" y="270" textAnchor="middle" fill="#988686" fontSize="9" fontFamily="monospace">
          WEBHOOK
        </text>

        {/* BLOCO 4: CAIXA DE NOTIFICAÇÃO QUE ACENDE */}
        <motion.g
          transform="translate(468, 224)"
          animate={paused ? undefined : { opacity: [0.78, 1, 0.78] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <rect
            x="0"
            y="0"
            width="146"
            height="114"
            rx="14"
            fill="#1A1717"
            stroke="#FFFFFF"
            strokeOpacity="0.8"
            strokeWidth="1.5"
          />
          <circle cx="73" cy="46" r="18" fill="rgba(255,255,255,0.12)" stroke="#FFFFFF" strokeWidth="1.5" />
          <path d="M 65 46 L 71 52 L 82 40" fill="none" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          <text x="73" y="84" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontFamily="monospace" fontWeight="bold">
            NOTIFICADO
          </text>
          <text x="73" y="100" textAnchor="middle" fill="#988686" fontSize="9" fontFamily="monospace">
            SLA &lt; 100ms
          </text>
        </motion.g>
      </svg>
    </div>
  );
}
