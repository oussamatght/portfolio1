import data from "@/lib/contributions.json";

const PER_DOT = 20;
const fmt = (d: string) => new Date(`${d}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });

/** Weekly GitHub contributions as stacked dots. */
export function Commits() {
  const rows = Math.max(...data.weeks.map((w) => Math.ceil(w.count / PER_DOT)));
  const h = rows * 10 + 26;
  const months: { x: number; label: string }[] = [];
  let last = "";
  data.weeks.forEach((w, i) => {
    const m = w.week.slice(0, 7);
    if (m !== last && Number(w.week.slice(8)) <= 7) months.push({ x: i * 10, label: new Date(`${w.week}T00:00:00Z`).toLocaleDateString("en-GB", { month: "short", timeZone: "UTC" }) });
    last = m;
  });
  return (
    <figure className="commits">
      <figcaption>
        <strong>{data.total.toLocaleString("en-US")}</strong>
        <span>GitHub contributions<br />{fmt(data.from)} to {fmt(data.to)}</span>
      </figcaption>
      <svg viewBox={`0 0 ${data.weeks.length * 10} ${h}`} role="img" aria-label={`Weekly GitHub contributions, ${data.total} in total over one year, with the most active week at the end of the period.`}>
        {data.weeks.map((w, i) => {
          const n = Math.ceil(w.count / PER_DOT);
          return (
            <g key={w.week}>
              <title>{`Week of ${fmt(w.week)}: ${w.count}`}</title>
              <rect x={i * 10} y={0} width={10} height={rows * 10} fill="transparent" />
              {n === 0 && <rect className="zero" x={i * 10 + 2} y={(rows - 1) * 10 + 2} width={6} height={6} />}
              {Array.from({ length: n }, (_, k) => (
                <rect key={k} className={k === n - 1 ? "tip" : ""} x={i * 10 + 2} y={(rows - 1 - k) * 10 + 2} width={6} height={6} />
              ))}
            </g>
          );
        })}
        {months.map((m) => <text key={m.x} x={m.x + 2} y={h - 6}>{m.label}</text>)}
      </svg>
      <p>One column per week, one square per {PER_DOT} contributions, rounded up</p>
    </figure>
  );
}
