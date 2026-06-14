import { Link } from "@tanstack/react-router";
import { ShoppingBag, Wheat } from "lucide-react";
import { useCart } from "@/lib/cart";

export function SiteHeader() {
  const { count } = useCart();
  const linkCls =
    "text-sm font-medium text-foreground/80 hover:text-primary transition-colors";
  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/85 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4">
        <Link to="/" className="flex items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary text-primary-foreground">
            <Wheat className="h-5 w-5" />
          </span>
          <span className="font-display text-xl font-semibold tracking-tight">
            Garri & Grain Co.
          </span>
        </Link>
        <nav className="hidden items-center gap-7 md:flex">
          <Link to="/" className={linkCls}>Home</Link>
          <Link to="/shop" className={linkCls}>Shop</Link>
          <Link to="/bulk" className={linkCls}>Bulk Orders</Link>
          <Link to="/about" className={linkCls}>About</Link>
          <Link to="/contact" className={linkCls}>Contact</Link>
        </nav>
        <Link
          to="/cart"
          className="relative flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:opacity-90"
        >
          <ShoppingBag className="h-4 w-4" />
          <span>Cart</span>
          {count > 0 && (
            <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-secondary px-1 text-xs font-bold text-secondary-foreground">
              {count}
            </span>
          )}
        </Link>
      </div>
    </header>
  );
}
