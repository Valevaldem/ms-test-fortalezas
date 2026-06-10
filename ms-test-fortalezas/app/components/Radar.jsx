"use client";
import { C, DOMAINS } from "@/lib/strengths";

export default function Radar({ domPct }) {
  const order = ["eje", "inf", "rel", "est"];
  const cx = 120, cy = 120, R = 88;
  const angle = (i) => (Math.PI / 2) * i - Math.PI / 2;
  const pt = (i, r) => [cx + Math.cos(angle(i)) * r, cy + Math.sin(angle(i)) * r];
  const poly = order.map((d, i) => pt(i, ((domPct[d] || 0) / 100) * R).join(",")).join(" ");
  const labels = [["Ejecución", 0], ["Influencia", 1], ["Relaciones", 2], ["Estrategia", 3]];
  return (
    <svg viewBox="0 0 240 240" style={{ width: "100%", maxWidth: 280, margin: "0 auto", display: "block" }}>
      {[0.25, 0.5, 0.75, 1].map((f, k) => (
        <polygon key={k} points={order.map((_, i) => pt(i, R * f).join(",")).join(" ")}
          fill="none" stroke={C.line} strokeWidth="1" />
      ))}
      {order.map((_, i) => { const [x, y] = pt(i, R); return <line key={i} x1={cx} y1={cy} x2={x} y2={y} stroke={C.line} strokeWidth="1" />; })}
      <polygon points={poly} fill={C.gold} fillOpacity="0.15" stroke={C.gold} strokeWidth="2" />
      {order.map((d, i) => { const [x, y] = pt(i, ((domPct[d] || 0) / 100) * R); return <circle key={d} cx={x} cy={y} r="4" fill={DOMAINS[d].color} />; })}
      {labels.map(([txt, i]) => {
        const [x, y] = pt(i, R + 22);
        return <text key={txt} x={x} y={y} fill={C.dim} fontSize="11" textAnchor="middle"
          dominantBaseline="middle" fontFamily="Jost, sans-serif">{txt}</text>;
      })}
    </svg>
  );
}
