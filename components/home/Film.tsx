'use client';

import { useRef, useState } from 'react';

type Props = { src: string; poster: string; width: number; height: number; label: string; play: string; pause: string };

/** The silent film with a pause button. */
export default function Film({ label, play, pause, ...video }: Props) {
  const ref = useRef<HTMLVideoElement>(null);
  const [paused, setPaused] = useState(true);
  return (
    <div>
      <video ref={ref} {...video} aria-label={label} muted loop playsInline preload="none" onPlay={() => setPaused(false)} onPause={() => setPaused(true)} />
      <button type="button" onClick={() => (paused ? ref.current!.play() : ref.current!.pause())}>
        {paused ? play : pause}
      </button>
    </div>
  );
}
