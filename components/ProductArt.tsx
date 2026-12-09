import type { ReactNode } from 'react';
import type { ArtKind } from '@/lib/types';

// Flat illustrations used until real product photos are added.
const SHAPES: Record<ArtKind, (a: string, b: string) => ReactNode> = {
  bag: (a, b) => (<><path d="M30 42h40l6 44H24z" fill={a} /><path d="M38 42c0-14 24-14 24 0" fill="none" stroke={b} strokeWidth={5} /><rect x={44} y={54} width={12} height={7} rx={2} fill={b} /></>),
  cross: (a, b) => (<><path d="M20 20L50 52M80 20L50 52" stroke={b} strokeWidth={3} /><rect x={28} y={48} width={44} height={34} rx={8} fill={a} /><path d="M28 60h44" stroke={b} strokeWidth={3} /></>),
  shoe: (a, b) => (<><path d="M14 66c0-10 6-22 14-24l14 10c10 6 24 6 34 10 8 3 12 8 12 14H14z" fill={a} /><path d="M14 76h74v6H14z" fill={b} /><path d="M40 52l6-6M48 56l6-6M56 59l6-6" stroke={b} strokeWidth={3} /></>),
  heel: (a, b) => (<><path d="M18 70c10-2 20-20 30-24 8-3 14 4 20 12l12 14H52c-6-8-12-6-16 0H18z" fill={a} /><path d="M70 72l4 16h4l-2-16z" fill={b} /></>),
  jeans: (a, b) => (<><path d="M30 16h40l6 72H56l-6-46-6 46H24z" fill={a} /><path d="M30 24h40" stroke={b} strokeWidth={3} /><path d="M50 24v14" stroke={b} strokeWidth={2} /></>),
  dress: (a, b) => (<><path d="M40 14h20l-2 18 18 56H24l18-56z" fill={a} /><path d="M42 32h16" stroke={b} strokeWidth={4} /></>),
  shirt: (a, b) => (<><path d="M36 16l14 8 14-8 20 14-8 14-8-4v48H30V40l-8 4-8-14z" fill={a} /><path d="M50 24v62" stroke={b} strokeWidth={2} strokeDasharray="2 6" /></>),
  jacket: (a, b) => (<><path d="M34 14l16 10 16-10 20 16-6 58H20l-6-58z" fill={a} /><path d="M50 24v64M36 50h8M56 50h8" stroke={b} strokeWidth={3} /></>),
  sack: (a, b) => (<><path d="M28 22h44l6 66H22z" fill={a} /><path d="M28 22l4-8h36l4 8" fill={b} /><rect x={34} y={44} width={32} height={20} rx={3} fill="#fff" opacity={0.85} /></>),
  bottle: (a, b) => (<><path d="M42 12h16v12l8 10v54H34V34l8-10z" fill={a} /><rect x={42} y={8} width={16} height={8} fill={b} /><rect x={36} y={50} width={28} height={18} fill="#fff" opacity={0.8} /></>),
  tin: (a, b) => (<><rect x={30} y={26} width={40} height={58} rx={6} fill={a} /><ellipse cx={50} cy={26} rx={20} ry={6} fill={b} /><rect x={30} y={46} width={40} height={18} fill="#fff" opacity={0.8} /></>),
  pack: (a, b) => (<><rect x={22} y={30} width={56} height={50} rx={6} fill={a} /><path d="M22 44h56" stroke={b} strokeWidth={6} /><circle cx={50} cy={62} r={9} fill="#fff" opacity={0.85} /></>),
  eggs: (a, b) => (<><rect x={16} y={54} width={68} height={26} rx={6} fill={b} />{[26, 42, 58, 74].map((x) => <ellipse key={x} cx={x} cy={52} rx={7} ry={9} fill={a} />)}</>),
  water: (a, b) => (<>{[28, 44, 60].map((x) => <rect key={x} x={x} y={24} width={14} height={58} rx={5} fill={a} />)}<rect x={22} y={56} width={58} height={14} fill={b} opacity={0.7} /></>),
};

export function Shape({ k, a, b }: { k: ArtKind; a: string; b: string }) {
  return <>{SHAPES[k](a, b)}</>;
}

export default function ProductArt({ k, a, b, bg, children }: { k: ArtKind; a: string; b: string; bg: string; children?: ReactNode }) {
  return (
    <div className="art" style={{ background: bg }}>
      <svg viewBox="0 0 100 100" aria-hidden="true"><Shape k={k} a={a} b={b} /></svg>
      {children}
    </div>
  );
}
