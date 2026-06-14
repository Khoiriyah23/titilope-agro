export type SizeOption = { size: string; kg: number; price: number; stock: number };

export type Product = {
  id: string;
  name: string;
  slug: string;
  tagline?: string;
  description: string;
  image: string;
  origin?: string;
  badge?: string;
  size_options: SizeOption[];
};

export const formatNaira = (n: number) =>
  "₦" + n.toLocaleString("en-NG", { maximumFractionDigits: 0 });

export type SizeTier = "all" | "retail" | "bulk";

export const matchesTier = (p: Product, tier: SizeTier) => {
  if (tier === "all") return true;
  if (tier === "retail") return p.size_options.some((s) => s.kg <= 5);
  return p.size_options.some((s) => s.kg >= 25);
};