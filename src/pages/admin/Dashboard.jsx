import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Package, Plus, CheckCircle2, CircleDot, ArrowRight } from "lucide-react";
import { productService } from "../../services/productService";
import { usePageMeta } from "../../hooks/usePageMeta";
import { formatPeso, normalizeCategory } from "../../utils/format";
import LoadingSpinner from "../../components/LoadingSpinner";
import ErrorMessage from "../../components/ErrorMessage";

export default function Dashboard() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  usePageMeta({ title: "Dashboard | Tara na Thrift Admin" });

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

  const total = products.length;
  const available = products.filter((p) => p.status === "available").length;
  const sold = total - available;

  const stats = [
    {
      label: "TOTAL ITEMS",
      value: total,
      icon: Package,
      accent: "text-ink",
    },
    {
      label: "AVAILABLE",
      value: available,
      icon: CheckCircle2,
      accent: "text-emerald-700",
    },
    {
      label: "SOLD",
      value: sold,
      icon: CircleDot,
      accent: "text-red-700",
    },
  ];

  if (loading) return <LoadingSpinner label="Loading dashboard..." />;

  return (
    <div className="mx-auto w-full max-w-5xl">
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-display text-2xl font-semibold">DASHBOARD</h1>
          <p className="mt-1 text-sm text-stone-500">Quick overview of your catalog.</p>
        </div>
        <Link to="/admin/products/add" className="btn-primary shrink-0">
          <Plus className="h-4 w-4" aria-hidden="true" />
          ADD ITEM
        </Link>
      </div>

      <ErrorMessage message={error} />

      <div className="grid gap-4 sm:grid-cols-3">
        {stats.map((stat) => (
          <div key={stat.label} className="card p-6">
            <div className="flex items-center justify-between">
              <p className="text-xs font-bold tracking-widest text-stone-500">{stat.label}</p>
              <stat.icon className={`h-5 w-5 ${stat.accent}`} aria-hidden="true" />
            </div>
            <p className="mt-3 font-display text-4xl font-semibold">{stat.value}</p>
          </div>
        ))}
      </div>

      <section className="mt-10" aria-labelledby="quick-actions">
        <h2 id="quick-actions" className="mb-4 font-display text-lg font-semibold">
          QUICK ACTIONS
        </h2>
        <div className="grid gap-3 sm:grid-cols-2">
          <Link
            to="/admin/products"
            className="card group flex items-center justify-between p-5 transition-colors hover:ring-ink"
          >
            <span className="text-sm font-semibold">Manage Products</span>
            <ArrowRight className="h-4 w-4 text-stone-400 transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </Link>
          <Link
            to="/admin/settings"
            className="card group flex items-center justify-between p-5 transition-colors hover:ring-ink"
          >
            <span className="text-sm font-semibold">Business Settings</span>
            <ArrowRight className="h-4 w-4 text-stone-400 transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </Link>
        </div>
      </section>

      {products.length > 0 && (
        <section className="mt-10" aria-labelledby="recent-items">
          <div className="mb-4 flex items-center justify-between">
            <h2 id="recent-items" className="font-display text-lg font-semibold">
              RECENT ITEMS
            </h2>
            <Link to="/admin/products" className="text-xs font-bold tracking-wider text-brand hover:underline">
              VIEW ALL
            </Link>
          </div>
          <ul className="card divide-y divide-stone-100 overflow-hidden">
            {products.slice(0, 5).map((product) => (
              <li key={product.id} className="flex items-center gap-4 px-5 py-3.5">
                {product.images?.[0] ? (
                  <img
                    src={product.images[0]}
                    alt=""
                    loading="lazy"
                    className="h-12 w-10 rounded-md object-cover"
                  />
                ) : (
                  <div className="h-12 w-10 rounded-md bg-stone-200" aria-hidden="true" />
                )}
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold">{product.name}</p>
                  <p className="text-xs text-stone-500">
                    {normalizeCategory(product.category)} · {formatPeso(product.price)}
                  </p>
                </div>
                <span
                  className={`rounded-full px-2.5 py-1 text-[10px] font-bold tracking-wider ${
                    product.status === "sold"
                      ? "bg-red-100 text-red-700"
                      : "bg-emerald-100 text-emerald-700"
                  }`}
                >
                  {product.status === "sold" ? "SOLD" : "AVAILABLE"}
                </span>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}