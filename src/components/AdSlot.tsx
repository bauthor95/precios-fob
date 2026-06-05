export default function AdSlot({ label = "Espacio publicitario" }: { label?: string }) {
  return (
    <div className="border border-dashed border-navy/20 rounded-lg bg-white/60 text-navy/40 text-xs flex items-center justify-center h-24">
      {label}
    </div>
  );
}
