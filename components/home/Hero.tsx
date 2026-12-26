import { getSite } from '@/app/content';
import type { Locale } from '@/app/i18n/locales';
import { BASE_PATH, FILM } from '@/app/site';
import { Inline } from '@/components/article/Markdown';
import Film from './Film';

export default function Hero({ locale }: { locale: Locale }) {
  const { hero, facts } = getSite(locale).home;
  return (
    <section>
      <h1>{hero.title}</h1>
      <p>{hero.text}</p>
      <p>
        <a href="#start">{hero.install}</a>
      </p>
      <Film src={BASE_PATH + FILM.src} poster={BASE_PATH + FILM.poster} width={FILM.width} height={FILM.height} label={hero.film} play={hero.play} pause={hero.pause} />
      <ul>
        {facts.map((fact) => (
          <li key={fact}>
            <Inline text={fact} locale={locale} />
          </li>
        ))}
      </ul>
    </section>
  );
}
