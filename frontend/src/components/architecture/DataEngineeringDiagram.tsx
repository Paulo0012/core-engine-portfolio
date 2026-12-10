import { motion } from 'framer-motion';

interface DiagramProps {
  paused: boolean;
}

const WAREHOUSE_LAYERS = [
  { label: 'RAW', y: 66, fill: '#2B2525', stroke: '#988686', delay: 0 },
  { label: 'PROCESSED', y: 138, fill: '#352E2E', stroke: '#D1D0D0', delay: 0.4 },
  { label: 'GOLD', y: 210, fill: '#453B3B', stroke: '#FFFFFF', delay: 0.8 },
];

const BAR_HEIGHTS = [
  { x: 20, base: 54, peak: 82 },
  { x: 46, base: 70, peak: 44 },
  { x: 72, base: 40, peak: 88 },
  { x: 98, base: 64, peak: 92 },
];

export default function DataEngineeringDiagram({ paused }: DiagramProps) {
  return (
    <div className={`w-full select-none ${paused ? 'arch-paused' : ''}`}>
      <svg
        viewBox="0 0 640 380"
        className="w-full h-auto"
        role="img"
        aria-label="Diagrama animado de Engenharia de Dados ETL/ELT com IoT, Data Warehouse e Analytics"
      >
        <defs>
          <filter id="etl-glow" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <linearGradient id="etl-stream" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#988686" />
            <stop offset="50%" stopColor="#D1D0D0" />
            <stop offset="100%" stopColor="#FFFFFF" />
          </linearGradient>
        </defs>

        <pattern id="data-grid" width="24" height="24" patternUnits="userSpaceOnUse">
          <path d="M 24 0 L 0 0 0 24" fill="none" stroke="rgba(209,208,208,0.06)" strokeWidth="1" />
        </pattern>
        <rect width="640" height="380" fill="url(#data-grid)" rx="16" />

        {/* BLOCO 1: SENSORES IoT & ONDAS DE SINAL */}
        <g transform="translate(22, 62)">
          <rect x="0" y="0" width="124" height="256" rx="14" fill="#161414" stroke="#988686" strokeOpacity="0.55" />
          <text x="62" y="24" textAnchor="middle" fill="#D1D0D0" fontSize="10" fontFamily="monospace" fontWeight="bold">
            SENSORES IoT
          </text>

          {[78, 174].map((cy, idx) => (
            <g key={cy} transform={`translate(62, ${cy})`}>
              {/* Ondas irradiando */}
              {!paused &&
                [0, 1].map((wave) => (
                  <motion.circle
                    key={wave}
                    r="14"
                    fill="none"
                    stroke="#FFFFFF"
                    strokeWidth="1.2"
                    animate={{ r: [14, 34], opacity: [0.65, 0] }}
                    transition={{
                      duration: 2,
                      delay: wave * 0.9 + idx * 0.4,
                      repeat: Infinity,
                      ease: 'easeOut',
                    }}
                  />
                ))}
              <circle r="14" fill="#252020" stroke="#D1D0D0" strokeWidth="1.4" />
              <path d="M -6 -2 Q 0 -8 6 -2" fill="none" stroke="#FFFFFF" strokeWidth="1.4" />
              <circle r="2.2" cy="3" fill="#FFFFFF" />
              <text y="32" textAnchor="middle" fill="#988686" fontSize="8.5" fontFamily="monospace">
                {idx === 0 ? 'MQTT TELEMETRY' : 'REST / EDGE'}
              </text>
            </g>
          ))}
        </g>

        {/* DUTOS DE PARTÍCULAS (SENSORES -> VÁLVULAS ETL) */}
        <path d="M 146 140 L 204 172" stroke="url(#etl-stream)" strokeWidth="2.2" className="arch-dash-flow" />
        <path d="M 146 236 L 204 206" stroke="url(#etl-stream)" strokeWidth="2.2" className="arch-dash-flow" />
        {!paused && (
          <>
            <motion.circle
              r="4"
              fill="#D1D0D0"
              filter="url(#etl-glow)"
              animate={{ cx: [148, 202], cy: [141, 171], opacity: [0.3, 1, 0.3] }}
              transition={{ duration: 1.2, repeat: Infinity, ease: 'linear' }}
            />
            <motion.circle
              r="4"
              fill="#FFFFFF"
              filter="url(#etl-glow)"
              animate={{ cx: [148, 202], cy: [235, 207], opacity: [0.3, 1, 0.3] }}
              transition={{ duration: 1.2, delay: 0.5, repeat: Infinity, ease: 'linear' }}
            />
          </>
        )}

        {/* BLOCO 2: VÁLVULAS E CILINDRO DE PROCESSAMENTO ETL */}
        <g transform="translate(204, 112)">
          <rect x="0" y="0" width="110" height="156" rx="14" fill="#181515" stroke="#D1D0D0" strokeOpacity="0.65" />
          <text x="55" y="24" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontFamily="monospace" fontWeight="bold">
            MOTOR ETL
          </text>

          {/* Válvula girando */}
          <g transform="translate(55, 76)">
            <g className="animate-spin-slow">
              <circle r="24" fill="#231E1E" stroke="#FFFFFF" strokeWidth="2" strokeDasharray="6 4" />
            </g>
            <circle r="10" fill="#121010" stroke="#D1D0D0" strokeWidth="1.4" />
          </g>

          {/* Luzes de transformação piscando */}
          <g transform="translate(28, 124)">
            {[0, 18, 36, 54].map((lx, idx) => (
              <motion.circle
                key={lx}
                cx={lx}
                cy="0"
                r="3.5"
                fill="#FFFFFF"
                animate={paused ? undefined : { opacity: [0.25, 1, 0.25] }}
                transition={{ duration: 1, delay: idx * 0.22, repeat: Infinity }}
              />
            ))}
          </g>
          <text x="55" y="144" textAnchor="middle" fill="#988686" fontSize="8.5" fontFamily="monospace">
            CLEAN &amp; PARSE
          </text>
        </g>

        {/* Duto Motor ETL -> Data Warehouse */}
        <path d="M 314 190 L 354 190" stroke="url(#etl-stream)" strokeWidth="2.4" className="arch-dash-flow" />
        {!paused && (
          <motion.circle
            cy="190"
            r="4.5"
            fill="#FFFFFF"
            filter="url(#etl-glow)"
            animate={{ cx: [316, 352], opacity: [0.2, 1, 0.2] }}
            transition={{ duration: 0.9, repeat: Infinity, ease: 'linear' }}
          />
        )}

        {/* BLOCO 3: TORRES DATA WAREHOUSE (RAW, PROCESSED, GOLD) */}
        <g transform="translate(354, 42)">
          <rect x="0" y="0" width="124" height="296" rx="14" fill="#141212" stroke="#988686" strokeOpacity="0.6" />
          <text x="62" y="24" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontFamily="monospace" fontWeight="bold">
            WAREHOUSE
          </text>

          {WAREHOUSE_LAYERS.map((layer) => (
            <g key={layer.label} transform={`translate(14, ${layer.y})`}>
              <rect width="96" height="54" rx="10" fill={layer.fill} stroke={layer.stroke} strokeWidth="1.3" />
              {!paused && (
                <motion.rect
                  x="6"
                  y="8"
                  width="84"
                  height="4"
                  rx="2"
                  fill={layer.stroke}
                  animate={{ y: [8, 42, 8], opacity: [0.2, 0.8, 0.2] }}
                  transition={{ duration: 2.6, delay: layer.delay, repeat: Infinity, ease: 'easeInOut' }}
                />
              )}
              <text x="48" y="33" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontFamily="monospace" fontWeight="bold">
                {layer.label}
              </text>
            </g>
          ))}
        </g>

        {/* Duto Warehouse -> Analytics */}
        <path d="M 478 190 L 502 190" stroke="#FFFFFF" strokeWidth="2" className="arch-dash-flow" />

        {/* BLOCO 4: MONITOR DE ANALYTICS (BARRAS + TENDÊNCIA) */}
        <g transform="translate(502, 74)">
          <rect x="0" y="0" width="120" height="232" rx="14" fill="#161414" stroke="#FFFFFF" strokeOpacity="0.7" />
          <text x="60" y="24" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontFamily="monospace" fontWeight="bold">
            ANALYTICS BI
          </text>

          {/* Gráfico de Barras animado */}
          <rect x="12" y="38" width="96" height="98" rx="8" fill="#0E0D0D" stroke="rgba(209,208,208,0.2)" />
          {BAR_HEIGHTS.map((bar, idx) => (
            <motion.rect
              key={bar.x}
              x={bar.x + 2}
              width="14"
              rx="3"
              fill={idx % 2 === 0 ? '#D1D0D0' : '#FFFFFF'}
              initial={{ height: bar.base, y: 126 - bar.base }}
              animate={
                paused
                  ? undefined
                  : {
                      height: [bar.base, bar.peak, bar.base],
                      y: [126 - bar.base, 126 - bar.peak, 126 - bar.base],
                    }
              }
              transition={{ duration: 2.4, delay: idx * 0.25, repeat: Infinity, ease: 'easeInOut' }}
            />
          ))}

          {/* Linha de tendência contínua */}
          <rect x="12" y="148" width="96" height="62" rx="8" fill="#0E0D0D" stroke="rgba(209,208,208,0.2)" />
          <path
            d="M 18 192 Q 36 164, 54 182 T 90 162 T 104 170"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="2"
            className="arch-dash-flow"
          />
          <text x="60" y="203" textAnchor="middle" fill="#988686" fontSize="8" fontFamily="monospace">
            LIVE_TREND
          </text>
        </g>
      </svg>
    </div>
  );
}
