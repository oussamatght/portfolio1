// Small isometric drawing kit used for the cube illustrations.
type V = [number, number, number];
const C = Math.cos(Math.PI / 6);
const p = (x: number, y: number, z: number, s: number) => `${((x - y) * C * s).toFixed(1)},${(((x + y) / 2 - z) * s).toFixed(1)}`;

export function Cube({ at: [x, y, z], s, w = 1, d = 1, h = 1, className = "cube" }: { at: V; s: number; w?: number; d?: number; h?: number; className?: string }) {
  const P = (a: number, b: number, c: number) => p(x + a, y + b, z + c, s);
  return (
    <g className={className}>
      <polygon className="top" points={[P(0, 0, h), P(w, 0, h), P(w, d, h), P(0, d, h)].join(" ")} />
      <polygon className="left" points={[P(0, d, h), P(w, d, h), P(w, d, 0), P(0, d, 0)].join(" ")} />
      <polygon className="right" points={[P(w, 0, h), P(w, d, h), P(w, d, 0), P(w, 0, 0)].join(" ")} />
    </g>
  );
}

const order = (a: V, b: V) => a[0] + a[1] + a[2] - (b[0] + b[1] + b[2]);

const stacks: V[][] = [
  [[0, 0, 0], [1, 0, 0], [0, 1, 0], [1, 1, 0], [0, 0, 1], [0, 1, 1], [0, 0, 2]],
  [[0, 0, 0], [1, 0, 0], [0, 1, 0], [1, 1, 0], [0, 0, 1], [1, 0, 1], [0, 1, 1], [0, 0, 2]],
  [[0, 0, 0], [0, 1, 0], [0, 2, 0], [0, 0, 1], [0, 1, 1], [0, 0, 2]],
];

export function CubeStack({ variant }: { variant: number }) {
  const cx = variant === 2 ? -26 : 0;
  return (
    <svg className="cubestack" viewBox={`${-70 + cx} -100 140 166`} aria-hidden="true">
      {[...stacks[variant]].sort(order).map((c, i) => <Cube key={i} at={c} s={30} />)}
    </svg>
  );
}

// Scene behind each expertise card.
const scenes: { hot: V[]; line: V[] }[] = [
  { hot: [[0, 0, 0], [0, 0, 1], [3, -2, 0], [-2, 3, 0]], line: [[1.5, 0, 0], [2.5, 0, 0], [0, 1.5, 0], [0, 2.5, 0], [3, 2, 0], [2, 3, 0], [-3, -1, 0], [-1, -3, 0]] },
  { hot: [[-1, 1, 0], [-1, 1, 1], [-1, 1, 2], [2, -1, 0], [2, -1, 1]], line: [[0, 0, 0], [1, 0, 0], [3, 2, 0], [1, 3, 0], [-3, -1, 0], [-1, -3, 0], [4, 0, 0]] },
  { hot: [[0, 0, 0], [3, 0, 0], [0, 3, 0], [3, 3, 0]], line: [[1, 0, 0], [2, 0, 0], [0, 1, 0], [0, 2, 0], [3, 1, 0], [3, 2, 0], [1, 3, 0], [2, 3, 0], [-2, -2, 0]] },
];

export function IsoScene({ variant }: { variant: number }) {
  const { hot, line } = scenes[variant];
  const s = 44;
  const n = 14;
  const all = [...hot.map((at) => ({ at, hot: true })), ...line.map((at) => ({ at, hot: false }))].sort((a, b) => order(a.at, b.at));
  return (
    <svg className="isoscene" viewBox="-300 -210 600 460" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id={`hot${variant}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ff5843" /><stop offset=".55" stopColor="#3a1c18" /><stop offset="1" stopColor="#ff5843" stopOpacity=".7" />
        </linearGradient>
      </defs>
      <g className="floor">
        {Array.from({ length: n * 2 + 1 }, (_, i) => i - n).map((i) => (
          <g key={i}>
            <polyline points={`${p(i, -n, 0, s)} ${p(i, n, 0, s)}`} />
            <polyline points={`${p(-n, i, 0, s)} ${p(n, i, 0, s)}`} />
          </g>
        ))}
      </g>
      {all.map((c, i) => (
        <g key={i} style={c.hot ? ({ "--hot": `url(#hot${variant})`, animationDelay: `${(c.at[0] - c.at[1]) * 0.25}s` } as React.CSSProperties) : undefined} className={c.hot ? "bob" : undefined}>
          <Cube at={c.at} s={s} className={c.hot ? "cube hot" : "cube dotted"} />
        </g>
      ))}
    </svg>
  );
}

// One slab per job; the open one lifts and lights up.
export function Slabs({ count, active }: { count: number; active: number }) {
  return (
    <svg className="slabs" viewBox="-190 -290 380 500" aria-hidden="true">
      {Array.from({ length: count }, (_, i) => count - 1 - i).map((i) => {
        const level = count - 1 - i;
        const lift = i < active ? 0.7 : 0;
        return (
          <g key={i} className={i === active ? "slab on" : "slab"} style={{ transform: `translateY(${-(level * 62) - lift * 62}px)` }}>
            <Cube at={[-1.5, -1.5, 0]} w={3} d={3} h={0.42} s={64} />
            <Cube at={[-0.6, -0.6, 0.42]} w={1.2} d={1.2} h={0.02} s={64} className="cube core" />
          </g>
        );
      })}
    </svg>
  );
}
