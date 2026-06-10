"use client";
import { useState } from "react";
import { C, DOMAINS, ARCHETYPE, TALENTS } from "@/lib/strengths";
import Radar from "./Radar";
import ProfileView from "./ProfileView";

export default function AdminDashboard({ onBack }) {
  const [pin, setPin] = useState("");
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");
  const [data, setData] = useState(null); // array de resultados (ya autenticado)
  const [selected, setSelected] = useState(null);

  const enter = async () => {
    setLoading(true); setErr("");
    try {
      const res = await fetch("/api/results", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ pin }),
      });
      if (res.status === 401) { setErr("PIN incorrecto."); setLoading(false); return; }
      if (!res.ok) { setErr("No se pudieron cargar los resultados."); setLoading(false); return; }
      const json = await res.json();
      setData(json.results || []);
    } catch {
      setErr("Error de conexión. Intenta de nuevo.");
    }
    setLoading(false);
  };

  // Gate de PIN
  if (!data) {
    return (
      <div className="wrap" style={{ maxWidth: 420 }}>
        <div className="eyebrow">Acceso gerencia</div>
        <h1 className="serif" style={{ fontSize: 34, fontWeight: 500, margin: "10px 0 18px" }}>Resultados del equipo</h1>
        <p style={{ color: C.dim, fontSize: 14, lineHeight: 1.5, marginBottom: 18 }}>Ingresa el PIN de gerencia para ver los resúmenes y el perfil de cada persona.</p>
        <input className="input" type="password" inputMode="numeric" value={pin} autoFocus
          onChange={(e) => { setPin(e.target.value); setErr(""); }}
          onKeyDown={(e) => e.key === "Enter" && enter()}
          placeholder="PIN de gerencia" style={{ textAlign: "center", marginBottom: 10 }} />
        <button className="btn btn-gold" style={{ width: "100%" }} disabled={loading || !pin} onClick={enter}>
          {loading ? "Verificando…" : "Entrar"}
        </button>
        {err && <div style={{ color: DOMAINS.inf.color, fontSize: 13, textAlign: "center", marginTop: 10 }}>{err}</div>}
        <div style={{ textAlign: "center", marginTop: 18 }}>
          <button className="tab" onClick={onBack}>← Volver</button>
        </div>
      </div>
    );
  }

  // Quedarse con el resultado más reciente por nombre (la API ordena desc)
  const latest = [];
  const seen = new Set();
  for (const r of data) { if (!seen.has(r.nombre)) { seen.add(r.nombre); latest.push(r); } }
  const n = latest.length;

  // Detalle individual
  if (selected) {
    return (
      <div className="wrap">
        <div className="no-print" style={{ display: "flex", justifyContent: "space-between", marginBottom: 18, gap: 10 }}>
          <button className="btn btn-ghost" onClick={() => setSelected(null)}>← Equipo</button>
          <button className="btn btn-gold" onClick={() => window.print()}>Guardar como PDF</button>
        </div>
        <ProfileView nombre={selected.nombre} tPct={selected.t_pct} domPct={selected.dom_pct} />
      </div>
    );
  }

  // Resumen del equipo
  const teamDom = {};
  Object.keys(DOMAINS).forEach((d) => (teamDom[d] = n ? Math.round(latest.reduce((s, m) => s + (m.dom_pct?.[d] || 0), 0) / n) : 0));
  const cover = TALENTS.map((t) => {
    const max = n ? Math.max(...latest.map((m) => m.t_pct?.[t.id] || 0)) : 0;
    const champ = latest.find((m) => (m.t_pct?.[t.id] || 0) === max);
    return { ...t, max, champ: champ ? champ.nombre : "—" };
  });
  const gaps = [...cover].sort((a, b) => a.max - b.max).slice(0, 3);
  const strongs = [...cover].sort((a, b) => b.max - a.max).slice(0, 3);

  return (
    <div className="wrap">
      <div className="no-print" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 4 }}>
        <div className="eyebrow">Gerencia · {n} {n === 1 ? "perfil" : "perfiles"}</div>
        <button className="tab" onClick={onBack}>Salir</button>
      </div>
      <h1 className="serif" style={{ fontSize: 40, fontWeight: 500, margin: "8px 0 22px" }}>Mapa del equipo</h1>

      {n === 0 ? (
        <div className="card"><p style={{ color: C.dim, margin: 0 }}>Aún no hay resultados. Cuando alguien complete el test, aparecerá aquí.</p></div>
      ) : (
        <>
          <div className="card">
            <div className="eyebrow" style={{ marginBottom: 8 }}>Perfil colectivo</div>
            <Radar domPct={teamDom} />
            <p style={{ color: C.faint, fontSize: 12, marginTop: 6, marginBottom: 0 }}>Promedio de los dominios de todo el equipo.</p>
          </div>

          <div className="card" style={{ marginTop: 14 }}>
            <div className="eyebrow" style={{ marginBottom: 12 }}>Cobertura por talento — quién destaca</div>
            {cover.map((t, i) => (
              <div key={t.id} style={{ display: "flex", alignItems: "center", gap: 10, padding: "7px 0", borderTop: i ? `1px solid ${C.line}` : "none" }}>
                <span style={{ width: 7, height: 7, borderRadius: "50%", background: DOMAINS[t.dom].color, flexShrink: 0 }} />
                <span style={{ width: 120, fontSize: 13 }}>{t.name}</span>
                <div className="barTrack" style={{ flex: 1 }}><div style={{ width: `${t.max}%`, height: "100%", background: DOMAINS[t.dom].color }} /></div>
                <span style={{ width: 90, textAlign: "right", fontSize: 12, color: C.goldSoft }}>{t.champ}</span>
              </div>
            ))}
          </div>

          <div style={{ display: "flex", gap: 12, marginTop: 14, flexWrap: "wrap" }}>
            <div className="card" style={{ flex: "1 1 220px" }}>
              <div className="eyebrow" style={{ marginBottom: 10, color: DOMAINS.rel.color }}>Fortalezas del equipo</div>
              {strongs.map((t) => <div key={t.id} style={{ fontSize: 13.5, padding: "4px 0" }}>{t.name} <span style={{ color: C.faint }}>· {t.champ}</span></div>)}
            </div>
            <div className="card" style={{ flex: "1 1 220px" }}>
              <div className="eyebrow" style={{ marginBottom: 10, color: DOMAINS.inf.color }}>Posibles vacíos</div>
              {gaps.map((t) => <div key={t.id} style={{ fontSize: 13.5, padding: "4px 0" }}>{t.name} <span style={{ color: C.faint }}>· máx {t.max}%</span></div>)}
              <p style={{ color: C.faint, fontSize: 11.5, marginTop: 8, marginBottom: 0 }}>Talentos donde nadie destaca: candidatos para contratar, capacitar o repartir con cuidado.</p>
            </div>
          </div>

          <div className="card" style={{ marginTop: 14 }}>
            <div className="eyebrow" style={{ marginBottom: 6 }}>Equipo · toca un nombre para ver su perfil</div>
            {latest.map((m) => (
              <div key={m.id} className="linkrow" onClick={() => { setSelected(m); window.scrollTo(0, 0); }}
                style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 8px", borderTop: `1px solid ${C.line}` }}>
                <span style={{ fontSize: 14, fontWeight: 500 }}>{m.nombre}</span>
                <span style={{ fontSize: 12.5, color: C.dim, display: "flex", alignItems: "center", gap: 6 }}>
                  <span className="pill" style={{ background: DOMAINS[m.dom].color + "1F", color: DOMAINS[m.dom].color }}>{ARCHETYPE[m.dom].name}</span>
                  <span style={{ color: C.faint }}>›</span>
                </span>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
