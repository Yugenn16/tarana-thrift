import { Link } from "react-router-dom";
import { formatPeso, normalizeCategory } from "../utils/format";

export default function ProductCard({ product }) {
  const sold = product.status === "sold";
  const image = product.images?.[0];

  return (
    <Link
      to={`/product/${product.id}`}
      className="group flex flex-col overflow-hidden rounded-xl bg-white shadow-sm ring-1 ring-stone-900/5 transition-shadow duration-200 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
      aria-label={`View ${product.name}`}
    >
      <div className="relative aspect-[4/5] overflow-hidden bg-stone-200">
        {image ? (
          <img
            src={image}
            alt={product.name}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="flex h-full items-center justify-center bg-stone-200" aria-hidden="true">
            <span className="text-xs text-stone-400">No image</span>
          </div>
        )}
        {sold && (
          <div
            className="absolute inset-0 flex items-center justify-center bg-ink/60"
            aria-label="Sold out"
          >
            <span className="-rotate-6 border-2 border-cream/90 px-4 py-1.5 font-display text-xl font-semibold tracking-widest text-cream md:text-2xl">
              SOLD
            </span>
          </div>
        )}
        {!sold && (
          <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-bold tracking-wide text-emerald-800 backdrop-blur">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-600" aria-hidden="true" />
            AVAILABLE
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-1.5 p-4">
        <p className="text-[11px] font-semibold tracking-wider text-stone-400 uppercase">
          {normalizeCategory(product.category)}
        </p>
        <h3 className="line-clamp-2 text-sm font-semibold leading-snug md:text-base">
          {product.name}
        </h3>
        <p className="font-display text-lg font-semibold text-ink md:text-xl">
          {formatPeso(product.price)}
        </p>
        <p className="text-xs text-stone-500">Size: {product.size || "—"}</p>
        <span className="mt-2 inline-flex items-center justify-center rounded-lg border border-ink/15 px-4 py-2 text-xs font-bold tracking-wider transition-colors group-hover:border-ink group-hover:bg-ink group-hover:text-cream">
          VIEW ITEM
        </span>
      </div>
    </Link>
  );
}