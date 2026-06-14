import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { formatNaira, matchesTier, type SizeTier } from "@/lib/products";
import { useProducts } from "@/lib/useProducts";

export const Route = createFileRoute("/shop")({
  head: () => ({
    meta: [
      { title: "Shop Garri — Retail & Bulk | Garri & Grain Co." },
      { name: "description", content: "Browse all our garri varieties. Filter by retail (1–5kg) or wholesale bulk (25kg+) sizes. Nationwide delivery." },
      { property: "og:title", content: "Shop Garri — Retail & Bulk" },
      { property: "og:description", content: "Browse all garri varieties. Retail and wholesale bulk sizes." },
    ],
  }),
  component: Shop,
});

const TIERS: { id: SizeTier; label: string; desc: string }[] = [
  { id: "all", label: "All", desc: "Every pack we offer" },
  { id: "retail", label: "Retail", desc: "1kg – 5kg" },
  { id: "bulk", label: "Bulk / Wholesale", desc: "25kg & 50kg" },
];

function Shop() {
  const { data: products = [], isLoading } = useProducts();
  const [tier, setTier] = useState<SizeTier>("all");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    return products
      .filter((p) => matchesTier(p, tier))
      .filter((p) => p.name.toLowerCase().includes(query.toLowerCase()));
  }, [products, tier, query]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-14">
      <div className="flex flex-col gap-2">
        <span className="text-xs font-semibold uppercase tracking-wider text-primary">Shop</span>
        <h1 className="font-display text-5xl font-semibold">All our garri</h1>
        <p className="max-w-2xl text-muted-foreground">
          Each garri type comes in multiple sizes — from 1kg family packs to 50kg
          wholesale bags. Pick what works for your kitchen or your business.
        </p>
      </div>

      <div className="mt-10 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap gap-2">
          {TIERS.map((t) => (
            <button
              key={t.id}
              onClick={() => setTier(t.id)}
              className={`rounded-full px-5 py-2.5 text-sm font-medium transition-colors ${
                tier === t.id
                  ? "bg-primary text-primary-foreground"
                  : "border border-border bg-card text-foreground hover:bg-accent/40"
              }`}
            >
              {t.label}
              <span className="ml-2 opacity-70">· {t.desc}</span>
            </button>
          ))}
        </div>
        <div className="relative w-full max-w-sm">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search garri…"
            className="w-full rounded-full border border-border bg-card py-2.5 pl-10 pr-4 text-sm outline-none focus:border-primary"
          />
        </div>
      </div>

      {isLoading && (
        <div className="mt-16 text-center text-muted-foreground">Loading products…</div>
      )}

      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((p) => {
          const prices = p.size_options.map((s) => s.price);
          const from = Math.min(...prices);
          const tiers = [
            ...(p.size_options.some((s) => s.kg <= 5) ? ["Retail"] : []),
            ...(p.size_options.some((s) => s.kg >= 25) ? ["Bulk"] : []),
          ];
          return (
            <Link key={p.id} to="/product/$slug" params={{ slug: p.slug }}
              className="group overflow-hidden rounded-2xl border border-border bg-card transition-all hover:-translate-y-1 hover:shadow-xl">
              <div className="relative aspect-[4/3] overflow-hidden">
                <img src={p.image} alt={p.name} loading="lazy" width={800} height={800}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                {p.badge && (
                  <span className="absolute left-3 top-3 rounded-full bg-secondary px-3 py-1 text-xs font-bold text-secondary-foreground">
                    {p.badge}
                  </span>
                )}
                <div className="absolute right-3 top-3 flex gap-1">
                  {tiers.map((t) => (
                    <span key={t} className="rounded-full bg-background/90 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-foreground">{t}</span>
                  ))}
                </div>
              </div>
              <div className="p-5">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-display text-xl font-semibold">{p.name}</h3>
                  <div className="text-right">
                    <div className="text-[10px] uppercase text-muted-foreground">From</div>
                    <div className="font-semibold text-primary">{formatNaira(from)}</div>
                  </div>
                </div>
                <p className="mt-1 text-sm text-muted-foreground">{p.tagline}</p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {p.size_options.map((s) => (
                    <span key={s.size} className="rounded-md border border-border bg-background px-2 py-0.5 text-xs">
                      {s.size}
                    </span>
                  ))}
                </div>
              </div>
            </Link>
          );
        })}
      </div>

      {!isLoading && filtered.length === 0 && (
        <div className="mt-16 rounded-2xl border border-dashed border-border bg-card p-12 text-center">
          <p className="text-muted-foreground">No garri matches that search. Try clearing filters.</p>
        </div>
      )}
    </div>
  );
}