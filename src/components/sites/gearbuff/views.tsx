import { Suspense } from "react";
import { Clock, Mail, MapPinned, Phone, RotateCcw, ShieldCheck, Truck } from "lucide-react";
import { categories, pages, posts, products, site, type NewsCard } from "@/lib/gearbuff";
import { Box, Breadcrumb, Container, NewsItem, ProductCard, Stars } from "./ui";
import { Row } from "./carousel";
import { Listing } from "./listing";
import { BuyBox } from "./product-actions";
import { Collapse, Gallery, Vote } from "./detail";
import { ContactForm } from "./contact-form";

const POLICY_ICONS = [RotateCcw, Truck, ShieldCheck];

export function CategoryView({ slug }: { slug: string }) {
  const c = categories[slug];
  return (
    <>
      <Breadcrumb items={c.breadcrumb} />
      <Container>
        <Suspense><Listing title={c.title} hrefs={c.products} /></Suspense>
      </Container>
    </>
  );
}

export function ProductView({ slug }: { slug: string }) {
  const p = products[slug];
  const href = "/" + slug;
  return (
    <>
      <Breadcrumb items={p.breadcrumb} />
      <Container>
        <div className="mb-5 rounded-lg border border-line bg-white p-[10px] xl:p-5">
          <h1 className="mb-2 text-[20px] font-semibold xl:text-[24px]">{p.title}</h1>
          <div className="mb-5 flex items-center gap-2 border-b border-line pb-3 text-[14px] text-text">
            <Stars size={16} /> <a href="#reviewcontent">{p.reviews}</a>
          </div>
          <div className="grid gap-8 xl:grid-cols-12">
            <div className="xl:col-span-5"><Gallery images={p.gallery} alt={p.title} /></div>
            <div className="max-w-[700px] xl:col-span-7">
              <div className="mb-5 rounded-lg bg-gradient-to-r from-[#f4f4f7] to-[#e9e9ee] px-5 py-6">
                <span className="text-[28px] font-bold text-price">{p.price}</span>
                {p.oldPrice && <span className="ml-3 text-[16px] text-text line-through">{p.oldPrice}</span>}
                {p.discount && <span className="ml-2 rounded bg-price px-2 py-[2px] text-[13px] text-white">-{p.discount}%</span>}
              </div>
              <BuyBox href={href} />
              <div className="my-5 flex flex-wrap gap-x-6 gap-y-1 text-[14px]">
                {p.meta.map(([k, v]) => <p key={k}>{k} <b className="font-semibold">{v}</b></p>)}
              </div>
              <ul className="space-y-3 text-[15px]">
                {p.policy.map((html, i) => {
                  const Icon = POLICY_ICONS[i] ?? ShieldCheck;
                  return <li key={i} className="flex items-center gap-3"><Icon size={18} /><span dangerouslySetInnerHTML={{ __html: html }} /></li>;
                })}
              </ul>
            </div>
          </div>
        </div>
        <div className="flex flex-col-reverse gap-5 lg:flex-row">
          <div className="min-w-0 lg:w-2/3">
            <Box>
              <h3 className="mb-4 text-[24px] font-semibold">Mô tả chi tiết</h3>
              <Collapse max={600} label="Đọc tiếp nội dung">
                <div className="gb-content" dangerouslySetInnerHTML={{ __html: p.description }} />
              </Collapse>
              <div id="reviewcontent"><Vote total={p.voteTotal} label={p.voteLabel} /></div>
            </Box>
          </div>
          <div className="lg:w-1/3">
            <Box title="Thông số" as="p">
              <Collapse max={300} label="Xem tất cả">
                <table className="w-full text-[14px]">
                  <tbody>
                    {p.spec.map(([k, v], i) => (
                      <tr key={i} className="odd:bg-page"><td className="w-2/5 px-3 py-2">{k}</td><td className="px-3 py-2">{v}</td></tr>
                    ))}
                  </tbody>
                </table>
              </Collapse>
            </Box>
          </div>
        </div>
        {p.related.length > 0 && (
          <Box title="Sản phẩm liên quan" as="p">
            <Row slide="w-1/2 md:w-1/3 xl:w-1/5">{p.related.map((h) => <ProductCard key={h} href={h} />)}</Row>
          </Box>
        )}
      </Container>
    </>
  );
}

function NewsGrid({ items }: { items: NewsCard[] }) {
  return (
    <div className="grid gap-[10px] md:grid-cols-2 xl:grid-cols-4 xl:gap-5">
      {items.map((n) => <NewsItem key={n.href} n={n} />)}
    </div>
  );
}

export function PostView({ slug }: { slug: string }) {
  const p = posts[slug];
  return (
    <>
      <Breadcrumb items={p.breadcrumb} />
      <Container>
        <div className="flex flex-col gap-5 xl:flex-row">
          <div className="min-w-0 xl:w-2/3">
            <Box>
              <article>
                <h1 className="mb-3 text-[22px] font-semibold xl:text-[26px]">{p.title}</h1>
                <p className="mb-6 text-[13px] text-text">
                  Tác giả: <a href="/author/gearbuff-90r.html" className="font-semibold text-black">{p.author}</a>
                  <time dateTime={p.datetime ?? undefined} className="ml-2">{p.updated}</time>
                </p>
                <div className="gb-content" dangerouslySetInnerHTML={{ __html: p.body }} />
                <Vote total={p.voteTotal} label={p.voteLabel} />
              </article>
            </Box>
          </div>
          <aside className="xl:w-1/3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={site.sideBanner} alt="" className="mb-5 w-full rounded-lg" />
            {p.sidebar.map((s) => (
              <Box key={s.title}>
                <p className="mb-4 text-[20px] font-semibold">{s.title}</p>
                <div className="grid grid-cols-2 gap-[10px]">{s.items.map((n) => <NewsItem key={n.href} n={n} compact />)}</div>
              </Box>
            ))}
          </aside>
        </div>
        {p.related.length > 0 && (<><p className="mb-4 text-[20px] font-semibold uppercase">Bài viết liên quan</p><NewsGrid items={p.related} /></>)}
      </Container>
    </>
  );
}

export function NewsIndexView() {
  const t = pages["tin-tuc"];
  return (
    <>
      <Breadcrumb items={[{ title: "Trang chủ", href: "/" }, { title: t.title, href: "/tin-tuc.html" }]} />
      <Container><h1 className="mb-5 text-center text-[26px] font-semibold">{t.title}</h1><NewsGrid items={t.items} /></Container>
    </>
  );
}

export function AuthorView() {
  const a = pages.author;
  return (
    <>
      <Breadcrumb items={[{ title: "Trang chủ", href: "/" }, { title: a.name, href: "/author/gearbuff-90r.html" }]} />
      <Container>
        <Box>
          <div className="flex items-center gap-6">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={a.avatar} alt={a.name} className="h-32 w-32 rounded-full object-cover" />
            <div><p className="text-[24px] font-semibold">{a.name}</p><p className="text-text">{a.role}</p></div>
          </div>
        </Box>
        <p className="mb-5 text-center text-[26px] font-semibold">Bài viết liên quan</p>
        <NewsGrid items={a.items} />
      </Container>
    </>
  );
}

export function AboutView() {
  const t = pages["gioi-thieu"];
  return (
    <>
      <Breadcrumb items={[{ title: "Trang chủ", href: "/" }, { title: t.title, href: "/gioi-thieu-1258c.html" }]} />
      <Container>
        <Box>
          <article className="mx-auto max-w-[900px]">
            <h1 className="mb-4 text-[26px] font-semibold">{t.title}</h1>
            <div className="gb-content" dangerouslySetInnerHTML={{ __html: t.body }} />
          </article>
        </Box>
      </Container>
    </>
  );
}

export function ContactView() {
  const t = pages["lien-he"];
  const { contact } = site;
  const info = [
    [MapPinned, "Địa chỉ", <a key="a" href={contact.mapUrl} target="_blank" rel="noopener">{contact.address}</a>],
    [Phone, "Hotline (24/7)", <a key="p" href={`tel:${contact.phone}`}>{contact.phoneDisplay}</a>],
    [Mail, "Email", <a key="m" href={`mailto:${contact.email}`}>{contact.email}</a>],
    [Clock, "Thời gian làm việc", t.hours.map((h) => <span key={h} className="block">{h}</span>)],
  ] as const;
  return (
    <>
      <Breadcrumb items={[{ title: "Trang chủ", href: "/" }, { title: t.title, href: "/lien-he.html" }]} />
      <Container>
        <Box>
          <div className="grid gap-8 lg:grid-cols-2">
            <div>
              <h1 className="mb-2 text-[26px] font-semibold">{t.title}</h1>
              <p className="mb-5 text-text">{t.desc}</p>
              <ContactForm email={contact.email} />
            </div>
            <div className="space-y-5">
              {info.map(([Icon, label, val]) => (
                <div key={label} className="flex gap-4">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-primary text-white"><Icon size={20} /></span>
                  <div><p className="font-semibold">{label}</p><div className="text-text">{val}</div></div>
                </div>
              ))}
            </div>
          </div>
        </Box>
        <Box>
          <iframe src={contact.mapEmbed} title="Bản đồ" className="h-[450px] w-full rounded" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
        </Box>
      </Container>
    </>
  );
}
