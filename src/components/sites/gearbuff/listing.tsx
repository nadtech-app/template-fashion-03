"use client";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { ChevronDown, Minus, Plus } from "lucide-react";
import { cards, priceNumber, site, type MenuItem } from "@/lib/gearbuff";
import { ProductCard } from "./ui";

const PRICES: [string, number, number][] = [
  ["Tất cả", 0, 0], ["Dưới 200k", 0, 200000], ["200k - 500k", 200000, 500000], ["500k - 1 triệu", 500000, 1000000],
  ["1 triệu - 2 triệu", 1000000, 2000000], ["2 triệu - 5 triệu", 2000000, 5000000], ["Trên 5 triệu", 5000000, 0],
];
const TYPES = ["Giảm giá", "Mới", "HOT"];
const SORTS = ["Mới nhất", "Giá: Tăng dần", "Giá: Giảm dần", "Tên sản phẩm: A đến Z"];

function Tree({ it }: { it: MenuItem }) {
  const [open, setOpen] = useState(false);
  return (
    <li>
      <div className="flex items-center justify-between">
        <Link href={it.href} className="py-[7px] text-[14px] font-medium hover:text-primary">{it.title}</Link>
        {it.children.length > 0 && (
          <button aria-label="Mở" onClick={() => setOpen(!open)} className="grid h-5 w-5 place-items-center rounded-full border border-line">
            {open ? <Minus size={12} /> : <Plus size={12} />}
          </button>
        )}
      </div>
      {open && <ul className="pl-4">{it.children.map((c) => <Tree key={c.href} it={c} />)}</ul>}
    </li>
  );
}

function SideBox({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mb-5 rounded-lg border border-line bg-white p-5">
      <p className="mb-4 text-[20px] font-semibold">{title}</p>
      {children}
    </div>
  );
}

export function Listing({ title, hrefs }: { title: string; hrefs: string[] }) {
  const params = useSearchParams();
  const q = (params.get("q") ?? "").toLowerCase();
  const [types, setTypes] = useState<number[]>(params.get("type") ? [Number(params.get("type"))] : []);
  const [price, setPrice] = useState(0);
  const [sort, setSort] = useState(0);
  const [sortOpen, setSortOpen] = useState(false);

  const [, from, to] = PRICES[price];
  let list = hrefs.map((h) => cards[h]).filter((c) => {
    const v = priceNumber(c.price);
    if (q && !c.title.toLowerCase().includes(q)) return false;
    if (price && (v < from || (to && v > to))) return false;
    if (types.includes(1) && !c.discount) return false;
    if (types.includes(2) && !c.badgeNew) return false;
    if (types.includes(3) && !c.hot) return false;
    return true;
  });
  if (sort === 1) list = [...list].sort((a, b) => priceNumber(a.price) - priceNumber(b.price));
  if (sort === 2) list = [...list].sort((a, b) => priceNumber(b.price) - priceNumber(a.price));
  if (sort === 3) list = [...list].sort((a, b) => a.title.localeCompare(b.title, "vi"));

  return (
    <div className="flex flex-col-reverse gap-5 xl:flex-row">
      <aside className="xl:w-1/4 xl:shrink-0">
        <SideBox title="Danh mục"><ul>{site.menu.map((it) => <Tree key={it.href} it={it} />)}</ul></SideBox>
        <SideBox title="Khoảng giá">
          <ul>
            {PRICES.map(([label], i) => (
              <li key={label}>
                <button onClick={() => setPrice(i)} className={`py-[6px] text-[14px] font-medium ${price === i ? "text-primary" : "hover:text-primary"}`}>{label}</button>
              </li>
            ))}
          </ul>
        </SideBox>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={site.sideBanner} alt="" loading="lazy" className="w-full rounded-lg" />
      </aside>
      <div className="min-w-0 flex-1">
        <div className="rounded-lg border border-line bg-white p-[10px] xl:p-5">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <h1 className="text-[18px] font-semibold uppercase xl:text-[20px]">{q ? `Tìm kiếm: ${q}` : title}</h1>
            <div className="flex flex-wrap items-center gap-6">
              <div className="flex gap-5">
                {TYPES.map((t, i) => (
                  <label key={t} className="flex cursor-pointer items-center gap-2 text-[14px] text-text">
                    <input type="checkbox" className="h-[18px] w-[18px] accent-primary" checked={types.includes(i + 1)}
                      onChange={(e) => setTypes(e.target.checked ? [...types, i + 1] : types.filter((x) => x !== i + 1))} />
                    {t}
                  </label>
                ))}
              </div>
              <div className="relative">
                <button onClick={() => setSortOpen(!sortOpen)} className="flex items-center gap-2 rounded border border-line px-3 py-[6px] text-[14px]">
                  <span className="font-medium">Xếp theo:</span> {SORTS[sort]} <ChevronDown size={14} />
                </button>
                {sortOpen && (
                  <div className="absolute right-0 z-20 mt-1 w-56 rounded border border-line bg-white py-1 shadow">
                    {SORTS.map((s, i) => (
                      <button key={s} onClick={() => { setSort(i); setSortOpen(false); }} className="block w-full px-3 py-2 text-left text-[14px] hover:bg-page">{s}</button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
          {list.length ? (
            <div className="grid grid-cols-2 gap-[10px] md:grid-cols-3 xl:grid-cols-4 xl:gap-5">
              {list.map((c) => <ProductCard key={c.href} href={c.href} />)}
            </div>
          ) : (
            <p className="py-5 text-center text-text">Dữ liệu đang được cập nhật, vui lòng quay lại sau!</p>
          )}
        </div>
      </div>
    </div>
  );
}
