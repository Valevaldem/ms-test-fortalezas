"use client";
import { C, DOMAINS, ARCHETYPE, LEADERSHIP, rankFromPct } from "@/lib/strengths";
import Radar from "./Radar";

// Muestra el resultado completo a partir de tPct + domPct (sirve para la persona y para gerencia).
export default function ProfileView({ nombre, tPct, domPct }) {
  const { ranked, mean } = rankFromPct(tPct);
  const domRank = Object.keys(DOMAINS).sort((a, b) => (domPct[b] || 0) - (domPct[a] || 0));
  const totalDom = Object.values(domPct).reduce((a, b) => a + b, 0) || 1;
  const domShare = {};
  Object.keys(DOMAINS).forEach((d) => (domShare[d] = Math.round(((domPct[d] || 0) / totalDom) * 100)));
  const arch = ARCHETYPE[domRank[0]];
  const second = domRank[1];
  const top5 = ranked.slice(0, 5);
  const bottom3 = ranked.slice(-3);
  const rolesSet = [...new Set(top5.flatMap((t) => t.roles))].slice(0, 5);

  return (
    <div>
      <div className="print-only" style={{ textAlign: "center", marginBottom: 10, color: C.gold, letterSpacing: ".25em", fontSize: 11, textTransform: "uppercase" }}>María Salinas · Perfil de fortalezas</div>

      <div style={{ textAlign: "center" }}>
        <div className="eyebrow">{nombre || "Perfil"}</div>
        <h1 className="serif" style={{ fontSize: 44, fontWeight: 500, margin: "12px 0 4px", color: C.ink }}>{arch.name}</h1>
        <p className="serif" style={{ color: C.goldSoft, fontStyle: "italic", fontSize: 16, margin: 0 }}>
          {arch.line} <span className="serif" style={{ color: C.dim, fontStyle: "normal", fontFamily: "Jost" }}>· con motor en {DOMAINS[second].name}</span>
        </p>
      </div>

      {/* Radar + dominios */}
      <div className="card" style={{ marginTop: 28 }}>
        <div className="eyebrow" style={{ marginBottom: 6 }}>Distribución por dominio</div>
        <Radar domPct={domPct} />
        <div style={{ marginTop: 10 }}>
          {domRank.map((d) => (
            <div key={d} style={{ display: "flex", alignItems: "center", gap: 12, padding: "8px 0", borderTop: `1px solid ${C.line}` }}>
              <span style={{ width: 10, height: 10, borderRadius: "50%", background: DOMAINS[d].color, flexShrink: 0 }} />
              <span style={{ width: 96, fontSize: 13.5 }}>{DOMAINS[d].name}</span>
              <div className="barTrack" style={{ flex: 1 }}><div style={{ width: `${domPct[d] || 0}%`, height: "100%", background: DOMAINS[d].color }} /></div>
              <span style={{ width: 40, textAlign: "right", fontSize: 13, color: C.dim }}>{domShare[d]}%</span>
            </div>
          ))}
        </div>
        <p style={{ color: C.faint, fontSize: 12, marginTop: 12, marginBottom: 0 }}>El % indica cómo se reparte la energía entre los cuatro dominios (suma 100%).</p>
      </div>

      {/* Ranking de talentos */}
      <div style={{ marginTop: 28 }}>
        <div className="eyebrow" style={{ marginBottom: 14 }}>Ranking de los 12 talentos</div>
        {ranked.map((t, i) => {
          const isTop = i < 5, isLow = i >= 9;
          return (
            <div key={t.id} style={{ display: "flex", alignItems: "center", gap: 11, padding: "9px 0", borderTop: `1px solid ${C.line}`, opacity: isLow ? 0.62 : 1 }}>
              <span style={{ width: 18, fontSize: 12, color: C.faint, textAlign: "right" }}>{i + 1}</span>
              <span style={{ width: 8, height: 8, borderRadius: "50%", background: DOMAINS[t.dom].color, flexShrink: 0 }} />
              <span style={{ width: 118, fontSize: 13.5, fontWeight: isTop ? 500 : 400 }}>{t.name}</span>
              <div className="barTrack" style={{ flex: 1 }}><div style={{ width: `${t.pct}%`, height: "100%", background: DOMAINS[t.dom].color }} /></div>
              <span style={{ width: 36, textAlign: "right", fontSize: 12.5, color: C.dim }}>{t.pct}%</span>
              <span style={{ width: 44, textAlign: "right", fontSize: 11, color: t.z >= 0 ? C.goldSoft : C.faint }}>{t.z >= 0 ? "+" : ""}{t.z.toFixed(1)}σ</span>
            </div>
          );
        })}
        <p style={{ color: C.faint, fontSize: 12, marginTop: 12 }}>
          La columna <b style={{ color: C.dim }}>σ</b> mide qué tan marcado es cada talento frente al promedio propio ({mean}%): arriba de <b style={{ color: C.dim }}>+1.0σ</b> es una fortaleza muy distintiva.
        </p>
      </div>

      {/* Top 5 */}
      <div style={{ marginTop: 30 }}>
        <div className="eyebrow" style={{ marginBottom: 14 }}>Las 5 fortalezas dominantes</div>
        {top5.map((t) => (
          <div className="card" key={t.id} style={{ marginBottom: 12, borderLeft: `3px solid ${DOMAINS[t.dom].color}` }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
              <h3 className="serif" style={{ fontSize: 22, margin: 0, fontWeight: 500 }}>{t.name}</h3>
              <span className="pill" style={{ background: DOMAINS[t.dom].color + "1F", color: DOMAINS[t.dom].color }}>{DOMAINS[t.dom].name}</span>
            </div>
            <p style={{ fontSize: 14.5, lineHeight: 1.55, margin: "10px 0 12px", color: C.ink }}>{t.desc}</p>
            <div style={{ fontSize: 13, color: C.dim, lineHeight: 1.5 }}>
              <p style={{ margin: "0 0 6px" }}><b style={{ color: C.goldSoft, fontWeight: 500 }}>En el trabajo · </b>{t.work}</p>
              <p style={{ margin: 0 }}><b style={{ color: DOMAINS.inf.color, fontWeight: 500 }}>Punto ciego · </b>{t.blind}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="card" style={{ marginTop: 18 }}>
        <div className="eyebrow" style={{ marginBottom: 10 }}>Estilo de liderazgo</div>
        <p style={{ fontSize: 14.5, lineHeight: 1.6, margin: 0, color: C.ink }}>{LEADERSHIP[domRank[0]]}</p>
      </div>

      <div className="card" style={{ marginTop: 14 }}>
        <div className="eyebrow" style={{ marginBottom: 12 }}>Roles donde rinde mejor</div>
        {rolesSet.map((rl, i) => (
          <div key={i} style={{ display: "flex", gap: 10, padding: "7px 0", borderTop: i ? `1px solid ${C.line}` : "none", fontSize: 14 }}>
            <span style={{ color: C.gold }}>◆</span><span>{rl}</span>
          </div>
        ))}
      </div>

      <div className="card" style={{ marginTop: 14 }}>
        <div className="eyebrow" style={{ marginBottom: 10 }}>Zona de menor activación</div>
        <p style={{ fontSize: 13.5, color: C.dim, lineHeight: 1.55, margin: "0 0 10px" }}>No son debilidades: son talentos que se usan menos. Conviene apoyarse en personas del equipo fuertes en estos para complementarse.</p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
          {bottom3.map((t) => <span key={t.id} className="pill" style={{ border: `1px solid ${C.line}`, color: C.dim }}>{t.name} · {t.pct}%</span>)}
        </div>
      </div>
    </div>
  );
}
