const OPTIONS = [
  { value: "available", label: "AVAILABLE" },
  { value: "all", label: "ALL" },
  { value: "sold", label: "SOLD" },
];

export default function StatusFilter({ value, onChange }) {
  return (
    <div
      className="flex items-center gap-1 rounded-full border border-stone-300 bg-white p-1"
      role="group"
      aria-label="Filter by status"
    >
      {OPTIONS.map((option) => {
        const isActive = value === option.value;
        return (
          <button
            key={option.value}
            type="button"
            onClick={() => onChange(option.value)}
            className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
              isActive
                ? "bg-ink text-cream"
                : "text-stone-500 hover:text-ink"
            }`}
            aria-pressed={isActive}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}