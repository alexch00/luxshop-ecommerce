"use client";

import { FormEvent } from "react";
import { useCartStore, selectCartTotal } from "@/store/cart-store";

export default function CheckoutForm() {
  const items = useCartStore((state) => state.items);
  const total = useCartStore(selectCartTotal);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-8 text-sm text-charcoal/80"
    >
      <div className="space-y-6">
        <h2 className="font-heading text-base tracking-wide">
          Contact details
        </h2>
        <div className="space-y-5">
          <label className="block">
            <span className="text-xs uppercase tracking-[0.22em] text-charcoal/60">
              Full name
            </span>
            <input
              type="text"
              className="mt-2 w-full border-b border-charcoal bg-transparent pb-1 text-sm text-charcoal placeholder:text-charcoal/40 focus:outline-none focus:ring-0"
              placeholder="As it appears on your documents"
            />
          </label>
          <label className="block">
            <span className="text-xs uppercase tracking-[0.22em] text-charcoal/60">
              Email
            </span>
            <input
              type="email"
              className="mt-2 w-full border-b border-charcoal bg-transparent pb-1 text-sm text-charcoal placeholder:text-charcoal/40 focus:outline-none focus:ring-0"
              placeholder="We share only essential updates"
            />
          </label>
          <label className="block">
            <span className="text-xs uppercase tracking-[0.22em] text-charcoal/60">
              Phone
            </span>
            <input
              type="tel"
              className="mt-2 w-full border-b border-charcoal bg-transparent pb-1 text-sm text-charcoal placeholder:text-charcoal/40 focus:outline-none focus:ring-0"
              placeholder="For discreet courier contact only"
            />
          </label>
        </div>
      </div>

      <div className="space-y-6">
        <h2 className="font-heading text-base tracking-wide">
          Shipping address
        </h2>
        <div className="space-y-5">
          <label className="block">
            <span className="text-xs uppercase tracking-[0.22em] text-charcoal/60">
              Street address
            </span>
            <input
              type="text"
              className="mt-2 w-full border-b border-charcoal bg-transparent pb-1 text-sm text-charcoal placeholder:text-charcoal/40 focus:outline-none focus:ring-0"
              placeholder="House, street, building"
            />
          </label>
          <label className="block">
            <span className="text-xs uppercase tracking-[0.22em] text-charcoal/60">
              City
            </span>
            <input
              type="text"
              className="mt-2 w-full border-b border-charcoal bg-transparent pb-1 text-sm text-charcoal placeholder:text-charcoal/40 focus:outline-none focus:ring-0"
            />
          </label>
          <div className="grid gap-6 md:grid-cols-2">
            <label className="block">
              <span className="text-xs uppercase tracking-[0.22em] text-charcoal/60">
                State / Region
              </span>
              <input
                type="text"
                className="mt-2 w-full border-b border-charcoal bg-transparent pb-1 text-sm text-charcoal placeholder:text-charcoal/40 focus:outline-none focus:ring-0"
              />
            </label>
            <label className="block">
              <span className="text-xs uppercase tracking-[0.22em] text-charcoal/60">
                Postal code
              </span>
              <input
                type="text"
                className="mt-2 w-full border-b border-charcoal bg-transparent pb-1 text-sm text-charcoal placeholder:text-charcoal/40 focus:outline-none focus:ring-0"
              />
            </label>
          </div>
          <label className="block">
            <span className="text-xs uppercase tracking-[0.22em] text-charcoal/60">
              Country / Region
            </span>
            <input
              type="text"
              className="mt-2 w-full border-b border-charcoal bg-transparent pb-1 text-sm text-charcoal placeholder:text-charcoal/40 focus:outline-none focus:ring-0"
              placeholder="Where your pieces will be received"
            />
          </label>
        </div>
      </div>

      <div className="space-y-4 pt-4">
        <button
          type="submit"
          className="inline-flex w-full items-center justify-center rounded-full bg-muted-gold px-6 py-2.5 text-xs font-medium uppercase tracking-[0.22em] text-ivory shadow-lg shadow-muted-gold/40 transition hover:bg-muted-gold/90"
        >
          Place Order
        </button>
        <p className="text-[0.7rem] text-charcoal/60">
          By placing your order, you confirm that your details are correct and
          agree to receive discreet updates regarding your shipment.
        </p>
        <p className="text-[0.7rem] text-charcoal/50">
          {items.length === 0
            ? "Your cart is currently empty."
            : `You are confirming an order of ${items.length} crafted ${
                items.length === 1 ? "piece" : "pieces"
              } with a subtotal of USD ${total.toLocaleString()}.`}
        </p>
      </div>
    </form>
  );
}

