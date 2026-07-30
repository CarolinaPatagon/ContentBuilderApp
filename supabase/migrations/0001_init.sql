-- Generador Masivo de Artículos SEO — initial schema
-- Run this against your Supabase project (SQL editor or `supabase db push`).

create extension if not exists "pgcrypto";

-- One row per uploaded Excel/CSV strategy file.
create table if not exists strategies (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  file_name text not null,
  detected_columns jsonb not null default '{}'::jsonb,
  unmapped_headers jsonb not null default '[]'::jsonb,
  issues jsonb not null default '[]'::jsonb,
  row_count integer not null default 0,
  created_at timestamptz not null default now()
);

-- Parsed, validated rows from the strategy file (the source-of-truth input
-- to the generation engine). Kept separate from `articles` so re-generating
-- or regenerating a subset never loses the original strategy data.
create table if not exists strategy_rows (
  id uuid primary key default gen_random_uuid(),
  strategy_id uuid not null references strategies (id) on delete cascade,
  row_number integer not null,
  data jsonb not null,
  created_at timestamptz not null default now(),
  unique (strategy_id, row_number)
);

create index if not exists strategy_rows_strategy_id_idx on strategy_rows (strategy_id);

-- Generated articles: one per strategy row, evolves through the review
-- workflow (pendiente -> generando -> borrador -> en_revision -> aprobado).
create table if not exists articles (
  id uuid primary key default gen_random_uuid(),
  strategy_id uuid not null references strategies (id) on delete cascade,
  strategy_row_id uuid references strategy_rows (id) on delete set null,
  row_number integer not null,
  empresa_marca text not null,
  idioma text not null,
  keyword_principal text not null,
  cluster text not null,
  tipo_contenido text not null,
  status text not null default 'pendiente'
    check (status in ('pendiente', 'generando', 'borrador', 'en_revision', 'aprobado', 'error')),
  title_h1 text not null default '',
  content_markdown text not null default '',
  faq jsonb not null default '[]'::jsonb,
  metadata jsonb not null default '{}'::jsonb,
  checklist jsonb not null default '{}'::jsonb,
  model text,
  input_tokens integer,
  output_tokens integer,
  error_message text,
  -- Incremented every time this row is claimed for (re)generation. Caps
  -- automatic retries in the serverless batch runner (see batchRunner.ts) —
  -- a row stuck in 'error' with attempts >= the runner's max is treated as
  -- permanently failed instead of retried forever.
  generation_attempts integer not null default 0,
  version integer not null default 1,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists articles_strategy_id_idx on articles (strategy_id);
create index if not exists articles_empresa_marca_idx on articles (empresa_marca);
create index if not exists articles_status_idx on articles (status);
-- Avoid content cannibalization: surface existing coverage for a keyword+brand.
create index if not exists articles_keyword_marca_idx on articles (empresa_marca, lower(keyword_principal));

-- Version history for edits made after generation (manual edits + partial
-- regenerations), so "aprobado" content can be diffed against prior drafts.
create table if not exists article_versions (
  id uuid primary key default gen_random_uuid(),
  article_id uuid not null references articles (id) on delete cascade,
  version integer not null,
  title_h1 text not null,
  content_markdown text not null,
  faq jsonb not null default '[]'::jsonb,
  metadata jsonb not null default '{}'::jsonb,
  edited_by text,
  created_at timestamptz not null default now()
);

create index if not exists article_versions_article_id_idx on article_versions (article_id);

-- Batch generation runs. `items` is the immutable manifest of articleIds this
-- job covers (created once); live per-item status is always read from
-- `articles`, never duplicated here, so there is nothing to reconcile after a
-- crash or a closed browser tab — re-opening the strategy page and resuming
-- simply keeps claiming whatever in `articles` is still pendiente/error.
create table if not exists batch_jobs (
  id uuid primary key default gen_random_uuid(),
  strategy_id uuid not null references strategies (id) on delete cascade,
  status text not null default 'queued'
    check (status in ('queued', 'running', 'completed', 'cancelled')),
  concurrency integer not null default 3,
  model text,
  total integer not null default 0,
  completed integer not null default 0,
  failed integer not null default 0,
  items jsonb not null default '[]'::jsonb,
  started_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists batch_jobs_strategy_id_idx on batch_jobs (strategy_id);

-- `updated_at` maintenance
create or replace function set_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

drop trigger if exists articles_set_updated_at on articles;
create trigger articles_set_updated_at
  before update on articles
  for each row execute function set_updated_at();

drop trigger if exists batch_jobs_set_updated_at on batch_jobs;
create trigger batch_jobs_set_updated_at
  before update on batch_jobs
  for each row execute function set_updated_at();

-- NOTE on multi-tenancy: `empresa_marca` separates content per brand/client at
-- the query level. This app is designed for a single internal marketing team
-- operating multiple brands, accessed only through the server (service role
-- key), so Row Level Security is not enabled here. If this is ever exposed to
-- external/untrusted users or per-brand logins, add Supabase Auth + RLS
-- policies scoped by empresa_marca before doing so.
