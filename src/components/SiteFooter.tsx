import { Link } from "@tanstack/react-router";
import { Wheat } from "lucide-react";

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-border/60 bg-[oklch(0.25_0.04_60)] text-[oklch(0.95_0.02_85)]">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 md:grid-cols-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-secondary text-secondary-foreground">
              <Wheat className="h-5 w-5" />
            </span>
            <span className="font-display text-lg font-semibold">Garri & Grain Co.</span>
          </div>
          <p className="mt-3 text-sm opacity-75">
            Farm-direct cassava products. Delivered fresh nationwide.
          </p>
        </div>
        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wider opacity-80">Shop</h4>
          <ul className="mt-3 space-y-2 text-sm opacity-80">
            <li><Link to="/shop">All Garri</Link></li>
            <li><Link to="/shop">Retail (1kg–5kg)</Link></li>
            <li><Link to="/shop">Bulk (25kg+)</Link></li>
            <li><Link to="/bulk">Wholesale inquiry</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wider opacity-80">Company</h4>
          <ul className="mt-3 space-y-2 text-sm opacity-80">
            <li><Link to="/about">Our Story</Link></li>
            <li><Link to="/contact">Contact</Link></li>
            <li>Delivery & Returns</li>
          </ul>
        </div>
        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wider opacity-80">Contact</h4>
          <ul className="mt-3 space-y-2 text-sm opacity-80">
            <li>WhatsApp: +234 9131578384</li>
            <li>hello@garriandgrain.ng</li>
            <li>Mile 12 Market, Lagos</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 py-5 text-center text-xs opacity-60">
        © {new Date().getFullYear()} Garri & Grain Co. From the cassava belt to your kitchen.
      </div>
    </footer>
  );
}
