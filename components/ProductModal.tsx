"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import type { Product } from "@/data/products";
import { useCartStore } from "@/store/cart-store";

type ProductModalProps = {
  product: Product | null;
  open: boolean;
  onClose: () => void;
};

export default function ProductModal({
  product,
  open,
  onClose
}: ProductModalProps) {
  const addItem = useCartStore((state) => state.addItem);

  return (
    <AnimatePresence>
      {open && product && (
        <>
          <motion.div
            className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center px-4 py-6 md:py-8"
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: "spring", stiffness: 240, damping: 26 }}
          >
            <div className="relative mx-auto flex w-full max-w-4xl flex-col overflow-hidden rounded-[2.2rem] bg-ivory shadow-[0_30px_120px_rgba(0,0,0,0.55)] md:flex-row">
              <button
                type="button"
                onClick={onClose}
                className="absolute right-5 top-5 z-10 inline-flex h-8 w-8 items-center justify-center rounded-full border border-charcoal/20 bg-ivory/80 text-xs tracking-[0.18em] uppercase text-charcoal/70 hover:bg-charcoal/5"
              >
                ×
              </button>

              <div className="relative w-full bg-charcoal/5 md:w-1/2">
                <div className="relative h-64 w-full md:h-full">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    priority
                    className="object-cover object-center"
                  />
                </div>
              </div>

              <div className="flex w-full flex-col justify-between px-5 py-6 md:w-1/2 md:px-9 md:py-9">
                <div className="space-y-3">
                  <p className="text-xs uppercase tracking-[0.28em] text-charcoal/60">
                    {product.category}
                  </p>
                  <h2 className="font-heading text-2xl tracking-wide text-charcoal">
                    {product.name}
                  </h2>
                  <p className="text-sm text-charcoal/70">
                    {product.description}
                  </p>
                  <p className="pt-2 text-sm font-medium text-charcoal/90">
                    <span className="text-[0.65rem] uppercase tracking-[0.18em] text-charcoal/50 mr-1">
                      usd
                    </span>
                    {product.price.toLocaleString()}
                  </p>
                </div>

                <div className="mt-6 flex flex-col gap-3 pt-2 sm:flex-row sm:items-center">
                  <button
                    type="button"
                    onClick={() => {
                      addItem({
                        id: product.id,
                        name: product.name,
                        price: product.price
                      });
                      onClose();
                    }}
                    className="inline-flex flex-1 items-center justify-center rounded-full bg-muted-gold px-6 py-2.5 text-xs font-medium uppercase tracking-[0.22em] text-ivory shadow-lg shadow-muted-gold/45 transition hover:bg-muted-gold/90"
                  >
                    Add to Cart
                  </button>
                  <button
                    type="button"
                    onClick={onClose}
                    className="inline-flex flex-1 items-center justify-center rounded-full border border-charcoal/20 px-6 py-2.5 text-xs font-medium uppercase tracking-[0.22em] text-charcoal/70 hover:bg-charcoal/5"
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

