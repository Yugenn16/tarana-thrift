import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { productService } from "../services/productService";
import { usePageMeta } from "../hooks/usePageMeta";
import { normalizeCategory } from "../utils/format";
import SearchBar from "../components/SearchBar";
import CategoryFilter from "../components/CategoryFilter";
import StatusFilter from "../components/StatusFilter";
import ProductGrid from "../components/ProductGrid";
import ErrorMessage from "../components/ErrorMessage";

export default function Shop() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [query, setQuery] = useState("");
  const [searchParams, setSearchParams] = useSearchParams();

  const category = searchParams.get("category") || "ALL";
  const status = searchParams.get("status") || "available";

  usePageMeta({
    title: "Shop | Tara na Thrift",
    description: "Browse the latest thrift finds from Tara na Thrift.",
  });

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

  const setParam = (key, value) => {
    const next = new URLSearchParams(searchParams);
    if (!value || value === "ALL" || (key === "status" && value === "all")) {
      next.delete(key);
    } else {
      next.set(key, value);
    }
    setSearchParams(next, { replace: true });
  };

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const filteredByStatus =
      status === "all" ? products : products.filter((p) => p.status === status);

    return filteredByStatus.filter((product) => {
      if (category !== "ALL" && normalizeCategory(product.category) !== category) return false;
      if (!q) return true;
      return (
        product.name?.toLowerCase().includes(q) ||
        normalizeCategory(product.category).toLowerCase().includes(q) ||
        product.description?.toLowerCase().includes(q)
      );
    });
  }, [products, query, category, status]);

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-10 md:px-6 md:py-14">
      <header className="mb-8">
        <h1 className="font-display text-3xl font-semibold md:text-4xl">SHOP</h1>
        <p className="mt-2 text-sm text-stone-500">
          Browse our curated finds. Found something you like? Screenshot it and message us on Facebook.
        </p>
      </header>

      <div className="mb-6 flex flex-col gap-4">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="w-full lg:max-w-sm">
            <SearchBar value={query} onChange={setQuery} />
          </div>
          <StatusFilter value={status} onChange={(v) => setParam("status", v)} />
        </div>
        <CategoryFilter active={category} onChange={(c) => setParam("category", c)} />
      </div>

      {error && (
        <div className="mb-6">
          <ErrorMessage message={error} />
        </div>
      )}

      <ProductGrid
        products={filtered}
        loading={loading}
        emptyTitle={query ? "NO ITEMS FOUND" : "NO ITEMS AVAILABLE"}
        emptyMessage={
          query
            ? "Try searching for another item or category."
            : "We're preparing new thrift finds. Check back soon!"
        }
      />

      {!loading && !error && (
        <p className="mt-8 text-center text-xs text-stone-400">
          Showing {filtered.length} item{filtered.length !== 1 ? "s" : ""}
        </p>
      )}
    </div>
  );
}