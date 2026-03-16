 "use client";

import { motion } from "framer-motion";
import { Product } from "@/data/products";
import { useCartStore } from "@/store/cart-store";

type ProductCardProps = {
  product: Product;
  onOpenQuickView?: (product: Product) => void;
};

export default function ProductCard({
  product,
  onOpenQuickView
}: ProductCardProps) {
  const addItem = useCartStore((state) => state.addItem);

  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      className="group flex flex-col rounded-3xl bg-ivory/80 border border-charcoal/5 shadow-sm overflow-hidden cursor-pointer"
      onClick={() => onOpenQuickView?.(product)}
    >
      <div className="relative overflow-hidden">
        <motion.div
          className="relative w-full aspect-[4/5] overflow-hidden bg-gradient-to-br from-ivory via-white to-muted-gold/15"
          whileHover={{ scale: 1.02 }}
          transition={{ duration: 0.35, ease: "easeOut" }}
        >
          <div className="absolute inset-0">
            <img
              src={product.image}
              alt={product.name}
              className="h-full w-full object-cover object-center"
            />
          </div>
        </motion.div>

        <div className="pointer-events-none absolute inset-x-0 bottom-0 flex justify-center pb-5 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          <button
            type="button"
            onClick={() =>
              addItem({
                id: product.id,
                name: product.name,
                price: product.price
              })
            }
            onClickCapture={(event) => {
              event.stopPropagation();
            }}
            className="pointer-events-auto inline-flex items-center gap-2 rounded-full bg-muted-gold px-7 py-2.5 text-xs tracking-[0.18em] uppercase text-ivory shadow-lg shadow-muted-gold/40 transition hover:bg-muted-gold/90"
          >
            Add to Cart
          </button>
        </div>
      </div>

      <div className="flex flex-1 flex-col px-6 pb-6 pt-5">
        <div className="mb-2 text-xs uppercase tracking-[0.22em] text-charcoal/60">
          {product.category}
        </div>
        <h3 className="font-heading text-lg tracking-wide text-charcoal">
          {product.name}
        </h3>
        <p className="mt-2 line-clamp-3 text-sm text-charcoal/70">
          {product.description}
        </p>
        <div className="mt-6 flex items-center justify-between">
          <p className="text-sm font-medium text-charcoal/80">
            <span className="text-xs align-super tracking-[0.18em] uppercase text-charcoal/50 mr-1">
              usd
            </span>
            {product.price.toLocaleString("id-ID")}
          </p>
          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              addItem({
                id: product.id,
                name: product.name,
                price: product.price
              });
            }}
            className="inline-flex items-center rounded-full border border-charcoal/20 px-3 py-1 text-[0.7rem] uppercase tracking-[0.18em] text-charcoal/70 hover:bg-charcoal/5 md:hidden"
          >
            Add
          </button>
        </div>
      </div>
    </motion.article>
  );
}

