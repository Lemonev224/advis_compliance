import type { ReactNode } from "react";
import { delay } from "./styles";

/* Flat drawings for the services, in the same language as the hero: papers, envelopes, messages,
   calendars and finished screens, in the logo colours. All are decoration, so
   screen readers skip them. */

const BLUE = "#2f4ca8";
const TEAL = "#0397bd";
const CYAN = "#26ced1";
const INK = "#101830";
const PALE = "#dbe4f8";
const MID = "#b9c8f5";
const GREY = "#8f9bb8";
const WHITE = "#ffffff";

type At = { x: number; y: number };
type BoxProps = At & { w: number; h: number; r?: number; c: string };

const Box = ({ x, y, w, h, r = 4, c }: BoxProps) => <rect x={x} y={y} width={w} height={h} rx={r} fill={c} />;

const Art = ({ children }: { children: ReactNode }) => (
  <svg viewBox="0 0 400 240" aria-hidden className="block h-auto w-full">
    {children}
  </svg>
);

const Move = ({ x, y, turn = 0, children }: At & { turn?: number; children: ReactNode }) => (
  <g transform={`translate(${x} ${y}) rotate(${turn})`}>{children}</g>
);

const Tick = ({ x, y, size = 24, c = CYAN, mark = INK }: At & { size?: number; c?: string; mark?: string }) => (
  <g transform={`translate(${x} ${y}) scale(${size / 24})`}>
    <circle cx="12" cy="12" r="12" fill={c} />
    <path d="M6.5 12.5l3.8 3.8 7.4-8" fill="none" stroke={mark} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
  </g>
);

const Envelope = ({ x, y, turn }: At & { turn?: number }) => (
  <Move x={x} y={y} turn={turn}>
    <Box x={0} y={0} w={64} h={46} c={CYAN} />
    <path d="M7 8l25 20L57 8" fill="none" stroke={INK} strokeWidth="4" strokeLinejoin="round" />
  </Move>
);

const Message = ({ x, y, turn }: At & { turn?: number }) => (
  <Move x={x} y={y} turn={turn}>
    <path d="M12 0h40a12 12 0 0 1 12 12v20a12 12 0 0 1-12 12H32L10 58l3-14h-1A12 12 0 0 1 0 32V12A12 12 0 0 1 12 0z" fill={INK} />
    {[18, 32, 46].map((cx) => <circle key={cx} cx={cx} cy="22" r="4" fill={CYAN} />)}
  </Move>
);

const Calendar = ({ x, y, turn }: At & { turn?: number }) => (
  <Move x={x} y={y} turn={turn}>
    <Box x={0} y={0} w={62} h={58} r={6} c={PALE} />
    <path d="M6 0h50a6 6 0 0 1 6 6v10H0V6a6 6 0 0 1 6-6z" fill={INK} />
    {[0, 1, 2, 3, 4, 5].map((n) => (
      <Box key={n} x={9 + (n % 3) * 16} y={24 + (n > 2 ? 15 : 0)} w={11} h={10} r={1.5} c={n === 2 || n === 4 ? BLUE : MID} />
    ))}
  </Move>
);

/* A map of how work moves, with the slow step under the magnifying glass */
export const AuditArt = () => (
  <Art>
    <Move x={24} y={-8}>
    <path d="M94 66h52M206 66h52M176 92v40M146 158H94M206 158h52" stroke={GREY} strokeWidth="4" strokeDasharray="1 10" strokeLinecap="round" />
    {[[34, 40], [146, 40], [258, 40], [34, 132], [258, 132]].map(([x, y]) => (
      <g key={`${x}-${y}`}>
        <Box x={x} y={y} w={60} h={52} r={8} c={PALE} />
        <Box x={x + 12} y={y + 16} w={36} h={6} r={3} c={BLUE} />
        <Box x={x + 12} y={y + 29} w={22} h={6} r={3} c={GREY} />
      </g>
    ))}
    <g className="art-search">
    <path d="M221 193l42 38" stroke={INK} strokeWidth="16" strokeLinecap="round" />
    <circle cx="180" cy="156" r="56" fill={WHITE} stroke={INK} strokeWidth="9" />
    <Box x={146} y={128} w={68} h={58} r={9} c={CYAN} />
    <Box x={160} y={144} w={40} h={7} r={3.5} c={INK} />
    <Box x={160} y={161} w={25} h={7} r={3.5} c={INK} />
    </g>
    </Move>
  </Art>
);

/* Everything that comes in, joined to one place */
export const ConnectArt = () => (
  <Art>
    <path className="art-wire" pathLength={1} d="M100 47h54a24 24 0 0 1 24 24v25a24 24 0 0 0 24 24h30M100 120h132M100 194h54a24 24 0 0 0 24-24v-26a24 24 0 0 1 24-24h30" fill="none" stroke={BLUE} strokeWidth="5" />
    <Envelope x={34} y={24} />
    <Message x={34} y={94} />
    <Calendar x={35} y={166} />
    <circle cx="178" cy="120" r="15" fill={WHITE} stroke={BLUE} strokeWidth="5" />
    <Box x={232} y={34} w={142} h={172} r={12} c={BLUE} />
    <Box x={250} y={54} w={64} h={9} r={4.5} c={WHITE} />
    {[80, 118, 156].map((y, n) => (
      <g key={y}>
        <Box x={250} y={y} w={106} h={30} r={6} c={WHITE} />
        <Box x={260} y={y + 11} w={[46, 34, 52][n]} h={8} r={4} c={INK} />
        <g className="art-pop" style={delay(6 + n * 2)}><Tick x={330} y={y + 6} size={18} /></g>
      </g>
    ))}
  </Art>
);

/* A screen and a phone, with the last pieces going in */
export const BuildArt = () => (
  <Art>
    <Box x={28} y={34} w={250} h={176} r={12} c={PALE} />
    <path d="M40 34h226a12 12 0 0 1 12 12v18H28V46a12 12 0 0 1 12-12z" fill={INK} />
    {[46, 62, 78].map((cx, n) => <circle key={cx} cx={cx} cy="49" r="5" fill={[CYAN, WHITE, GREY][n]} />)}
    <Box x={46} y={82} w={98} h={110} r={6} c={WHITE} />
    {[98, 120, 142, 164].map((y, n) => <Box key={y} x={58} y={y} w={[70, 54, 64, 40][n]} h={9} r={4.5} c={n ? MID : BLUE} />)}
    <Box x={156} y={82} w={104} h={50} r={6} c={BLUE} />
    <rect x="157.5" y="145.5" width="101" height="45" rx="6" fill="none" stroke={BLUE} strokeWidth="3" strokeDasharray="7 7" />
    <g className="art-slot"><Move x={188} y={134} turn={-9}><Box x={0} y={0} w={102} h={46} r={6} c={CYAN} /><Box x={14} y={15} w={50} h={8} r={4} c={INK} /><Box x={14} y={28} w={32} h={6} r={3} c={INK} /></Move></g>
    <Box x={302} y={48} w={78} h={156} r={14} c={INK} />
    <Box x={308} y={54} w={66} h={144} r={9} c={WHITE} />
    <circle cx="341" cy="84" r="15" fill={CYAN} />
    {[110, 126, 142].map((y, n) => <Box key={y} x={318} y={y} w={[46, 46, 28][n]} h={8} r={4} c={PALE} />)}
    <Box x={318} y={166} w={46} h={20} r={5} c={BLUE} />
  </Art>
);

/* A finished screen being looked after */
export const SupportArt = () => (
  <Art>
    <Box x={40} y={30} w={270} h={180} r={12} c={PALE} />
    <Box x={60} y={50} w={82} h={10} r={5} c={INK} />
    {[46, 62, 58, 82, 98, 118].map((h, n) => <g key={n} className="art-bar" style={delay(n)}><Box x={62 + n * 38} y={192 - h} w={26} h={h} r={4} c={n === 5 ? CYAN : BLUE} /></g>)}
    <circle cx="308" cy="82" r="54" fill={WHITE} />
    <g className="art-turn">
    <path d="M308 44a38 38 0 1 1-35 23" fill="none" stroke={TEAL} strokeWidth="10" strokeLinecap="round" />
    <path d="M261 78l8-24 20 15z" fill={TEAL} />
    </g>
    <path d="M292 83l12 12 22-24" fill="none" stroke={INK} strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
  </Art>
);
