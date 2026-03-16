"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  useCartStore,
  selectCartCount,
  selectCartTotal
} from "@/store/cart-store";

type CartDrawerProps = {
  open: boolean;
  onClose: () => void;
};

export default function CartDrawer({ open, onClose }: CartDrawerProps) {
  const items = useCartStore((state) => state.items);
  const removeItem = useCartStore((state) => state.removeItem);
  const increaseQuantity = useCartStore((state) => state.increaseQuantity);
  const decreaseQuantity = useCartStore((state) => state.decreaseQuantity);
  const count = useCartStore(selectCartCount);
  const total = useCartStore(selectCartTotal);

  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [error, setError] = useState<string | null>(null);

  const handleWhatsappCheckout = () => {
    if (!fullName.trim() || !phone.trim() || !address.trim()) {
      setError("Please complete your name, phone number, and address.");
      return;
    }
    if (items.length === 0) {
      setError("Your cart is empty.");
      return;
    }
    setError(null);

    const detailLines = items
      .map(
        (item) =>
          `- ${item.name} (x${item.quantity}) - Rp ${(item.price * item.quantity).toLocaleString(
            "id-ID"
          )}`
      )
      .join("\n");

    const message = `Halo admin LUXSHOP, saya ingin memesan:

*Data Pengiriman:*
Nama: ${fullName}
No. HP: ${phone}
Alamat: ${address}

*Detail Pesanan:*
${detailLines}

*Total Belanja:* Rp ${total.toLocaleString("id-ID")}

Tolong informasi ongkos kirim dan nomor rekeningnya ya, terima kasih!`;

    const encoded = encodeURIComponent(message);
    const url = `https://wa.me/6281289942622?text=${encoded}`;
    window.open(url, "_blank");
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            className="fixed inset-0 z-40 bg-black/25 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <motion.aside
            className="fixed inset-y-0 right-0 z-50 w-full md:max-w-md bg-ivory shadow-[0_0_60px_rgba(0,0,0,0.28)] flex flex-col"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 260, damping: 30 }}
          >
            <div className="flex items-center justify-between px-6 py-5 border-b border-charcoal/10">
              <div>
                <p className="text-xs tracking-[0.24em] uppercase text-charcoal/60">
                  Your Selection
                </p>
                <p className="mt-1 font-heading text-lg">
                  Cart ({count} {count === 1 ? "item" : "items"})
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="rounded-full border border-charcoal/20 px-3 py-1 text-xs tracking-[0.16em] uppercase text-charcoal/70 hover:bg-charcoal/5"
              >
                Close
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
              {items.length === 0 ? (
                <p className="text-sm text-charcoal/60">
                  Your cart is quietly waiting. Discover a piece to begin.
                </p>
              ) : (
                items.map((item) => (
                  <div
                    key={item.id}
                    className="flex gap-4 border-b border-charcoal/10 pb-4"
                  >
                    <div className="relative h-20 w-16 flex-shrink-0 rounded-2xl border border-muted-gold/30 bg-gradient-to-b from-white via-ivory to-muted-gold/15 shadow-[0_16px_40px_rgba(0,0,0,0.16)]" />
                    <div className="flex flex-1 flex-col">
                      <p className="font-heading text-sm">{item.name}</p>
                      <p className="mt-1 text-xs text-charcoal/70">
                        <span className="text-[0.65rem] uppercase tracking-[0.18em] text-charcoal/50 mr-1">
                          usd
                        </span>
                        {item.price.toLocaleString("id-ID")}
                      </p>
                      <div className="mt-3 flex items-center justify-between">
                        <div className="inline-flex items-center rounded-full border border-charcoal/20 px-2 py-1 text-xs">
                          <button
                            type="button"
                            onClick={() => decreaseQuantity(item.id)}
                            className="px-2 text-charcoal/70 hover:text-charcoal"
                          >
                            −
                          </button>
                          <span className="px-2 text-xs tracking-wide">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => increaseQuantity(item.id)}
                            className="px-2 text-charcoal/70 hover:text-charcoal"
                          >
                            +
                          </button>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeItem(item.id)}
                          className="text-[0.7rem] uppercase tracking-[0.22em] text-charcoal/50 hover:text-charcoal/80"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            <div className="border-t border-charcoal/10 px-6 py-5 space-y-5">
              <div className="flex items-center justify-between text-sm">
                <span className="text-charcoal/70">Subtotal</span>
                <span className="font-medium text-charcoal">
                  <span className="text-[0.65rem] uppercase tracking-[0.18em] text-charcoal/50 mr-1">
                    usd
                  </span>
                  {total.toLocaleString("id-ID")}
                </span>
              </div>

              <div className="space-y-4">
                <p className="text-[0.7rem] uppercase tracking-[0.22em] text-charcoal/60">
                  Shipping details
                </p>
                <div className="space-y-4 text-sm text-charcoal/80">
                  <input
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Full name"
                    className="w-full border-b border-charcoal bg-transparent pb-1 text-sm placeholder:text-charcoal/40 focus:outline-none focus:ring-0"
                  />
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="Phone number (WhatsApp)"
                    className="w-full border-b border-charcoal bg-transparent pb-1 text-sm placeholder:text-charcoal/40 focus:outline-none focus:ring-0"
                  />
                  <textarea
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="Full address"
                    rows={3}
                    className="w-full resize-none border-b border-charcoal bg-transparent pb-1 text-sm placeholder:text-charcoal/40 focus:outline-none focus:ring-0"
                  />
                </div>
                {error && (
                  <p className="text-[0.7rem] text-red-600">{error}</p>
                )}
              </div>

              <button
                type="button"
                onClick={handleWhatsappCheckout}
                className="inline-flex w-full items-center justify-center rounded-full bg-muted-gold px-5 py-2.5 text-xs font-medium uppercase tracking-[0.22em] text-ivory shadow-lg shadow-muted-gold/40 transition hover:bg-muted-gold/90"
              >
                Checkout via WhatsApp
              </button>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}

