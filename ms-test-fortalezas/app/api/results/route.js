import { NextResponse } from "next/server";
import { supabaseServer } from "@/lib/supabaseServer";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(req) {
  try {
    const { pin } = (await req.json()) || {};
    // El PIN se valida en el servidor: las respuestas del equipo nunca salen sin PIN correcto.
    if (!pin || String(pin) !== String(process.env.GERENCIA_PIN || "")) {
      return NextResponse.json({ error: "PIN incorrecto" }, { status: 401 });
    }
    const sb = supabaseServer();
    const { data, error } = await sb.from("resultados")
      .select("id, nombre, created_at, t_pct, dom_pct, top, dom")
      .order("created_at", { ascending: false });
    if (error) return NextResponse.json({ error: error.message }, { status: 500 });
    return NextResponse.json({ results: data });
  } catch (e) {
    return NextResponse.json({ error: String(e) }, { status: 500 });
  }
}
