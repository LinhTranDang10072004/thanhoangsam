import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getProduct, isLegacyCatalog, products, type Product } from "@/lib/data";
import ProductDetail from "@/components/ProductDetail";
import { createClient } from "@/lib/supabase/server";

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export const dynamicParams = true;

async function findProduct(slug: string): Promise<Product | null> {
  const normalizedSlug = slug === "sam-bao-tuoi" ? "cu-sam-bao" : slug;
  try {
    const supabase = await createClient();
    const { data } = await supabase.from("products").select("*");
    if (data && !isLegacyCatalog(data as Product[])) {
      const matched = (data as Product[]).find((item) => item.slug === normalizedSlug);
      if (matched) return matched;
    }
  } catch {
    // Fallback nếu không kết nối được
  }

  return getProduct(normalizedSlug) || null;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = await findProduct(slug);
  if (!product) return { title: "Không tìm thấy sản phẩm" };
  return { title: product.name, description: product.summary };
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = await findProduct(slug);
  if (!product) notFound();
  return <ProductDetail product={product} />;
}
