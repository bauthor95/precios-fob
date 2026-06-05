export const dynamic = "force-static";

export default function Metodologia() {
  return (
    <article className="prose max-w-2xl">
      <h1 className="text-2xl font-bold text-navy mb-4">Metodología</h1>
      <p className="text-navy/80 mb-4">
        Para cada producto estimamos el <strong>costo teórico de importarlo y nacionalizarlo</strong>,
        y lo comparamos con el precio de góndola en Argentina. La diferencia es la <strong>brecha</strong>.
      </p>
      <h2 className="text-lg font-semibold text-navy mt-6 mb-2">Cómo calculamos el costo nacionalizado</h2>
      <ol className="list-decimal pl-6 text-navy/80 space-y-1">
        <li>Partimos del <strong>precio FOB</strong> en origen (USD por unidad).</li>
        <li>Sumamos <strong>flete y seguro</strong> para llegar al valor <strong>CIF</strong>.</li>
        <li>Aplicamos el <strong>arancel</strong> (derecho de importación) sobre el CIF.</li>
        <li>Aplicamos la <strong>tasa estadística</strong> (3%) sobre el CIF.</li>
        <li>Sobre la base (CIF + arancel + tasa) aplicamos el <strong>IVA</strong> (21%).</li>
        <li>Convertimos a pesos con el <strong>tipo de cambio</strong> de referencia.</li>
      </ol>
      <h2 className="text-lg font-semibold text-navy mt-6 mb-2">Limitaciones</h2>
      <p className="text-navy/80">
        Son estimaciones con supuestos públicos. No incluyen costos logísticos internos,
        márgenes minoristas, percepciones impositivas ni fluctuaciones diarias del tipo de cambio.
        El objetivo es ilustrar el orden de magnitud de la brecha, no fijar un precio exacto.
      </p>
      <h2 className="text-lg font-semibold text-navy mt-6 mb-2">Fuentes</h2>
      <p className="text-navy/80">
        FOB internacional: World Bank Pink Sheet y UN Comtrade. Precio local: relevamiento de
        góndola y fuentes públicas. Aranceles y NCM: Nomenclatura Común del Mercosur.
      </p>
    </article>
  );
}
