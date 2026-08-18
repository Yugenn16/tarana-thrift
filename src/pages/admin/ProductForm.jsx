import { useState, useRef } from "react";
import { ImagePlus, Loader2, Trash2 } from "lucide-react";
import { storageService } from "../../services/storageService";
import { compressImage, readFileAsDataURL } from "../../utils/image";
import { CATEGORIES, CONDITIONS, normalizeCategory } from "../../utils/format";
import ErrorMessage from "../../components/ErrorMessage";

export default function ProductForm({ product, onSubmit }) {
  const isEdit = Boolean(product);

  const [name, setName] = useState(product?.name || "");
  const [price, setPrice] = useState(product?.price ? String(product.price) : "");
  const [category, setCategory] = useState(product?.category || "");
  const [size, setSize] = useState(product?.size || "");
  const [condition, setCondition] = useState(product?.condition || "");
  const [description, setDescription] = useState(product?.description || "");
  const [status, setStatus] = useState(product?.status || "available");

  const [existingImages, setExistingImages] = useState(product?.images || []);
  const [pendingFiles, setPendingFiles] = useState([]);
  const [pendingPreviews, setPendingPreviews] = useState([]);

  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [uploading, setUploading] = useState(false);
  const fileInputRef = useRef(null);

  const handleFiles = async (fileList) => {
    const files = Array.from(fileList || []);
    if (!files.length) return;
    setUploading(true);
    setError("");
    try {
      const compressed = [];
      const previews = [];
      for (const file of files) {
        const blob = await compressImage(file, 1200);
        compressed.push(blob);
        previews.push(await readFileAsDataURL(blob));
      }
      setPendingFiles((prev) => [...prev, ...compressed]);
      setPendingPreviews((prev) => [...prev, ...previews]);
    } catch {
      setError("Could not process one or more images. Please try different images.");
    } finally {
      setUploading(false);
    }
  };

  const removePending = (index) => {
    setPendingFiles((prev) => prev.filter((_, i) => i !== index));
    setPendingPreviews((prev) => prev.filter((_, i) => i !== index));
  };

  const removeExisting = (index) => {
    setExistingImages((prev) => prev.filter((_, i) => i !== index));
  };

  const totalImages = existingImages.length + pendingFiles.length;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!name.trim()) return setError("Please enter a product name.");
    const priceValue = Number(price);
    if (!price || Number.isNaN(priceValue) || priceValue <= 0) {
      return setError("Please enter a valid price.");
    }
    if (!size.trim()) return setError("Please enter a size.");
    if (totalImages === 0) return setError("Please add at least one product image.");

    setSubmitting(true);
    try {
      const uploaded = await storageService.uploadImages(pendingFiles, product?.id || "new");
      const data = {
        name: name.trim(),
        price: priceValue,
        category: normalizeCategory(category),
        size: size.trim(),
        condition: condition || "Good",
        description: description.trim(),
        status: status === "sold" ? "sold" : "available",
        images: [...existingImages, ...uploaded],
      };
      await onSubmit(data);
    } catch (err) {
      setError(err.message);
      setSubmitting(false);
    }
  };

  const previews = [...existingImages.map((u) => ({ url: u, existing: true })), ...pendingPreviews.map((u, i) => ({ url: u, existing: false, index: i }))];

  return (
    <form onSubmit={handleSubmit} className="mx-auto w-full max-w-3xl" noValidate>
      <div className="space-y-6">
        <section className="card p-6" aria-labelledby="details-heading">
          <h2 id="details-heading" className="mb-5 font-display text-lg font-semibold">
            ITEM DETAILS
          </h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label htmlFor="product-name" className="label">Product Name</label>
              <input
                id="product-name"
                type="text"
                className="input"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Vintage Oversized Polo"
                required
              />
            </div>
            <div>
              <label htmlFor="product-price" className="label">Price (₱)</label>
              <input
                id="product-price"
                type="number"
                min="0"
                step="any"
                inputMode="decimal"
                className="input"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                placeholder="450"
                required
              />
            </div>
            <div>
              <label htmlFor="product-size" className="label">Size</label>
              <input
                id="product-size"
                type="text"
                className="input"
                value={size}
                onChange={(e) => setSize(e.target.value)}
                placeholder="e.g. Large, Medium, 32"
                required
              />
            </div>
            <div>
              <label htmlFor="product-category" className="label">Category</label>
              <input
                id="product-category"
                type="text"
                list="category-options"
                className="input"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                placeholder="Select or type a category"
                required
              />
              <datalist id="category-options">
                {CATEGORIES.map((c) => (
                  <option key={c} value={c} />
                ))}
              </datalist>
            </div>
            <div>
              <label htmlFor="product-condition" className="label">Condition</label>
              <select
                id="product-condition"
                className="input"
                value={condition}
                onChange={(e) => setCondition(e.target.value)}
              >
                {CONDITIONS.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="product-description" className="label">Description</label>
              <textarea
                id="product-description"
                rows="4"
                className="input resize-y"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Describe the item, its condition, and any details shoppers should know."
              />
            </div>
          </div>
        </section>

        <section className="card p-6" aria-labelledby="images-heading">
          <h2 id="images-heading" className="mb-1 font-display text-lg font-semibold">
            PRODUCT IMAGES
          </h2>
          <p className="mb-5 text-xs text-stone-500">
            Upload one main image and up to 5 additional images. Images are resized automatically.
          </p>

          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            multiple
            className="hidden"
            onChange={(e) => handleFiles(e.target.files)}
            aria-label="Upload product images"
          />

          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            disabled={uploading || totalImages >= 6}
            className="btn-outline btn-block flex flex-col items-center gap-2 py-8 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {uploading ? (
              <>
                <Loader2 className="h-6 w-6 animate-spin text-stone-400" aria-hidden="true" />
                <span className="text-xs text-stone-500">Processing images...</span>
              </>
            ) : (
              <>
                <ImagePlus className="h-6 w-6 text-stone-400" aria-hidden="true" />
                <span className="text-sm font-semibold">UPLOAD IMAGES</span>
                <span className="text-xs font-normal text-stone-400">JPG, PNG, WebP — max 6 images</span>
              </>
            )}
          </button>

          {previews.length > 0 && (
            <ul className="mt-5 grid grid-cols-3 gap-3 sm:grid-cols-4 md:grid-cols-6">
              {previews.map((preview, i) => (
                <li key={i} className="group relative aspect-[4/5] overflow-hidden rounded-lg border border-stone-200">
                  <img src={preview.url} alt="" className="h-full w-full object-cover" />
                  <button
                    type="button"
                    onClick={() => (preview.existing ? removeExisting(i) : removePending(preview.index))}
                    className="absolute right-1.5 top-1.5 rounded-full bg-ink/80 p-1.5 text-cream opacity-0 transition-opacity group-hover:opacity-100 focus-visible:opacity-100"
                    aria-label={`Remove image ${i + 1}`}
                  >
                    <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                  {preview.existing && (
                    <span className="absolute bottom-1.5 left-1.5 rounded bg-white/90 px-1.5 py-0.5 text-[9px] font-bold text-stone-600">
                      SAVED
                    </span>
                  )}
                </li>
              ))}
              {uploading && (
                <li className="flex aspect-[4/5] items-center justify-center rounded-lg border border-dashed border-stone-300 bg-stone-50">
                  <Loader2 className="h-5 w-5 animate-spin text-stone-400" aria-hidden="true" />
                </li>
              )}
            </ul>
          )}
        </section>

        <section className="card p-6" aria-labelledby="status-heading">
          <h2 id="status-heading" className="mb-5 font-display text-lg font-semibold">
            STATUS
          </h2>
          <div className="flex flex-wrap gap-2" role="radiogroup" aria-label="Product status">
            {["available", "sold"].map((value) => (
              <button
                key={value}
                type="button"
                role="radio"
                aria-checked={status === value}
                onClick={() => setStatus(value)}
                className={`chip ${
                  status === value
                    ? value === "sold"
                      ? "border-red-700 bg-red-700 text-white"
                      : "border-emerald-700 bg-emerald-700 text-white"
                    : "border-stone-300 bg-white text-stone-600 hover:border-ink"
                }`}
              >
                {value === "available" ? "AVAILABLE" : "SOLD"}
              </button>
            ))}
          </div>
        </section>

        <ErrorMessage message={error} />

        <div className="flex flex-col-reverse gap-3 pb-8 sm:flex-row sm:justify-end">
          <button type="button" onClick={() => window.history.back()} className="btn-outline">
            CANCEL
          </button>
          <button type="submit" className="btn-primary" disabled={submitting || uploading}>
            {submitting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                SAVING...
              </>
            ) : (
              <>{isEdit ? "SAVE CHANGES" : "PUBLISH ITEM"}</>
            )}
          </button>
        </div>
      </div>
    </form>
  );
}