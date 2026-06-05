import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "Precios FOB | Transparencia de precios de importación en Argentina",
  description:
    "Comparamos el precio internacional FOB nacionalizado contra el precio de góndola en Argentina para mostrar la brecha por falta de competencia importadora.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body className="min-h-screen flex flex-col">
        <header className="bg-navy text-white">
          <div className="max-w-5xl mx-auto px-4 py-4 flex items-center justify-between">
            <Link href="/" className="font-bold text-lg tracking-tight">
              Precios<span className="text-amber">FOB</span>
            </Link>
            <nav className="flex gap-5 text-sm">
              <Link href="/" className="hover:text-amber">Ranking</Link>
              <Link href="/metodologia" className="hover:text-amber">Metodología</Link>
            </nav>
          </div>
        </header>
        <main className="flex-1 max-w-5xl w-full mx-auto px-4 py-8">{children}</main>
        <footer className="bg-navy text-white/70 text-xs">
          <div className="max-w-5xl mx-auto px-4 py-6">
            Datos de referencia con fines de transparencia. Los cálculos son estimaciones
            sobre supuestos públicos (FOB, flete/seguro, aranceles, IVA y tipo de cambio).
          </div>
        </footer>
      </body>
    </html>
  );
}
