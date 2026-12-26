'use client';

import { useId, useRef, useState } from 'react';
import { useReady } from '@/components/site/useReady';

type Props = { label: string; tabs: { name: string; panel: React.ReactNode }[] };

/** Tabs with arrow keys. Until the scripts run there are no tabs: all panels show, each with its name. */
export default function Tabs({ label, tabs }: Props) {
  const ready = useReady();
  const id = useId();
  const list = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  function onKeyDown(e: React.KeyboardEvent) {
    const last = tabs.length - 1;
    const next = { ArrowRight: active === last ? 0 : active + 1, ArrowLeft: active === 0 ? last : active - 1, Home: 0, End: last }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    setActive(next);
    (list.current!.children[next] as HTMLElement).focus();
  }

  if (!ready) {
    return (
      <div className="tabs">
        {tabs.map(({ name, panel }) => (
          <div key={name}>
            <p className="tab-name">{name}</p>
            {panel}
          </div>
        ))}
      </div>
    );
  }
  return (
    <div className="tabs">
      <div ref={list} role="tablist" aria-label={label} onKeyDown={onKeyDown}>
        {tabs.map(({ name }, i) => (
          <button key={name} type="button" role="tab" id={`${id}t${i}`} aria-controls={`${id}p${i}`} aria-selected={i === active} tabIndex={i === active ? 0 : -1} onClick={() => setActive(i)}>
            {name}
          </button>
        ))}
      </div>
      {tabs.map(({ name, panel }, i) => (
        <div key={name} role="tabpanel" id={`${id}p${i}`} aria-labelledby={`${id}t${i}`} hidden={i !== active}>
          {panel}
        </div>
      ))}
    </div>
  );
}
