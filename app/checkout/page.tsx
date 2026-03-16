import CheckoutForm from "@/components/CheckoutForm";
import { useCartStore, selectCartTotal } from "@/store/cart-store";

export default function CheckoutPage() {
  const items = useCartStore.getState().items;
  const total = selectCartTotal(useCartStore.getState());

  return (
    <div className="mx-auto max-w-6xl px-4 pb-16 pt-10 md:px-6 md:pt-14">
      <div className="mb-10 space-y-3">
        <p className="text-xs uppercase tracking-[0.32em] text-charcoal/60">
          Checkout
        </p>
        <h1 className="font-heading text-2xl tracking-wide text-charcoal md:text-3xl">
          A quiet completion.
        </h1>
        <p className="max-w-md text-sm text-charcoal/70">
          Share only what is essential. Your pieces will be prepared with the
          utmost care.
        </p>
      </div>

      <div className="grid gap-12 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
        <CheckoutForm />
        <aside className="space-y-6 border-t border-charcoal/15 pt-6 md:border-l md:border-t-0 md:pl-8 md:pt-0">
          <div>
            <h2 className="font-heading text-base tracking-wide">
              Order summary
            </h2>
            <p className="mt-2 text-xs text-charcoal/60">
              {items.length === 0
                ? "Your selection is currently empty."
                : "Review your pieces before confirming your order."}
            </p>
          </div>
          <div className="space-y-4 text-sm">
            {items.length === 0 ? (
              <p className="text-charcoal/60">
                Return to the collection to add a bag or wallet to your order.
              </p>
            ) : (
              <>
                <div className="space-y-3">
                  {items.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center justify-between text-sm"
                    >
                      <div>
                        <p className="font-heading text-sm">{item.name}</p>
                        <p className="text-xs text-charcoal/60">
                          Qty {item.quantity}
                        </p>
                      </div>
                      <p className="text-xs text-charcoal/80">
                        <span className="text-[0.65rem] uppercase tracking-[0.18em] text-charcoal/50 mr-1">
                          usd
                        </span>
                        {(item.price * item.quantity).toLocaleString("id-ID")}
                      </p>
                    </div>
                  ))}
                </div>
                <div className="border-t border-charcoal/10 pt-4 space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-charcoal/70">Subtotal</span>
                    <span className="font-medium text-charcoal">
                      <span className="text-[0.65rem] uppercase tracking-[0.18em] text-charcoal/50 mr-1">
                        usd
                      </span>
                      {total.toLocaleString("id-ID")}
                    </span>
                  </div>
                  <p className="text-[0.7rem] text-charcoal/60">
                    Taxes, duties and shipping are calculated at the final
                    confirmation step.
                  </p>
                </div>
              </>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
}

