import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Us — Garri & Grain Co." },
      { name: "description", content: "Reach us by WhatsApp, phone, or email. Visit our packing facility at Mile 12, Lagos." },
      { property: "og:title", content: "Contact — Garri & Grain Co." },
      { property: "og:description", content: "Reach us by WhatsApp, phone, or email." },
    ],
  }),
  component: ContactPage,
});

const WA = import.meta.env.VITE_WHATSAPP_NUMBER;

function ContactPage() {
  const [f, setF] = useState({ name: "", email: "", message: "" });
  const [submitting, setSubmitting] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
     const { error } = await supabase.from("contact_messages").insert({
  name: f.name,
  email: f.email,
  message: f.message,
} as any);

      const text = encodeURIComponent(
        `*New Contact Message*\nName: ${f.name}\nEmail: ${f.email}\n\nMessage:\n${f.message}`
      );
      window.open(`https://wa.me/${WA}?text=${text}`, "_blank");
      toast.success("Message sent! Opening WhatsApp…");
      setF({ name: "", email: "", message: "" });
    } catch (err) {
      console.error(err);
      toast.error("Failed to send message. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-16">
      <div className="text-center">
        <span className="text-xs font-semibold uppercase tracking-wider text-primary">Contact</span>
        <h1 className="mt-2 font-display text-5xl font-semibold">Let's talk garri.</h1>
        <p className="mt-3 text-muted-foreground">WhatsApp is the fastest way to reach us.</p>
      </div>

      <div className="mt-12 grid gap-10 md:grid-cols-2">
        <div className="space-y-4">
          {[
            { icon: MessageCircle, t: "WhatsApp", v: `+${WA}`, href: `https://wa.me/${WA}` },
            { icon: Phone, t: "Call us", v: `+${WA}`, href: `tel:+${WA}` },
            { icon: Mail, t: "Email", v: "hello@garriandgrain.ng", href: "mailto:hello@garriandgrain.ng" },
            { icon: MapPin, t: "Visit", v: "Stall 47, Mile 12 Market, Lagos" },
          ].map(({ icon: Icon, t, v, href }) => {
            const Content = (
              <div className="flex items-start gap-4 rounded-2xl border border-border bg-card p-5 transition-colors hover:border-primary">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Icon className="h-5 w-5" />
                </span>
                <div>
                  <div className="font-semibold">{t}</div>
                  <div className="text-sm text-muted-foreground">{v}</div>
                </div>
              </div>
            );
            return href ? (
              <a key={t} href={href} target="_blank" rel="noreferrer" className="block">{Content}</a>
            ) : <div key={t}>{Content}</div>;
          })}
        </div>

        <form onSubmit={submit} className="space-y-4 rounded-2xl border border-border bg-card p-6 shadow-xl">
          <h2 className="font-display text-2xl font-semibold">Send a message</h2>
          <label className="block">
            <span className="text-sm font-medium">Your name</span>
            <input required value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })}
              className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-sm outline-none focus:border-primary" />
          </label>
          <label className="block">
            <span className="text-sm font-medium">Email</span>
            <input required type="email" value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })}
              className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-sm outline-none focus:border-primary" />
          </label>
          <label className="block">
            <span className="text-sm font-medium">Message</span>
            <textarea required rows={5} value={f.message} onChange={(e) => setF({ ...f, message: e.target.value })}
              className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-sm outline-none focus:border-primary" />
          </label>
          <button type="submit" disabled={submitting}
            className="w-full rounded-full bg-primary py-3 text-sm font-semibold text-primary-foreground hover:opacity-90 disabled:opacity-50">
            {submitting ? "Sending…" : "Send message"}
          </button>
        </form>
      </div>
    </div>
  );
}