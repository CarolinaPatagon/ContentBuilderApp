"use client";

import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { CheckCircle2, RefreshCw, Save, XCircle } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import type { FaqItem, GeneratedArticle } from "@/lib/types";

function ChecklistRow({ ok, label }: { ok: boolean; label: string }) {
  return (
    <div className="flex items-center gap-2 text-sm">
      {ok ? <CheckCircle2 className="size-4 text-success" /> : <XCircle className="size-4 text-destructive" />}
      <span>{label}</span>
    </div>
  );
}

export default function ArticleReviewPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();

  const [article, setArticle] = useState<GeneratedArticle | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [approving, setApproving] = useState(false);
  const [regenerating, setRegenerating] = useState(false);
  const [instruction, setInstruction] = useState("");

  const [titleH1, setTitleH1] = useState("");
  const [contentMarkdown, setContentMarkdown] = useState("");
  const [faq, setFaq] = useState<FaqItem[]>([]);
  const [metaTitle, setMetaTitle] = useState("");
  const [metaDescription, setMetaDescription] = useState("");
  const [slug, setSlug] = useState("");

  async function load() {
    setLoading(true);
    try {
      const res = await fetch(`/api/articles/${id}`);
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      const a: GeneratedArticle = data.article;
      setArticle(a);
      setTitleH1(a.titleH1);
      setContentMarkdown(a.contentMarkdown);
      setFaq(a.faq);
      setMetaTitle(a.metadata.title);
      setMetaDescription(a.metadata.metaDescription);
      setSlug(a.metadata.slug);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Error al cargar el artículo.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  async function handleSave() {
    if (!article) return;
    setSaving(true);
    try {
      const res = await fetch(`/api/articles/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          titleH1,
          contentMarkdown,
          faq,
          metadata: { ...article.metadata, title: metaTitle, metaDescription, slug },
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      setArticle(data.article);
      toast.success("Cambios guardados.");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Error al guardar.");
    } finally {
      setSaving(false);
    }
  }

  async function handleApprove() {
    setApproving(true);
    try {
      await handleSave();
      const res = await fetch(`/api/articles/${id}/approve`, { method: "POST" });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      setArticle(data.article);
      toast.success("Artículo aprobado.");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Error al aprobar.");
    } finally {
      setApproving(false);
    }
  }

  async function handleRegenerate() {
    setRegenerating(true);
    try {
      const res = await fetch(`/api/articles/${id}/regenerate`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ instruction: instruction || undefined }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      toast.success("Artículo regenerado.");
      setInstruction("");
      await load();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Error al regenerar.");
    } finally {
      setRegenerating(false);
    }
  }

  if (loading || !article) return <div className="text-sm text-muted-foreground">Cargando...</div>;

  const checklist = article.checklist;

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">{article.keywordPrincipal}</h1>
          <div className="mt-1 flex items-center gap-2">
            <Badge variant="outline">{article.empresaMarca}</Badge>
            <Badge variant="outline">{article.idioma}</Badge>
            <Badge variant={article.status === "aprobado" ? "success" : "secondary"}>{article.status}</Badge>
          </div>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={() => router.push(`/dashboard/strategies/${article.strategyId}`)}>
            Volver a la estrategia
          </Button>
          <Button variant="outline" onClick={handleSave} disabled={saving}>
            <Save className="size-4" /> {saving ? "Guardando..." : "Guardar"}
          </Button>
          <Button onClick={handleApprove} disabled={approving}>
            <CheckCircle2 className="size-4" /> {approving ? "Aprobando..." : "Aprobar"}
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="flex flex-col gap-4 lg:col-span-2">
          <Card>
            <CardContent className="flex flex-col gap-4 pt-6">
              <div className="flex flex-col gap-2">
                <Label>H1</Label>
                <Input value={titleH1} onChange={(e) => setTitleH1(e.target.value)} />
              </div>
              <div className="flex flex-col gap-2">
                <Label>Contenido (Markdown)</Label>
                <Textarea
                  value={contentMarkdown}
                  onChange={(e) => setContentMarkdown(e.target.value)}
                  className="min-h-96 font-mono text-xs"
                />
              </div>
              <div className="flex flex-col gap-2">
                <Label>FAQ</Label>
                {faq.map((item, idx) => (
                  <div key={idx} className="flex flex-col gap-1 rounded-md border p-2">
                    <Input
                      value={item.question}
                      onChange={(e) => {
                        const next = [...faq];
                        next[idx] = { ...next[idx], question: e.target.value };
                        setFaq(next);
                      }}
                      placeholder="Pregunta"
                    />
                    <Textarea
                      value={item.answer}
                      onChange={(e) => {
                        const next = [...faq];
                        next[idx] = { ...next[idx], answer: e.target.value };
                        setFaq(next);
                      }}
                      placeholder="Respuesta"
                      className="min-h-20"
                    />
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">Regenerar</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col gap-2">
              <Textarea
                value={instruction}
                onChange={(e) => setInstruction(e.target.value)}
                placeholder="Opcional: instrucción específica (ej. 'añade una tabla comparativa más detallada', 'amplía la sección de FAQ')"
              />
              <Button variant="outline" onClick={handleRegenerate} disabled={regenerating} className="w-fit">
                <RefreshCw className="size-4" /> {regenerating ? "Regenerando..." : "Regenerar artículo completo"}
              </Button>
            </CardContent>
          </Card>
        </div>

        <div className="flex flex-col gap-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Metadatos</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col gap-3">
              <div className="flex flex-col gap-1">
                <Label className="text-xs">Title tag</Label>
                <Input value={metaTitle} onChange={(e) => setMetaTitle(e.target.value)} />
                <span className="text-xs text-muted-foreground">{metaTitle.length}/60</span>
              </div>
              <div className="flex flex-col gap-1">
                <Label className="text-xs">Meta description</Label>
                <Textarea value={metaDescription} onChange={(e) => setMetaDescription(e.target.value)} className="min-h-20" />
                <span className="text-xs text-muted-foreground">{metaDescription.length}/155</span>
              </div>
              <div className="flex flex-col gap-1">
                <Label className="text-xs">Slug</Label>
                <Input value={slug} onChange={(e) => setSlug(e.target.value)} />
              </div>
              <div className="flex flex-wrap gap-1">
                {article.metadata.tags.map((t) => (
                  <Badge key={t} variant="secondary">
                    {t}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">Checklist de calidad</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col gap-2">
              <ChecklistRow ok={checklist.keywordInTitle} label="Keyword en el title" />
              <ChecklistRow ok={checklist.keywordInFirstParagraph} label="Keyword en el primer párrafo" />
              <ChecklistRow ok={checklist.headerStructureOk} label="Estructura de headers (H2/H3)" />
              <ChecklistRow ok={checklist.hasDirectAnswerIntro} label="Introducción con respuesta directa (AI SEO)" />
              <Separator />
              <div className="text-sm text-muted-foreground">
                {checklist.wordCount} palabras
                {checklist.wordCountVsTarget !== null && ` (${checklist.wordCountVsTarget}% del objetivo)`}
              </div>
              <div className="text-sm text-muted-foreground">{checklist.internalLinksUsed} enlaces internos</div>
              <div className="text-sm text-muted-foreground">{checklist.faqCount} preguntas FAQ</div>
              <div className="text-sm text-muted-foreground">
                Confianza intención de búsqueda: {checklist.searchIntentConfidence}%
              </div>
              <Separator />
              <div className="text-sm">
                <span className="font-medium">CTA sugerido:</span> {checklist.ctaPlacementSuggestion}
              </div>
              <div className="text-sm">
                <span className="font-medium">Prueba social sugerida:</span> {checklist.socialProofSuggestion}
              </div>
              {checklist.notes.length > 0 && (
                <ul className="list-disc pl-4 text-xs text-muted-foreground">
                  {checklist.notes.map((n, i) => (
                    <li key={i}>{n}</li>
                  ))}
                </ul>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">Schema JSON-LD</CardTitle>
            </CardHeader>
            <CardContent>
              <Tabs defaultValue="0">
                <TabsList>
                  {article.metadata.jsonLd.map((block, i) => (
                    <TabsTrigger key={i} value={String(i)}>
                      {String((block as { "@type"?: string })["@type"] ?? `Bloque ${i + 1}`)}
                    </TabsTrigger>
                  ))}
                </TabsList>
                {article.metadata.jsonLd.map((block, i) => (
                  <TabsContent key={i} value={String(i)}>
                    <pre className="max-h-64 overflow-auto rounded-md bg-muted p-2 text-xs">
                      {JSON.stringify(block, null, 2)}
                    </pre>
                  </TabsContent>
                ))}
              </Tabs>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
