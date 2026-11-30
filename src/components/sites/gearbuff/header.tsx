"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { ChevronDown, ChevronLeft, ChevronRight, Gift, Headset, LayoutGrid, Search, ShoppingCart, X } from "lucide-react";
import { site, type MenuItem } from "@/lib/gearbuff";
import { useCart } from "./cart";

function Promo() {
  const [i, setI] = useState(0);
  const n = site.promos.length;
  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % n), 4000);
    return () => clearInterval(t);
  }, [n]);
  return (
    <div className="bg-secondary text-white">
      <div className="mx-auto flex h-[37px] max-w-[1000px] items-center justify-between px-4">
        <button aria-label="Trước" onClick={() => setI((i - 1 + n) % n)}><ChevronLeft size={18} /></button>
        <p className="truncate text-[13px] font-semibold md:text-[15px]">{site.promos[i]}</p>
        <button aria-label="Sau" onClick={() => setI((i + 1) % n)}><ChevronRight size={18} /></button>
      </div>
    </div>
  );
}

function SearchForm({ className = "" }: { className?: string }) {
  const router = useRouter();
  const [q, setQ] = useState("");
  return (
    <form
      className={`relative ${className}`}
      onSubmit={(e) => { e.preventDefault(); if (q.trim().length >= 2) router.push(`/san-pham.html?q=${encodeURIComponent(q.trim())}`); }}
    >
      <input
        value={q} onChange={(e) => setQ(e.target.value)} placeholder="Tìm kiếm..." aria-label="Tìm kiếm"
        className="h-[46px] w-full rounded-[5px] border border-line bg-white pl-5 pr-12 text-[15px] outline-none focus:border-primary"
      />
      <button aria-label="Tìm kiếm" className="absolute right-0 top-0 grid h-[46px] w-12 place-items-center"><Search size={20} /></button>
    </form>
  );
}

function DesktopMenu({ items }: { items: MenuItem[] }) {
  return (
    <ul className="absolute left-0 top-full z-40 hidden w-[280px] bg-white py-2 shadow-lg group-hover:block">
      {items.map((it) => (
        <li key={it.href} className="group/l1 relative">
          <Link href={it.href} className="flex items-center justify-between px-5 py-[9px] text-[15px] font-medium hover:text-secondary">
            {it.title}{it.children.length > 0 && <ChevronRight size={14} />}
          </Link>
          {it.children.length > 0 && (
            <ul className="absolute left-full top-0 hidden min-h-full w-[280px] bg-white py-2 shadow-lg group-hover/l1:block">
              {it.children.map((c) => (
                <li key={c.href} className="group/l2 relative">
                  <Link href={c.href} className="flex items-center justify-between px-5 py-[9px] text-[15px] hover:text-secondary">
                    {c.title}{c.children.length > 0 && <ChevronRight size={14} />}
                  </Link>
                  {c.children.length > 0 && (
                    <ul className="absolute left-full top-0 hidden w-[260px] bg-white py-2 shadow-lg group-hover/l2:block">
                      {c.children.map((d) => (
                        <li key={d.href}><Link href={d.href} className="block px-5 py-[9px] text-[15px] hover:text-secondary">{d.title}</Link></li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ul>
          )}
        </li>
      ))}
    </ul>
  );
}

function MobileItem({ it, close, depth = 0 }: { it: MenuItem; close: () => void; depth?: number }) {
  const [open, setOpen] = useState(false);
  return (
    <li className="border-b border-line last:border-0">
      <div className="flex items-center" style={{ paddingLeft: depth * 14 }}>
        <Link href={it.href} onClick={close} className="flex-1 px-4 py-3 text-[15px] font-medium">{it.title}</Link>
        {it.children.length > 0 && (
          <button aria-label="Mở" onClick={() => setOpen(!open)} className="px-4 py-3">
            <ChevronDown size={16} className={open ? "rotate-180 transition" : "transition"} />
          </button>
        )}
      </div>
      {open && <ul>{it.children.map((c) => <MobileItem key={c.href} it={c} close={close} depth={depth + 1} />)}</ul>}
    </li>
  );
}

export function Header() {
  const cart = useCart();
  const count = Object.values(cart).reduce((a, b) => a + b, 0);
  const [drawer, setDrawer] = useState(false);
  const [search, setSearch] = useState(false);
  const close = () => setDrawer(false);
  const { contact } = site;

  return (
    <header>
      <div className="hidden xl:block"><Promo /></div>
      <div className="bg-white">
        <div className="mx-auto flex h-[60px] max-w-[1440px] items-center gap-4 px-4 xl:h-[80px] xl:gap-10 xl:px-[30px]">
          <button aria-label="Danh mục" className="xl:hidden" onClick={() => setDrawer(true)}><LayoutGrid size={22} /></button>
          <Link href="/" className="mx-auto shrink-0 xl:mx-0" aria-label={site.name}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={site.logo} alt={site.name} className="h-[28px] w-auto xl:h-[50px]" />
          </Link>
          <SearchForm className="hidden flex-1 xl:block xl:max-w-[600px]" />
          <div className="flex items-center gap-4 xl:ml-auto xl:gap-8">
            <a href={`tel:${contact.phone}`} className="hidden items-center gap-3 xl:flex">
              <Headset size={28} className="text-primary" />
              <span className="leading-tight"><span className="block text-[11px]">Gọi mua hàng ngay</span><span className="text-[17px] font-semibold">{contact.phoneDisplay}</span></span>
            </a>
            <button aria-label="Tìm kiếm" className="xl:hidden" onClick={() => setSearch(!search)}><Search size={22} /></button>
            <Link href="/gio-hang.html" className="flex items-center gap-3" title="Giỏ hàng">
              <span className="relative">
                <ShoppingCart size={26} className="text-primary" />
                <span className="absolute -right-2 -top-2 grid h-[18px] min-w-[18px] place-items-center rounded-full bg-secondary px-1 text-[11px] text-white">{count}</span>
              </span>
              <span className="hidden leading-tight xl:block"><span className="block text-[11px]">Xem chi tiết</span><span className="text-[17px] font-medium">Giỏ hàng</span></span>
            </Link>
          </div>
        </div>
        {search && <div className="px-4 pb-3 xl:hidden"><SearchForm /></div>}
      </div>
      <div className="xl:hidden"><Promo /></div>

      {/* desktop nav */}
      <nav className="hidden bg-primary text-white xl:block">
        <div className="mx-auto flex h-12 max-w-[1440px] items-center px-[30px]">
          <div className="group relative h-full">
            <button className="flex h-full w-[280px] items-center gap-3 bg-primary-hover px-4 text-[15px] font-semibold">
              <LayoutGrid size={18} /> Danh mục sản phẩm <ChevronDown size={18} className="ml-auto" />
            </button>
            <div className="text-black"><DesktopMenu items={site.menu} /></div>
          </div>
          <ul className="ml-[15px] flex">
            {site.subnav.map((l) => (
              <li key={l.href}><Link href={l.href} className="px-3 text-[15px] font-semibold hover:text-secondary">{l.title}</Link></li>
            ))}
          </ul>
          <Link href={site.highlight.href} className="ml-auto flex items-center gap-1 text-[15px] font-semibold">
            <Gift size={16} className="text-secondary" /> {site.highlight.title}
          </Link>
        </div>
      </nav>

      {/* mobile drawer */}
      {drawer && (
        <div className="fixed inset-0 z-50 xl:hidden">
          <div className="absolute inset-0 bg-black/50" onClick={close} />
          <div className="absolute inset-y-0 left-0 w-[85%] max-w-[340px] overflow-y-auto bg-white">
            <div className="flex items-center justify-between bg-primary px-4 py-3 font-semibold text-white">
              Danh mục sản phẩm <button aria-label="Đóng" onClick={close}><X size={20} /></button>
            </div>
            <ul>{site.menu.map((it) => <MobileItem key={it.href} it={it} close={close} />)}</ul>
            <p className="bg-primary px-4 py-3 font-semibold text-white">Liên kết</p>
            <ul>
              {[...site.subnav, site.highlight].map((l) => (
                <li key={l.href} className="border-b border-line"><Link href={l.href} onClick={close} className="block px-4 py-3 text-[15px] font-medium">{l.title}</Link></li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </header>
  );
}
