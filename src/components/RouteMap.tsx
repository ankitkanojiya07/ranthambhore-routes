/*
 * Sketch map of a tour's route across north India, in the same hand as the zone map.
 * Cities are placed by their real latitude and longitude; the lines between them are
 * illustrative, not the roads themselves.
 */

const cities: Record<string, { lon: number; lat: number; label?: "left" | "right" }> = {
  Delhi: { lon: 77.21, lat: 28.61 },
  Agra: { lon: 78.01, lat: 27.18 },
  Jaipur: { lon: 75.79, lat: 26.91, label: "left" },
  Ranthambore: { lon: 76.5, lat: 26.02 },
};

const W = 450;
const H = 430;
// One degree of longitude is about 0.89 of a degree of latitude at this latitude.
const x = (lon: number) => 100 + (lon - 75.79) * 0.89 * 132;
const y = (lat: number) => 52 + (28.61 - lat) * 132;
const n = (v: number) => v.toFixed(1);

function blob(cx: number, cy: number, r: number, seed: number) {
  const pts: string[] = [];
  for (let t = 0; t < 360; t += 8) {
    const rr = r * (1 + 0.12 * Math.sin(((3 * t + seed * 50) * Math.PI) / 180) + 0.07 * Math.sin(((5 * t + seed * 95) * Math.PI) / 180));
    pts.push(`${n(cx + rr * Math.cos((t * Math.PI) / 180))} ${n(cy + rr * Math.sin((t * Math.PI) / 180))}`);
  }
  return `M${pts.join("L")}Z`;
}
const contours = [1, 2, 3, 4, 5].map((k) => blob(x(76.5), y(26.02), 58 * k, k));

/** A gently bowed line between two cities; return legs bow the other way so they don't overlap. */
function leg(a: string, b: string, bow: number) {
  const [x1, y1, x2, y2] = [x(cities[a].lon), y(cities[a].lat), x(cities[b].lon), y(cities[b].lat)];
  const mx = (x1 + x2) / 2 - (y2 - y1) * bow;
  const my = (y1 + y2) / 2 + (x2 - x1) * bow;
  return `M${n(x1)} ${n(y1)}Q${n(mx)} ${n(my)} ${n(x2)} ${n(y2)}`;
}

export function RouteMap({ stops, train = false, className = "" }: { stops: string[]; train?: boolean; className?: string }) {
  const route = stops.filter((s, i) => s in cities && s !== stops[i - 1]);
  const order = [...new Set(route)];
  const seen = new Set<string>();
  const legs = route.slice(1).map((to, i) => {
    const from = route[i];
    const key = [from, to].sort().join("-");
    const back = seen.has(key);
    seen.add(key);
    return leg(from, to, back ? -0.16 : 0.16);
  });

  return (
    <figure className={className}>
      <svg viewBox={`0 0 ${W} ${H}`} className="block h-auto w-full" role="img" aria-label={`Route map: ${route.join(" to ")}`}>
        <g className="fill-none stroke-brand-ink/15" strokeWidth={1}>
          {contours.map((d) => (
            <path key={d} d={d} />
          ))}
        </g>
        <g className="fill-none stroke-brand-ink" strokeWidth={1.4} strokeLinecap="round" strokeDasharray={train ? "1 6" : "6 5"}>
          {legs.map((d, i) => (
            <path key={i} d={d} />
          ))}
        </g>
        {Object.entries(cities).map(([name, c]) => {
          const i = order.indexOf(name);
          const on = i >= 0;
          const park = name === "Ranthambore";
          const left = c.label === "left";
          return (
            <g key={name} transform={`translate(${n(x(c.lon))} ${n(y(c.lat))})`}>
              {on ? (
                <>
                  <circle r={park ? 15 : 12} className={park ? "fill-forest" : "fill-paper stroke-brand-ink"} strokeWidth={1.2} />
                  <text y={5.5} textAnchor="middle" fontSize={16} style={{ fontFamily: "var(--font-display)" }} className={park ? "fill-white" : "fill-ink"}>
                    {i + 1}
                  </text>
                </>
              ) : (
                <circle r={3.5} className="fill-brand" />
              )}
              <text
                x={left ? -20 : 20}
                y={on ? -8 : 4}
                textAnchor={left ? "end" : "start"}
                fontSize={on ? 21 : 15}
                style={{ fontFamily: "var(--font-display)" }}
                className={on ? "fill-ink" : "fill-muted"}
              >
                {name}
              </text>
              {on && park && (
                <text x={20} y={10} fontSize={8.5} letterSpacing={1.6} className="fill-brand-ink uppercase">
                  National Park
                </text>
              )}
            </g>
          );
        })}
        <g transform={`translate(${W - 30} 40)`}>
          <path d="M0 -16L5 5L0 1L-5 5Z" className="fill-brand-ink" />
          <text y={20} textAnchor="middle" fontSize={9} letterSpacing={2} className="fill-muted">
            N
          </text>
        </g>
      </svg>
      <figcaption className="mt-3 text-[0.68rem] tracking-[0.16em] text-muted uppercase">
        {train ? "By train · " : ""}Illustrative route · not to scale
      </figcaption>
    </figure>
  );
}
