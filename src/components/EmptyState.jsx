import { PackageOpen } from "lucide-react";

export default function EmptyState({ title, message, action }) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 rounded-xl border border-dashed border-stone-300 py-20 text-center">
      <PackageOpen className="h-10 w-10 text-stone-300" aria-hidden="true" />
      <h3 className="font-display text-xl font-semibold">{title}</h3>
      <p className="max-w-sm text-sm text-stone-500">{message}</p>
      {action}
    </div>
  );
}