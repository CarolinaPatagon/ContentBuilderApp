import Link from "next/link";
import { FileSpreadsheet, LayoutDashboard, Download } from "lucide-react";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col">
      <header className="border-b">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <Link href="/dashboard" className="font-semibold tracking-tight">
            Generador Masivo de Artículos SEO
          </Link>
          <nav className="flex items-center gap-4 text-sm text-muted-foreground">
            <Link href="/dashboard" className="flex items-center gap-1.5 hover:text-foreground">
              <LayoutDashboard className="size-4" /> Estrategias
            </Link>
            <Link href="/dashboard/import" className="flex items-center gap-1.5 hover:text-foreground">
              <FileSpreadsheet className="size-4" /> Importar
            </Link>
            <Link href="/dashboard/export" className="flex items-center gap-1.5 hover:text-foreground">
              <Download className="size-4" /> Exportar
            </Link>
          </nav>
        </div>
      </header>
      <main className="mx-auto w-full max-w-6xl flex-1 px-6 py-8">{children}</main>
    </div>
  );
}
