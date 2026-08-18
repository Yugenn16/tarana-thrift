import { useMemo, useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { productService } from "../services/productService";
import { useSettings } from "../context/SettingsContext";
import { usePageMeta } from "../hooks/usePageMeta";
import ProductGrid from "../components/ProductGrid";
import HowToOrder from "../components/HowToOrder";
import ErrorMessage from "../components/ErrorMessage";
import { CATEGORIES } from "../utils/format";

export default function Home() {
  const { settings } = useSettings();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  usePageMeta();

  useEffect(() => {
    let active = true;
    productService
      .getProducts()
      .then((data) => {
        if (active) setProducts(data);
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
  }, []);

  const newArrivals = useMemo(() => {
    const available = products.filter((p) => p.status === "available");
    const sold = products.filter((p) => p.status !== "available");
    return [...available, ...sold].slice(0, 8);
  }, [products]);

  return (
    <>
      <section className="mx-auto w-full max-w-7xl px-4 pt-14 pb-8 text-center md:px-6 md:pt-20 md:pb-10">
        <h1 className="font-display text-3xl font-semibold tracking-tight md:text-5xl">
          {settings.name.toUpperCase()}
        </h1>
        <p className="mt-3 font-display text-lg text-stone-700 italic md:text-2xl">
          {settings.tagline}
        </p>
        <p className="mx-auto mt-3 max-w-md text-sm text-stone-500">
          Curated thrift finds at affordable prices.
        </p>
        <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link to="/shop" className="btn-primary btn-lg">
            SHOP ITEMS
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <a
            href={settings.facebook}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline btn-lg"
          >
            MESSAGE US ON FACEBOOK
          </a>
        </div>
      </section>

      {error && (
        <div className="mx-auto w-full max-w-7xl px-4 md:px-6">
          <ErrorMessage message={error} />
        </div>
      )}

      <section className="mx-auto w-full max-w-7xl px-4 py-10 md:px-6" aria-labelledby="new-arrivals">
        <div className="mb-6 flex items-end justify-between gap-4">
          <div>
            <h2 id="new-arrivals" className="font-display text-2xl font-semibold md:text-3xl">
              NEW ARRIVALS
            </h2>
            <p className="mt-1 text-sm text-stone-500">Fresh finds, just added.</p>
          </div>
          <Link to="/shop" className="btn-ghost shrink-0 text-xs font-bold tracking-wider">
            VIEW ALL <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
        <ProductGrid products={newArrivals} loading={loading} />
      </section>

      <section className="mx-auto w-full max-w-7xl px-4 py-10 md:px-6" aria-labelledby="categories">
        <h2 id="categories" className="mb-6 font-display text-2xl font-semibold md:text-3xl">
          CATEGORIES
        </h2>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
          {CATEGORIES.map((category) => (
            <Link
              key={category}
              to={`/shop?category=${encodeURIComponent(category)}`}
              className="group rounded-xl border border-stone-300 bg-white px-4 py-5 text-center transition-colors hover:border-ink hover:bg-ink hover:text-cream"
            >
              <span className="text-sm font-semibold">{category}</span>
            </Link>
          ))}
        </div>
        <div className="mt-8 text-center">
          <Link to="/shop" className="btn-outline btn-lg">
            SHOP ALL ITEMS
          </Link>
        </div>
      </section>

      <HowToOrder variant="home" />
    </>
  );
}