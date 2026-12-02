import Link from "next/link";
import { ArrowRight, Star } from "lucide-react";
import { cards, productHref, type Crumb, type NewsCard as News } from "@/lib/gearbuff";
import { AddCartButton } from "./product-actions";

export function Container({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`mx-auto max-w-[1440px] px-4 xl:px-[30px] ${className}`}>{children}</div>;
}

export function Box({ title, href, more = "Xem thêm", as: H = "h2", children, className = "" }: {
  title?: string; href?: string; more?: string; as?: "h1" | "h2" | "p"; children: React.ReactNode; className?: string;
}) {
  return (
    <div className={`mb-5 rounded-lg border border-line bg-white p-[10px] xl:p-5 ${className}`}>
      {title && (
        <div className="mb-4 flex items-center justify-between gap-4">
          <H className="text-[17px] font-semibold uppercase xl:text-[20px]">{title}</H>
          {href && (
            <Link href={href} className="flex shrink-0 items-center gap-2 text-[14px] font-medium xl:text-[16px]">
              {more} <ArrowRight size={18} className="mr-2" />
            </Link>
          )}
        </div>
      )}
      {children}
    </div>
  );
}

export function Breadcrumb({ items }: { items: Crumb[] }) {
  return (
    <Container>
      <ol className="flex flex-wrap gap-y-1 py-[14px] text-[13px] font-medium text-text">
        {items.map((c, i) => (
          <li key={c.href + i} className="flex items-center">
            {i > 0 && <span className="mx-2 h-3 w-px bg-text/50" />}
            <Link href={c.href} className="hover:text-primary">{c.title}</Link>
          </li>
        ))}
      </ol>
    </Container>
  );
}

export function Stars({ size = 13 }: { size?: number }) {
  return (
    <span className="flex gap-[2px] text-star" aria-label="5 sao">
      {Array.from({ length: 5 }, (_, i) => <Star key={i} size={size} fill="currentColor" strokeWidth={0} />)}
    </span>
  );
}

export function ProductCard({ href }: { href: string }) {
  const p = cards[href];
  const link = productHref(href);
  return (
    <div className="relative flex h-full flex-col rounded-lg border border-line bg-white">
      <div className="relative">
        <Link href={link} className="block p-[10px] xl:p-5">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={p.image} alt={p.title} loading="lazy" className="aspect-square w-full object-contain" />
        </Link>
        {p.discount && (
          <span className="absolute -left-[5px] top-[10px] rounded-tl-[5px] rounded-r-[20px] bg-gradient-to-l from-[#f70808] to-[#940606] px-[10px] py-[5px] text-[13px] font-medium text-white shadow-[0_5px_10px_rgba(0,0,0,.15)]">
            {p.discount}
          </span>
        )}
        {p.badgeNew && <span className="absolute right-[10px] top-[10px] rounded-[5px] bg-blue px-[10px] py-[4px] text-[11px] font-medium text-white">{p.badgeNew}</span>}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        {p.hot && <i className="fa-solid fa-fire absolute right-[10px] top-[10px] h-[50px] w-[30px] object-contain" style={{ fontSize: 48 }} aria-label="Hot" role="img" />}
      </div>
      <div className="flex flex-1 flex-col px-[10px] pb-[10px] xl:px-5 xl:pb-5">
        <h3 className="mb-2 line-clamp-2 min-h-[42px] text-[14px] font-medium leading-[1.5] xl:text-[15px]">
          <Link href={link} title={p.title}>{p.title}</Link>
        </h3>
        <Stars />
        <div className="mt-auto flex items-end justify-between pt-3">
          <div className="leading-tight">
            <p className="whitespace-nowrap text-[15px] font-semibold text-price xl:text-[18px]">{p.price}</p>
            {p.oldPrice && <p className="mt-1 text-[12px] italic text-text line-through xl:text-[13px]">{p.oldPrice}</p>}
          </div>
          <AddCartButton href={href} />
        </div>
      </div>
    </div>
  );
}

export function NewsItem({ n, compact = false }: { n: News; compact?: boolean }) {
  return (
    <article className={`flex h-full flex-col overflow-hidden ${compact ? "" : "rounded-lg border border-line bg-white"}`}>
      <Link href={n.href} className={`block overflow-hidden ${compact ? "rounded-md" : ""}`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={n.image} alt={n.title} loading="lazy" className="aspect-[3/2] w-full object-cover transition hover:scale-105" />
      </Link>
      <div className={compact ? "pt-2" : "flex flex-1 flex-col p-[10px] xl:p-5"}>
        {!compact && n.category && <p className="mb-2 w-fit rounded bg-primary px-2 py-[2px] text-[12px] uppercase text-white">{n.category}</p>}
        <h3 className={compact ? "mb-1 line-clamp-2 text-[13px] font-semibold" : "mb-2 line-clamp-2 text-[17px] font-semibold leading-snug xl:text-[19px]"}>
          <Link href={n.href} title={n.title}>{n.title}</Link>
        </h3>
        {!compact && <p className="mb-2 line-clamp-4 text-[14px] text-text xl:text-[15px]">{n.desc}</p>}
        <time dateTime={n.datetime ?? undefined} className={`mt-auto font-semibold ${compact ? "text-[13px]" : "text-[15px]"}`}>{n.date}</time>
      </div>
    </article>
  );
}

export function ProductGridStatic({ hrefs }: { hrefs: string[] }) {
  return (
    <div className="grid grid-cols-2 gap-[10px] md:grid-cols-3 xl:grid-cols-5 xl:gap-5">
      {hrefs.map((h) => <ProductCard key={h} href={h} />)}
    </div>
  );
}
