# Test de fortalezas · María Salinas

App web del test de fortalezas del equipo. Cada persona entra con su nombre, responde,
ve solo su resultado y lo guarda en PDF. Gerencia entra con un PIN y ve los resúmenes
del equipo y el perfil de cada quien.

- **Stack:** Next.js (App Router) + Supabase (Postgres) + Vercel.
- **Login:** por nombre, sin contraseña.
- **Privacidad:** el PIN de gerencia se valida en el servidor, no en el navegador.
  Las respuestas del equipo solo salen de la base si el PIN es correcto.

---

## 1. Crear la base en Supabase

1. Entra a supabase.com → **New project** (anota la contraseña de la base).
2. Cuando esté listo, ve a **SQL Editor → New query**, pega el contenido de
   `supabase.sql` y dale **Run**. Eso crea la tabla `resultados` con seguridad activada.
3. Ve a **Project Settings → API** y copia dos valores:
   - **Project URL** → será tu `SUPABASE_URL`
   - **service_role** (en "Project API keys", el secreto) → será tu `SUPABASE_SERVICE_ROLE_KEY`
   - ⚠️ El service_role es secreto. Nunca lo subas a GitHub ni lo pongas en el navegador.

## 2. Probar en tu compu (opcional)

```bash
npm install
cp .env.example .env.local      # y llena los 3 valores
npm run dev                     # abre http://localhost:3000
```

El archivo `.env.local` lleva:

```
SUPABASE_URL=https://tu-proyecto.supabase.co
SUPABASE_SERVICE_ROLE_KEY=la_llave_service_role
GERENCIA_PIN=elpin-que-tu-quieras
```

## 3. Subir a Vercel

1. Sube esta carpeta a un repo de GitHub (o usa `vercel` desde la terminal).
2. En vercel.com → **Add New → Project** → importa el repo.
3. En **Environment Variables** agrega las mismas tres:
   - `SUPABASE_URL`
   - `SUPABASE_SERVICE_ROLE_KEY`
   - `GERENCIA_PIN`
4. **Deploy.** Vercel te da un link (ej. `ms-test-fortalezas.vercel.app`).

## 4. Usarlo

- **Equipo:** les pasas el link. Abren, escriben su nombre, contestan,
  ven su resultado y pueden guardarlo en PDF. No necesitan instalar nada ni tener cuenta.
- **Tú (gerencia):** en la pantalla de inicio, abajo, **"Acceso gerencia"** → metes el
  `GERENCIA_PIN` → ves el mapa del equipo y puedes tocar cada nombre para ver su perfil
  completo (y guardarlo en PDF también).

---

## Notas

- **Cambiar el PIN:** edítalo en las variables de entorno de Vercel (`GERENCIA_PIN`) y
  vuelve a desplegar. No está escrito en el código.
- **Duplicados:** si alguien hace el test dos veces con el mismo nombre, el panel de
  gerencia muestra el más reciente.
- **Sobre el "login por nombre":** identifica a cada persona pero no es autenticación
  fuerte; cualquiera con el link podría escribir cualquier nombre. Para uso interno del
  equipo es suficiente. Lo que sí queda protegido de verdad es la vista de gerencia (PIN
  en el servidor). Si más adelante quieres login real (correo + magic link de Supabase),
  se puede agregar.
- **Editar textos o piedras:** todo el contenido (talentos, descripciones, colores) está
  en `lib/strengths.js`.
