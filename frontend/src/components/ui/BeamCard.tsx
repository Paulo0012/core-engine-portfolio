import type { ReactNode } from 'react';
import GlowCard from './GlowCard';

interface BeamCardProps {
  children: ReactNode;
  variant?: 'ambient' | 'hover';
  active?: boolean;
  radius?: 'xl' | '2xl' | '3xl';
  className?: string;
}

const RADIUS_MAP = {
  xl: { outer: 'rounded-xl', inner: 'rounded-[11px]' },
  '2xl': { outer: 'rounded-2xl', inner: 'rounded-[14.5px]' },
  '3xl': { outer: 'rounded-3xl', inner: 'rounded-[22.5px]' },
} as const;

export default function BeamCard({
  children,
  variant = 'hover',
  active = false,
  radius = '2xl',
  className = '',
}: BeamCardProps) {
  const { outer, inner } = RADIUS_MAP[radius];
  const modeClass = variant === 'hover' ? 'card-gn-beam--hover' : '';
  const activeClass = active ? 'card-gn-beam--active' : '';

  return (
    <div className={`card-gn-beam ${modeClass} ${activeClass} ${outer} ${className}`}>
      <div className={`card-gn-beam-inner ${inner} overflow-hidden`}>
        <GlowCard className={`${inner} h-full`} glowColor="rgba(92, 78, 78, 0.16)">
          {children}
        </GlowCard>
      </div>
    </div>
  );
}
