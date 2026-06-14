import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { Boxes, Truck, Tag } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/bulk")({
  head: () => ({
    meta: [
      { title: "Bulk & Wholesale Garri Orders — Garri & Grain Co." },
      { name: "description", content: "Request wholesale pricing on 25kg, 50kg, and pallet quantities of garri." },
      { property: "og:title", content: "Bulk & Wholesale Garri" },
      { property: "og:description", content: "Request wholesale pricing on bulk garri orders." },
    ],
  }),
  component: BulkPage,
});

const WA = import.meta.env.VITE_WHATSAPP_NUMBER;

function BulkPage() {
  const [form, setForm] = useState({
    company: "", name: "", phone: "", email: "",
    garri_type: "Ijebu Garri", quantity: "", unit: "bags (50kg)",
    location: "", use: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const update = (k: string, v: string) => setForm({ ...form, [k]: v });

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
     const { error } = await supabase.from("quote_requests").insert({
  name: form.name,
  email: form.email || null,
  phone: form.phone,
  garri_type: form.garri_type,
  package_size: form.unit,
  quantity: `${form.quantity} ${form.unit}`,
  use_case: form.use || null,
  notes: form.company ? `Company: ${form.company}` : null,
} as any);
      if (error) throw error;

      const text = encodeURIComponent(
        `*Wholesale Inquiry*\n` +
        `${form.company ? `Company: ${form.company}\n` : ""}` +
        `Name: ${form.name}\n` +
        `Phone: ${form.phone}\n` +
        `${form.email ? `Email: ${form.email}\n` : ""}` +
        `Garri Type: ${form.garri_type}\n` +
        `Quantity: ${form.quantity} ${form.unit}\n` +
        `Location: ${form.location}\n` +
        `${form.use ? `Use: ${form.use}` : ""}`
      );
      window.open(`https://wa.me/${WA}?text=${text}`, "_blank");
      toast.success("Inquiry sent! Opening WhatsApp…");
      setForm({ ...form, quantity: "", location: "", use: "", company: "" });
    } catch (err) {
      console.error(err);
      toast.error("Failed to send inquiry. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-secondary/15">
      <div className="mx-auto max-w-6xl px-4 py-16">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr]">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-primary">Wholesale</span>
            <h1 className="mt-2 font-display text-5xl font-semibold leading-[1.05]">
              Buying garri by the bag, the pallet, or the truck?
            </h1>
            <p className="mt-4 text-lg text-muted-foreground">
              We supply resellers, restaurants, schools, food processors, and exporters with
              consistent, quality-graded garri at wholesale pricing.
            </p>
            <ul className="mt-8 space-y-4">
              {[
                { icon: Tag, t: "Volume-tiered pricing", d: "Lower price per kg as your order grows." },
                { icon: Boxes, t: "Consistent quality", d: "Same grade, same sieve, every shipment." },
                { icon: Truck, t: "Logistics support", d: "We coordinate haulage anywhere in Nigeria." },
              ].map(({ icon: Icon, t, d }) => (
                <li key={t} className="flex gap-3">
                  <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <Icon className="h-5 w-5" />
                  </span>
                  <div>
                    <div className="font-semibold">{t}</div>
                    <div className="text-sm text-muted-foreground">{d}</div>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <form onSubmit={submit} className="space-y-4 rounded-3xl border border-border bg-card p-7 shadow-xl">
            <h2 className="font-display text-2xl font-semibold">Request a quote</h2>
            <div className="grid grid-cols-2 gap-3">
              <Field label="Company (optional)" value={form.company} onChange={(v) => update("company", v)} />
              <Field label="Contact name" required value={form.name} onChange={(v) => update("name", v)} />
              <Field label="WhatsApp phone" required value={form.phone} onChange={(v) => update("phone", v)} />
              <Field label="Email" type="email" value={form.email} onChange={(v) => update("email", v)} />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <SelectField label="Garri type" value={form.garri_type} onChange={(v) => update("garri_type", v)}
                options={["Ijebu Garri", "Ibadan White", "Yellow Palm-Oil", "White Garri", "Premium Sifted", "Mixed / Multiple"]} />
              <SelectField label="Unit" value={form.unit} onChange={(v) => update("unit", v)}
                options={["bags (25kg)", "bags (50kg)", "tons", "kilograms"]} />
            </div>
            <Field label="Quantity" required value={form.quantity} onChange={(v) => update("quantity", v)}
              placeholder="e.g. 200 bags or 5 tons" />
            <Field label="Delivery location" required value={form.location} onChange={(v) => update("location", v)}
              placeholder="State / city" />
            <TextArea label="Intended use" value={form.use} onChange={(v) => update("use", v)}
              placeholder="Reseller, restaurant chain, export, food processor…" />
            <button type="submit" disabled={submitting}
              className="w-full rounded-full bg-primary py-3 text-sm font-semibold text-primary-foreground hover:opacity-90 disabled:opacity-50">
              {submitting ? "Sending…" : "Send inquiry"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

function Field({ label, value, onChange, required, type = "text", placeholder }: {
  label: string; value: string; onChange: (v: string) => void; required?: boolean; type?: string; placeholder?: string;
}) {
  return (
    <label className="block">
      <span className="text-sm font-medium">{label}{required && " *"}</span>
      <input type={type} required={required} value={value} placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-sm outline-none focus:border-primary" />
    </label>
  );
}
function SelectField({ label, value, onChange, options }: {
  label: string; value: string; onChange: (v: string) => void; options: string[];
}) {
  return (
    <label className="block">
      <span className="text-sm font-medium">{label}</span>
      <select value={value} onChange={(e) => onChange(e.target.value)}
        className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-sm outline-none focus:border-primary">
        {options.map((o) => <option key={o}>{o}</option>)}
      </select>
    </label>
  );
}
function TextArea({ label, value, onChange, placeholder }: {
  label: string; value: string; onChange: (v: string) => void; placeholder?: string;
}) {
  return (
    <label className="block">
      <span className="text-sm font-medium">{label}</span>
      <textarea value={value} placeholder={placeholder} rows={3}
        onChange={(e) => onChange(e.target.value)}
        className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-sm outline-none focus:border-primary" />
    </label>
  );
}