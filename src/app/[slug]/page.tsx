import type { Metadata } from "next";
import { categories, posts, products } from "@/lib/gearbuff";
import { AboutView, CategoryView, ContactView, NewsIndexView, PostView, ProductView } from "@/components/sites/gearbuff/views";
import { CartPage } from "@/components/sites/gearbuff/cart-page";
import { Breadcrumb, Container } from "@/components/sites/gearbuff/ui";

export const dynamicParams = false;

const STATIC: Record<string, string> = {
  "tin-tuc.html": "Tin tức", "lien-he.html": "Liên hệ", "gioi-thieu-1258c.html": "Giới thiệu", "gio-hang.html": "Giỏ hàng",
};

export function generateStaticParams() {
  return [...Object.keys(categories), ...Object.keys(products), ...Object.keys(posts), ...Object.keys(STATIC)].map((slug) => ({ slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  return { title: STATIC[slug] ?? categories[slug]?.title ?? products[slug]?.title ?? posts[slug]?.title };
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  if (categories[slug]) return <CategoryView slug={slug} />;
  if (products[slug]) return <ProductView slug={slug} />;
  if (posts[slug]) return <PostView slug={slug} />;
  if (slug === "tin-tuc.html") return <NewsIndexView />;
  if (slug === "lien-he.html") return <ContactView />;
  if (slug === "gioi-thieu-1258c.html") return <AboutView />;
  return (
    <>
      <Breadcrumb items={[{ title: "Trang chủ", href: "/" }, { title: "Giỏ hàng", href: "/gio-hang.html" }]} />
      <Container><CartPage /></Container>
    </>
  );
}
