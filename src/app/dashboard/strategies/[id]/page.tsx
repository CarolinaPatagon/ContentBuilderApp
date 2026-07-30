"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { toast } from "sonner";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { MODEL_OPTIONS } from "@/lib/generation/models";
import type { ArticleStatus, BatchJobProgress, CostEstimate, GeneratedArticle, StrategyRow } from "@/lib/types";

const STATUS_VARIANT: Record<ArticleStatus, "secondary" | "success" | "destructive" | "outline"> = {
  pendiente: "outline",
  generando: "secondary",
  borrador: "secondary",
  en_revision: "outline",
  aprobado: "success",
  error: "destructive",
};

const STATUS_LABEL: Record<ArticleStatus, string> = {
  pendiente: "Pendiente",
  generando: "Generando",
  borrador: "Borrador",
  en_revision: "En revisión",
  aprobado: "Aprobado",
  error: "Error",
};

interface ActiveJob {
  id: string;
  total: number;
  concurrency: number;
  model: string | null;
}

function sleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export default function StrategyDetailPage() {
  const { id } = useParams<{ id: string }>();

  const [rows, setRows] = useState<StrategyRow[]>([]);
  const [articles, setArticles] = useState<GeneratedArticle[]>([]);
  const [strategyName, setStrategyName] = useState("");
  const [selected, setSelected] = useState<Set<number>>(new Set());
  const [model, setModel] = useState(MODEL_OPTIONS[0].id);
  const [concurrency, setConcurrency] = useState(3);
  const [estimate, setEstimate] = useState<CostEstimate | null>(null);
  const [estimating, setEstimating] = useState(false);
  const [launching, setLaunching] = useState(false);
  const [activeJob, setActiveJob] = useState<ActiveJob | null>(null);
  const [progress, setProgress] = useState<BatchJobProgress | null>(null);
  const [resumable, setResumable] = useState<ActiveJob | null>(null);
  const [loading, setLoading] = useState(true);
  // Guards against two overlapping driveJob() runs (e.g. a resume click while
  // a fresh launch is still winding down its workers).
  const drivingRef = useRef(false);

  const articleByRow = useMemo(() => {
    const map = new Map<number, GeneratedArticle>();
    for (const a of articles) map.set(a.rowNumber, a);
    return map;
  }, [articles]);

  async function loadData() {
    try {
      const [strategyRes, articlesRes, jobRes] = await Promise.all([
        fetch(`/api/strategies/${id}`),
        fetch(`/api/strategies/${id}/articles`),
        fetch(`/api/strategies/${id}/batch-job`),
      ]);
      const strategyData = await strategyRes.json();
      const articlesData = await articlesRes.json();
      const jobData = await jobRes.json();
      if (!strategyRes.ok) throw new Error(strategyData.error);
      setStrategyName(strategyData.strategy.name);
      setRows(strategyData.rows);
      setArticles(articlesData.articles ?? []);

      if (jobData.job && !jobData.job.done && !drivingRef.current) {
        setResumable({
          id: jobData.job.id,
          total: jobData.job.total,
          concurrency: jobData.job.concurrency,
          model: jobData.job.model,
        });
        setProgress(jobData.job);
      }
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Error al cargar la estrategia.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    loadData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  /**
   * Client-driven batch processing: spins up `concurrency` parallel loops
   * that each repeatedly claim-and-process one article via the serverless
   * endpoint. This is what makes generation work on Vercel — there is no
   * server-side background loop to lose when the function returns. Closing
   * this tab simply pauses the batch; reopening the strategy page offers to
   * resume it (unprocessed rows are still "pendiente"/"error" in the DB).
   */
  async function driveJob(job: ActiveJob) {
    if (drivingRef.current) return;
    drivingRef.current = true;
    setActiveJob(job);
    setResumable(null);

    const worker = async () => {
      for (;;) {
        const res = await fetch(`/api/batch-jobs/${job.id}/process-next`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ model: job.model ?? undefined }),
        });
        if (!res.ok) {
          await sleep(1500);
          continue;
        }
        const data: BatchJobProgress & { processed: boolean } = await res.json();
        setProgress(data);
        if (data.done) return;
        if (!data.processed) await sleep(500); // nothing claimable right now — another worker has it
      }
    };

    try {
      await Promise.all(Array.from({ length: job.concurrency }, () => worker()));
      toast.success("Lote de generación completado.");
    } catch {
      toast.error("La generación se interrumpió. Puedes reanudarla desde esta página.");
    } finally {
      drivingRef.current = false;
      setActiveJob(null);
      loadData();
    }
  }

  function toggleRow(rowNumber: number) {
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(rowNumber)) next.delete(rowNumber);
      else next.add(rowNumber);
      return next;
    });
  }

  function toggleAll() {
    setSelected((prev) => (prev.size === rows.length ? new Set() : new Set(rows.map((r) => r.rowNumber))));
  }

  async function handleEstimate() {
    setEstimating(true);
    setEstimate(null);
    try {
      const rowNumbers = selected.size > 0 ? Array.from(selected) : undefined;
      const res = await fetch(`/api/strategies/${id}/estimate`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ rowNumbers, model }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      setEstimate(data);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Error al estimar el coste.");
    } finally {
      setEstimating(false);
    }
  }

  async function handleLaunch() {
    setLaunching(true);
    try {
      const rowNumbers = selected.size > 0 ? Array.from(selected) : undefined;
      const res = await fetch(`/api/strategies/${id}/generate`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ rowNumbers, model, concurrency }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      toast.success(`Generación lanzada para ${data.total} artículos.`);
      void driveJob({ id: data.jobId, total: data.total, concurrency: data.concurrency, model: data.model });
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Error al lanzar la generación.");
    } finally {
      setLaunching(false);
    }
  }

  if (loading) return <div className="text-sm text-muted-foreground">Cargando...</div>;

  const currentTotal = activeJob?.total ?? resumable?.total ?? 0;
  const progressPct =
    progress && currentTotal > 0 ? Math.round(((progress.completed + progress.failed) / currentTotal) * 100) : 0;

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">{strategyName}</h1>
        <p className="text-sm text-muted-foreground">{rows.length} filas en la estrategia importada.</p>
      </div>

      {resumable && (
        <Card className="border-warning/50">
          <CardContent className="flex flex-wrap items-center justify-between gap-3 pt-6 text-sm">
            <span>
              Hay una generación sin terminar ({progress ? progress.completed + progress.failed : 0}/
              {resumable.total}). Puede haberse quedado a medias si cerraste la pestaña.
            </span>
            <Button size="sm" onClick={() => driveJob(resumable)}>
              Reanudar generación
            </Button>
          </CardContent>
        </Card>
      )}

      <Card>
        <CardHeader>
          <CardTitle>Configurar generación</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-wrap items-end gap-4">
          <div className="flex flex-col gap-2">
            <Label>Modelo</Label>
            <Select value={model} onValueChange={setModel}>
              <SelectTrigger className="w-64">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {MODEL_OPTIONS.map((m) => (
                  <SelectItem key={m.id} value={m.id}>
                    {m.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="flex flex-col gap-2">
            <Label>Concurrencia</Label>
            <Input
              type="number"
              min={1}
              max={10}
              value={concurrency}
              onChange={(e) => setConcurrency(Number(e.target.value) || 1)}
              className="w-24"
            />
          </div>
          <Button variant="outline" onClick={handleEstimate} disabled={estimating}>
            {estimating ? "Calculando..." : "Estimar coste"}
          </Button>
          <Button onClick={handleLaunch} disabled={launching || !!activeJob}>
            {launching ? "Lanzando..." : `Generar ${selected.size > 0 ? selected.size : "todas las pendientes"}`}
          </Button>
          <div className="text-xs text-muted-foreground">
            Si no seleccionas filas, se generan todas las que estén en pendiente/error.
          </div>
        </CardContent>
        {estimate && (
          <CardContent className="border-t pt-4 text-sm">
            <span className="font-medium">{estimate.rowCount}</span> filas · ~
            <span className="font-medium">{estimate.estimatedTotalTokens.toLocaleString()}</span> tokens · ~
            <span className="font-medium">${estimate.estimatedCostUsd.toFixed(2)}</span> USD estimados
          </CardContent>
        )}
        {activeJob && progress && (
          <CardContent className="border-t pt-4 flex flex-col gap-2">
            <div className="flex items-center justify-between text-sm">
              <span>
                Generando: {progress.completed + progress.failed}/{activeJob.total}{" "}
                {progress.failed > 0 && <span className="text-destructive">({progress.failed} con error)</span>}
              </span>
              <span className="text-muted-foreground">{progressPct}%</span>
            </div>
            <Progress value={progressPct} />
            <span className="text-xs text-muted-foreground">
              Mantén esta pestaña abierta hasta que termine — si la cierras, podrás reanudar más tarde.
            </span>
          </CardContent>
        )}
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Filas y artículos</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-8">
                  <Checkbox checked={selected.size === rows.length && rows.length > 0} onCheckedChange={toggleAll} />
                </TableHead>
                <TableHead>Fila</TableHead>
                <TableHead>Keyword</TableHead>
                <TableHead>Cluster</TableHead>
                <TableHead>Estado</TableHead>
                <TableHead />
              </TableRow>
            </TableHeader>
            <TableBody>
              {rows.map((row) => {
                const article = articleByRow.get(row.rowNumber);
                return (
                  <TableRow key={row.rowNumber}>
                    <TableCell>
                      <Checkbox
                        checked={selected.has(row.rowNumber)}
                        onCheckedChange={() => toggleRow(row.rowNumber)}
                      />
                    </TableCell>
                    <TableCell>{row.rowNumber}</TableCell>
                    <TableCell className="max-w-64 truncate">{row.keywordPrincipal}</TableCell>
                    <TableCell>{row.cluster}</TableCell>
                    <TableCell>
                      {article ? (
                        <Badge variant={STATUS_VARIANT[article.status]}>{STATUS_LABEL[article.status]}</Badge>
                      ) : (
                        <Badge variant="outline">-</Badge>
                      )}
                    </TableCell>
                    <TableCell>
                      {article && article.status !== "pendiente" && article.status !== "generando" && (
                        <Button variant="ghost" size="sm" asChild>
                          <Link href={`/dashboard/articles/${article.id}`}>Revisar</Link>
                        </Button>
                      )}
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
