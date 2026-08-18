import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { productService } from "../services/productService";
import { usePageMeta } from "../hooks/usePageMeta";
import { CATEGORIES, normalizeCategory } from "../utils/format";
import ErrorMessage from "../components/ErrorMessage";
import LoadingSpinner from "../components/LoadingSpinner";

export default function Categories() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  usePageMeta({
    title: "Categories | Tara na Thrift",
    description: "Browse thrift finds by category — shirts, pants, hoodies, bags and more.",
  });

  useEffect(() => {
    let active = true;
    productService
      .getProducts()
      .then((data) => active && setProducts(data))
      .catch((err) => active && setError(err.message))
      .finally(() => active && setLoading(false));
    return () => {
      active = false;
    };
  }, []);

  const counts = (category) =>
    products.filter(
      (p) => normalizeCategory(p.category) === category && p.status === "available",
    ).length;

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-10 md:px-6 md:py-14">
      <header className="mb-8">
        <h1 className="font-display text-3xl font-semibold md:text-4xl">CATEGORIES</h1>
        <p className="mt-2 text-sm text-stone-500">
          Find your style by category. Tap one to browse its items.
        </p>
      </header>

      <ErrorMessage message={error} />

      {loading ? (
        <LoadingSpinner label="Loading categories..." />
      ) : (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
          {CATEGORIES.map((category) => (
            <Link
              key={category}
              to={`/shop?category=${encodeURIComponent(category)}`}
              className="group rounded-xl border border-stone-300 bg-white p-6 text-center transition-colors hover:border-ink hover:bg-ink hover:text-cream"
            >
              <p className="text-sm font-semibold">{category}</p>
              <p className="mt-1 text-xs text-stone-400 transition-colors group-hover:text-stone-300">
                {counts(category)} available
              </p>
            </Link>
          ))}
        </div>
      )}

      <div className="mt-10 text-center">
        <Link to="/shop" className="btn-outline btn-lg">
          BROWSE ALL ITEMS
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}