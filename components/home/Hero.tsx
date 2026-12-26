import { getSite } from '@/app/content';
import type { Locale } from '@/app/i18n/locales';
import { BASE_PATH, FILM } from '@/app/site';
import { Inline } from '@/components/article/Markdown';
import Film from './Film';
import Sketches from './Sketches';

export default function Hero({ locale }: { locale: Locale }) {
  const { hero, facts } = getSite(locale).home;
  return (
    <section className="hero cream">
      <div className="hero-paper" aria-hidden="true" />
      <Sketches />
      <div className="hero-text">
        <h1>{hero.title}</h1>
        <p>{hero.text}</p>
        <a className="btn btn-ink" href="#start">{hero.install}</a>
      </div>
      <Film
        src={BASE_PATH + FILM.src}
        poster={BASE_PATH + FILM.poster}
        phone={{ src: BASE_PATH + FILM.phone.src, poster: BASE_PATH + FILM.phone.poster }}
        width={FILM.width}
        height={FILM.height}
        label={hero.film}
        play={hero.play}
        pause={hero.pause}
      />
      <ul className="facts wrap">
        {facts.map((fact) => (
          <li key={fact}>
            <Inline text={fact} locale={locale} />
          </li>
        ))}
      </ul>
    </section>
  );
}
