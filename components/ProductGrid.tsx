import ProductCard from "@/components/ProductCard";
import type { Product } from "@/data/products";

type ProductGridProps = {
  products: Product[];
  onOpenQuickView: (product: Product) => void;
};

export default function ProductGrid({
  products,
  onOpenQuickView
}: ProductGridProps) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6 lg:gap-8">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          onOpenQuickView={onOpenQuickView}
        />
      ))}
    </div>
  );
}

