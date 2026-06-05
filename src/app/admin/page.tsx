"use client";

import { useEffect, useState, useCallback } from "react";

type Product = {
  id?: string;
  slug: string;
  name: string;
  category: string;
  unit: string;
  ncm?: string | null;
  description?: string | null;
  fobUsd: number;
  freightInsuranceUsd: number;
  arancelPct: number;
  tasaEstadisticaPct: number;
  ivaPct: number;
  fxArs: number;
  localPriceArs: number;
  localSource?: string | null;
  fobSource?: string | null;
  breakdown?: { teoricoArs: number; brechaPct: number };
};

const EMPTY: Product = {
  slug: "", name: "", category: "Granos", unit: "kg", ncm: "", description: "",
  fobUsd: 0, freightInsuranceUsd: 0, arancelPct: 0, tasaEstadisticaPct: 3,
  ivaPct: 21, fxArs: 1180, localPriceArs: 0, localSource: "", fobSource: "",
};

const NUM_FIELDS = ["fobUsd","freightInsuranceUsd","arancelPct","tasaEstadisticaPct","ivaPct","fxArs","localPriceArs"];

export default function Admin() {
  const [pass, setPass] = useState("");
  const [authed, setAuthed] = useState(false);
  const [products, setProducts] = useState<Product[]>([]);
  const [form, setForm] = useState<Product>(EMPTY);
  const [msg, setMsg] = useState("");

  const load = useCallback(async () => {
    const res = await fetch("/api/products");
    if (res.ok) setProducts(await res.json());
  }, []);

  useEffect(() => { if (authed) load(); }, [authed, load]);

  async function save() {
    setMsg("Guardando...");
    const res = await fetch("/api/products", {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-admin-password": pass },
      body: JSON.stringify(form),
    });
    if (res.status === 401) { setMsg("Contraseña incorrecta"); return; }
    if (!res.ok) { setMsg("Error al guardar"); return; }
    setMsg("Guardado ✓");
    setForm(EMPTY);
    load();
  }

  async function remove(slug: string) {
    if (!confirm(`¿Borrar ${slug}?`)) return;
    const res = await fetch(`/api/products?slug=${encodeURIComponent(slug)}`, {
      method: "DELETE",
      headers: { "x-admin-password": pass },
    });
    if (res.ok) load(); else setMsg("Error al borrar");
  }

  function edit(p: Product) {
    setForm({ ...EMPTY, ...p });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function set<K extends keyof Product>(k: K, v: string) {
    setForm((f) => ({ ...f, [k]: NUM_FIELDS.includes(k as string) ? Number(v) : v }));
  }

  if (!authed) {
    return (
      <div className="max-w-sm mx-auto mt-10">
        <h1 className="text-xl font-bold text-navy mb-3">Panel de administración</h1>
        <p className="text-sm text-navy/60 mb-3">Ingresá la contraseña (variable ADMIN_PASSWORD).</p>
        <input
          type="password" value={pass} onChange={(e) => setPass(e.target.value)}
          placeholder="Contraseña"
          className="w-full border border-navy/20 rounded px-3 py-2 mb-3"
        />
        <button onClick={() => setAuthed(true)} disabled={!pass}
          className="w-full bg-navy text-white rounded py-2 disabled:opacity-50">
          Entrar
        </button>
      </div>
    );
  }

  const labels: Record<string, string> = {
    slug: "Slug (único)", name: "Nombre", category: "Categoría", unit: "Unidad",
    ncm: "NCM", description: "Descripción", fobUsd: "FOB (USD)",
    freightInsuranceUsd: "Flete+seguro (USD)", arancelPct: "Arancel %",
    tasaEstadisticaPct: "Tasa estadística %", ivaPct: "IVA %", fxArs: "TC ARS/USD",
    localPriceArs: "Precio góndola (ARS)", localSource: "Fuente local", fobSource: "Fuente FOB",
  };

  return (
    <div>
      <h1 className="text-xl font-bold text-navy mb-4">Cargar / editar producto</h1>
      <div className="grid md:grid-cols-2 gap-3 mb-3">
        {(Object.keys(labels) as (keyof Product)[]).map((k) => (
          <label key={k} className="text-sm">
            <span className="block text-navy/60 mb-1">{labels[k as string]}</span>
            <input
              value={(form[k] as string | number) ?? ""}
              onChange={(e) => set(k, e.target.value)}
              type={NUM_FIELDS.includes(k as string) ? "number" : "text"}
              step="any"
              className="w-full border border-navy/20 rounded px-3 py-2"
            />
          </label>
        ))}
      </div>
      <div className="flex items-center gap-3 mb-8">
        <button onClick={save} className="bg-teal text-white rounded px-5 py-2">Guardar</button>
        <button onClick={() => setForm(EMPTY)} className="text-navy/60 text-sm">Limpiar</button>
        <span className="text-sm text-navy/60">{msg}</span>
      </div>

      <h2 className="text-lg font-semibold text-navy mb-3">Productos cargados ({products.length})</h2>
      <div className="overflow-hidden rounded-xl border border-navy/10 bg-white">
        <table className="w-full text-sm">
          <thead className="bg-navy text-white text-left">
            <tr><th className="px-3 py-2">Nombre</th><th className="px-3 py-2">Brecha</th><th className="px-3 py-2"></th></tr>
          </thead>
          <tbody>
            {products.map((p) => (
              <tr key={p.slug} className="border-t border-navy/5">
                <td className="px-3 py-2">{p.name}<div className="text-xs text-navy/40">{p.slug}</div></td>
                <td className="px-3 py-2 font-medium text-amber">
                  {p.breakdown ? `+${p.breakdown.brechaPct.toFixed(0)}%` : "-"}
                </td>
                <td className="px-3 py-2 text-right">
                  <button onClick={() => edit(p)} className="text-brand mr-3">Editar</button>
                  <button onClick={() => remove(p.slug)} className="text-red-600">Borrar</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
