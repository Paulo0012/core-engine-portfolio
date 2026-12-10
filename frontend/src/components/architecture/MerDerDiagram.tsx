import { useState } from 'react';
import { motion } from 'framer-motion';

interface DiagramProps {
  paused: boolean;
}

type TableKey = 'users' | 'projects' | 'records' | null;

export default function MerDerDiagram({ paused }: DiagramProps) {
  const [hoveredTable, setHoveredTable] = useState<TableKey>(null);

  const isUserActive = hoveredTable === 'users' || hoveredTable === 'projects';
  const isProjectActive = hoveredTable !== null;
  const isRecordActive = hoveredTable === 'projects' || hoveredTable === 'records';

  return (
    <div className={`w-full select-none ${paused ? 'arch-paused' : ''}`}>
      <svg
        viewBox="0 0 640 380"
        className="w-full h-auto"
        role="img"
        aria-label="Diagrama animado de Banco de Dados MER e DER"
      >
        <defs>
          <filter id="gn-glow" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <linearGradient id="db-cyl" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#2A2525" />
            <stop offset="100%" stopColor="#121010" />
          </linearGradient>
        </defs>

        {/* Grid técnico sutil de fundo */}
        <pattern id="mer-grid" width="24" height="24" patternUnits="userSpaceOnUse">
          <path d="M 24 0 L 0 0 0 24" fill="none" stroke="rgba(209,208,208,0.06)" strokeWidth="1" />
        </pattern>
        <rect width="640" height="380" fill="url(#mer-grid)" rx="16" />

        {/* Linhas de Relacionamento 1:N e N:M */}
        <path
          d="M 188 92 C 218 92, 212 92, 240 92"
          fill="none"
          stroke={isUserActive ? '#FFFFFF' : '#988686'}
          strokeWidth={isUserActive ? 2.4 : 1.6}
          className="arch-dash-flow transition-colors duration-300"
        />
        <path
          d="M 400 92 C 428 92, 424 92, 452 92"
          fill="none"
          stroke={isRecordActive ? '#FFFFFF' : '#988686'}
          strokeWidth={isRecordActive ? 2.4 : 1.6}
          className="arch-dash-flow transition-colors duration-300"
        />

        {/* Conexões descendo para o Cilindro do Banco */}
        <path
          d="M 110 198 L 110 278 L 245 278"
          fill="none"
          stroke="rgba(152,134,134,0.45)"
          strokeWidth="1.4"
          className="arch-dash-flow"
        />
        <path
          d="M 320 198 L 320 246"
          fill="none"
          stroke="rgba(255,255,255,0.65)"
          strokeWidth="1.8"
          className="arch-dash-flow"
        />
        <path
          d="M 530 198 L 530 278 L 395 278"
          fill="none"
          stroke="rgba(152,134,134,0.45)"
          strokeWidth="1.4"
          className="arch-dash-flow-reverse"
        />

        {/* Partículas correndo entre PK e FK */}
        {!paused && (
          <>
            <motion.circle
              r="4"
              fill="#FFFFFF"
              filter="url(#gn-glow)"
              animate={{ cx: [188, 240], opacity: [0.2, 1, 0.2] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
              cy="92"
            />
            <motion.circle
              r="4"
              fill="#FFFFFF"
              filter="url(#gn-glow)"
              animate={{ cx: [400, 452], opacity: [0.2, 1, 0.2] }}
              transition={{ duration: 1.5, delay: 0.4, repeat: Infinity, ease: 'linear' }}
              cy="92"
            />
            <motion.circle
              r="3.5"
              fill="#D1D0D0"
              filter="url(#gn-glow)"
              animate={{ cy: [198, 246], opacity: [0.3, 1, 0.3] }}
              transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
              cx="320"
            />
          </>
        )}

        {/* Badges de Cardinalidade */}
        <g>
          <rect x="197" y="64" width="34" height="18" rx="6" fill="#1E1A1A" stroke="#988686" strokeOpacity="0.5" />
          <text x="214" y="76" textAnchor="middle" fill="#D1D0D0" fontSize="10" fontFamily="monospace" fontWeight="bold">
            1:N
          </text>
          <rect x="409" y="64" width="34" height="18" rx="6" fill="#1E1A1A" stroke="#988686" strokeOpacity="0.5" />
          <text x="426" y="76" textAnchor="middle" fill="#D1D0D0" fontSize="10" fontFamily="monospace" fontWeight="bold">
            N:M
          </text>
        </g>

        {/* TABELA 1: USUÁRIOS */}
        <motion.g
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.05 }}
          onMouseEnter={() => setHoveredTable('users')}
          onMouseLeave={() => setHoveredTable(null)}
          className="cursor-pointer"
        >
          <rect
            x="28"
            y="42"
            width="160"
            height="156"
            rx="12"
            fill="#161414"
            stroke={hoveredTable === 'users' ? '#FFFFFF' : 'rgba(152,134,134,0.5)'}
            strokeWidth={hoveredTable === 'users' ? 2 : 1.2}
          />
          <rect x="28" y="42" width="160" height="32" rx="12" fill="#242020" />
          <text x="42" y="62" fill="#FFFFFF" fontSize="11" fontFamily="monospace" fontWeight="bold">
            Usuários
          </text>
          <text x="174" y="62" textAnchor="end" fill="#988686" fontSize="9" fontFamily="monospace">
            TBL_01
          </text>

          {/* PK Row */}
          <rect
            x="36"
            y="82"
            width="144"
            height="24"
            rx="6"
            fill={isUserActive ? 'rgba(255,255,255,0.14)' : 'rgba(255,255,255,0.04)'}
            stroke={isUserActive ? '#FFFFFF' : 'transparent'}
            strokeWidth="1"
          />
          <text x="44" y="98" fill="#FFFFFF" fontSize="10" fontFamily="monospace" fontWeight="bold">
            PK
          </text>
          <text x="68" y="98" fill="#D1D0D0" fontSize="10" fontFamily="monospace">
            id (uuid)
          </text>

          <text x="44" y="126" fill="#988686" fontSize="10" fontFamily="monospace">
            username : str
          </text>
          <text x="44" y="148" fill="#988686" fontSize="10" fontFamily="monospace">
            role : rbac_enum
          </text>
          <text x="44" y="170" fill="#988686" fontSize="10" fontFamily="monospace">
            created_at : ts
          </text>
        </motion.g>

        {/* TABELA 2: PROJETOS */}
        <motion.g
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.16 }}
          onMouseEnter={() => setHoveredTable('projects')}
          onMouseLeave={() => setHoveredTable(null)}
          className="cursor-pointer"
        >
          <rect
            x="240"
            y="42"
            width="160"
            height="156"
            rx="12"
            fill="#161414"
            stroke={isProjectActive ? '#FFFFFF' : 'rgba(152,134,134,0.65)'}
            strokeWidth={isProjectActive ? 2 : 1.4}
          />
          <rect x="240" y="42" width="160" height="32" rx="12" fill="#2B2525" />
          <text x="254" y="62" fill="#FFFFFF" fontSize="11" fontFamily="monospace" fontWeight="bold">
            Projetos
          </text>
          <text x="386" y="62" textAnchor="end" fill="#D1D0D0" fontSize="9" fontFamily="monospace">
            CORE
          </text>

          <rect
            x="248"
            y="82"
            width="144"
            height="24"
            rx="6"
            fill={isProjectActive ? 'rgba(255,255,255,0.16)' : 'rgba(255,255,255,0.05)'}
            stroke={isProjectActive ? '#FFFFFF' : 'transparent'}
            strokeWidth="1"
          />
          <text x="256" y="98" fill="#FFFFFF" fontSize="10" fontFamily="monospace" fontWeight="bold">
            PK
          </text>
          <text x="280" y="98" fill="#D1D0D0" fontSize="10" fontFamily="monospace">
            id (idx)
          </text>

          <rect
            x="248"
            y="112"
            width="144"
            height="22"
            rx="6"
            fill={isUserActive ? 'rgba(255,255,255,0.14)' : 'rgba(255,255,255,0.03)'}
            stroke={isUserActive ? '#D1D0D0' : 'transparent'}
            strokeWidth="1"
          />
          <text x="256" y="127" fill="#D1D0D0" fontSize="10" fontFamily="monospace" fontWeight="bold">
            FK
          </text>
          <text x="280" y="127" fill="#988686" fontSize="10" fontFamily="monospace">
            owner_id
          </text>

          <text x="256" y="152" fill="#988686" fontSize="10" fontFamily="monospace">
            slug : unique
          </text>
          <text x="256" y="174" fill="#988686" fontSize="10" fontFamily="monospace">
            category : idx
          </text>
        </motion.g>

        {/* TABELA 3: REGISTROS */}
        <motion.g
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.28 }}
          onMouseEnter={() => setHoveredTable('records')}
          onMouseLeave={() => setHoveredTable(null)}
          className="cursor-pointer"
        >
          <rect
            x="452"
            y="42"
            width="160"
            height="156"
            rx="12"
            fill="#161414"
            stroke={hoveredTable === 'records' ? '#FFFFFF' : 'rgba(152,134,134,0.5)'}
            strokeWidth={hoveredTable === 'records' ? 2 : 1.2}
          />
          <rect x="452" y="42" width="160" height="32" rx="12" fill="#242020" />
          <text x="466" y="62" fill="#FFFFFF" fontSize="11" fontFamily="monospace" fontWeight="bold">
            Registros
          </text>
          <text x="598" y="62" textAnchor="end" fill="#988686" fontSize="9" fontFamily="monospace">
            AUDIT
          </text>

          <rect
            x="460"
            y="82"
            width="144"
            height="24"
            rx="6"
            fill={isRecordActive ? 'rgba(255,255,255,0.14)' : 'rgba(255,255,255,0.04)'}
            stroke={isRecordActive ? '#FFFFFF' : 'transparent'}
            strokeWidth="1"
          />
          <text x="468" y="98" fill="#FFFFFF" fontSize="10" fontFamily="monospace" fontWeight="bold">
            FK
          </text>
          <text x="492" y="98" fill="#D1D0D0" fontSize="10" fontFamily="monospace">
            project_id
          </text>

          <text x="468" y="126" fill="#988686" fontSize="10" fontFamily="monospace">
            PK id : bigint
          </text>
          <text x="468" y="148" fill="#988686" fontSize="10" fontFamily="monospace">
            payload : jsonb
          </text>
          <text x="468" y="170" fill="#988686" fontSize="10" fontFamily="monospace">
            latency_ms : int
          </text>
        </motion.g>

        {/* CILINDRO DO BANCO DE DADOS COM ANÉIS PULSANTES */}
        <g transform="translate(245, 246)">
          {!paused && (
            <motion.ellipse
              cx="75"
              cy="48"
              rx="68"
              ry="20"
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="1.2"
              animate={{ rx: [68, 86], ry: [20, 27], opacity: [0.55, 0] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: 'easeOut' }}
            />
          )}
          <path
            d="M 10 22 L 10 74 C 10 88, 140 88, 140 74 L 140 22 Z"
            fill="url(#db-cyl)"
            stroke="#988686"
            strokeWidth="1.5"
          />
          <ellipse cx="75" cy="22" rx="65" ry="15" fill="#2B2525" stroke="#D1D0D0" strokeWidth="1.4" />
          <path d="M 10 48 C 10 62, 140 62, 140 48" fill="none" stroke="rgba(209,208,208,0.35)" strokeWidth="1" />
          <text x="75" y="70" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontFamily="monospace" fontWeight="bold">
            RDBMS ENGINE
          </text>
        </g>

        {/* BADGE "Query Otimizada" COM ENGRENAGEM GIRATÓRIA */}
        <g transform="translate(432, 316)">
          <rect x="0" y="0" width="180" height="36" rx="10" fill="#1D1A1A" stroke="rgba(209,208,208,0.35)" />
          <g transform="translate(20, 18)">
            <g className="animate-spin-slow">
              <circle r="7" fill="none" stroke="#FFFFFF" strokeWidth="2" strokeDasharray="3 2" />
              <circle r="2.5" fill="#D1D0D0" />
            </g>
          </g>
          <text x="38" y="22" fill="#FFFFFF" fontSize="10" fontFamily="monospace" fontWeight="bold">
            Query Otimizada
          </text>
        </g>

        {/* Dica de interatividade */}
        <text x="28" y="348" fill="#988686" fontSize="10" fontFamily="monospace">
          Passe o mouse nas tabelas para iluminar chaves PK/FK
        </text>
      </svg>
    </div>
  );
}
