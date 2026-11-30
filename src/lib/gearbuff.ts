import siteJson from "@/data/site.json";
import homeJson from "@/data/home.json";
import cardsJson from "@/data/cards.json";
import categoriesJson from "@/data/categories.json";
import productsJson from "@/data/products.json";
import postsJson from "@/data/posts.json";
import pagesJson from "@/data/pages.json";

export type Card = {
  href: string; title: string; image: string; price: string;
  oldPrice: string | null; discount: string | null; hot: boolean; badgeNew: string | null;
};
export type NewsCard = {
  href: string; title: string; image: string; category: string; desc: string; date: string; datetime: string | null;
};
export type Crumb = { title: string; href: string };
export type MenuItem = { title: string; href: string; children: MenuItem[] };

export const site = siteJson;
export const home = homeJson;
export const pages = pagesJson;
export const cards = cardsJson as Record<string, Card>;
export const categories = categoriesJson as Record<string, { title: string; breadcrumb: Crumb[]; products: string[] }>;
export const products = productsJson as Record<string, {
  id: string; title: string; breadcrumb: Crumb[]; reviews: string; gallery: string[]; price: string;
  priceValue: number; oldPrice: string | null; discount: string | null; meta: string[][]; policy: string[];
  description: string; voteTotal: string; voteLabel: string; spec: string[][]; related: string[];
}>;
export const posts = postsJson as Record<string, {
  title: string; breadcrumb: Crumb[]; author: string; updated: string; datetime: string | null; body: string;
  voteTotal: string; voteLabel: string; sidebar: { title: string; items: NewsCard[] }[]; related: NewsCard[];
}>;

/** Products without a detail page link to their local category. */
export function productHref(href: string) {
  return products[href.slice(1)] ? href : "/" + (Object.keys(categories).find((slug) => categories[slug].products.includes(href)) ?? "");
}

export const priceNumber = (p: string) => Number(p.replace(/\D/g, "")) || 0;
export const formatPrice = (n: number) => n.toLocaleString("en-US") + " đ";
