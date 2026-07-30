"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";
import { AlertTriangle, Download, Upload } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import type { ParsedStrategy } from "@/lib/types";

export default function ImportPage() {
  const router = useRouter();
  const [file, setFile] = useState<File | null>(null);
  const [name, setName] = useState("");
  const [parsed, setParsed] = useState<ParsedStrategy | null>(null);
  const [previewing, setPreviewing] = useState(false);
  const [importing, setImporting] = useState(false);

  async function handlePreview() {
    if (!file) return;
    setPreviewing(true);
    setParsed(null);
    try {
      const formData = new FormData();
      formData.append("file", file);
      const res = await fetch("/api/strategies/preview", { method: "POST", body: formData });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Error al previsualizar el archivo.");
      setParsed(data as ParsedStrategy);
      if (!name) setName(file.name.replace(/\.[^.]+$/, ""));
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Error al previsualizar el archivo.");
    } finally {
      setPreviewing(false);
    }
  }

  async function handleConfirm() {
    if (!file || !parsed) return;
    setImporting(true);
    try {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("name", name);
      const res = await fetch("/api/strategies", { method: "POST", body: formData });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Error al importar la estrategia.");
      toast.success(`Estrategia importada: ${parsed.rows.length} artículos listos para generar.`);
      router.push(`/dashboard/strategies/${data.strategyId}`);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Error al importar la estrategia.");
    } finally {
      setImporting(false);
    }
  }

  const errorCount = parsed?.issues.filter((i) => i.severity === "error").length ?? 0;
  const warningCount = parsed?.issues.filter((i) => i.severity === "warning").length ?? 0;

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Importar estrategia</h1>
          <p className="text-sm text-muted-foreground">
            Sube el Excel/CSV con tu arquitectura de keywords. Los encabezados se detectan automáticamente.
          </p>
        </div>
        <Button variant="outline" asChild>
          <a href="/api/template">
            <Download className="size-4" /> Descargar plantilla de ejemplo
          </a>
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>1. Selecciona el archivo</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          <div className="flex flex-col gap-2">
            <Label htmlFor="file">Archivo (.xlsx, .xls o .csv)</Label>
            <Input
              id="file"
              type="file"
              accept=".xlsx,.xls,.csv"
              onChange={(e) => {
                setFile(e.target.files?.[0] ?? null);
                setParsed(null);
              }}
            />
          </div>
          <Button onClick={handlePreview} disabled={!file || previewing}>
            <Upload className="size-4" /> {previewing ? "Analizando..." : "Previsualizar"}
          </Button>
        </CardContent>
      </Card>

      {parsed && (
        <Card>
          <CardHeader>
            <CardTitle>2. Revisa la previsualización</CardTitle>
            <CardDescription>
              {parsed.rows.length} filas válidas detectadas. {errorCount} errores, {warningCount} avisos.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-4">
            {parsed.issues.length > 0 && (
              <div className="flex flex-col gap-1.5 rounded-md border p-3 text-sm">
                {parsed.issues.slice(0, 20).map((issue, idx) => (
                  <div key={idx} className="flex items-start gap-2">
                    <AlertTriangle
                      className={`mt-0.5 size-3.5 shrink-0 ${
                        issue.severity === "error" ? "text-destructive" : "text-warning"
                      }`}
                    />
                    <span>
                      {issue.rowNumber > 0 ? `Fila ${issue.rowNumber}: ` : ""}
                      {issue.message}
                    </span>
                  </div>
                ))}
                {parsed.issues.length > 20 && (
                  <div className="text-muted-foreground">
                    ...y {parsed.issues.length - 20} más.
                  </div>
                )}
              </div>
            )}

            {parsed.unmappedHeaders.length > 0 && (
              <div className="text-sm text-muted-foreground">
                Columnas no reconocidas (se ignorarán): {parsed.unmappedHeaders.join(", ")}
              </div>
            )}

            <div className="max-h-96 overflow-y-auto rounded-md border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Fila</TableHead>
                    <TableHead>Keyword principal</TableHead>
                    <TableHead>Cluster</TableHead>
                    <TableHead>Idioma</TableHead>
                    <TableHead>Tipo</TableHead>
                    <TableHead>Marca</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {parsed.rows.slice(0, 50).map((row) => (
                    <TableRow key={row.rowNumber}>
                      <TableCell>{row.rowNumber}</TableCell>
                      <TableCell className="max-w-64 truncate">{row.keywordPrincipal}</TableCell>
                      <TableCell>{row.cluster}</TableCell>
                      <TableCell>
                        <Badge variant="outline">{row.idioma}</Badge>
                      </TableCell>
                      <TableCell>{row.tipoContenido}</TableCell>
                      <TableCell>{row.empresaMarca}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>

            <div className="flex items-end gap-3">
              <div className="flex flex-1 flex-col gap-2">
                <Label htmlFor="name">Nombre de la estrategia</Label>
                <Input id="name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Ej. Blog CADIS Q3 2026" />
              </div>
              <Button onClick={handleConfirm} disabled={importing || parsed.rows.length === 0 || !name.trim()}>
                {importing ? "Importando..." : `Importar ${parsed.rows.length} filas`}
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
