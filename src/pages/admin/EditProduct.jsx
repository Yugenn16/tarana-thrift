import { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { ChevronLeft, Loader2 } from "lucide-react";
import { productService } from "../../services/productService";
import { usePageMeta } from "../../hooks/usePageMeta";
import ProductForm from "./ProductForm";
import ErrorMessage from "../../components/ErrorMessage";
import EmptyState from "../../components/EmptyState";

export default function EditProduct() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  usePageMeta({ title: "Edit Product | Tara na Thrift Admin" });

  useEffect(() => {
    let active = true;
    productService
      .getProduct(id)
      .then((data) => {
        if (!active) return;
        if (!data) setError("This item could not be found. It may have been deleted.");
        else setProduct(data);
      })
      .catch((err) => active && setError(err.message))
      .finally(() => active && setLoading(false));
    return () => {
      active = false;
    };
  }, [id]);

  const handleSubmit = async (data) => {
    setSaving(true);
    setError("");
    try {
      await productService.updateProduct(id, data);
      navigate("/admin/products");
    } catch (err) {
      setError(err.message);
      setSaving(false);
    }
  };

  return (
    <div className="mx-auto w-full max-w-4xl">
      <div className="mb-6">
        <Link
          to="/admin/products"
          className="mb-2 inline-flex items-center gap-1 text-xs font-bold tracking-wider text-stone-500 hover:text-ink"
        >
          <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          BACK TO PRODUCTS
        </Link>
        <h1 className="font-display text-2xl font-semibold">EDIT ITEM</h1>
      </div>

      <ErrorMessage message={error} />

      {loading ? (
        <div className="flex flex-col items-center gap-3 py-16">
          <Loader2 className="h-7 w-7 animate-spin text-stone-400" aria-hidden="true" />
          <p className="text-sm text-stone-500">Loading item...</p>
        </div>
      ) : !product ? (
        <EmptyState
          title="ITEM NOT FOUND"
          message="This item may have been deleted. Go back to your product list."
          action={
            <Link to="/admin/products" className="btn-primary mt-2">
              BACK TO PRODUCTS
            </Link>
          }
        />
      ) : saving ? (
        <div className="flex flex-col items-center gap-3 py-16">
          <Loader2 className="h-7 w-7 animate-spin text-stone-400" aria-hidden="true" />
          <p className="text-sm text-stone-500">Saving your changes...</p>
        </div>
      ) : (
        <ProductForm product={product} onSubmit={handleSubmit} />
      )}
    </div>
  );
}