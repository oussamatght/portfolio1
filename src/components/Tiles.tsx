const poly = (n: number, r: number, rot = 0) =>
  Array.from({ length: n }, (_, i) => {
    const a = (i / n) * Math.PI * 2 + rot;
    return `${(Math.cos(a) * r).toFixed(1)},${(Math.sin(a) * r).toFixed(1)}`;
  }).join(" ");

const H = Math.PI / 2;
const shapes = [
  <g key="a"><rect className="thin" x="-40" y="-40" width="80" height="80" /><g className="spin"><polygon className="tick" points={poly(4, 58)} /></g><rect className="dash" x="-21" y="-21" width="42" height="42" /></g>,
  <g key="b"><polygon className="tick" points="-50,-50 50,-50 -50,50 50,50" /><path className="thin" d="M-22-50 22 50M22-50-22 50" /><g className="spin slow"><path className="dash" d="M-44-24 44 24M44-24-44 24" /></g></g>,
  <g key="c"><polygon className="tick" points={poly(6, 58, H)} /><path className="thin" d="M0-58V58M-25-43V43M25-43V43" /><g className="spin slow"><polygon className="dash" points="-50,0 0,-26 50,0 0,26" /></g></g>,
  <g key="d"><polygon className="tick" points={poly(6, 58)} /><path className="thin" d="M-58 0 0-14 58 0" /><path className="dash" d="M-29-50 0 0 29-50M-29 50 0 0 29 50" /></g>,
  <g key="e"><g className="spin slow"><circle className="tick" r="56" /></g><ellipse className="thin" rx="40" ry="56" /><circle className="thin" r="40" /><circle className="dash" r="20" /></g>,
  <g key="f"><rect className="tick" x="-50" y="-50" width="100" height="100" /><rect className="thin" x="-33" y="-33" width="66" height="66" /><path className="dash" d="M-50-50 50 50M50-50-50 50" /><g className="spin"><rect className="thin" x="-16" y="-16" width="32" height="32" /></g></g>,
];
const labels = ["Web", "Real-time", "APIs", "Mobile", "Data", "AI"];

export function Tiles() {
  return (
    <ul className="tiles">
      {shapes.map((s, i) => (
        <li key={i}><svg viewBox="-75 -75 150 150" aria-hidden="true">{s}<rect x="-2" y="-2" width="4" height="4" fill="#8a8a8a" /></svg><span className="mono">{labels[i]}</span></li>
      ))}
    </ul>
  );
}
