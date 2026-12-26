import { getSite } from '@/app/content';
import { pagesOf } from '@/app/content/pages';
import type { Locale } from '@/app/i18n/locales';
import { FILM_URL, RELEASES_URL, REPO_URL } from '@/app/site';
import { LanguageLinks } from './LanguageSwitch';
import PageLink from './PageLink';

/** «Зошит» in Source Serif 4, as a drawing: the letters would cost every page a second font file. */
const WORD =
  'M221 16Q170 16 131 1Q93 -15 70 -45Q46 -75 40 -121Q45 -137 56 -145Q67 -152 80 -152Q101 -152 113 -137Q125 -122 133 -86L152 -8L107 -29Q137 -16 164 -12Q192 -7 213 -7Q265 -7 301 -27Q338 -48 356 -87Q375 -126 375 -180Q375 -224 361 -259Q346 -293 314 -312Q281 -332 226 -332H179V-357H218Q267 -357 299 -377Q330 -397 345 -432Q360 -466 360 -509Q360 -561 342 -594Q325 -628 293 -644Q262 -660 220 -660Q184 -660 153 -651Q123 -642 91 -623L96 -638L154 -658L91 -494H74L82 -652Q112 -665 150 -674Q187 -683 234 -683Q297 -683 345 -663Q392 -643 419 -605Q445 -567 445 -512Q445 -474 426 -439Q406 -403 368 -377Q330 -351 273 -342L276 -353Q341 -347 383 -323Q425 -300 445 -263Q465 -227 465 -183Q465 -125 437 -80Q408 -36 354 -10Q300 16 221 16ZM713 13Q654 13 606 -15Q558 -42 529 -95Q501 -148 501 -225Q501 -302 530 -356Q559 -409 607 -438Q655 -466 713 -466Q772 -466 820 -439Q868 -411 897 -359Q926 -306 926 -228Q926 -152 896 -98Q867 -44 819 -16Q771 13 713 13ZM713 -9Q751 -9 779 -34Q806 -58 821 -107Q835 -155 835 -228Q835 -301 821 -349Q806 -396 779 -420Q751 -444 713 -444Q675 -444 647 -420Q619 -395 605 -347Q590 -298 590 -225Q590 -153 605 -105Q619 -57 647 -33Q675 -9 713 -9ZM1014 0Q1016 -23 1017 -59Q1017 -95 1018 -135Q1018 -174 1018 -205V-249Q1018 -280 1018 -319Q1017 -358 1017 -394Q1016 -431 1014 -453H1105Q1104 -431 1103 -394Q1102 -358 1101 -319Q1101 -280 1101 -249V-205Q1101 -174 1101 -135Q1102 -95 1103 -59Q1104 -23 1105 0ZM1266 0Q1268 -23 1269 -59Q1269 -95 1270 -135Q1270 -174 1270 -205V-249Q1270 -280 1270 -319Q1269 -358 1269 -394Q1268 -431 1266 -453H1356Q1355 -431 1354 -394Q1353 -358 1352 -319Q1352 -280 1352 -249V-205Q1352 -174 1352 -135Q1353 -95 1354 -59Q1355 -23 1356 0ZM1516 0Q1519 -23 1520 -59Q1521 -95 1521 -135Q1521 -174 1521 -205V-249Q1521 -280 1521 -319Q1521 -358 1520 -394Q1519 -431 1516 -453H1608Q1607 -431 1606 -394Q1605 -358 1604 -319Q1604 -280 1604 -249V-205Q1604 -174 1604 -135Q1605 -95 1606 -59Q1607 -23 1608 0ZM949 -436V-453H1160V-436L1074 -423H1042ZM1211 -436V-453H1411V-436L1327 -423H1294ZM1462 -436V-453H1673V-436L1579 -423H1549ZM949 0V-17L1042 -30H1076V0ZM1545 0V-30H1579L1673 -17V0ZM1063 0V-23H1558V0ZM1688 0V-17L1781 -30H1815L1908 -17V0ZM1984 0V-17L2076 -30H2110L2204 -17V0ZM1753 0Q1755 -23 1756 -59Q1756 -95 1757 -135Q1757 -174 1757 -205V-249Q1757 -280 1757 -319Q1756 -358 1756 -394Q1755 -431 1753 -453H1840V0ZM1822 -57 1806 -94H1822L1946 -242L2070 -390L2079 -351H2070L1946 -204ZM2052 0V-453H2139Q2138 -431 2137 -394Q2136 -358 2135 -319Q2135 -280 2135 -249V-205Q2135 -174 2135 -135Q2136 -95 2137 -59Q2138 -23 2139 0ZM1688 -436V-453H1908V-436L1815 -423H1781ZM1984 -436V-453H2204V-436L2110 -423H2076ZM2207 -295 2219 -453H2617L2629 -295H2611L2551 -441L2584 -430H2252L2284 -441L2225 -295ZM2300 0V-17L2401 -30H2436L2536 -17V0ZM2373 0Q2375 -23 2375 -59Q2376 -95 2376 -135Q2377 -174 2377 -205V-249Q2377 -280 2376 -319Q2376 -358 2375 -394Q2375 -431 2373 -453H2464Q2462 -431 2461 -394Q2460 -358 2460 -319Q2459 -280 2459 -249V-205Q2459 -174 2460 -135Q2460 -95 2461 -59Q2462 -23 2464 0Z';

export default function SiteFooter({ locale, path }: { locale: Locale; path: string }) {
  const { footer, nav } = getSite(locale);
  const pages = (kind: 'docs' | 'guides') =>
    pagesOf(kind).map((p) => (
      <li key={p.path}>
        <PageLink locale={locale} path={p.path} current={path} />
      </li>
    ));
  const outside = [[footer.github, REPO_URL], [footer.releases, RELEASES_URL], [footer.film, FILM_URL]];
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="columns">
          <p>
            <b>{footer.word}</b> {footer.meaning}
          </p>
          <div>
            <h2>{footer.product}</h2>
            <ul>{pages('docs')}</ul>
          </div>
          <div>
            <h2>{footer.guides}</h2>
            <ul>
              {pages('guides')}
              <li>
                <PageLink locale={locale} path="articles/" current={path} />
              </li>
            </ul>
          </div>
          <div>
            <h2>{footer.project}</h2>
            <ul>
              {outside.map(([label, href]) => (
                <li key={href}>
                  <a href={href} rel="noopener">{label}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <svg className="word" viewBox="40 -684 2590 701" aria-hidden="true">
          <path d={WORD} />
        </svg>
        <nav className="languages" aria-label={nav.language}>
          <LanguageLinks locale={locale} path={path} />
        </nav>
      </div>
    </footer>
  );
}
