'use client';

import { useEffect, useState } from 'react';
import { BASE_PATH } from '@/app/site';

let latest: Promise<number | null | undefined> | undefined;
/** The number that the server renews each hour (deploy/stars.sh); undefined if there is no answer. One request for all links of a page. */
const ask = () =>
  (latest ??= fetch(`${BASE_PATH}/stars.json`)
    .then(async (res) => (res.ok ? (await res.json()).stars : undefined))
    .catch(() => undefined));

/** Begins with the number of the build, which is also what there is without JavaScript. */
export default function StarCount({ built, locale }: { built: number | null; locale: string }) {
  const [stars, setStars] = useState(built);
  useEffect(() => {
    void ask().then((now) => now !== undefined && setStars(now));
  }, []);
  return stars ? <span> {stars.toLocaleString(locale)}</span> : null;
}
