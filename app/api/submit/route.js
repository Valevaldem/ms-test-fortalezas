import { NextResponse } from "next/server";
import { supabaseServer } from "@/lib/supabaseServer";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(req) {
  try {
    const body = await req.json();
    const { nombre, answers, tPct, domPct, top, dom } = body || {};
    if (!nombre || !answers) {
      return NextResponse.json({ error: "Faltan datos (nombre o respuestas)." }, { status: 400 });
    }
    const sb = supabaseServer();
    const { error } = await sb.from("resultados").insert({
      nombre: String(nombre).slice(0, 80),
      answers, t_pct: tPct, dom_pct: domPct, top, dom,
    });
    if (error) return NextResponse.json({ error: error.message }, { status: 500 });
    return NextResponse.json({ ok: true });
  } catch (e) {
    return NextResponse.json({ error: String(e) }, { status: 500 });
  }
}
