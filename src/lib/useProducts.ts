import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import type { Product, SizeOption } from "./products";
import { sizeToKg } from "./parseSize";

type RawSizeOption = { size: string; price: number; stock: number };

const mapRow = (row: any): Product => ({
  id: row.id,
  slug: row.slug,
  name: row.name,
  description: row.description ?? "",
  image: row.image_url ?? "",
  badge: row.featured ? "Bestseller" : undefined,
  size_options: (row.size_options as RawSizeOption[]).map((s) => ({
    size: s.size,
    price: s.price,
    stock: s.stock,
    kg: sizeToKg(s.size),
  })),
});

export function useProducts() {
  return useQuery({
    queryKey: ["products"],
    queryFn: async (): Promise<Product[]> => {
      const { data, error } = await supabase.from("products").select("*");
      if (error) {
        console.error(error);
        return [];
      }
      return (data ?? []).map(mapRow);
    },
  });
}

export function useProduct(slug: string) {
  return useQuery({
    queryKey: ["product", slug],
    queryFn: async (): Promise<Product | null> => {
      const { data, error } = await supabase
        .from("products")
        .select("*")
        .eq("slug", slug)
        .maybeSingle();
      if (error || !data) {
        console.error(error);
        return null;
      }
      return mapRow(data);
    },
    enabled: !!slug,
  });
}