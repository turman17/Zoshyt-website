'use client';

import { useEffect, useRef } from 'react';

/** Lets its children follow the pointer a little: --x and --y go from -0.5 to 0.5 across the window. */
export default function PointerDrift({ children }: { children: React.ReactNode }) {
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!matchMedia('(hover: hover) and (min-width: 901px) and (prefers-reduced-motion: no-preference)').matches) return;
    const move = (e: PointerEvent) => {
      box.current!.style.setProperty('--x', (e.clientX / innerWidth - 0.5).toFixed(3));
      box.current!.style.setProperty('--y', (e.clientY / innerHeight - 0.5).toFixed(3));
    };
    addEventListener('pointermove', move, { passive: true });
    return () => removeEventListener('pointermove', move);
  }, []);
  return (
    <div ref={box} aria-hidden="true">
      {children}
    </div>
  );
}
