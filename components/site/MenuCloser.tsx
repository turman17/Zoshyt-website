'use client';

import { useEffect } from 'react';

/** Closes the open menus (details[data-menu]) on Escape, a click outside or a click on one of their links. Without it they still open and close. */
export default function MenuCloser() {
  useEffect(() => {
    const open = () => document.querySelectorAll<HTMLDetailsElement>('details[data-menu][open]');
    const onClick = (e: MouseEvent) => {
      const target = e.target as Element;
      open().forEach((menu) => (!menu.contains(target) || target.closest('a')) && (menu.open = false));
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      open().forEach((menu) => {
        const inside = menu.contains(document.activeElement);
        menu.open = false;
        if (inside) menu.querySelector('summary')?.focus();
      });
    };
    document.addEventListener('click', onClick);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('click', onClick);
      document.removeEventListener('keydown', onKey);
    };
  }, []);
  return null;
}
