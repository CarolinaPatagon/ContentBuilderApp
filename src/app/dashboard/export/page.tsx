"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";
import { Download } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import type { ExportFormat, GeneratedArticle } from "@/lib/types";

const FORMAT_LABEL: Record<ExportFormat, string> = {
  docx: "Word (.docx)",
  html: "HTML",
  md: "Markdown",
  csv: "CSV de metadatos",
};

export default function ExportPage() {
  const [articles, setArticles] = useState<GeneratedArticle[]>([]);
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [format, setFormat] = useState<ExportFormat>("docx");
  const [loading, setLoading] = useState(true);
  const [exporting, setExporting] = useState(false);

  useEffect(() => {
    fetch("/api/articles")
      .then((res) => res.json())
      .then((data) => setArticles(data.articles ?? []))
      .catch(() => toast.error("Error al cargar artículos aprobados."))
      .finally(() => setLoading(false));
  }, []);

  function toggle(id: string) {
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  function toggleAll() {
    setSelected((prev) => (prev.size === articles.length ? new Set() : new Set(articles.map((a) => a.id))));
  }

  async function handleExport() {
    if (selected.size === 0) {
      toast.error("Selecciona al menos un artículo.");
      return;
    }
    setExporting(true);
    try {
      const res = await fetch("/api/export", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ articleIds: Array.from(selected), format }),
      });
      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error);
      }
      const blob = await res.blob();
      const disposition = res.headers.get("Content-Disposition") ?? "";
      const match = disposition.match(/filename="(.+)"/);
      const fileName = match ? match[1] : `export.${format}`;
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = fileName;
      a.click();
      URL.revokeObjectURL(url);
      toast.success("Exportación descargada.");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Error al exportar.");
    } finally {
      setExporting(false);
    }
  }

  if (loading) return <div className="text-sm text-muted-foreground">Cargando...</div>;

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Exportación masiva</h1>
        <p className="text-sm text-muted-foreground">
          Solo se pueden exportar artículos ya aprobados. Selecciona los artículos y el formato de salida.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between text-base">
            <span>Artículos aprobados ({articles.length})</span>
            <div className="flex items-center gap-3">
              <Select value={format} onValueChange={(v) => setFormat(v as ExportFormat)}>
                <SelectTrigger className="w-56">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {(Object.keys(FORMAT_LABEL) as ExportFormat[]).map((f) => (
                    <SelectItem key={f} value={f}>
                      {FORMAT_LABEL[f]}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Button onClick={handleExport} disabled={exporting}>
                <Download className="size-4" /> {exporting ? "Exportando..." : `Exportar (${selected.size})`}
              </Button>
            </div>
          </CardTitle>
        </CardHeader>
        <CardContent>
          {articles.length === 0 ? (
            <div className="py-8 text-center text-sm text-muted-foreground">
              Todavía no hay artículos aprobados. Revisa y aprueba artículos desde el detalle de cada estrategia.
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-8">
                    <Checkbox checked={selected.size === articles.length} onCheckedChange={toggleAll} />
                  </TableHead>
                  <TableHead>Keyword</TableHead>
                  <TableHead>Marca</TableHead>
                  <TableHead>Idioma</TableHead>
                  <TableHead>Title</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {articles.map((a) => (
                  <TableRow key={a.id}>
                    <TableCell>
                      <Checkbox checked={selected.has(a.id)} onCheckedChange={() => toggle(a.id)} />
                    </TableCell>
                    <TableCell className="max-w-48 truncate">{a.keywordPrincipal}</TableCell>
                    <TableCell>
                      <Badge variant="outline">{a.empresaMarca}</Badge>
                    </TableCell>
                    <TableCell>{a.idioma}</TableCell>
                    <TableCell className="max-w-80 truncate">{a.metadata.title}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
