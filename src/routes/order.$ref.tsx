import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { CheckCircle2, MessageCircle } from "lucide-react";

import { supabase } from "@/integrations/supabase/client";
import { formatNaira } from "@/lib/products";

export const Route = createFileRoute("/order/$ref")({
  head: () => ({
    meta: [{ title: "Order confirmed — Garri & Grain Co." }],
  }),
  component: OrderPage,
});

const WA = import.meta.env.VITE_WHATSAPP_NUMBER;

type OrderItem = {
  product_name: string;
  size: string;
  quantity: number;
  price: number;
};

type OrderRow = {
  id: string;
  customer_name: string | null;
  customer_phone: string | null;
  items: OrderItem[];
  total_amount: number;
  status: string;
  created_at: string;
};

function OrderPage() {
  const { ref } = Route.useParams();

  const { data: order, isLoading } = useQuery({
    queryKey: ["order", ref],
    queryFn: async (): Promise<OrderRow | null> => {
      const { data, error } = await supabase
        .from("orders")
        .select("*")
        .eq("id", ref)
        .maybeSingle();

      if (error || !data) {
        return null;
      }

      return data as unknown as OrderRow;
    },
    enabled: !!ref,
  });

  if (isLoading) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-24 text-center text-muted-foreground">
        Loading your order…
      </div>
    );
  }

  if (!order) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-24 text-center">
        <p className="text-muted-foreground">Order not found.</p>

        <Link
          to="/shop"
          className="mt-4 inline-block text-primary hover:underline"
        >
          Back to shop
        </Link>
      </div>
    );
  }

  const customerName = order.customer_name ?? "Customer";
  const customerPhone = order.customer_phone ?? "No phone number";

  const whatsappMessage = encodeURIComponent(
    `Hello, my order ID is ${ref}`
  );

  return (
    <div className="mx-auto max-w-2xl px-4 py-16">
      <div className="rounded-3xl border border-border bg-card p-8 text-center shadow-xl">
        
        {/* Success Icon */}
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary">
          <CheckCircle2 className="h-9 w-9" />
        </div>

        {/* Heading */}
        <h1 className="mt-5 font-display text-4xl font-semibold">
          Order received!
        </h1>

        <p className="mt-2 text-muted-foreground">
          Thanks for choosing Garri &amp; Grain Co.
        </p>

        {/* Order ID */}
        <div className="mt-4 inline-block rounded-full bg-secondary/40 px-4 py-1.5 text-sm font-semibold">
          Order ID: {ref}
        </div>

        {/* Items */}
        <div className="mt-8 text-left">
          <h2 className="font-semibold text-foreground">Items</h2>

          <ul className="mt-3 divide-y divide-border rounded-xl border border-border">
            {order.items?.map((item, idx) => (
              <li
                key={idx}
                className="flex items-center justify-between p-3 text-sm"
              >
                <span>
                  {item.product_name} ·{" "}
                  <span className="text-muted-foreground">
                    {item.size}
                  </span>{" "}
                  × {item.quantity}
                </span>

                <span className="font-semibold">
                  {formatNaira(item.price * item.quantity)}
                </span>
              </li>
            ))}
          </ul>

          {/* Total */}
          <div className="mt-3 flex items-center justify-between rounded-xl bg-primary/5 p-3 font-display text-lg font-semibold">
            <span>Total</span>

            <span className="text-primary">
              {formatNaira(order.total_amount)}
            </span>
          </div>

          {/* Delivery */}
          <h2 className="mt-6 font-semibold text-foreground">
            Delivery to
          </h2>

          <div className="mt-2 rounded-xl border border-border p-3 text-sm">
            <div className="font-medium text-foreground">
              {customerName}
            </div>

            <div className="text-muted-foreground">
              {customerPhone}
            </div>
          </div>
        </div>

        {/* WhatsApp Button */}
        <a
          href={`https://wa.me/${WA}?text=${whatsappMessage}`}
          target="_blank"
          rel="noreferrer"
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-90"
        >
          <MessageCircle className="h-4 w-4" />
          Confirm via WhatsApp
        </a>

        {/* Continue Shopping */}
        <div className="mt-6">
          <Link
            to="/shop"
            className="text-sm text-muted-foreground hover:text-primary"
          >
            ← Keep shopping
          </Link>
        </div>
      </div>
    </div>
  );
}