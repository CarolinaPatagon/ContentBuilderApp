# Generador Masivo de Artículos SEO / AI SEO / GEO

Aplicación web para generar en bloque artículos optimizados para SEO tradicional,
AI SEO/GEO (citabilidad por LLMs) y conversión, a partir de una estrategia de
keywords en Excel/CSV. Construida con Next.js (App Router), Supabase (Postgres)
y la API de Claude.

## Stack

- **Frontend/Backend**: Next.js 16 (App Router) + TypeScript + Tailwind CSS v4 + componentes estilo shadcn/ui (código propio en `src/components/ui`, no vía CLI porque `ui.shadcn.com` no era alcanzable en el entorno de build).
- **Generación de contenido**: `@anthropic-ai/sdk`, con salida estructurada forzando `tool_choice` sobre una tool `emit_article` (más fiable que parsear texto libre).
- **Excel/CSV**: `exceljs` (se eligió sobre `xlsx`/SheetJS porque esta última tiene CVEs de alta severidad sin parche — prototype pollution y ReDoS — y el archivo que procesa es upload de usuario, es decir, entrada no confiable).
- **Base de datos**: Supabase (Postgres) vía `@supabase/supabase-js`, solo desde el servidor (service role key).
- **Cola de batch**: orquestada desde el cliente (ver "Despliegue en Vercel" abajo) — sin cola externa, sin proceso en segundo plano.
- **Exportación**: `docx`, `marked` (Markdown→HTML) y `jszip` para exportar en lote.

## Puesta en marcha

1. `npm install`
2. Copia `.env.example` a `.env.local` y rellena:
   - `ANTHROPIC_API_KEY` (https://console.anthropic.com)
   - `SUPABASE_URL` y `SUPABASE_SERVICE_ROLE_KEY` (crea un proyecto en https://supabase.com)
3. Aplica el esquema de base de datos: pega el contenido de `supabase/migrations/0001_init.sql`
   en el SQL Editor de tu proyecto Supabase (o `supabase db push` si usas la CLI).
4. `npm run dev` y abre `http://localhost:3000` (redirige a `/dashboard`).

Sin `SUPABASE_URL`/`SUPABASE_SERVICE_ROLE_KEY` configuradas, la app sigue arrancando y
las páginas muestran un aviso explicando qué falta en vez de romperse — así puedes
revisar el flujo de importación/plantilla (que no dependen de la base de datos) antes
de conectar Supabase.

## Flujo de uso

1. **Importar** (`/dashboard/import`): descarga la plantilla de ejemplo, súbela (o tu propio
   Excel/CSV) para previsualizar filas y errores de validación, y confirma para guardarla.
2. **Estrategia** (`/dashboard/strategies/[id]`): selecciona filas (o deja todo para procesar
   pendientes/errores), elige modelo, estima coste, y lanza la generación en batch. Mantén la
   pestaña abierta mientras genera (ver "Despliegue en Vercel" para el porqué); si la cierras,
   al volver a abrir la página verás un botón para reanudar lo que falte.
3. **Revisión** (`/dashboard/articles/[id]`): edita contenido/metadatos, revisa el checklist de
   calidad y el JSON-LD generado, regenera con instrucciones específicas, y aprueba.
4. **Exportar** (`/dashboard/export`): selecciona artículos **aprobados** (solo se exporta lo
   aprobado, nunca borradores) y descarga en `.docx`, `.html`, `.md` o `.csv` de metadatos.

## Arquitectura de generación

- `src/lib/excel/` — parser con fuzzy matching de encabezados (`normalize.ts`/`parser.ts`) y
  generador de la plantilla descargable (`template.ts`).
- `src/lib/generation/` — prompts modulares por `tipo_contenido`/idioma (`prompts.ts`), llamada
  a Claude con salida estructurada (`generateArticle.ts`), constructor de JSON-LD
  (`schemaOrg.ts`), checklist de calidad heurístico + auto-reporte del modelo (`checklist.ts`),
  y estimador de coste antes de lanzar un batch (`estimate.ts`).
- `src/lib/queue/batchRunner.ts` — creación del manifiesto del batch y la operación de
  "reclamar y procesar un artículo" que usa el endpoint serverless (ver más abajo).
- `src/lib/export/` — exportadores a Markdown/HTML/DOCX/CSV y empaquetado en `.zip` para lotes.
- `src/lib/supabase/repository.ts` — capa de acceso a datos (todas las queries a Postgres).

### Multi-marca

`empresa_marca` separa el contenido por marca/cliente a nivel de query (índices dedicados en
`articles`). No hay autenticación de usuarios en esta versión, así que no se activó RLS —
está documentado en el propio `supabase/migrations/0001_init.sql` con la condición bajo la
cual habría que añadirla (si la app pasa a tener logins por marca/cliente).

## Despliegue en Vercel

El procesamiento en batch está diseñado específicamente para funciones serverless (sin
proceso en segundo plano, sin cola externa que contratar):

- **Cómo funciona**: `POST /api/strategies/[id]/generate` solo crea el manifiesto del lote
  (qué artículos hay que generar) y responde al instante. El navegador es quien orquesta la
  concurrencia: lanza N "workers" en paralelo (uno por unidad de concurrencia elegida) que
  llaman repetidamente a `POST /api/batch-jobs/[id]/process-next`. Cada llamada reclama
  *un* artículo pendiente (con un `UPDATE ... WHERE status = ...` condicional en Postgres,
  para que dos workers nunca procesen la misma fila) y lo genera de principio a fin — una
  única petición corta por artículo, sin nada que sobreviva entre invocaciones de función.
- **Qué configurar en Vercel**: las mismas variables de `.env.example` como Environment
  Variables del proyecto (`ANTHROPIC_API_KEY`, `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`).
  Nada más — no hace falta Vercel Cron ni ningún servicio de cola de terceros.
- **`maxDuration`**: `src/app/api/batch-jobs/[id]/process-next/route.ts` (y las otras rutas
  que llaman a Claude directamente: `regenerate`, `export`) declaran
  `export const maxDuration = 60` (segundos). El plan Hobby permite hasta 60s por función sin
  configuración extra; si subes el `effort` del modelo o usas Fable/Opus con razonamiento
  largo y ves timeouts, sube este valor (Pro permite 300s, o más con Fluid Compute).
- **Si cierras la pestaña a mitad de un lote**: el batch simplemente se pausa — las filas ya
  generadas quedan guardadas, las que faltan siguen en `pendiente`/`error` en la base de
  datos. Al volver a abrir `/dashboard/strategies/[id]`, la página detecta el job sin
  terminar y muestra un botón "Reanudar generación".
- **Reintentos**: cada fila puede fallar y reintentarse hasta 3 veces (columna
  `generation_attempts` en `articles`); al agotar los intentos queda en `error` de forma
  permanente y aparece así en el checklist de la estrategia para revisión manual.

## Limitaciones conocidas / próximos pasos

- **Regeneración parcial por sección**: la spec pide "regenerar sección específica". Se
  implementó como regeneración completa del artículo guiada por una instrucción libre
  (`POST /api/articles/[id]/regenerate`), no como un diff quirúrgico de una sección — es la
  aproximación más simple que sigue siendo útil; una versión futura podría pedirle al modelo
  que devuelva solo el bloque modificado y hacer merge en el Markdown.
- **Tablas en la exportación a .docx**: el conversor Markdown→DOCX es intencionadamente simple
  (headings, listas, negrita, párrafos); las tablas Markdown se renderizan como texto con
  columnas separadas por tabulaciones en vez de tablas nativas de Word.
- **Coincidencia de keyword en el checklist**: `keywordInTitle`/`keywordInFirstParagraph` usan
  coincidencia de substring normalizada (sin acentos/mayúsculas). Un título como "Software de
  gestión documental" no hace match literal con la keyword "software gestión documental" por
  la preposición "de" en medio — es una señal heurística para el editor humano, no una
  validación dura.
- **RLS/autenticación**: no implementada (ver nota de multi-marca arriba).

## Comandos

```bash
npm run dev     # servidor de desarrollo
npm run build   # build de producción (incluye chequeo de tipos)
npm run lint    # eslint
```
