import { motion } from 'framer-motion';

interface DiagramProps {
  paused: boolean;
}

export default function CicdDiagram({ paused }: DiagramProps) {
  return (
    <div className={`w-full select-none ${paused ? 'arch-paused' : ''}`}>
      <svg
        viewBox="0 0 640 380"
        className="w-full h-auto"
        role="img"
        aria-label="Diagrama animado de Esteira CI/CD com Git, Testes, Docker e Cloud"
      >
        <defs>
          <filter id="cicd-glow" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <pattern id="cicd-grid" width="24" height="24" patternUnits="userSpaceOnUse">
          <path d="M 24 0 L 0 0 0 24" fill="none" stroke="rgba(209,208,208,0.06)" strokeWidth="1" />
        </pattern>
        <rect width="640" height="380" fill="url(#cicd-grid)" rx="16" />

        {/* ESTÁGIO 1: GIT COMMIT */}
        <g transform="translate(26, 62)">
          <rect x="0" y="0" width="142" height="114" rx="14" fill="#161414" stroke="#988686" strokeOpacity="0.65" />
          <text x="71" y="24" textAnchor="middle" fill="#D1D0D0" fontSize="10" fontFamily="monospace" fontWeight="bold">
            GIT COMMIT
          </text>
          <line x1="36" y1="64" x2="106" y2="64" stroke="#5C4E4E" strokeWidth="2.5" />
          <circle cx="44" cy="64" r="6" fill="#2A2525" stroke="#988686" strokeWidth="2" />
          <circle cx="71" cy="64" r="6" fill="#2A2525" stroke="#988686" strokeWidth="2" />
          <motion.circle
            cx="98"
            cy="64"
            r="7.5"
            fill="#FFFFFF"
            filter="url(#cicd-glow)"
            animate={paused ? undefined : { scale: [1, 1.25, 1], opacity: [0.75, 1, 0.75] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          />
          <text x="71" y="96" textAnchor="middle" fill="#988686" fontSize="9" fontFamily="monospace">
            push origin/main
          </text>
        </g>

        {/* Pulso Commit -> Testes */}
        <path d="M 168 119 L 222 119" stroke="#988686" strokeWidth="2" className="arch-dash-flow" />
        {!paused && (
          <motion.circle
            cy="119"
            r="4.5"
            fill="#FFFFFF"
            filter="url(#cicd-glow)"
            animate={{ cx: [170, 220], opacity: [0.2, 1, 0.2] }}
            transition={{ duration: 1.1, repeat: Infinity, ease: 'linear' }}
          />
        )}

        {/* ESTÁGIO 2: TESTES OK */}
        <g transform="translate(222, 62)">
          <rect x="0" y="0" width="160" height="114" rx="14" fill="#161414" stroke="#D1D0D0" strokeOpacity="0.7" />
          <text x="80" y="24" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontFamily="monospace" fontWeight="bold">
            TESTES OK
          </text>
          <circle cx="80" cy="62" r="21" fill="rgba(255,255,255,0.08)" stroke="#FFFFFF" strokeWidth="1.5" />
          <motion.path
            d="M 70 62 L 77 69 L 91 55"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="2.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: 0 }}
            animate={paused ? { pathLength: 1 } : { pathLength: [0, 1, 1] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
          />
          <text x="80" y="98" textAnchor="middle" fill="#988686" fontSize="9" fontFamily="monospace">
            Unit + Lint + Build
          </text>
        </g>

        {/* Ligação para Esteira Docker */}
        <path d="M 302 176 L 302 224" stroke="#988686" strokeWidth="2" className="arch-dash-flow" />

        {/* ESTÁGIO 3: ESTEIRA ROLANTE COM CONTAINER DOCKER */}
        <g transform="translate(26, 224)">
          <rect x="0" y="0" width="356" height="118" rx="14" fill="#141212" stroke="#988686" strokeOpacity="0.5" />
          <text x="18" y="24" fill="#D1D0D0" fontSize="10" fontFamily="monospace" fontWeight="bold">
            ESTEIRA DOCKER // BUILD IMAGE
          </text>

          {/* Trilha da esteira com textura/setas animadas */}
          <rect x="18" y="76" width="320" height="22" rx="11" fill="#0C0B0B" stroke="rgba(209,208,208,0.3)" />
          <line x1="30" y1="87" x2="326" y2="87" stroke="#988686" strokeWidth="2" className="arch-dash-flow" />

          {/* Roldanas giratórias da esteira */}
          {[32, 178, 324].map((rx) => (
            <g key={rx} transform={`translate(${rx}, 87)`}>
              <g className="animate-spin-slow">
                <circle r="6" fill="#2A2525" stroke="#D1D0D0" strokeWidth="1.4" strokeDasharray="3 2" />
              </g>
            </g>
          ))}

          {/* Contêiner Docker deslizando sobre a esteira */}
          {!paused ? (
            <motion.g
              animate={{ x: [28, 250], opacity: [0, 1, 1, 0] }}
              transition={{ duration: 2.8, repeat: Infinity, ease: 'linear' }}
            >
              <rect y="36" width="76" height="38" rx="7" fill="#242020" stroke="#FFFFFF" strokeWidth="1.4" />
              <rect x="10" y="44" width="12" height="10" rx="2" fill="#D1D0D0" />
              <rect x="25" y="44" width="12" height="10" rx="2" fill="#988686" />
              <rect x="40" y="44" width="12" height="10" rx="2" fill="#D1D0D0" />
              <text x="38" y="67" textAnchor="middle" fill="#FFFFFF" fontSize="8.5" fontFamily="monospace" fontWeight="bold">
                DOCKER
              </text>
            </motion.g>
          ) : (
            <g transform="translate(140, 36)">
              <rect width="76" height="38" rx="7" fill="#242020" stroke="#FFFFFF" strokeWidth="1.4" />
              <text x="38" y="23" textAnchor="middle" fill="#FFFFFF" fontSize="9" fontFamily="monospace" fontWeight="bold">
                DOCKER
              </text>
            </g>
          )}
        </g>

        {/* Pulso Esteira -> Cloud */}
        <path d="M 382 283 L 432 283" stroke="#FFFFFF" strokeWidth="2" className="arch-dash-flow" />

        {/* ESTÁGIO 4: SERVIDOR CLOUD AWS / K8S */}
        <g transform="translate(432, 62)">
          <rect
            x="0"
            y="0"
            width="182"
            height="280"
            rx="16"
            fill="#161414"
            stroke="#FFFFFF"
            strokeOpacity="0.7"
            strokeWidth="1.5"
          />
          <text x="91" y="28" textAnchor="middle" fill="#FFFFFF" fontSize="10.5" fontFamily="monospace" fontWeight="bold">
            CLOUD // AWS & K8S
          </text>

          {/* Racks do servidor com LEDs pulsantes */}
          {[50, 102, 154].map((ry, idx) => (
            <g key={ry} transform={`translate(18, ${ry})`}>
              <rect width="146" height="38" rx="8" fill="#211D1D" stroke="rgba(209,208,208,0.3)" />
              <motion.circle
                cx="18"
                cy="19"
                r="4"
                fill="#FFFFFF"
                animate={paused ? undefined : { opacity: [0.3, 1, 0.3] }}
                transition={{ duration: 1.2, delay: idx * 0.35, repeat: Infinity }}
              />
              <motion.circle
                cx="32"
                cy="19"
                r="4"
                fill="#D1D0D0"
                animate={paused ? undefined : { opacity: [1, 0.3, 1] }}
                transition={{ duration: 1.2, delay: idx * 0.35, repeat: Infinity }}
              />
              <text x="50" y="23" fill="#D1D0D0" fontSize="9.5" fontFamily="monospace">
                POD_NODE_0{idx + 1}
              </text>
            </g>
          ))}

          {/* Display de Status */}
          <rect x="18" y="208" width="146" height="52" rx="10" fill="#0F0E0E" stroke="#FFFFFF" strokeOpacity="0.5" />
          <text x="91" y="230" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontFamily="monospace" fontWeight="bold">
            Deploy Sucesso
          </text>
          <text x="91" y="247" textAnchor="middle" fill="#D1D0D0" fontSize="9.5" fontFamily="monospace">
            100% Uptime
          </text>
        </g>
      </svg>
    </div>
  );
}
