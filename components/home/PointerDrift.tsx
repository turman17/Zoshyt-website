'use client';

import { useEffect, useRef } from 'react';

/**
 * Lets its drawings follow the pointer a little: --x and --y go from -0.5 to 0.5 across the window.
 * Marks each one with data-seen while it is on the screen.
 */
export default function PointerDrift({ className, children }: { className?: string; children: React.ReactNode }) {
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const seen = new IntersectionObserver(
      (entries) => {
        for (const { target, isIntersecting, intersectionRatio } of entries) {
          if (!isIntersecting) target.removeAttribute('data-seen');
          else if (intersectionRatio >= 0.4) target.setAttribute('data-seen', '');
        }
      },
      { threshold: [0, 0.4] },
    );
    for (const drawing of box.current!.children) seen.observe(drawing);
    return () => seen.disconnect();
  }, []);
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
    <div ref={box} className={className} aria-hidden="true">
      {children}
    </div>
  );
}
