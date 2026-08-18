import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ChevronLeft, PackageOpen } from "lucide-react";
import { productService } from "../services/productService";
import { usePageMeta } from "../hooks/usePageMeta";
import { formatPeso, formatDate, normalizeCategory } from "../utils/format";
import HowToOrder from "../components/HowToOrder";
import ErrorMessage from "../components/ErrorMessage";
import LoadingSpinner from "../components/LoadingSpinner";

export default function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [activeImage, setActiveImage] = useState(0);

  usePageMeta({
    title: product ? `${product.name} | Tara na Thrift` : "Product | Tara na Thrift",
    description: product?.description,
  });

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError("");
    setActiveImage(0);
    productService
      .getProduct(id)
      .then((data) => {
        if (!active) return;
        if (!data) setError("This item could not be found. It may have been removed.");
        else setProduct(data);
      })
      .catch((err) => {
        if (active) setError(err.message);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [id]);

  if (loading) {
    return (
      <div className="mx-auto w-full max-w-7xl px-4 py-10 md:px-6">
        <LoadingSpinner label="Loading item..." />
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="mx-auto w-full max-w-7xl px-4 py-16 text-center md:px-6">
        <PackageOpen className="mx-auto h-12 w-12 text-stone-300" aria-hidden="true" />
        <h1 className="mt-4 font-display text-2xl font-semibold">
          {error ? "ITEM NOT FOUND" : "ITEM NOT FOUND"}
        </h1>
        <p className="mt-2 text-sm text-stone-500">
          {error || "This item could not be found."}
        </p>
        <Link to="/shop" className="btn-primary mt-8 inline-flex">
          <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          BACK TO SHOP
        </Link>
      </div>
    );
  }

  const sold = product.status === "sold";
  const images = product.images?.length ? product.images : [];

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-8 md:px-6 md:py-12">
      <Link
        to="/shop"
        className="mb-6 inline-flex items-center gap-1 text-xs font-bold tracking-wider text-stone-500 transition-colors hover:text-ink"
      >
        <ChevronLeft className="h-4 w-4" aria-hidden="true" />
        BACK TO SHOP
      </Link>

      {error && (
        <div className="mb-6">
          <ErrorMessage message={error} />
        </div>
      )}

      <div className="grid gap-8 lg:grid-cols-2 lg:gap-14">
        <div>
          <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-stone-900/5">
            {images[activeImage] ? (
              <img
                src={images[activeImage]}
                alt={product.name}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full items-center justify-center bg-stone-200">
                <span className="text-sm text-stone-400">No image</span>
              </div>
            )}
            {sold && (
              <div className="absolute inset-0 flex items-center justify-center bg-ink/60" aria-label="Sold out">
                <span className="-rotate-6 border-2 border-cream px-6 py-2 font-display text-3xl font-semibold tracking-widest text-cream md:text-4xl">
                  SOLD
                </span>
              </div>
            )}
          </div>

          {images.length > 1 && (
            <div className="mt-4 flex gap-3 overflow-x-auto pb-1" role="group" aria-label="Product images">
              {images.map((image, index) => (
                <button
                  key={image + index}
                  type="button"
                  onClick={() => setActiveImage(index)}
                  className={`h-20 w-16 shrink-0 overflow-hidden rounded-lg border-2 transition-colors ${
                    index === activeImage ? "border-ink" : "border-transparent hover:border-stone-300"
                  }`}
                  aria-label={`View product image ${index + 1}`}
                  aria-pressed={index === activeImage}
                >
                  <img src={image} alt="" loading="lazy" className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-[11px] font-bold tracking-wider uppercase shadow-sm ring-1 ring-stone-900/5">
            <span
              className={`h-1.5 w-1.5 rounded-full ${sold ? "bg-red-600" : "bg-emerald-600"}`}
              aria-hidden="true"
            />
            {sold ? "SOLD" : "AVAILABLE"}
          </span>

          <h1 className="mt-4 font-display text-2xl font-semibold md:text-4xl">
            {product.name}
          </h1>
          <p className="mt-3 font-display text-3xl font-semibold md:text-4xl">
            {formatPeso(product.price)}
          </p>

          <dl className="mt-8 space-y-4 border-t border-ink/10 pt-6 text-sm">
            <div className="flex justify-between gap-6">
              <dt className="font-semibold text-stone-500">CATEGORY</dt>
              <dd className="font-medium">{normalizeCategory(product.category)}</dd>
            </div>
            <div className="flex justify-between gap-6">
              <dt className="font-semibold text-stone-500">SIZE</dt>
              <dd className="font-medium">{product.size || "—"}</dd>
            </div>
            <div className="flex justify-between gap-6">
              <dt className="font-semibold text-stone-500">CONDITION</dt>
              <dd className="font-medium">{product.condition || "—"}</dd>
            </div>
            {product.createdAt && (
              <div className="flex justify-between gap-6">
                <dt className="font-semibold text-stone-500">ADDED</dt>
                <dd className="font-medium">{formatDate(product.createdAt)}</dd>
              </div>
            )}
          </dl>

          {product.description && (
            <div className="mt-8">
              <h2 className="text-xs font-bold tracking-widest text-stone-500">DESCRIPTION</h2>
              <p className="mt-2 text-sm leading-relaxed text-stone-700">
                {product.description}
              </p>
            </div>
          )}
        </div>
      </div>

      <HowToOrder variant="product" />
    </div>
  );
}