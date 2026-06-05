import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { computeBreakdown, fmtArs, fmtUsd, fmtPct } from "@/lib/calc";
import AdSlot from "@/components/AdSlot";

export const dynamic = "force-dynamic";

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = await prisma.product.findUnique({
    where: { slug },
    include: { regulations: true },
  });
  if (!product) notFound();

  const b = computeBreakdown(product);

  const rows: [string, string][] = [
    ["Precio FOB (origen)", fmtUsd(b.fobUsd)],
    ["+ Flete y seguro", fmtUsd(product.freightInsuranceUsd)],
    ["= Valor CIF", fmtUsd(b.cifUsd)],
    [`+ Arancel (${product.arancelPct}%)`, fmtUsd(b.arancelUsd)],
    [`+ Tasa estadística (${product.tasaEstadisticaPct}%)`, fmtUsd(b.tasaUsd)],
    [`+ IVA (${product.ivaPct}%)`, fmtUsd(b.ivaUsd)],
    ["= Costo nacionalizado (USD)", fmtUsd(b.totalUsd)],
    [`Tipo de cambio (ARS/USD)`, b.teoricoArs > 0 ? product.fxArs.toLocaleString("es-AR") : "-"],
    ["= Costo teórico nacionalizado (ARS)", fmtArs(b.teoricoArs)],
  ];

  return (
    <div>
      <Link href="/" className="text-sm text-brand hover:underline">&larr; Volver al ranking</Link>

      <h1 className="text-2xl font-bold text-navy mt-3 mb-1">{product.name}</h1>
      <div className="text-sm text-navy/50 mb-4">
        {product.category} · por {product.unit}
        {product.ncm ? ` · NCM ${product.ncm}` : ""}
      </div>
      {product.description && <p className="text-navy/70 mb-6 max-w-2xl">{product.description}</p>}

      <div className="grid md:grid-cols-3 gap-4 mb-8">
        <div className="rounded-xl border border-navy/10 bg-white p-4">
          <div className="text-xs text-navy/50">Costo teórico nacionalizado</div>
          <div className="text-2xl font-bold text-navy">{fmtArs(b.teoricoArs)}</div>
        </div>
        <div className="rounded-xl border border-navy/10 bg-white p-4">
          <div className="text-xs text-navy/50">Precio de góndola</div>
          <div className="text-2xl font-bold text-navy">{fmtArs(b.localPriceArs)}</div>
        </div>
        <div className="rounded-xl border border-amber/40 bg-amber/10 p-4">
          <div className="text-xs text-navy/50">Brecha</div>
          <div className="text-2xl font-bold text-amber">{fmtPct(b.brechaPct)}</div>
          <div className="text-xs text-navy/50">{fmtArs(b.brechaArs)} por {product.unit}</div>
        </div>
      </div>

      <h2 className="text-lg font-semibold text-navy mb-3">Desglose del costo de importación</h2>
      <div className="overflow-hidden rounded-xl border border-navy/10 bg-white mb-8">
        <table className="w-full text-sm">
          <tbody>
            {rows.map(([k, v], i) => (
              <tr key={k} className={i % 2 ? "bg-slate-50" : ""}>
                <td className="px-4 py-2 text-navy/70">{k}</td>
                <td className="px-4 py-2 text-right font-medium">{v}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mb-8"><AdSlot /></div>

      {product.regulations.length > 0 && (
        <>
          <h2 className="text-lg font-semibold text-navy mb-3">Normativa de importación</h2>
          <div className="space-y-3 mb-8">
            {product.regulations.map((r) => (
              <div key={r.id} className="rounded-lg border border-navy/10 bg-white p-4">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-semibold bg-navy text-white rounded px-2 py-0.5">{r.organism}</span>
                  <span className="font-medium text-navy">{r.title}</span>
                </div>
                <p className="text-sm text-navy/70 mt-1">{r.detail}</p>
                {r.url && (
                  <a href={r.url} target="_blank" rel="noreferrer" className="text-xs text-brand hover:underline">
                    Más info &rarr;
                  </a>
                )}
              </div>
            ))}
          </div>
        </>
      )}

      <p className="text-xs text-navy/50">
        Fuentes: FOB — {product.fobSource ?? "n/d"}; precio local — {product.localSource ?? "n/d"}.
        Cálculo estimado con fines de transparencia. Ver <Link href="/metodologia" className="text-brand hover:underline">metodología</Link>.
      </p>
    </div>
  );
}
