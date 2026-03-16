export default function Footer() {
  return (
    <footer className="border-t border-charcoal/10 bg-ivory/90">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-10 space-y-8 text-sm text-charcoal/70">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div className="space-y-3 max-w-sm">
            <p className="font-heading text-lg tracking-[0.2em] text-charcoal uppercase">
              LUXSHOP
            </p>
            <p className="text-sm">
              A focused edit of bags and wallets designed for quiet luxury—muted
              hardware, considered silhouettes, and hand-finished details.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 md:grid-cols-3 md:gap-12">
            <div className="space-y-3">
              <p className="text-xs uppercase tracking-[0.24em] text-charcoal/60">
                Discover
              </p>
              <ul className="space-y-1.5">
                <li className="hover:text-charcoal cursor-pointer">New capsule</li>
                <li className="hover:text-charcoal cursor-pointer">Handbags</li>
                <li className="hover:text-charcoal cursor-pointer">Wallets</li>
              </ul>
            </div>
            <div className="space-y-3">
              <p className="text-xs uppercase tracking-[0.24em] text-charcoal/60">
                Client care
              </p>
              <ul className="space-y-1.5">
                <li className="hover:text-charcoal cursor-pointer">
                  WhatsApp concierge
                </li>
                <li className="hover:text-charcoal cursor-pointer">
                  Care & repairs
                </li>
                <li className="hover:text-charcoal cursor-pointer">
                  Shipping & returns
                </li>
              </ul>
            </div>
            <div className="space-y-3">
              <p className="text-xs uppercase tracking-[0.24em] text-charcoal/60">
                Journal
              </p>
              <ul className="space-y-1.5">
                <li className="hover:text-charcoal cursor-pointer">
                  Materials & sourcing
                </li>
                <li className="hover:text-charcoal cursor-pointer">
                  Atelier notes
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-4 border-t border-charcoal/10 pt-6 md:flex-row md:items-center md:justify-between">
          <p className="text-[0.7rem] text-charcoal/60">
            © {new Date().getFullYear()} LUXSHOP. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-4 text-[0.7rem] text-charcoal/60">
            <span>Instagram</span>
            <span>Lookbook</span>
            <span>Privacy</span>
            <span>Terms</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

