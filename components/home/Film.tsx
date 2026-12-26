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
 * The silent film over its still picture, and the switch for all that moves by itself: home.css reads data-motion.
 * The film loads after the page has. With reduced motion, data saving or a browser that refuses to play, everything is
 * still until Play. Without JavaScript there is the picture and no button. `label` tells what happens in the film, for
 * screen readers.
 */
export default function Film({ src, poster, phone, width, height, label, play, pause }: Props) {
  const video = useRef<HTMLVideoElement>(null);
  // 'still': nothing has moved yet. 'paused': all stopped where it was
  const [motion, setMotion] = useState<'still' | 'playing' | 'paused'>();

  function start() {
    const v = video.current!;
    if (!v.src) v.src = matchMedia(PHONE).matches ? phone.src : src;
    return v.play();
  }

  useEffect(() => {
    const { connection } = navigator as Navigator & { connection?: { saveData?: boolean } };
    if (connection?.saveData || matchMedia('(prefers-reduced-motion: reduce), (prefers-reduced-data: reduce)').matches) {
      setMotion('still');
      return;
    }
    setMotion('playing');
    const autoplay = () => void start().catch(() => setMotion((now) => (now === 'playing' ? 'still' : now)));
    if (document.readyState === 'complete') return autoplay();
    addEventListener('load', autoplay, { once: true });
    return () => removeEventListener('load', autoplay);
  }, []);

  function toggle() {
    if (motion === 'playing') {
      video.current!.pause();
      setMotion('paused');
    } else {
      setMotion('playing');
      // If the film cannot play, the rest still moves and can be paused
      start().catch(() => {});
    }
  }

  return (
    <div className="film" data-motion={motion}>
      <div className="film-screen">
        <picture>
          <source media={PHONE} srcSet={phone.poster} />
          <img src={poster} alt="" width={width} height={height} fetchPriority="high" />
        </picture>
        <video ref={video} width={width} height={height} aria-label={label} aria-hidden="true" muted loop playsInline preload="none" onPlay={() => setMotion('playing')} onPause={() => setMotion('paused')} />
      </div>
      <p className="sr-only">{label}</p>
      {motion && (
        <button type="button" onClick={toggle} aria-label={motion === 'playing' ? pause : play}>
          <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
            <path d={motion === 'playing' ? 'M3 2h3.5v12H3zM9.5 2H13v12H9.5z' : 'M4 2l10 6-10 6z'} />
          </svg>
        </button>
      )}
    </div>
  );
}
