import { Loader2 } from "lucide-react";

export default function LoadingSpinner({ label = "Loading..." }) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 py-16" role="status" aria-live="polite">
      <Loader2 className="h-7 w-7 animate-spin text-stone-400" aria-hidden="true" />
      <p className="text-sm text-stone-500">{label}</p>
    </div>
  );
}