import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { Minus, Plus, Trash2, ShoppingBag } from "lucide-react";
import { useCart } from "@/lib/cart";
import { formatNaira } from "@/lib/products";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

export const Route = createFileRoute("/cart")({
  head: () => ({ meta: [{ title: "Your Cart — Garri & Grain Co." }, { name: "description", content: "Review your garri order and check out." }] }),
  component: CartPage,
});

const WA = import.meta.env.VITE_WHATSAPP_NUMBER;

function CartPage() {
  const { enriched, total, setQty, remove, clear } = useCart();
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleCheckout = async (e: React.FormEvent) => {
  e.preventDefault();
  if (enriched.length === 0) return;
  setSubmitting(true);

  try {
    const items = enriched.map((i) => ({
      product_id: i.product.id,
      product_name: i.product.name,
      size: i.variant.size,
      price: i.variant.price,
      quantity: i.qty,
    }));

    const { data, error } = await supabase
      .from("orders")
      .insert({
        customer_name: name,
        customer_phone: phone,
        items,
        total_amount: total,
        status: "pending",
      } as any)
      .select("id")
      .single();

    if (error || !data) throw error;

    const orderSummary = enriched
      .map((i) => `• ${i.product.name} (${i.variant.size}) x${i.qty} — ${formatNaira(i.lineTotal)}`)
      .join("\n");

    const text = encodeURIComponent(
      `*New Order*\n` +
      `Order ID: ${(data as any).id}\n` +
      `Name: ${name}\n` +
      `Phone: ${phone}\n` +
      `Address: ${address}\n\n` +
      `*Items:*\n${orderSummary}\n\n` +
      `*Total: ${formatNaira(total)}*`
    );

    window.open(`https://wa.me/${WA}?text=${text}`, "_blank");
    clear();
    navigate({ to: "/order/$ref", params: { ref: (data as any).id } });
  } catch (err) {
    console.error(err);
    toast.error("Failed to place order. Please try again.");
    setSubmitting(false);
  }
};

  if (enriched.length === 0) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-24 text-center">
        <ShoppingBag className="mx-auto h-12 w-12 text-muted-foreground" />
        <h1 className="mt-4 font-display text-4xl font-semibold">Your cart is empty</h1>
        <p className="mt-2 text-muted-foreground">Looks like you haven't added any garri yet.</p>
        <Link to="/shop" className="mt-6 inline-block rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground">
          Browse the shop
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <h1 className="font-display text-5xl font-semibold">Your cart</h1>

      <div className="mt-10 grid gap-10 lg:grid-cols-[1.5fr_1fr]">
        <div className="space-y-4">
          {enriched.map((i) => (
            <div key={`${i.product.id}-${i.variant.size}`} className="flex gap-4 rounded-2xl border border-border bg-card p-4">
              <img src={i.product.image} alt={i.product.name} className="h-24 w-24 rounded-xl object-cover" loading="lazy" width={96} height={96} />
              <div className="flex-1">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <Link to="/product/$slug" params={{ slug: i.product.slug }} className="font-semibold hover:text-primary">
                      {i.product.name}
                    </Link>
                    <div className="text-sm text-muted-foreground">Pack: {i.variant.size} · {formatNaira(i.variant.price)} each</div>
                  </div>
                  <button onClick={() => remove(i.product.id, i.variant.size)} className="text-muted-foreground hover:text-destructive">
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
                <div className="mt-3 flex items-center justify-between">
                  <div className="inline-flex items-center rounded-full border border-border">
                    <button onClick={() => setQty(i.product.id, i.variant.size, i.qty - 1)} className="px-3 py-1.5 hover:bg-accent">
                      <Minus className="h-3 w-3" />
                    </button>
                    <span className="w-10 text-center text-sm font-semibold">{i.qty}</span>
                    <button onClick={() => setQty(i.product.id, i.variant.size, i.qty + 1)} className="px-3 py-1.5 hover:bg-accent">
                      <Plus className="h-3 w-3" />
                    </button>
                  </div>
                  <div className="font-display text-lg font-semibold text-primary">{formatNaira(i.lineTotal)}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <form onSubmit={handleCheckout} className="h-fit space-y-5 rounded-2xl border border-border bg-card p-6">
          <h2 className="font-display text-2xl font-semibold">Checkout</h2>
          <div>
            <label className="text-sm font-medium">Full name</label>
            <input required value={name} onChange={(e) => setName(e.target.value)}
              className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-sm outline-none focus:border-primary" />
          </div>
          <div>
            <label className="text-sm font-medium">WhatsApp phone</label>
            <input required type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+234 803 000 0000"
              className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-sm outline-none focus:border-primary" />
          </div>
          <div>
            <label className="text-sm font-medium">Delivery address</label>
            <textarea required value={address} onChange={(e) => setAddress(e.target.value)} rows={3}
              className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-sm outline-none focus:border-primary" />
          </div>
          <div className="space-y-2 border-t border-border pt-4 text-sm">
            <div className="flex justify-between"><span className="text-muted-foreground">Subtotal</span><span>{formatNaira(total)}</span></div>
            <div className="flex justify-between"><span className="text-muted-foreground">Delivery</span><span>Calculated by WhatsApp</span></div>
            <div className="flex justify-between border-t border-border pt-2 font-display text-xl font-semibold">
              <span>Total</span><span className="text-primary">{formatNaira(total)}</span>
            </div>
          </div>
          <button type="submit" disabled={submitting}
            className="w-full rounded-full bg-primary py-3 text-sm font-semibold text-primary-foreground hover:opacity-90 disabled:opacity-50">
            {submitting ? "Placing order…" : "Place order via WhatsApp"}
          </button>
          <p className="text-center text-xs text-muted-foreground">
            We'll send you a WhatsApp confirmation with delivery cost.
          </p>
        </form>
      </div>
    </div>
  );
}