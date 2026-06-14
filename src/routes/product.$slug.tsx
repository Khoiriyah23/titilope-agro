import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowLeft, Check, MapPin, Truck } from "lucide-react";
import { toast } from "sonner";
import { formatNaira } from "@/lib/products";
import { useCart } from "@/lib/cart";
import { useProduct } from "@/lib/useProducts";

export const Route = createFileRoute("/product/$slug")({
  component: ProductPage,
});

function ProductPage() {
  const { slug } = Route.useParams();
  const { data: product, isLoading } = useProduct(slug);
  const [selected, setSelected] = useState<string | null>(null);
  const { add } = useCart();

  if (isLoading) {
    return <div className="mx-auto max-w-7xl px-4 py-20 text-center text-muted-foreground">Loading…</div>;
  }

  if (!product) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-20 text-center">
        <p className="text-muted-foreground">Product not found.</p>
        <Link to="/shop" className="mt-4 inline-block text-primary hover:underline">Back to shop</Link>
      </div>
    );
  }

  const variant = product.size_options.find((s) => s.size === (selected ?? product.size_options[0].size))!;

  const handleAdd = () => {
    add(product, variant, 1);
    toast.success(`Added to cart: ${product.name} · ${variant.size}`);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10">
      <Link to="/shop" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-primary">
        <ArrowLeft className="h-4 w-4" /> Back to shop
      </Link>

      <div className="mt-6 grid gap-12 md:grid-cols-2">
        <div className="relative">
          <div className="absolute -inset-4 rounded-[2rem] bg-secondary/30 blur-2xl" />
          <img src={product.image} alt={product.name} width={800} height={800}
            className="relative aspect-square w-full rounded-3xl object-cover shadow-xl" />
        </div>

        <div>
          {product.badge && (
            <span className="rounded-full bg-secondary px-3 py-1 text-xs font-bold text-secondary-foreground">
              {product.badge}
            </span>
          )}
          <h1 className="mt-3 font-display text-5xl font-semibold">{product.name}</h1>
          {product.tagline && <p className="mt-2 text-lg text-muted-foreground">{product.tagline}</p>}

          <div className="mt-4 flex items-center gap-4 text-sm text-muted-foreground">
            {product.origin && <span className="inline-flex items-center gap-1"><MapPin className="h-4 w-4" /> {product.origin}</span>}
            <span className="inline-flex items-center gap-1"><Truck className="h-4 w-4" /> Ships nationwide</span>
          </div>

          <p className="mt-6 text-foreground/90">{product.description}</p>

          <div className="mt-8">
            <div className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">Choose pack size</div>
            <div className="mt-3 grid grid-cols-2 gap-3">
              {product.size_options.map((s) => {
                const active = s.size === variant.size;
                const out = s.stock === 0;
                return (
                  <button
                    key={s.size}
                    disabled={out}
                    onClick={() => setSelected(s.size)}
                    className={`relative rounded-xl border p-4 text-left transition-all ${
                      out ? "cursor-not-allowed border-border bg-muted opacity-50"
                        : active ? "border-primary bg-primary/5 ring-2 ring-primary/30"
                        : "border-border bg-card hover:border-primary/50"
                    }`}
                  >
                    {active && !out && (
                      <span className="absolute right-3 top-3 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-primary-foreground">
                        <Check className="h-3 w-3" />
                      </span>
                    )}
                    <div className="font-display text-2xl font-semibold">{s.size}</div>
                    <div className="mt-1 font-semibold text-primary">{formatNaira(s.price)}</div>
                    <div className="mt-1 text-xs text-muted-foreground">
                      {out ? "Out of stock" : `${s.stock} in stock`}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-8 flex flex-col gap-3 rounded-2xl border border-border bg-card p-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <div className="text-xs uppercase text-muted-foreground">Selected</div>
              <div className="font-display text-2xl font-semibold">
                {variant.size} · {formatNaira(variant.price)}
              </div>
            </div>
            <button
              onClick={handleAdd}
              disabled={variant.stock === 0}
              className="rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground hover:opacity-90 disabled:opacity-50"
            >
              {variant.stock === 0 ? "Out of stock" : "Add to cart"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}