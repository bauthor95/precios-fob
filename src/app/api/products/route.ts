import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { computeBreakdown } from "@/lib/calc";

export const dynamic = "force-dynamic";

function checkAuth(req: NextRequest): boolean {
  const pass = req.headers.get("x-admin-password");
  return !!process.env.ADMIN_PASSWORD && pass === process.env.ADMIN_PASSWORD;
}

export async function GET() {
  const products = await prisma.product.findMany({ orderBy: { name: "asc" } });
  const withGap = products.map((p) => ({ ...p, breakdown: computeBreakdown(p) }));
  return NextResponse.json(withGap);
}

export async function POST(req: NextRequest) {
  if (!checkAuth(req)) return NextResponse.json({ error: "No autorizado" }, { status: 401 });
  const body = await req.json();
  const { id, regulations, breakdown, createdAt, updatedAt, ...rest } = body;

  const data = {
    slug: String(rest.slug),
    name: String(rest.name),
    category: String(rest.category ?? "Granos"),
    unit: String(rest.unit ?? "kg"),
    ncm: rest.ncm ? String(rest.ncm) : null,
    description: rest.description ? String(rest.description) : null,
    fobUsd: Number(rest.fobUsd),
    freightInsuranceUsd: Number(rest.freightInsuranceUsd ?? 0),
    arancelPct: Number(rest.arancelPct ?? 0),
    tasaEstadisticaPct: Number(rest.tasaEstadisticaPct ?? 3),
    ivaPct: Number(rest.ivaPct ?? 21),
    fxArs: Number(rest.fxArs),
    localPriceArs: Number(rest.localPriceArs),
    localSource: rest.localSource ? String(rest.localSource) : null,
    fobSource: rest.fobSource ? String(rest.fobSource) : null,
  };

  const saved = await prisma.product.upsert({
    where: { slug: data.slug },
    update: data,
    create: data,
  });
  return NextResponse.json(saved);
}

export async function DELETE(req: NextRequest) {
  if (!checkAuth(req)) return NextResponse.json({ error: "No autorizado" }, { status: 401 });
  const slug = req.nextUrl.searchParams.get("slug");
  if (!slug) return NextResponse.json({ error: "Falta slug" }, { status: 400 });
  await prisma.product.delete({ where: { slug } });
  return NextResponse.json({ ok: true });
}
