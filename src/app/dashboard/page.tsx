import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { listStrategies } from "@/lib/supabase/repository";

export default async function DashboardPage() {
  let strategies: Awaited<ReturnType<typeof listStrategies>> = [];
  let loadError: string | null = null;

  try {
    strategies = await listStrategies();
  } catch (error) {
    loadError = error instanceof Error ? error.message : "Error al cargar estrategias.";
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Estrategias importadas</h1>
          <p className="text-sm text-muted-foreground">
            Cada estrategia agrupa las keywords de un Excel/CSV importado y sus artículos generados.
          </p>
        </div>
        <Button asChild>
          <Link href="/dashboard/import">Importar nueva estrategia</Link>
        </Button>
      </div>

      {loadError && (
        <Card className="border-destructive/50">
          <CardHeader>
            <CardTitle className="text-destructive">No se pudo conectar con la base de datos</CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-muted-foreground">
            {loadError}
            <div className="mt-2">
              Configura <code>SUPABASE_URL</code> y <code>SUPABASE_SERVICE_ROLE_KEY</code> (ver{" "}
              <code>.env.example</code>) y aplica <code>supabase/migrations/0001_init.sql</code>.
            </div>
          </CardContent>
        </Card>
      )}

      {!loadError && strategies.length === 0 && (
        <Card>
          <CardContent className="py-12 text-center text-sm text-muted-foreground">
            Todavía no has importado ninguna estrategia.{" "}
            <Link href="/dashboard/import" className="underline">
              Importa tu primer Excel
            </Link>
            .
          </CardContent>
        </Card>
      )}

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {strategies.map((s) => {
          const total = s.row_count;
          const approved = s.articleCounts.aprobado ?? 0;
          const errors = s.articleCounts.error ?? 0;
          return (
            <Link key={s.id} href={`/dashboard/strategies/${s.id}`}>
              <Card className="h-full transition-colors hover:border-primary/50">
                <CardHeader>
                  <CardTitle className="flex items-center justify-between text-base">
                    <span className="truncate">{s.name}</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="flex flex-col gap-2 text-sm text-muted-foreground">
                  <div>{s.file_name}</div>
                  <div className="flex flex-wrap gap-1.5">
                    <Badge variant="secondary">{total} filas</Badge>
                    <Badge variant="success">{approved} aprobados</Badge>
                    {errors > 0 && <Badge variant="destructive">{errors} con error</Badge>}
                  </div>
                </CardContent>
              </Card>
            </Link>
          );
        })}
      </div>
    </div>
  );
}

export const dynamic = "force-dynamic";
