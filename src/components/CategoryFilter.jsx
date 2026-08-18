import { CATEGORIES } from "../utils/format";

export default function CategoryFilter({ categories = CATEGORIES, active, onChange }) {
  const all = ["ALL", ...categories];

  return (
    <div
      className="hide-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 pb-1 md:mx-0 md:flex-wrap md:px-0"
      role="group"
      aria-label="Filter by category"
    >
      {all.map((category) => {
        const isActive = category === active;
        return (
          <button
            key={category}
            type="button"
            onClick={() => onChange(category)}
            className={`chip ${
              isActive
                ? "border-ink bg-ink text-cream"
                : "border-stone-300 bg-white text-stone-600 hover:border-ink hover:text-ink"
            }`}
            aria-pressed={isActive}
          >
            {category}
          </button>
        );
      })}
    </div>
  );
}