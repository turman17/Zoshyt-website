import type { ReactNode } from 'react';
import PointerDrift from './PointerDrift';
import { Line, at, drift } from './Sketches';

/** One drawing in its own box. It starts when it comes into view. */
function Sketch({ name, width, height, pixels, children }: { name: string; width: number; height: number; pixels: number; children: ReactNode }) {
  return (
    <svg className={`sketch-more ${name}`} viewBox={`0 0 ${width} ${height}`} width={width} height={height}>
      <g className="drift" style={drift(pixels)}>
        {children}
      </g>
    </svg>
  );
}

function Word({ x, y, delay, children }: { x: number; y: number; delay: number; children: string }) {
  return (
    <text className="pop" style={at(delay)} x={x} y={y}>
      {children}
    </text>
  );
}

const RINGS = [46, 68, 90, 112, 134, 156, 178].map((y) => `M119 ${y}C116 ${y - 14} 148 ${y - 14} 145 ${y}`).join('');

function Notebook() {
  return (
    <Sketch name="notebook" width={264} height={214} pixels={20}>
      <Line delay={0.3} d="M125 33C92 23 52 25 18 31C20 84 16 134 19 192C54 185 92 186 125 195" />
      <Line delay={0.9} d="M139 33C172 23 212 25 246 30C243 84 248 134 245 192C210 185 172 186 139 195" />
      <Line className="spiral" delay={1.7} d={RINGS} />
      <Line className="grey" delay={2.8} d="M36 62C58 58 82 64 104 61" />
      <Line className="grey" delay={3.5} d="M36 86C52 83 70 88 88 85" />
      <Line className="grey" delay={4.2} d="M36 110C60 107 82 112 105 109" />
      <Line className="grey" delay={4.9} d="M36 134C54 131 66 136 80 133" />
      <Line className="grey" delay={5.6} d="M36 158C58 155 80 160 102 157" />
      <Line className="grey" delay={6.3} d="M162 62C182 58 204 64 228 61M162 86C176 83 190 88 206 85" />
      <Line className="orange" delay={7.2} d="M163 160C174 154 178 130 190 136C202 142 206 116 228 110" />
    </Sketch>
  );
}

function Terminal() {
  return (
    <Sketch name="terminal" width={270} height={204} pixels={14}>
      <Line delay={0.6} d="M12 14C90 10 180 17 257 12C261 70 255 130 258 190C170 194 90 187 13 191C9 130 15 70 12 13" />
      <Line delay={1.5} d="M13 45C95 41 175 48 256 44" />
      {['red', 'blue', 'grey'].map((colour, i) => (
        <circle key={colour} className={`pop dot ${colour}`} style={at(2 + i * 0.12)} cx={32 + i * 17} cy="29" r="5" />
      ))}
      <Line className="orange" delay={2.7} d="M32 68L46 80L32 92" />
      <Word x={62} y={86} delay={3.3}>
        zoshyt
      </Word>
      <Line className="grey" delay={4.2} d="M33 114C80 110 130 117 176 113M33 134C66 131 98 136 132 133" />
      <Line className="orange" delay={5.4} d="M32 154L46 166L32 178" />
      <g className="pop" style={at(6)}>
        <path className="blink" d="M63 153L77 152L78 178L64 179Z" />
      </g>
    </Sketch>
  );
}

function Panes() {
  return (
    <Sketch name="panes" width={330} height={164} pixels={16}>
      <Line delay={0.4} d="M9 14C50 11 92 16 133 12C136 58 131 106 134 150C92 153 50 148 10 151C6 106 12 58 9 13" />
      <Word x={24} y={42} delay={1.1}>
        agent
      </Word>
      <Line className="grey" delay={1.6} d="M25 68C52 65 84 70 114 67M25 92C46 89 66 94 88 91M25 116C52 113 78 118 104 115" />
      <Line className="orange" delay={2.9} d="M146 84C156 79 170 79 182 83M171 71L183 83L170 94" />
      <Line delay={3.6} d="M197 13C238 16 280 11 321 14C318 58 323 106 320 151C280 148 238 153 198 150C201 106 195 58 197 12" />
      <Word x={212} y={42} delay={4.3}>
        notebook
      </Word>
      <Line delay={4.9} d="M216 64C214 88 218 112 215 132C246 135 274 130 305 133" />
      <Line className="blue" delay={5.6} d="M226 120C240 116 246 88 260 94C276 100 280 74 302 68" />
    </Sketch>
  );
}

function Curve() {
  return (
    <Sketch name="curve" width={290} height={164} pixels={24}>
      <Line delay={1.2} d="M22 12C20 58 24 106 21 148C108 152 196 146 280 150" />
      <Line className="blue" delay={2.2} d="M34 22C48 88 74 72 92 100C112 130 134 108 158 124C184 138 212 131 244 133" />
      <Line delay={4} d="M244 133C242 112 246 88 244 66" />
      <Line className="red" delay={4.6} d="M245 67C256 73 266 76 277 81C266 86 256 90 246 95" />
    </Sketch>
  );
}

function Sum() {
  return (
    <Sketch name="sum" width={220} height={150} pixels={26}>
      <Line delay={2} d="M100 42L98 23C72 26 46 20 21 24C37 42 53 58 66 76C51 94 36 111 19 129C49 126 76 132 102 128L106 108" />
      <Word x={122} y={83} delay={3.2}>
        error²
      </Word>
    </Sketch>
  );
}

const LAYERS = [
  [34, 88, 142],
  [18, 64, 112, 158],
  [60, 116],
].map((ys, i) => ys.map((y) => [24 + i * 88, y]));
const edges = (from: number[][], to: number[][]) => from.flatMap(([x, y]) => to.map(([x2, y2]) => `M${x} ${y}L${x2} ${y2}`)).join('');

function Net() {
  return (
    <Sketch name="net" width={224} height={176} pixels={18}>
      <Line className="grey thin" delay={2.6} d={edges(LAYERS[0], LAYERS[1])} />
      <Line className="grey thin" delay={3.6} d={edges(LAYERS[1], LAYERS[2])} />
      {LAYERS.map((layer, i) =>
        layer.map(([x, y], j) => <circle key={y} className={`pop node ${['red', 'blue', 'green'][i]}`} style={at(2 + i + j * 0.12)} cx={x} cy={y} r="11" />),
      )}
    </Sketch>
  );
}

function Coffee() {
  return (
    <Sketch name="coffee" width={214} height={204} pixels={22}>
      <Line delay={0.4} d="M38 92C80 88 124 96 164 91C164 130 156 164 134 175C114 180 90 180 70 175C46 164 39 130 38 91" />
      <Line delay={1.4} d="M164 106C198 97 199 150 154 146" />
      <Line delay={2} d="M18 188C70 197 136 197 188 187" />
      <Line className="red" delay={2.7} d="M42 119C84 124 122 116 161 120" />
      <Line className="grey" delay={3.5} d="M74 72C62 58 86 46 75 24" />
      <Line className="grey" delay={4} d="M102 70C90 54 114 40 102 14" />
      <Line className="grey" delay={4.5} d="M130 72C118 58 142 46 131 26" />
    </Sketch>
  );
}

function Fixed() {
  return (
    <Sketch name="fixed" width={210} height={96} pixels={14}>
      <Line delay={1.6} d="M12 14C36 11 60 16 84 12C87 36 82 60 85 84C60 87 36 82 13 85C10 60 15 36 12 13" />
      <Word x={102} y={42} delay={2.4}>
        pytest
      </Word>
      <Line className="grey" delay={2.8} d="M103 66C128 63 152 68 178 65" />
      <g className="wrong" style={at(3.4)}>
        <Line className="red thick" delay={3.4} d="M31 31L66 67M67 30L32 68" />
      </g>
      <Line className="green" delay={7.2} d="M28 50L44 67L71 31" />
    </Sketch>
  );
}

function Star() {
  return (
    <Sketch name="star-drawing" width={100} height={96} pixels={28}>
      <Line className="orange" delay={4.8} d="M50 9C54 18 58 27 62 35C71 36 81 37 90 38C83 45 76 51 69 58C71 67 73 77 75 86C67 81 58 76 50 71C42 76 34 81 25 87C27 77 29 67 31 58C24 51 17 45 10 39C19 37 29 36 38 35C42 27 46 18 50 9" />
    </Sketch>
  );
}

/** Beside the questions. */
export function QuestionSketches() {
  return (
    <PointerDrift className="faq-art">
      <Coffee />
      <Star />
      <Fixed />
    </PointerDrift>
  );
}

/** Around the last call to install. */
export function EndSketches() {
  return (
    <PointerDrift className="end-art">
      <Notebook />
      <Sum />
      <Terminal />
      <Net />
      <Panes />
      <Curve />
    </PointerDrift>
  );
}
