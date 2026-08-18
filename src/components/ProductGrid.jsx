import ProductCard from "./ProductCard";
import { SkeletonGrid } from "./SkeletonCard";
import EmptyState from "./EmptyState";

export default function ProductGrid({ products, loading, emptyTitle = "NO ITEMS FOUND", emptyMessage = "Try searching for another item or category." }) {
  if (loading) return <SkeletonGrid />;

  if (!products.length) {
    return <EmptyState title={emptyTitle} message={emptyMessage} />;
  }

  return (
    <div className="grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-6 lg:grid-cols-4">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}