"use client";

import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import ProductModal from "@/components/ProductModal";
import ProductGrid from "@/components/ProductGrid";
import {
  products,
  type Product,
  type ProductCategory
} from "@/data/products";

type SortOption = "default" | "price-asc" | "price-desc";

export default function HomePage() {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState<"All" | ProductCategory>(
    "All"
  );
  const [sortBy, setSortBy] = useState<SortOption>("default");

  const filteredAndSorted = useMemo(() => {
    let list = activeCategory === "All"
      ? products.slice()
      : products.filter((p) => p.category === activeCategory);

    if (sortBy === "price-asc") {
      list.sort((a, b) => a.price - b.price);
    } else if (sortBy === "price-desc") {
      list.sort((a, b) => b.price - a.price);
    }

    return list;
  }, [activeCategory, sortBy]);

  const handleOpenModal = (product: Product) => {
    setSelectedProduct(product);
    setModalOpen(true);
  };

  const handleCloseModal = () => {
    setModalOpen(false);
    setSelectedProduct(null);
  };

  return (
    <div className="w-full">
      <motion.section
        className="w-full"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.9, ease: "easeOut" }}
      >
        <div className="flex flex-col md:flex-row items-center w-full max-w-7xl mx-auto px-4 md:px-8 pt-24 md:pt-32 gap-8">
          <div className="w-full max-w-xl space-y-6">
            <p className="text-xs uppercase tracking-[0.32em] text-charcoal/60">
              LUXSHOP EDITORIAL
            </p>
            <h1 className="font-heading text-4xl md:text-6xl tracking-[0.08em] leading-tight text-charcoal">
              Elegance,
              <br />
              <span className="italic">curated.</span>
            </h1>
            <p className="max-w-md text-sm text-charcoal/70 md:text-base">
              An editorial study in muted gold, ivory and shadow. Hand-finished
              leather pieces, photographed in natural light for a quietly
              cinematic presence.
            </p>
            <div className="pt-3 flex flex-wrap items-center gap-4">
              <a
                href="#collection"
                className="inline-flex items-center rounded-full bg-muted-gold px-8 py-2.5 text-xs font-medium uppercase tracking-[0.24em] text-ivory shadow-[0_22px_60px_rgba(0,0,0,0.3)] transition hover:bg-muted-gold/90"
              >
                Explore the Collection
              </a>
              <span className="text-[0.7rem] uppercase tracking-[0.22em] text-charcoal/60">
                Capsule 01 · Day to Night
              </span>
            </div>
          </div>

          <div className="w-full md:w-1/2">
            <div className="w-full relative aspect-[4/5] md:aspect-square overflow-hidden rounded-2xl border border-charcoal/10">
              <img
                src="https://images.unsplash.com/photo-1584916201218-f4242ceb4809?q=80&w=1000&auto=format&fit=crop"
                alt="LUXSHOP luxury leather bag"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </motion.section>

      <motion.section
        className="max-w-7xl mx-auto px-4 md:px-8 py-12 mb-8 md:mb-20 grid gap-10 md:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <div className="space-y-5">
          <p className="text-xs uppercase tracking-[0.32em] text-charcoal/60">
            Editorial / Campaign
          </p>
          <h2 className="font-heading text-2xl md:text-3xl tracking-[0.12em] text-charcoal">
            Luminous corridors, muted gold hours.
          </h2>
          <p className="text-sm text-charcoal/70">
            Shot between morning haze and late-evening glass, this capsule
            traces the movement of leather in real light—creases, reflections,
            and the quiet weight of hand-finished straps.
          </p>
        </div>
        <div className="grid gap-4 md:grid-cols-[2fr_1.2fr]">
          <div className="relative h-64 md:h-72 overflow-hidden rounded-[2.5rem] border border-charcoal/10">
            <img
              src="https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=1100&q=80"
              alt="Model with structured handbag in architectural space"
              className="h-full w-full object-cover object-center"
            />
          </div>
          <div className="flex flex-col gap-4">
            <div className="relative h-32 overflow-hidden rounded-[1.8rem] border border-charcoal/10">
              <img
                src="https://images.unsplash.com/photo-1548036328-9dc9c8f2c71b?auto=format&fit=crop&w=900&q=80"
                alt="Close-up of leather stitching and edges"
                className="h-full w-full object-cover object-center"
              />
            </div>
            <div className="relative h-32 overflow-hidden rounded-[1.8rem] border border-charcoal/10">
              <img
                src="https://images.unsplash.com/photo-1608984366677-4779c004d134?auto=format&fit=crop&w=900&q=80"
                alt="Soft leather wallet in ivory environment"
                className="h-full w-full object-cover object-center"
              />
            </div>
          </div>
        </div>
      </motion.section>

      <motion.section
        id="collection"
        className="max-w-7xl mx-auto px-4 md:px-8 py-12 space-y-8 mb-8 md:mb-20"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.32em] text-charcoal/60">
              The Collection
            </p>
            <h2 className="font-heading text-2xl tracking-wide text-charcoal">
              Signature leather, filtered your way.
            </h2>
          </div>
          <p className="max-w-md text-sm text-charcoal/70">
            Use the filters below to move between silhouettes—handbags, shoulder
            bags and wallets—then refine by price to compose your own
            arrangement.
          </p>
        </div>

        <div className="sticky top-20 z-10 mb-6 border-y border-charcoal/10 bg-ivory/90 backdrop-blur-xl">
          <div className="flex flex-col gap-4 py-4 md:flex-row md:items-center md:justify-between">
            <div className="inline-flex flex-wrap gap-2 text-xs uppercase tracking-[0.22em] text-charcoal/70">
              {["All", "Handbags", "Shoulder Bags", "Wallets"].map((cat) => {
                const isActive = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() =>
                      setActiveCategory(cat as "All" | ProductCategory)
                    }
                    className={`rounded-full border px-4 py-1.5 transition ${
                      isActive
                        ? "border-muted-gold bg-muted-gold text-ivory shadow-sm"
                        : "border-charcoal/20 bg-transparent text-charcoal/70 hover:bg-charcoal/5"
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
            <div className="flex items-center gap-2 text-xs text-charcoal/70">
              <span className="uppercase tracking-[0.22em]">Sort</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="min-w-[180px] rounded-full border border-charcoal/20 bg-transparent px-4 py-1.5 text-[0.7rem] uppercase tracking-[0.2em] text-charcoal/80 focus:outline-none focus:ring-0"
              >
                <option value="default">Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>
          </div>
        </div>

        <ProductGrid
          products={filteredAndSorted}
          onOpenQuickView={handleOpenModal}
        />
      </motion.section>

      <motion.section
        className="max-w-7xl mx-auto px-4 md:px-8 py-12 mb-8 md:mb-20 space-y-10"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.32em] text-charcoal/60">
              Why Choose LUXSHOP
            </p>
            <h2 className="font-heading text-2xl tracking-wide text-charcoal">
              Trust, craft and quiet service.
            </h2>
          </div>
        </div>
        <div className="grid gap-8 md:grid-cols-3">
          <div className="space-y-3">
            <div className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-muted-gold/10 text-muted-gold">
              ★
            </div>
            <h3 className="font-heading text-base tracking-wide text-charcoal">
              Authenticity guaranteed
            </h3>
            <p className="text-sm text-charcoal/70">
              Each piece ships with full provenance documentation and a
              digitally signed certificate of authenticity.
            </p>
          </div>
          <div className="space-y-3">
            <div className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-muted-gold/10 text-muted-gold">
              ✶
            </div>
            <h3 className="font-heading text-base tracking-wide text-charcoal">
              Premium craftsmanship
            </h3>
            <p className="text-sm text-charcoal/70">
              Hand-finished edges, custom-muted hardware and small-batch
              production keep each silhouette quietly rare.
            </p>
          </div>
          <div className="space-y-3">
            <div className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-muted-gold/10 text-muted-gold">
              ☎
            </div>
            <h3 className="font-heading text-base tracking-wide text-charcoal">
              Secure WhatsApp checkout
            </h3>
            <p className="text-sm text-charcoal/70">
              Place orders via encrypted WhatsApp threads, with discreet
              confirmation and human support.
            </p>
          </div>
        </div>
      </motion.section>

      <motion.section
        className="max-w-7xl mx-auto px-4 md:px-8 py-12 mb-4 space-y-6"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.32em] text-charcoal/60">
              Voices
            </p>
            <h2 className="font-heading text-2xl tracking-wide text-charcoal">
              In the words of our clients.
            </h2>
          </div>
        </div>
        <div className="relative overflow-hidden">
          <div className="flex gap-6 animate-[scroll-x_32s_linear_infinite] will-change-transform">
            {[
              {
                quote:
                  "The leather has that quiet, weighty feel you only get from true atelier work.",
                name: "Amara, Singapore"
              },
              {
                quote:
                  "Muted gold hardware, no logos, but every detail whispers that it is considered.",
                name: "Noah, Copenhagen"
              },
              {
                quote:
                  "WhatsApp checkout felt surprisingly personal—measured, discreet and effortless.",
                name: "Elena, Jakarta"
              }
            ].flatMap((t) => [t, t]) // duplicate for seamless loop
              .map((testimonial, index) => (
                <div
                  key={index}
                  className="min-w-[260px] max-w-xs flex-shrink-0 rounded-3xl border border-charcoal/10 bg-ivory px-6 py-5 shadow-[0_16px_60px_rgba(0,0,0,0.18)]"
                >
                  <p className="text-sm text-charcoal/80">
                    “{testimonial.quote}”
                  </p>
                  <p className="mt-3 text-xs uppercase tracking-[0.22em] text-charcoal/60">
                    {testimonial.name}
                  </p>
                </div>
              ))}
          </div>
        </div>
      </motion.section>

      <ProductModal
        product={selectedProduct}
        open={modalOpen}
        onClose={handleCloseModal}
      />
    </div>
  );
}

