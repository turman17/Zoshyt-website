'use client';

import { useEffect, useRef, useState } from 'react';

type Props = {
  src: string;
  poster: string;
  phone: { src: string; poster: string };
  width: number;
  height: number;
  label: string;
  play: string;
  pause: string;
};

const PHONE = '(max-width: 900px)';

/**
 * The silent film over its still picture. It loads after the page has; with reduced motion or data saving only
 * when asked for. Without JavaScript there is the picture and no button. Pause also stops the page's other
 * animations: home.css reads data-stopped.
 */
export default function Film({ src, poster, phone, width, height, label, play, pause }: Props) {
  const video = useRef<HTMLVideoElement>(null);
  const [state, setState] = useState<'loading' | 'playing' | 'paused'>('loading');
  const [stopped, setStopped] = useState(false);

  function start() {
    const v = video.current!;
    if (!v.src) v.src = matchMedia(PHONE).matches ? phone.src : src;
    // A browser may refuse to play by itself: the button then says Play
    v.play().catch(() => setState('paused'));
  }

  useEffect(() => {
    const { connection } = navigator as Navigator & { connection?: { saveData?: boolean } };
    if (connection?.saveData || matchMedia('(prefers-reduced-motion: reduce), (prefers-reduced-data: reduce)').matches) {
      setState('paused');
      return;
    }
    if (document.readyState === 'complete') return start();
    addEventListener('load', start, { once: true });
    return () => removeEventListener('load', start);
  }, []);

  function toggle() {
    const playing = state === 'playing';
    setStopped(playing);
    if (playing) video.current!.pause();
    else start();
  }

  return (
    <div className="film" data-stopped={stopped || undefined}>
      <div className="film-screen">
        <picture>
          <source media={PHONE} srcSet={phone.poster} />
          <img src={poster} alt={label} width={width} height={height} fetchPriority="high" />
        </picture>
        <video ref={video} width={width} height={height} aria-label={label} aria-hidden="true" muted loop playsInline preload="none" onPlay={() => setState('playing')} onPause={() => setState('paused')} />
      </div>
      {state !== 'loading' && (
        <button type="button" onClick={toggle} aria-label={state === 'playing' ? pause : play}>
          <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
            <path d={state === 'playing' ? 'M3 2h3.5v12H3zM9.5 2H13v12H9.5z' : 'M4 2l10 6-10 6z'} />
          </svg>
        </button>
      )}
    </div>
  );
}
