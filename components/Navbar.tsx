"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { selectCartCount, useCartStore } from "@/store/cart-store";
import CartDrawer from "./CartDrawer";
import Link from "next/link";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const count = useCartStore(selectCartCount);

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-charcoal/10 bg-ivory/80 backdrop-blur-md">
        <div className="relative flex items-center justify-between w-full px-4 py-4 md:px-8 h-16 sm:h-20">
          {/* Left: mobile hamburger + desktop nav */}
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              className="block md:hidden flex h-9 w-9 items-center justify-center rounded-full border border-charcoal/20 text-charcoal/70 hover:bg-charcoal/5"
              aria-label="Toggle navigation"
            >
              <span className="block h-[1px] w-4 bg-charcoal mb-[5px]" />
              <span className="block h-[1px] w-4 bg-charcoal mb-[5px]" />
              <span className="block h-[1px] w-4 bg-charcoal" />
            </button>
            <nav className="hidden md:flex gap-6 text-[0.7rem] uppercase tracking-[0.26em] text-charcoal/60">
              <button
                type="button"
                onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                className="hover:text-charcoal"
              >
                Home
              </button>
              <button
                type="button"
                onClick={() =>
                  document
                    .getElementById("collection")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
                className="hover:text-charcoal"
              >
                Shop
              </button>
            </nav>
          </div>

          {/* Center: absolutely centered logo */}
          <Link
            href="/"
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 font-heading text-2xl md:text-3xl tracking-[0.35em] text-charcoal uppercase"
          >
            LUXSHOP
          </Link>

          {/* Right: cart */}
          <div className="flex items-center justify-end flex-1">
            <button
              type="button"
              onClick={() => setOpen(true)}
              className="relative inline-flex items-center gap-2 rounded-full border border-charcoal/20 px-3 py-1.5 text-xs tracking-[0.18em] uppercase text-charcoal/70 hover:bg-charcoal/5"
            >
              <span className="hidden sm:inline">Cart</span>
              <span className="sr-only">Open cart</span>
              <div className="relative">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  className="h-5 w-5"
                >
                  <path d="M3.75 5.25h2.25l1.5 12h11.25l1.5-9H7.5" />
                  <circle cx="10" cy="19" r="1" />
                  <circle cx="17" cy="19" r="1" />
                </svg>
                <AnimatePresence>
                  {count > 0 && (
                    <motion.span
                      key={count}
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 0, opacity: 0 }}
                      className="absolute -right-1 -top-1 inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-muted-gold px-1 text-[0.6rem] font-medium text-ivory"
                    >
                      {count}
                    </motion.span>
                  )}
                </AnimatePresence>
              </div>
            </button>
          </div>
        </div>
      </header>
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="md:hidden border-b border-charcoal/10 bg-ivory/95 backdrop-blur-xl"
          >
            <div className="max-w-7xl mx-auto px-4 pb-3 pt-1">
              <nav className="flex flex-col gap-2 text-[0.7rem] uppercase tracking-[0.26em] text-charcoal/70">
                <button
                  type="button"
                  onClick={() => {
                    window.scrollTo({ top: 0, behavior: "smooth" });
                    setMenuOpen(false);
                  }}
                  className="py-1 text-left hover:text-charcoal"
                >
                  Home
                </button>
                <button
                  type="button"
                  onClick={() => {
                    document
                      .getElementById("collection")
                      ?.scrollIntoView({ behavior: "smooth" });
                    setMenuOpen(false);
                  }}
                  className="py-1 text-left hover:text-charcoal"
                >
                  Shop
                </button>
              </nav>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      <CartDrawer open={open} onClose={() => setOpen(false)} />
    </>
  );
}

