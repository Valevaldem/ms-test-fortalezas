"use client";
import { useState, useMemo, useEffect } from "react";
import { C, DOMAINS, SCALE, PER_PAGE, buildQuestions, analyze } from "@/lib/strengths";
import ProfileView from "./components/ProfileView";
import AdminDashboard from "./components/AdminDashboard";

export default function App() {
  const QUESTIONS = useMemo(buildQuestions, []);
  const [view, setView] = useState("intro"); // intro | test | results | admin
  const [name, setName] = useState("");
  const [page, setPage] = useState(0);
  const [answers, setAnswers] = useState({});
  const [warn, setWarn] = useState(false);
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [sendErr, setSendErr] = useState("");

  const totalPages = Math.ceil(QUESTIONS.length / PER_PAGE);
  const answeredCount = Object.keys(answers).length;
  const result = useMemo(() => (view === "results" ? analyze(answers) : null), [view, answers]);

  const pageQs = QUESTIONS.slice(page * PER_PAGE, page * PER_PAGE + PER_PAGE);
  const pageComplete = pageQs.every((q) => answers[q.key] != null);
  const setAns = (key, v) => { setAnswers((a) => ({ ...a, [key]: v })); setWarn(false); };

  const next = () => {
    if (!pageComplete) { setWarn(true); return; }
    if (page < totalPages - 1) { setPage(page + 1); window.scrollTo(0, 0); }
    else { setView("results"); window.scrollTo(0, 0); }
  };

  const send = async () => {
    setSending(true); setSendErr("");
    const r = analyze(answers);
    try {
      const res = await fetch("/api/submit", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nombre: name.trim(), answers,
          tPct: r.tPct, domPct: r.domPct,
          top: r.ranked.slice(0, 3).map((t) => t.id), dom: r.domRank[0],
        }),
      });
      if (!res.ok) { setSendErr("No se pudo enviar. Intenta de nuevo."); setSending(false); return; }
      setSent(true);
    } catch {
      setSendErr("Error de conexión. Intenta de nuevo.");
    }
    setSending(false);
  };

  // Envío automático al llegar a resultados (por si se les olvida picar el botón).
  useEffect(() => {
    if (view === "results" && !sent && !sending) send();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [view]);

  if (view === "admin") return <AdminDashboard onBack={() => setView("intro")} />;

  return (
    <>
      {/* INTRO + login por nombre */}
      {view === "intro" && (
        <div className="wrap">
          <div style={{ textAlign: "center", paddingTop: 24 }}>
            <div className="eyebrow">María Salinas · Equipo</div>
            <h1 className="serif" style={{ fontSize: 46, fontWeight: 500, lineHeight: 1.05, margin: "18px 0 6px" }}>
              Tus fortalezas,<br /><span className="serif" style={{ fontStyle: "italic", color: C.gold }}>como una piedra</span>
            </h1>
            <p style={{ color: C.dim, fontSize: 15.5, maxWidth: 460, margin: "14px auto 0", lineHeight: 1.6 }}>
              Cada persona es una composición única de talentos. Este test mide 12 de ellos en cuatro dominios y te devuelve un perfil para conocerte, crecer y encajar mejor en el equipo.
            </p>
          </div>

          <div className="card" style={{ marginTop: 32, padding: 24 }}>
            <div className="eyebrow" style={{ marginBottom: 14 }}>Los cuatro dominios</div>
            {Object.entries(DOMAINS).map(([k, d]) => (
              <div key={k} style={{ display: "flex", alignItems: "center", gap: 14, padding: "10px 0", borderTop: `1px solid ${C.line}` }}>
                <span style={{ width: 12, height: 12, borderRadius: "50%", background: d.color, flexShrink: 0 }} />
                <div style={{ flex: 1 }}>
                  <span style={{ fontWeight: 500 }}>{d.name}</span>
                  <span style={{ color: C.faint, fontSize: 13 }}> · {d.stone}</span>
                  <div style={{ color: C.dim, fontSize: 13 }}>{d.blurb}</div>
                </div>
              </div>
            ))}
          </div>

          <div style={{ marginTop: 28 }}>
            <label style={{ color: C.dim, fontSize: 13, display: "block", marginBottom: 8, letterSpacing: ".03em" }}>Tu nombre</label>
            <input className="input" value={name} onChange={(e) => setName(e.target.value)} placeholder="Ej. Fernanda"
              onKeyDown={(e) => e.key === "Enter" && name.trim() && setView("test")} />
          </div>

          <div style={{ textAlign: "center", marginTop: 22 }}>
            <button className="btn btn-gold" disabled={!name.trim()} onClick={() => setView("test")}>Empezar test · 36 reactivos</button>
            <div style={{ color: C.faint, fontSize: 12.5, marginTop: 12 }}>Toma unos 6–8 minutos. Responde según cómo eres, no como te gustaría ser.</div>
          </div>

          <div style={{ textAlign: "center", marginTop: 30 }}>
            <button className="tab" onClick={() => setView("admin")}>Acceso gerencia</button>
          </div>
        </div>
      )}

      {/* TEST */}
      {view === "test" && (
        <div className="wrap">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 6 }}>
            <div className="eyebrow">Sección {page + 1} de {totalPages}</div>
            <div style={{ color: C.faint, fontSize: 12 }}>{answeredCount}/{QUESTIONS.length}</div>
          </div>
          <div className="barTrack" style={{ marginBottom: 26 }}>
            <div style={{ width: `${(answeredCount / QUESTIONS.length) * 100}%`, height: "100%", background: C.gold, transition: "width .3s" }} />
          </div>

          {pageQs.map((q) => (
            <div className="qcard" key={q.key}>
              <p className="qtext" style={{ fontSize: 17, lineHeight: 1.4, margin: "0 0 14px", fontWeight: 500 }}>{q.text}</p>
              <div className="optrow" style={{ display: "grid", gridTemplateColumns: "repeat(5,1fr)", gap: 7 }}>
                {SCALE.map((s) => (
                  <button key={s.v} className="opt" aria-pressed={answers[q.key] === s.v} onClick={() => setAns(q.key, s.v)}>{s.label}</button>
                ))}
              </div>
            </div>
          ))}

          {warn && <div style={{ color: DOMAINS.inf.color, fontSize: 13.5, textAlign: "center", margin: "8px 0" }}>Responde todas las de esta sección para continuar.</div>}

          <div style={{ display: "flex", justifyContent: "space-between", marginTop: 22, gap: 12 }}>
            <button className="btn btn-ghost" onClick={() => { page === 0 ? setView("intro") : setPage(page - 1); window.scrollTo(0, 0); }}>
              {page === 0 ? "Volver" : "Anterior"}
            </button>
            <button className="btn btn-gold" onClick={next}>{page === totalPages - 1 ? "Ver mis resultados" : "Siguiente"}</button>
          </div>
        </div>
      )}

      {/* RESULTS */}
      {view === "results" && result && (
        <div className="wrap">
          <ProfileView nombre={name.trim()} tPct={result.tPct} domPct={result.domPct} />

          <div className="no-print" style={{ marginTop: 26, display: "flex", flexWrap: "wrap", gap: 10, justifyContent: "center" }}>
            <button className="btn btn-gold" onClick={() => window.print()}>Guardar como PDF</button>
            <button className="btn btn-ghost" onClick={send} disabled={sending || sent}>
              {sent ? "Enviado a gerencia ✓" : sending ? "Enviando…" : "Enviar a gerencia"}
            </button>
          </div>
          {sendErr && <div className="no-print" style={{ color: DOMAINS.inf.color, fontSize: 13, textAlign: "center", marginTop: 10 }}>{sendErr}</div>}
          <p className="no-print" style={{ color: C.faint, fontSize: 11.5, textAlign: "center", marginTop: 14, lineHeight: 1.5 }}>
            Tu resultado se envía solo a gerencia al llegar aquí. Guarda tu copia en PDF con el botón de arriba.
          </p>
        </div>
      )}
    </>
  );
}
