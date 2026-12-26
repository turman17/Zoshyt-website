import type { CSSProperties } from 'react';
import PointerDrift from './PointerDrift';

/** Seconds until a line or a dot appears, in a loop of 17 s. */
export const at = (delay: number) => ({ '--d': `${delay.toFixed(2)}s` }) as CSSProperties;
/** How many pixels a drawing moves with the pointer. */
export const drift = (pixels: number) => ({ '--k': `${pixels}px` }) as CSSProperties;

const HOT = [[119, 138], [168, 177], [150, 155], [79, 96], [76, 96], [80, 111], [134, 127], [89, 113], [164, 146], [157, 158], [216, 214], [199, 193], [92, 118], [116, 115], [97, 108]];
const ICED = [[166, 143], [152, 164], [79, 222], [172, 136], [117, 177], [138, 169], [189, 112], [107, 186], [149, 141], [179, 134], [217, 107], [133, 158], [93, 201], [76, 210], [185, 120]];
/** The boxes of the diagram. Their words belong to the drawing and are the same in all languages. */
const BOXES = [
  { word: 'Read', y: 60, delay: 1 },
  { word: 'Try', y: 150, delay: 2.3 },
  { word: 'Test', y: 240, delay: 3.6 },
];

export function Line({ d, delay, className = '' }: { d: string; delay: number; className?: string }) {
  return <path pathLength="1" className={`draw ${className}`.trim()} style={at(delay)} d={d} />;
}

function Dots({ points, from, className }: { points: number[][]; from: number; className: string }) {
  return points.map(([cx, cy], i) => <circle key={i} className={`pop ${className}`} style={at(from + i * 0.09)} cx={cx} cy={cy} r="4.5" />);
}

/** Pencil drawings beside the title that draw themselves: a plot, a checked list, a diagram and bars. */
export default function Sketches() {
  return (
    <PointerDrift>
      <svg className="sketch sketch-left" viewBox="0 0 300 490">
        <g className="drift" style={drift(14)}>
          <Line delay={0.3} d="M52 60C50 120 54 190 51 246C120 250 190 244 262 247" />
          <Dots points={HOT} from={1.1} className="hot" />
          <Dots points={ICED} from={1.6} className="iced" />
          <Line className="red" delay={2.3} d="M64 92C130 130 190 170 252 214" />
          <Line className="blue" delay={2.8} d="M64 226C130 178 190 140 252 96" />
        </g>
        <g className="drift" style={drift(26)}>
          <g transform="translate(0 -72)">
            <Line delay={5.2} d="M66 420C64 392 96 384 96 384M66 420C62 470 74 520 58 548" />
            <Line className="grey" delay={5.7} d="M118 398C160 394 200 400 236 396M118 430C150 427 180 432 212 429M118 462C164 458 190 464 246 460" />
            <Line className="green" delay={6.6} d="M96 512L112 530L146 488" />
            <Line className="grey" delay={7} d="M170 512C196 509 220 514 244 511" />
          </g>
        </g>
      </svg>
      <svg className="sketch sketch-right" viewBox="0 0 300 490">
        <g className="drift" style={drift(20)}>
          {BOXES.map(({ word, y, delay }, i) => (
            <g key={word} transform={`translate(0 ${y})`}>
              <Line delay={delay} d="M83 1C136 -2 178 2 220 0C222 23 219 37 220 46C164 48 122 44 80 46C78 28 81 14 80 0" />
              <text className="pop" style={at(delay + 0.6)} x="150" y="28">
                {word}
              </text>
              {i < 2 && <Line delay={delay + 0.9} d="M150 50C148 64 152 74 150 84M143 75L150 84L158 76" />}
            </g>
          ))}
          <Line className="orange" delay={4.6} d="M224 262C282 250 284 180 230 172M242 162L229 172L243 182" />
        </g>
        <g className="drift" style={drift(12)}>
          <g transform="translate(0 -72)">
            <Line delay={6} d="M66 402C64 430 68 470 66 520C120 523 180 517 240 520" />
            <Line className="spiral" delay={6.6} d="M88 518L89 480L112 479L112 518M130 518L130 446L154 447L153 518M172 518L171 418L196 419L196 518" />
          </g>
        </g>
      </svg>
    </PointerDrift>
  );
}
