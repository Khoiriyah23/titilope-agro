import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Truck, ShieldCheck, Boxes, Star, Quote } from "lucide-react";
import heroImg from "@/assets/hero-garri.jpg";
import { formatNaira } from "@/lib/products";
import { useProducts } from "@/lib/useProducts";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Garri & Grain Co. — Farm-Direct Garri, Nationwide Delivery" },
      { name: "description", content: "Premium Nigerian garri — Ijebu, Ibadan, white and yellow. Retail packs and 25kg/50kg wholesale bags with nationwide delivery." },
      { property: "og:title", content: "Garri & Grain Co." },
      { property: "og:description", content: "Premium Nigerian garri — retail and wholesale. Farm-direct, nationwide delivery." },
      { property: "og:image", content: heroImg },
    ],
  }),
  component: Home,
});

function Home() {
  const { data: products = [] } = useProducts();
  const featured = products.slice(0, 4);

  return (
    <div>
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 md:grid-cols-2 md:py-24 md:gap-16">
          <div className="flex flex-col justify-center">
            <span className="inline-flex w-fit items-center gap-2 rounded-full bg-secondary/40 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-earth">
              <span className="h-1.5 w-1.5 rounded-full bg-primary" />
              Farm-direct since 1998
            </span>
            <h1 className="mt-5 font-display text-5xl font-semibold leading-[1.05] text-foreground md:text-6xl lg:text-7xl">
              The golden taste of <span className="text-primary">home</span>, sealed in every grain.
            </h1>
            <p className="mt-5 max-w-lg text-lg text-muted-foreground">
              Authentic Ijebu, Ibadan, white & yellow garri — processed by hand and delivered
              fresh. Retail packs for the family. Bulk bags for resellers.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/shop" className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground hover:opacity-90">
                Shop Garri <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/bulk" className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-6 py-3 text-sm font-semibold text-foreground hover:bg-accent/40">
                Request a wholesale quote
              </Link>
            </div>
            <div className="mt-10 flex items-center gap-6 text-sm text-muted-foreground">
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => <Star key={i} className="h-4 w-4 fill-secondary text-secondary" />)}
                <span className="ml-1 font-semibold text-foreground">4.9</span>
              </div>
              <span>· 2,300+ happy customers</span>
            </div>
          </div>
          <div className="relative">
            <div className="absolute -inset-6 rounded-[2rem] bg-secondary/30 blur-2xl" />
            <img
              src={heroImg}
              alt="Golden yellow garri in a woven basket"
              width={1536}
              height={1024}
              className="relative aspect-[4/3] w-full rounded-[2rem] object-cover shadow-2xl"
            />
            <div className="absolute -bottom-6 -left-6 hidden rounded-2xl border border-border bg-card p-4 shadow-xl md:block">
              <div className="text-xs uppercase tracking-wider text-muted-foreground">Starting from</div>
              <div className="font-display text-2xl font-semibold text-primary">{formatNaira(1400)}<span className="text-sm font-normal text-muted-foreground"> / 1kg</span></div>
            </div>
          </div>
        </div>
      </section>

      {/* TRUST STRIP */}
      <section className="border-y border-border bg-card">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 py-10 md:grid-cols-3">
          {[
            { icon: ShieldCheck, title: "Farm-graded quality", desc: "Every bag is sifted, weighed and quality-checked before it leaves us." },
            { icon: Boxes, title: "Real bulk discounts", desc: "Lower price per kg on every 25kg and 50kg bag. Resellers welcome." },
            { icon: Truck, title: "Nationwide delivery", desc: "Lagos same-day. 1–4 days to every state in Nigeria." },
          ].map(({ icon: Icon, title, desc }) => (
            <div key={title} className="flex gap-4">
              <span className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <Icon className="h-6 w-6" />
              </span>
              <div>
                <div className="font-semibold text-foreground">{title}</div>
                <p className="text-sm text-muted-foreground">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FEATURED */}
      <section className="mx-auto max-w-7xl px-4 py-20">
        <div className="flex items-end justify-between gap-4">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-primary">Our Garri</span>
            <h2 className="mt-2 font-display text-4xl font-semibold md:text-5xl">Pick your blend</h2>
          </div>
          <Link to="/shop" className="text-sm font-medium text-primary hover:underline">View all →</Link>
        </div>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((p) => {
            const from = Math.min(...p.size_options.map((s) => s.price));
            return (
              <Link key={p.id} to="/product/$slug" params={{ slug: p.slug }}
                className="group overflow-hidden rounded-2xl border border-border bg-card transition-all hover:-translate-y-1 hover:shadow-xl">
                <div className="relative aspect-square overflow-hidden">
                  <img src={p.image} alt={p.name} loading="lazy" width={800} height={800}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                  {p.badge && (
                    <span className="absolute left-3 top-3 rounded-full bg-secondary px-3 py-1 text-xs font-bold text-secondary-foreground">
                      {p.badge}
                    </span>
                  )}
                </div>
                <div className="p-5">
                  <h3 className="font-display text-xl font-semibold">{p.name}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{p.tagline}</p>
                  <div className="mt-4 flex items-end justify-between">
                    <div>
                      <div className="text-xs text-muted-foreground">From</div>
                      <div className="font-semibold text-primary">{formatNaira(from)}</div>
                    </div>
                    <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">Shop →</span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* ABOUT TEASER */}
      <section className="bg-secondary/20">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 py-20 md:grid-cols-2 md:items-center">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-primary">Our Story</span>
            <h2 className="mt-2 font-display text-4xl font-semibold md:text-5xl">From the cassava belt, with care.</h2>
            <p className="mt-5 text-lg text-muted-foreground">
              We started in 1998 with one small fryer in Ijebu-Ode. Today we work with over 200
              smallholder cassava farmers across four states, processing garri the traditional way
              and delivering it to homes, restaurants, and resellers across Nigeria.
            </p>
            <Link to="/about" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline">
              Read our story <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {[
              { n: "27", l: "Years on the trade" },
              { n: "200+", l: "Partner farmers" },
              { n: "36", l: "States delivered" },
              { n: "4.9★", l: "Customer rating" },
            ].map((s) => (
              <div key={s.l} className="rounded-2xl border border-border bg-card p-6">
                <div className="font-display text-4xl font-semibold text-primary">{s.n}</div>
                <div className="mt-1 text-sm text-muted-foreground">{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="mx-auto max-w-7xl px-4 py-20">
        <h2 className="text-center font-display text-4xl font-semibold md:text-5xl">Words from the table</h2>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {[
            { name: "Adaeze O.", role: "Lagos", text: "The Ijebu garri is exactly like my grandmother used to make. Soaking it with cold water and groundnut takes me home every time." },
            { name: "Mr. Sule", role: "Reseller, Onitsha", text: "I buy 50kg bags weekly. Consistent quality, fair price, and they always deliver on time. My customers keep coming back." },
            { name: "Chioma K.", role: "Restaurant owner, Abuja", text: "We switched to their yellow garri for our eba and our regulars noticed immediately. Rich aroma, beautiful colour." },
          ].map((t) => (
            <div key={t.name} className="rounded-2xl border border-border bg-card p-6">
              <Quote className="h-7 w-7 text-secondary" />
              <p className="mt-3 text-foreground/90">{t.text}</p>
              <div className="mt-5 text-sm">
                <div className="font-semibold">{t.name}</div>
                <div className="text-muted-foreground">{t.role}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-4 pb-20">
        <div className="overflow-hidden rounded-3xl bg-primary px-8 py-16 text-center text-primary-foreground md:px-16">
          <h2 className="font-display text-4xl font-semibold md:text-5xl">Ready to stock up?</h2>
          <p className="mx-auto mt-4 max-w-xl text-lg opacity-90">
            From a 1kg pack for the kitchen to 50kg wholesale bags — we've got you.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link to="/shop" className="rounded-full bg-secondary px-6 py-3 text-sm font-semibold text-secondary-foreground">Shop now</Link>
            <Link to="/bulk" className="rounded-full border border-primary-foreground/40 px-6 py-3 text-sm font-semibold">Request wholesale quote</Link>
          </div>
        </div>
      </section>
    </div>
  );
}