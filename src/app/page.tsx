import Link from "next/link";
import { home } from "@/lib/gearbuff";
import { Box, Container, NewsItem, ProductCard } from "@/components/sites/gearbuff/ui";
import { Hero, Row } from "@/components/sites/gearbuff/carousel";
import { Benefits } from "@/components/sites/gearbuff/benefits";

export default function Home() {
  return (
    <>
      <Container className="pt-5"><Hero images={home.banners} /></Container>
      <Container className="pt-5">
        <Box title={home.categoryTitle} as="p">
          <div className="grid grid-cols-5 gap-x-2 gap-y-4 xl:grid-cols-10 xl:gap-5">
            {home.categories.map((c) => (
              <Link key={c.href} href={c.href} className="text-center">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={c.image} alt={c.title} className="mx-auto aspect-square w-full max-w-[105px] object-contain" />
                <span className="mt-2 block text-[12px] font-medium leading-snug xl:mt-4 xl:text-[15px]">{c.title}</span>
              </Link>
            ))}
          </div>
        </Box>
        {home.sections.map((s) => (
          <Box key={s.href} title={s.title} href={s.href}>
            <Row slide="w-1/2 md:w-1/3 xl:w-1/5">{s.products.map((h) => <ProductCard key={h} href={h} />)}</Row>
          </Box>
        ))}
        <div className="mb-5 grid gap-[10px] md:grid-cols-2 xl:gap-5">
          {[...home.banners].reverse().map((src) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img key={src} src={src} alt="" loading="lazy" className="aspect-[1915/821] w-full rounded-lg object-cover" />
          ))}
        </div>
        <Box title={home.newsTitle} href="/tin-tuc.html" more="Xem tất cả" as="h2">
          <Row slide="w-1/2 xl:w-1/4">{home.news.map((n) => <NewsItem key={n.href} n={n} />)}</Row>
        </Box>
      </Container>
      <Benefits />
    </>
  );
}
