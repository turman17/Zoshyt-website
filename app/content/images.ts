import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import type { Token, Tokens } from 'marked';
import { SITE_URL } from '../site.ts';
import type { Article } from './index.ts';

/** The picture of a paragraph that holds nothing else, which becomes a figure. */
export function figureOf(token: Token): Tokens.Image | null {
  if (token.type !== 'paragraph' || token.tokens?.length !== 1 || token.tokens[0].type !== 'image') return null;
  return token.tokens[0] as Tokens.Image;
}

/** Addresses of the pictures of a page, in order. */
export const imageUrls = ({ tokens }: Article): string[] => tokens.flatMap((t) => figureOf(t)?.href ?? []).map((src) => `${SITE_URL}${src.slice(1)}`);

/** Width and height on the page. Drawings (SVG) are as large as they say, WebP pictures are made for 2x screens. */
export function imageSize(src: string): { width: number; height: number } {
  const file = join(process.cwd(), 'public', src);
  if (!/^\/images\/.+\.(svg|webp)$/.test(src) || !existsSync(file)) throw new Error(`No picture public${src} (docs/content.md)`);
  const data = readFileSync(file);
  const [width, height] = src.endsWith('.svg') ? svgSize(data) : webpSize(data).map((n) => Math.round(n / 2));
  if (!width || !height) throw new Error(`No size in public${src}`);
  return { width, height };
}

const svgSize = (data: Buffer) => (/^<svg[^>]* width="(\d+)" height="(\d+)"/.exec(data.toString('utf8')) ?? []).slice(1).map(Number);

/** The three kinds of WebP file: lossy, lossless, and extended, e.g. with transparency. */
function webpSize(data: Buffer): number[] {
  const kind = data.toString('latin1', 12, 16);
  if (kind === 'VP8 ') return [data.readUInt16LE(26) & 0x3fff, data.readUInt16LE(28) & 0x3fff];
  if (kind === 'VP8L') return [(data.readUInt32LE(21) & 0x3fff) + 1, ((data.readUInt32LE(21) >> 14) & 0x3fff) + 1];
  if (kind === 'VP8X') return [data.readUIntLE(24, 3) + 1, data.readUIntLE(27, 3) + 1];
  return [];
}
