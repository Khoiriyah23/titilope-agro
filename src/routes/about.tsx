import { createFileRoute } from "@tanstack/react-router";
import heroImg from "@/assets/hero-garri.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "Our Story — Garri & Grain Co." },
      { name: "description", content: "From one small fryer in Ijebu-Ode to a network of 200+ farmers across Nigeria. The story of Garri & Grain Co." },
      { property: "og:title", content: "Our Story — Garri & Grain Co." },
      { property: "og:description", content: "From one small fryer in Ijebu-Ode to a network of 200+ farmers across Nigeria." },
      { property: "og:image", content: heroImg },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <div>
      <section className="mx-auto max-w-4xl px-4 py-16 text-center">
        <span className="text-xs font-semibold uppercase tracking-wider text-primary">Our Story</span>
        <h1 className="mt-3 font-display text-5xl font-semibold md:text-6xl">
          A family business, rooted in the cassava belt.
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-lg text-muted-foreground">
          For three generations, our family has been frying, sifting, and packing garri the
          traditional way. Today we share that heritage with kitchens, restaurants, and resellers
          across Nigeria — and the diaspora.
        </p>
      </section>

      <section className="mx-auto max-w-5xl px-4">
        <img src={heroImg} alt="Garri" className="aspect-[16/9] w-full rounded-3xl object-cover shadow-xl" width={1536} height={1024} />
      </section>

      <section className="mx-auto grid max-w-4xl gap-12 px-4 py-20 md:grid-cols-2">
        <div>
          <h2 className="font-display text-3xl font-semibold">Where we started</h2>
          <p className="mt-3 text-muted-foreground">
            In 1998, our grandmother Mama Adunni set up a single fryer behind her home in
            Ijebu-Ode. She sold by the cup. Word spread fast — her garri was unusually clean,
            sour just right, and never burnt.
          </p>
        </div>
        <div>
          <h2 className="font-display text-3xl font-semibold">Where we are today</h2>
          <p className="mt-3 text-muted-foreground">
            We now work with 200+ smallholder cassava farmers across Ogun, Oyo, Delta, and Cross
            River. We process at three facilities and ship to all 36 states — and increasingly,
            to the Nigerian diaspora.
          </p>
        </div>
        <div>
          <h2 className="font-display text-3xl font-semibold">How we work</h2>
          <p className="mt-3 text-muted-foreground">
            Cassava is harvested, peeled, fermented, fried, and sifted within 72 hours. We grade
            every batch by hand and run a final moisture test. Only bags that pass leave the
            facility.
          </p>
        </div>
        <div>
          <h2 className="font-display text-3xl font-semibold">Why it matters</h2>
          <p className="mt-3 text-muted-foreground">
            Every order keeps a Nigerian farmer in business. Every bag carries the taste of home
            to somebody's kitchen. That's not a tagline — it's the reason we keep going.
          </p>
        </div>
      </section>
    </div>
  );
}
