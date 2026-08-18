import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Pencil, Trash2, Plus, CheckCircle2, RotateCcw } from "lucide-react";
import { productService } from "../../services/productService";
import { storageService } from "../../services/storageService";
import { usePageMeta } from "../../hooks/usePageMeta";
import { formatPeso, normalizeCategory } from "../../utils/format";
import LoadingSpinner from "../../components/LoadingSpinner";
import ErrorMessage from "../../components/ErrorMessage";
import EmptyState from "../../components/EmptyState";
import ConfirmDialog from "../../components/ConfirmDialog";

export default function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [busyId, setBusyId] = useState(null);
  const [deleting, setDeleting] = useState(null);
  const [deleteError, setDeleteError] = useState("");

  usePageMeta({ title: "Products | Tara na Thrift Admin" });

  const load = () => {
    setLoading(true);
    setError("");
    productService
      .getProducts()
      .then(setProducts)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  };

  useEffect(load, []);

  const handleToggleStatus = async (product) => {
    setBusyId(product.id);
    setError("");
    try {
      const nextStatus = product.status === "sold" ? "available" : "sold";
      await productService.setProductStatus(product.id, nextStatus);
      setProducts((prev) =>
        prev.map((p) => (p.id === product.id ? { ...p, status: nextStatus } : p)),
      );
    } catch (err) {
      setError(err.message);
    } finally {
      setBusyId(null);
    }
  };

  const handleDelete = async () => {
    if (!deleting) return;
    setBusyId(deleting.id);
    setDeleteError("");
    try {
      await productService.deleteProduct(deleting.id);
      await storageService.deleteImages(deleting.images || []);
      setProducts((prev) => prev.filter((p) => p.id !== deleting.id));
      setDeleting(null);
    } catch (err) {
      setDeleteError(err.message);
    } finally {
      setBusyId(null);
    }
  };

  if (loading) return <LoadingSpinner label="Loading products..." />;

  return (
    <div className="mx-auto w-full max-w-6xl">
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-display text-2xl font-semibold">ALL PRODUCTS</h1>
          <p className="mt-1 text-sm text-stone-500">
            {products.length} item{products.length !== 1 ? "s" : ""} in your catalog.
          </p>
        </div>
        <Link to="/admin/products/add" className="btn-primary shrink-0">
          <Plus className="h-4 w-4" aria-hidden="true" />
          ADD ITEM
        </Link>
      </div>

      <ErrorMessage message={error || deleteError} />

      {!products.length ? (
        <EmptyState
          title="NO PRODUCTS YET"
          message="Start adding your first thrift item."
          action={
            <Link to="/admin/products/add" className="btn-primary mt-2">
              <Plus className="h-4 w-4" aria-hidden="true" />
              ADD ITEM
            </Link>
          }
        />
      ) : (
        <>
          <div className="card hidden overflow-hidden md:block">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-stone-200 text-[11px] font-bold tracking-widest text-stone-500 uppercase">
                  <th scope="col" className="px-5 py-3.5">IMAGE</th>
                  <th scope="col" className="px-5 py-3.5">NAME</th>
                  <th scope="col" className="px-5 py-3.5">CATEGORY</th>
                  <th scope="col" className="px-5 py-3.5">PRICE</th>
                  <th scope="col" className="px-5 py-3.5">SIZE</th>
                  <th scope="col" className="px-5 py-3.5">STATUS</th>
                  <th scope="col" className="px-5 py-3.5 text-right">ACTIONS</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100">
                {products.map((product) => (
                  <tr key={product.id} className="transition-colors hover:bg-stone-50">
                    <td className="px-5 py-3">
                      {product.images?.[0] ? (
                        <img
                          src={product.images[0]}
                          alt={`${product.name} thumbnail`}
                          loading="lazy"
                          className="h-12 w-10 rounded-md object-cover"
                        />
                      ) : (
                        <div className="h-12 w-10 rounded-md bg-stone-200" aria-hidden="true" />
                      )}
                    </td>
                    <td className="max-w-[220px] truncate px-5 py-3 font-semibold">{product.name}</td>
                    <td className="px-5 py-3 text-stone-600">{normalizeCategory(product.category)}</td>
                    <td className="px-5 py-3 font-medium">{formatPeso(product.price)}</td>
                    <td className="px-5 py-3 text-stone-600">{product.size || "—"}</td>
                    <td className="px-5 py-3">
                      <span
                        className={`rounded-full px-2.5 py-1 text-[10px] font-bold tracking-wider ${
                          product.status === "sold"
                            ? "bg-red-100 text-red-700"
                            : "bg-emerald-100 text-emerald-700"
                        }`}
                      >
                        {product.status === "sold" ? "SOLD" : "AVAILABLE"}
                      </span>
                    </td>
                    <td className="px-5 py-3">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          type="button"
                          onClick={() => handleToggleStatus(product)}
                          disabled={busyId === product.id}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-stone-300 px-2.5 py-1.5 text-[11px] font-bold transition-colors hover:border-ink hover:bg-ink hover:text-cream disabled:opacity-50"
                          aria-label={`Mark ${product.name} as ${product.status === "sold" ? "available" : "sold"}`}
                        >
                          {product.status === "sold" ? (
                            <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                          ) : (
                            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                          )}
                          {product.status === "sold" ? "MARK AVAILABLE" : "MARK SOLD"}
                        </button>
                        <Link
                          to={`/admin/products/edit/${product.id}`}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-stone-300 px-2.5 py-1.5 text-[11px] font-bold transition-colors hover:border-ink hover:bg-ink hover:text-cream"
                          aria-label={`Edit ${product.name}`}
                        >
                          <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                          EDIT
                        </Link>
                        <button
                          type="button"
                          onClick={() => {
                            setDeleting(product);
                            setDeleteError("");
                          }}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-stone-300 px-2.5 py-1.5 text-[11px] font-bold text-red-700 transition-colors hover:border-red-700 hover:bg-red-700 hover:text-white"
                          aria-label={`Delete ${product.name}`}
                        >
                          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                          DELETE
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="grid gap-3 md:hidden">
            {products.map((product) => (
              <div key={product.id} className="card flex items-center gap-4 p-4">
                {product.images?.[0] ? (
                  <img
                    src={product.images[0]}
                    alt={`${product.name} thumbnail`}
                    loading="lazy"
                    className="h-16 w-13 shrink-0 rounded-lg object-cover"
                  />
                ) : (
                  <div className="h-16 w-13 shrink-0 rounded-lg bg-stone-200" aria-hidden="true" />
                )}
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold">{product.name}</p>
                  <p className="mt-0.5 text-xs text-stone-500">
                    {normalizeCategory(product.category)} · {formatPeso(product.price)} · {product.size || "—"}
                  </p>
                  <div className="mt-2 flex flex-wrap items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => handleToggleStatus(product)}
                      disabled={busyId === product.id}
                      className={`rounded-full px-2.5 py-1 text-[10px] font-bold tracking-wider transition-colors disabled:opacity-50 ${
                        product.status === "sold"
                          ? "bg-red-100 text-red-700 hover:bg-red-700 hover:text-white"
                          : "bg-emerald-100 text-emerald-700 hover:bg-emerald-700 hover:text-white"
                      }`}
                    >
                      {product.status === "sold" ? "MARK AVAILABLE" : "MARK SOLD"}
                    </button>
                    <Link
                      to={`/admin/products/edit/${product.id}`}
                      className="rounded-full bg-stone-100 px-2.5 py-1 text-[10px] font-bold tracking-wider text-stone-700 hover:bg-ink hover:text-cream"
                    >
                      EDIT
                    </Link>
                    <button
                      type="button"
                      onClick={() => {
                        setDeleting(product);
                        setDeleteError("");
                      }}
                      className="rounded-full bg-stone-100 px-2.5 py-1 text-[10px] font-bold tracking-wider text-red-700 hover:bg-red-700 hover:text-white"
                    >
                      DELETE
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      <ConfirmDialog
        open={Boolean(deleting)}
        title="DELETE ITEM?"
        message={`Are you sure you want to delete "${deleting?.name}"? This cannot be undone.`}
        confirmLabel="DELETE"
        onConfirm={handleDelete}
        onCancel={() => setDeleting(null)}
      />
    </div>
  );
}