export type ProductLike = {
  fobUsd: number;
  freightInsuranceUsd: number;
  arancelPct: number;
  tasaEstadisticaPct: number;
  ivaPct: number;
  fxArs: number;
  localPriceArs: number;
};

export type Breakdown = {
  fobUsd: number;
  cifUsd: number;
  arancelUsd: number;
  tasaUsd: number;
  baseIvaUsd: number;
  ivaUsd: number;
  totalUsd: number;        // costo nacionalizado por unidad (USD)
  teoricoArs: number;      // costo nacionalizado por unidad (ARS)
  localPriceArs: number;
  brechaPct: number;       // cuánto más caro está la góndola vs el teórico
  brechaArs: number;       // diferencia absoluta en ARS
};

export function computeBreakdown(p: ProductLike): Breakdown {
  const cifUsd = p.fobUsd + p.freightInsuranceUsd;
  const arancelUsd = cifUsd * (p.arancelPct / 100);
  const tasaUsd = cifUsd * (p.tasaEstadisticaPct / 100);
  const baseIvaUsd = cifUsd + arancelUsd + tasaUsd;
  const ivaUsd = baseIvaUsd * (p.ivaPct / 100);
  const totalUsd = baseIvaUsd + ivaUsd;
  const teoricoArs = totalUsd * p.fxArs;
  const brechaPct = teoricoArs > 0 ? (p.localPriceArs / teoricoArs - 1) * 100 : 0;
  const brechaArs = p.localPriceArs - teoricoArs;
  return {
    fobUsd: p.fobUsd,
    cifUsd,
    arancelUsd,
    tasaUsd,
    baseIvaUsd,
    ivaUsd,
    totalUsd,
    teoricoArs,
    localPriceArs: p.localPriceArs,
    brechaPct,
    brechaArs,
  };
}

export function fmtArs(n: number): string {
  return new Intl.NumberFormat("es-AR", { style: "currency", currency: "ARS", maximumFractionDigits: 0 }).format(n);
}

export function fmtUsd(n: number): string {
  return new Intl.NumberFormat("es-AR", { style: "currency", currency: "USD", maximumFractionDigits: 2 }).format(n);
}

export function fmtPct(n: number): string {
  return `${n >= 0 ? "+" : ""}${n.toFixed(0)}%`;
}
