-- Tabla de resultados del test de fortalezas.
-- Córrela en Supabase → SQL Editor → New query → Run.

create table if not exists public.resultados (
  id          uuid primary key default gen_random_uuid(),
  nombre      text not null,
  created_at  timestamptz not null default now(),
  answers     jsonb,
  t_pct       jsonb,
  dom_pct     jsonb,
  top         jsonb,
  dom         text
);

-- Seguridad: activamos RLS y NO creamos políticas públicas.
-- Así, nadie puede leer ni escribir con la llave pública (anon).
-- Solo el servidor de la app, que usa la service_role key, puede acceder.
alter table public.resultados enable row level security;
