# 02 — GlowCard (Iluminação Radial Seguindo o Cursor)

Efeito de *spotlight* sutil que acompanha a posição exata do cursor dentro de cada card sem disparar re-renderizações React (usa `CSS custom properties` direto no `ref` do DOM).

---

## Como Funciona

1. `onMouseMove` calcula `x = e.clientX - rect.left` e `y = e.clientY - rect.top`.
2. Grava `--mouse-x` e `--mouse-y` no elemento container via `cardRef.current.style.setProperty(...)`.
3. Uma camada absoluta interna aplica `radial-gradient(600px circle at var(--mouse-x) var(--mouse-y), ${glowColor}, transparent 40%)` com `opacity-0 group-hover:opacity-100`.

---

## Onde Está Aplicado

- Componente: `frontend/src/components/ui/GlowCard.tsx`
- Usado em: `AboutSection`, `EducationSection`, `ExperienceSection`, `TechStackSection`, `SkillsSection`, `EngineeringPipeline` e `ProjectsSection`.

---

## Código de Referência

```tsx
import { ReactNode, MouseEvent, useRef } from 'react';

interface GlowCardProps {
  children: ReactNode;
  className?: string;
  glowColor?: string;
}

export default function GlowCard({
  children,
  className = '',
  glowColor = 'rgba(92, 78, 78, 0.16)',
}: GlowCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    cardRef.current.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
    cardRef.current.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
  };

  return (
    <div ref={cardRef} onMouseMove={handleMouseMove} className={`relative group overflow-hidden ${className}`}>
      <div
        className="pointer-events-none absolute -inset-px opacity-0 transition duration-300 group-hover:opacity-100 z-0"
        style={{
          background: `radial-gradient(600px circle at var(--mouse-x, 0) var(--mouse-y, 0), ${glowColor}, transparent 40%)`,
        }}
      />
      <div className="relative z-10 h-full w-full">{children}</div>
    </div>
  );
}
```
