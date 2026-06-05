import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { computeBreakdown, fmtArs, fmtPct } from "@/lib/calc";
import AdSlot from "@/components/AdSlot";

export const dynamic = "force-dynamic";

export default async function Home() {
  const products = await prisma.product.findMany();
  const rows = products
    .map((p) => ({ p, b: computeBreakdown(p) }))
    .sort((a, b) => b.b.brechaPct - a.b.brechaPct);

  return (
    <div>
      <section className="mb-8">
        <h1 className="text-3xl font-bold text-navy mb-2">
          ¿Cuánto pagás de más por falta de competencia?
        </h1>
        <p className="text-navy/70 max-w-2xl">
          Comparamos el costo teórico de importar cada producto (precio FOB +
          flete, aranceles, tasa estadística e IVA, al tipo de cambio actual)
          contra el precio de góndola en Argentina. La brecha muestra cuánto más
          caro está acá.
        </p>
      </section>

      <div className="mb-6"><AdSlot /></div>

      {rows.length === 0 ? (
        <p className="text-navy/60">No hay productos cargados todavía.</p>
      ) : (
        <div className="overflow-hidden rounded-xl border border-navy/10 bg-white">
          <table className="w-full text-sm">
            <thead className="bg-navy text-white text-left">
              <tr>
                <th className="px-4 py-3">Producto</th>
                <th className="px-4 py-3">Costo teórico nacionalizado</th>
                <th className="px-4 py-3">Precio góndola</th>
                <th className="px-4 py-3">Brecha</th>
              </tr>
            </thead>
            <tbody>
              {rows.map(({ p, b }, i) => (
                <tr key={p.id} className={i % 2 ? "bg-slate-50" : ""}>
                  <td className="px-4 py-3">
                    <Link href={`/producto/${p.slug}`} className="font-medium text-brand hover:underline">
                      {p.name}
                    </Link>
                    <div className="text-xs text-navy/50">{p.category} · {p.unit}</div>
                  </td>
                  <td className="px-4 py-3">{fmtArs(b.teoricoArs)}</td>
                  <td className="px-4 py-3">{fmtArs(b.localPriceArs)}</td>
                  <td className="px-4 py-3">
                    <span className={`font-bold ${b.brechaPct >= 50 ? "text-amber" : "text-teal"}`}>
                      {fmtPct(b.brechaPct)}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
