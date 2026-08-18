import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { ChevronLeft, Loader2 } from "lucide-react";
import { productService } from "../../services/productService";
import { usePageMeta } from "../../hooks/usePageMeta";
import ProductForm from "./ProductForm";
import ErrorMessage from "../../components/ErrorMessage";

export default function AddProduct() {
  const navigate = useNavigate();
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  usePageMeta({ title: "Add Product | Tara na Thrift Admin" });

  const handleSubmit = async (data) => {
    setSaving(true);
    setError("");
    try {
      const id = crypto.randomUUID();
      await productService.addProduct(id, data);
      navigate("/admin/products");
    } catch (err) {
      setError(err.message);
      setSaving(false);
    }
  };

  return (
    <div className="mx-auto w-full max-w-4xl">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <Link
            to="/admin/products"
            className="mb-2 inline-flex items-center gap-1 text-xs font-bold tracking-wider text-stone-500 hover:text-ink"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            BACK TO PRODUCTS
          </Link>
          <h1 className="font-display text-2xl font-semibold">ADD NEW ITEM</h1>
        </div>
      </div>

      <ErrorMessage message={error} />

      {saving ? (
        <div className="flex flex-col items-center gap-3 py-16">
          <Loader2 className="h-7 w-7 animate-spin text-stone-400" aria-hidden="true" />
          <p className="text-sm text-stone-500">Publishing your item...</p>
        </div>
      ) : (
        <ProductForm onSubmit={handleSubmit} />
      )}
    </div>
  );
}