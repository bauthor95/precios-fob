import Link from "next/link";
export default function NotFound() {
  return (
    <div className="text-center py-20">
      <h1 className="text-2xl font-bold text-navy mb-2">Producto no encontrado</h1>
      <Link href="/" className="text-brand hover:underline">Volver al ranking</Link>
    </div>
  );
}
