import type { ReactNode } from "react";

/* Flat drawings in the same language as the hero: papers, envelopes, messages,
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

const Paper = ({ x, y, turn, c = PALE }: At & { turn?: number; c?: string }) => (
  <Move x={x} y={y} turn={turn}>
    <Box x={0} y={0} w={54} h={68} c={c} />
    {[13, 25, 37, 49].map((ly, n) => <Box key={ly} x={9} y={ly} w={n === 3 ? 20 : 36} h={4} r={2} c={BLUE} />)}
  </Move>
);

/* ---------- Services ---------- */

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
    <path d="M221 193l42 38" stroke={INK} strokeWidth="16" strokeLinecap="round" />
    <circle cx="180" cy="156" r="56" fill={WHITE} stroke={INK} strokeWidth="9" />
    <Box x={146} y={128} w={68} h={58} r={9} c={CYAN} />
    <Box x={160} y={144} w={40} h={7} r={3.5} c={INK} />
    <Box x={160} y={161} w={25} h={7} r={3.5} c={INK} />
    </Move>
  </Art>
);

/* Everything that comes in, joined to one place */
export const ConnectArt = () => (
  <Art>
    <path d="M100 47h54a24 24 0 0 1 24 24v25a24 24 0 0 0 24 24h30M100 120h132M100 194h54a24 24 0 0 0 24-24v-26a24 24 0 0 1 24-24h30" fill="none" stroke={BLUE} strokeWidth="5" />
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
        <Tick x={330} y={y + 6} size={18} />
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
    <Move x={188} y={134} turn={-9}><Box x={0} y={0} w={102} h={46} r={6} c={CYAN} /><Box x={14} y={15} w={50} h={8} r={4} c={INK} /><Box x={14} y={28} w={32} h={6} r={3} c={INK} /></Move>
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
    {[46, 62, 58, 82, 98, 118].map((h, n) => <Box key={n} x={62 + n * 38} y={192 - h} w={26} h={h} r={4} c={n === 5 ? CYAN : BLUE} />)}
    <circle cx="308" cy="82" r="54" fill={WHITE} />
    <path d="M308 44a38 38 0 1 1-35 23" fill="none" stroke={TEAL} strokeWidth="10" strokeLinecap="round" />
    <path d="M261 78l8-24 20 15z" fill={TEAL} />
    <path d="M292 83l12 12 22-24" fill="none" stroke={INK} strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
  </Art>
);

/* ---------- Process ---------- */

const Person = ({ x, body, hair, skin, flip = false }: { x: number; body: string; hair: string; skin: string; flip?: boolean }) => (
  <g transform={`translate(${x} 0) scale(${flip ? -1 : 1} 1)`}>
    <path d="M-38 186v-34a38 38 0 0 1 76 0v34z" fill={body} />
    <path d="M14 142l42 28" stroke={body} strokeWidth="19" strokeLinecap="round" />
    <circle cx="60" cy="173" r="9" fill={skin} />
    <Box x={-9} y={98} w={18} h={26} r={8} c={skin} />
    <circle cx="0" cy="84" r="25" fill={skin} />
    <path d="M-26 86a26 26 0 0 1 49-13c-12 3-26 1-33-5-1 9-6 16-16 18z" fill={hair} />
  </g>
);

/* Two people at a table, talking it through */
export const TalkArt = () => (
  <Art>
    <Message x={128} y={16} />
    <g transform="translate(282 30) scale(-1 1)">
      <path d="M12 0h48a12 12 0 0 1 12 12v18a12 12 0 0 1-12 12H32L10 56l3-14h-1A12 12 0 0 1 0 30V12A12 12 0 0 1 12 0z" fill={CYAN} />
      <Box x={14} y={12} w={44} h={6} r={3} c={INK} />
      <Box x={30} y={24} w={28} h={6} r={3} c={INK} />
    </g>
    <Person x={92} body={BLUE} hair={INK} skin="#d9a27e" />
    <Person x={308} body={TEAL} hair="#5b3a2a" skin="#f0c6a6" flip />
    <Move x={174} y={156} turn={-5}><Box x={0} y={0} w={54} h={26} r={3} c={WHITE} /><Box x={8} y={8} w={36} h={4} r={2} c={BLUE} /><Box x={8} y={16} w={22} h={4} r={2} c={GREY} /></Move>
    <Box x={36} y={180} w={328} h={14} r={7} c={INK} />
    <Box x={84} y={194} w={10} h={38} r={0} c={INK} />
    <Box x={306} y={194} w={10} h={38} r={0} c={INK} />
  </Art>
);

/* One page: what to do first, and a fixed price */
export const PlanArt = () => (
  <Art>
    <Move x={118} y={14} turn={-3}>
      <Box x={0} y={0} w={164} h={212} r={8} c={WHITE} />
      <Box x={20} y={22} w={84} h={12} r={6} c={INK} />
      {[56, 92, 128].map((y, n) => (
        <g key={y}>
          <Tick x={20} y={y} size={22} c={n ? PALE : CYAN} mark={n ? BLUE : INK} />
          <Box x={54} y={y + 3} w={[86, 70, 78][n]} h={7} r={3.5} c={BLUE} />
          <Box x={54} y={y + 15} w={[54, 62, 40][n]} h={5} r={2.5} c={GREY} />
        </g>
      ))}
      <Box x={20} y={172} w={124} h={4} r={2} c={PALE} />
    </Move>
    <Move x={232} y={158} turn={8}>
      <path d="M16 0h76a8 8 0 0 1 8 8v36a8 8 0 0 1-8 8H16L-6 26z" fill={BLUE} />
      <circle cx="12" cy="26" r="5" fill={WHITE} />
      <text x="58" y="38" textAnchor="middle" fontSize="34" fontWeight="600" fill={WHITE}>€</text>
    </Move>
  </Art>
);

/* Loose papers going in, a working screen coming together */
export const AssembleArt = () => (
  <Art>
    <Paper x={24} y={26} turn={-14} c={WHITE} />
    <Envelope x={46} y={150} turn={12} />
    <path d="M118 120h38M142 104l17 16-17 16" fill="none" stroke={INK} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
    <Box x={184} y={30} w={188} h={180} r={12} c={WHITE} />
    <Box x={202} y={48} w={70} h={10} r={5} c={INK} />
    {[74, 108].map((y, n) => (
      <g key={y}>
        <Box x={202} y={y} w={152} h={26} r={5} c={PALE} />
        <Box x={211} y={y + 9} w={38} h={8} r={4} c={INK} />
        {[0, 1, 2].map((q) => <Box key={q} x={266 + q * 28} y={y + 9} w={22} h={8} r={4} c={q < 3 - n ? (n ? BLUE : CYAN) : MID} />)}
      </g>
    ))}
    <Box x={202} y={142} w={70} h={52} r={5} c={BLUE} />
    <rect x="285.5" y="143.5" width="67" height="49" rx="5" fill="none" stroke={BLUE} strokeWidth="3" strokeDasharray="6 6" />
    <Move x={302} y={126} turn={10}><Box x={0} y={0} w={70} h={52} r={5} c={CYAN} /></Move>
  </Art>
);

/* The numbers getting better, month after month */
export const ImproveArt = () => (
  <Art>
    <Box x={34} y={28} w={246} h={184} r={12} c={WHITE} />
    {[34, 52, 68, 92, 120].map((h, n) => <Box key={n} x={56 + n * 42} y={194 - h} w={28} h={h} r={4} c={n === 4 ? CYAN : BLUE} />)}
    <path d="M60 132l44-18 42-16 42-26 46-26" fill="none" stroke={INK} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M216 38l24 4-10 22z" fill={INK} stroke={INK} strokeWidth="4" strokeLinejoin="round" />
    <Move x={262} y={104} turn={5}>
      <Box x={0} y={0} w={106} h={102} r={10} c={MID} />
      <path d="M10 0h86a10 10 0 0 1 10 10v18H0V10A10 10 0 0 1 10 0z" fill={INK} />
      <Tick x={28} y={40} size={50} />
    </Move>
  </Art>
);
