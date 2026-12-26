'use client';

import { useRef, useState } from 'react';

type Labels = { copy: string; copied: string; copyFallback: string };

/** Copies the <code> of the [data-code] box it sits in; if the clipboard is closed, it selects the code instead. */
export default function CopyButton({ labels }: { labels: Labels }) {
  const button = useRef<HTMLButtonElement>(null);
  const [state, setState] = useState<keyof Labels>('copy');

  async function copy() {
    const code = button.current!.closest('[data-code]')!.querySelector('code')!;
    try {
      await navigator.clipboard.writeText(code.textContent!);
      setState('copied');
      setTimeout(() => setState('copy'), 1600);
    } catch {
      getSelection()?.selectAllChildren(code);
      setState('copyFallback');
    }
  }

  return (
    <button ref={button} type="button" onClick={copy}>
      <span aria-live="polite">{labels[state]}</span>
    </button>
  );
}
