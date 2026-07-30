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
- **Cola de batch**: `p-queue` con concurrencia configurable y reintentos con backoff exponencial.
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
   pendientes/errores), elige modelo, estima coste, y lanza la generación en batch. La barra
   de progreso hace polling del job cada 2.5s.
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
- `src/lib/queue/batchRunner.ts` — cola con concurrencia (`p-queue`), reintentos con backoff
  exponencial, y persistencia incremental: cada artículo se guarda en Supabase en cuanto
  termina, así que un fallo a mitad de un lote de 100 nunca pierde los ya generados.
- `src/lib/export/` — exportadores a Markdown/HTML/DOCX/CSV y empaquetado en `.zip` para lotes.
- `src/lib/supabase/repository.ts` — capa de acceso a datos (todas las queries a Postgres).

### Multi-marca

`empresa_marca` separa el contenido por marca/cliente a nivel de query (índices dedicados en
`articles`). No hay autenticación de usuarios en esta versión, así que no se activó RLS —
está documentado en el propio `supabase/migrations/0001_init.sql` con la condición bajo la
cual habría que añadirla (si la app pasa a tener logins por marca/cliente).

## Limitaciones conocidas / próximos pasos

- **Regeneración parcial por sección**: la spec pide "regenerar sección específica". Se
  implementó como regeneración completa del artículo guiada por una instrucción libre
  (`POST /api/articles/[id]/regenerate`), no como un diff quirúrgico de una sección — es la
  aproximación más simple que sigue siendo útil; una versión futura podría pedirle al modelo
  que devuelva solo el bloque modificado y hacer merge en el Markdown.
- **Procesamiento en batch en producción**: `startBatch` lanza el procesamiento en segundo
  plano dentro del mismo proceso Node ("fire and forget"). Funciona con `next start` en un
  servidor de larga duración, pero **no** es fiable en plataformas serverless que congelan el
  proceso tras responder (p. ej. funciones de Vercel) — ahí haría falta una cola durable
  (tabla con polling por cron, QStash, un worker dedicado, etc.).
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
