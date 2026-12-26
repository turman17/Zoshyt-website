import { marked, type Token, type Tokens } from 'marked';
import { Fragment } from 'react';
import { decodeEntities, getSite, type Article } from '@/app/content';
import { figureOf, imageSize } from '@/app/content/images';
import { localeHref, type Locale } from '@/app/i18n/locales';
import { BASE_PATH } from '@/app/site';
import CodeBox from '@/components/site/CodeBox';

/** Inline Markdown: **bold**, *italic*, `code`, [link](/docs/install/). */
export function Inline({ text, locale }: { text: string; locale: Locale }) {
  return <TokenList tokens={marked.Lexer.lexInline(text)} locale={locale} />;
}

/**
 * The text of a page: its `intro`, the direct answer before the first heading, or the `rest`.
 * Rendered at build time; the parser never reaches the browser.
 */
export default function Markdown({ article, locale, part }: { article: Article; locale: Locale; part: 'intro' | 'rest' }) {
  const first = article.tokens.findIndex((t) => t.type === 'heading');
  const end = first < 0 ? article.tokens.length : first;
  let heading = 0;
  // A picture before the second section can be in view at once, so it does not wait
  const second = article.tokens.findIndex((t, i) => i > first && t.type === 'heading');
  return (part === 'intro' ? article.tokens.slice(0, end) : article.tokens.slice(end)).map((token, i) =>
    token.type === 'heading' ? (
      <Heading key={i} token={token as Tokens.Heading} id={article.headings[heading++].id} locale={locale} />
    ) : figureOf(token) ? (
      <Figure key={i} image={figureOf(token)!} locale={locale} lazy={second >= 0 && article.tokens.indexOf(token) > second} />
    ) : (
      <Block key={i} token={token} locale={locale} />
    ),
  );
}

function Heading({ token, id, locale }: { token: Tokens.Heading; id: string; locale: Locale }) {
  const Tag = `h${token.depth}` as 'h2' | 'h3';
  return (
    <Tag id={id}>
      <a href={`#${id}`}>
        <TokenList tokens={token.tokens} locale={locale} />
      </a>
    </Tag>
  );
}

function Figure({ image, locale, lazy }: { image: Tokens.Image; locale: Locale; lazy: boolean }) {
  const { href, text, title } = image;
  if (!text.trim() || !title) throw new Error(`A picture needs a text and a caption (docs/content.md): ${image.raw}`);
  return (
    <figure>
      <div className="picture">
        <img src={`${BASE_PATH}${href}`} alt={decodeEntities(text)} {...imageSize(href)} loading={lazy ? 'lazy' : undefined} decoding="async" />
      </div>
      <figcaption>
        <Inline text={title} locale={locale} />
      </figcaption>
    </figure>
  );
}

function TokenList({ tokens, locale }: { tokens: Token[]; locale: Locale }) {
  return tokens.map((token, i) => <Block key={i} token={token} locale={locale} />);
}

function Block({ token: t, locale }: { token: Token; locale: Locale }) {
  const inner = 'tokens' in t && t.tokens ? <TokenList tokens={t.tokens} locale={locale} /> : null;
  switch (t.type) {
    case 'space':
      return null;
    case 'paragraph':
      return <p>{inner}</p>;
    case 'text':
    case 'escape':
      return inner ?? <Fragment>{decodeEntities(t.text)}</Fragment>;
    case 'strong':
      return <strong>{inner}</strong>;
    case 'em':
      return <em>{inner}</em>;
    case 'codespan':
      return <code>{decodeEntities(t.text)}</code>;
    case 'br':
      return <br />;
    case 'blockquote':
      return <blockquote>{inner}</blockquote>;
    case 'code':
      return <CodeBox locale={locale} code={t.text} lang={t.lang} />;
    case 'link':
      return t.href.startsWith('/') ? <a href={localeHref(locale, t.href)}>{inner}</a> : <a href={t.href} rel={t.href.startsWith('#') ? undefined : 'noopener'}>{inner}</a>;
    case 'list': {
      const List = t.ordered ? 'ol' : 'ul';
      return (
        <List>
          {(t as Tokens.List).items.map((item, i) => (
            <li key={i}>
              <TokenList tokens={item.tokens} locale={locale} />
            </li>
          ))}
        </List>
      );
    }
    case 'table':
      return <Table table={t as Tokens.Table} locale={locale} />;
    default:
      throw new Error(`Markdown "${t.type}" is not supported (docs/content.md): ${t.raw}`);
  }
}

/** The first column names the row, so its cells are row headings. */
function Table({ table, locale }: { table: Tokens.Table; locale: Locale }) {
  return (
    <div className="table" data-table="" tabIndex={0} role="region" aria-label={getSite(locale).common.table}>
      <table>
        <thead>
          <tr>
            {table.header.map((cell, i) =>
              cell.text ? (
                <th key={i} scope="col">
                  <TokenList tokens={cell.tokens} locale={locale} />
                </th>
              ) : (
                <td key={i} />
              ),
            )}
          </tr>
        </thead>
        <tbody>
          {table.rows.map((row, r) => (
            <tr key={r}>
              {row.map((cell, i) => {
                const content = <TokenList tokens={cell.tokens} locale={locale} />;
                return i === 0 ? <th key={i} scope="row">{content}</th> : <td key={i}>{content}</td>;
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
