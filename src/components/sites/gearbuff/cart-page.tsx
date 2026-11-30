"use client";
import Link from "next/link";
import { Trash2 } from "lucide-react";
import { cards, formatPrice, priceNumber, productHref, site } from "@/lib/gearbuff";
import { setCart, useCart } from "./cart";

const input = "w-full rounded-[5px] border border-line px-4 py-3 text-[15px] outline-none focus:border-primary";

export function CartPage() {
  const cart = useCart();
  const lines = Object.entries(cart).filter(([h]) => cards[h]).map(([h, qty]) => ({ c: cards[h], qty }));
  const total = lines.reduce((s, l) => s + priceNumber(l.c.price) * l.qty, 0);
  const setQty = (h: string, q: number) => {
    const next = { ...cart };
    if (q < 1) delete next[h]; else next[h] = Math.min(9999, q);
    setCart(next);
  };

  return (
    <div className="grid gap-5 xl:grid-cols-12">
      <div className="xl:col-span-7 xl:pr-5">
        <h1 className="mb-5 text-[26px] font-semibold">Giỏ hàng của bạn</h1>
        <div className="rounded-lg border border-line bg-white p-5">
          <p className="mb-4">Có <b>{lines.length}</b> sản phẩm trong giỏ hàng</p>
          <div className="divide-y divide-line">
            {lines.map(({ c, qty }) => (
              <div key={c.href} className="flex items-center gap-3 py-3">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={c.image} alt="" className="h-16 w-16 rounded border border-line object-contain" />
                <Link href={productHref(c.href)} className="flex-1 text-[14px] font-medium">{c.title}</Link>
                <span className="w-28 text-right font-semibold text-price">{c.price}</span>
                <div className="flex h-9 items-center rounded border border-line">
                  <button className="w-7" onClick={() => setQty(c.href, qty - 1)} aria-label="Giảm">-</button>
                  <span className="w-8 text-center">{qty}</span>
                  <button className="w-7" onClick={() => setQty(c.href, qty + 1)} aria-label="Tăng">+</button>
                </div>
                <button aria-label="Xóa" onClick={() => setQty(c.href, 0)} className="text-text hover:text-price"><Trash2 size={18} /></button>
              </div>
            ))}
          </div>
          <div className="mt-4 space-y-2 border-t border-line pt-4 text-[15px]">
            <p className="flex justify-between"><span>Tổng tiền (VND)</span><span>{formatPrice(total)}</span></p>
            <p className="flex justify-between"><span>Phí vận chuyển (VND)</span><span>0</span></p>
            <p className="flex justify-between text-[18px] font-semibold"><span>TỔNG CỘNG (VND)</span><span className="text-price">{formatPrice(total)}</span></p>
          </div>
        </div>
      </div>
      <form
        className="rounded-lg border border-line bg-white p-5 xl:col-span-5"
        onSubmit={(e) => {
          e.preventDefault();
          if (!lines.length) return;
          const f = new FormData(e.currentTarget);
          const items = lines.map((l) => `- ${l.c.title} x${l.qty} (${l.c.price})`).join("\n");
          const body = `Họ tên: ${f.get("name")}\nĐiện thoại: ${f.get("phone")}\nĐịa chỉ: ${f.get("address")}\nGhi chú: ${f.get("note")}\n\n${items}\n\nTổng cộng: ${formatPrice(total)}`;
          window.location.href = `mailto:${site.contact.email}?subject=${encodeURIComponent("Đơn hàng GearBuff")}&body=${encodeURIComponent(body)}`;
        }}
      >
        <p className="mb-3 text-[18px] font-semibold">Thông tin liên hệ</p>
        <div className="mb-3 grid gap-3 sm:grid-cols-2">
          <input name="name" required maxLength={100} placeholder="Họ tên (Bắt buộc)" className={input} />
          <input name="phone" required maxLength={20} type="tel" placeholder="Điện thoại (Bắt buộc)" className={input} />
        </div>
        <textarea name="note" rows={2} maxLength={500} placeholder="Ghi chú (Không bắt buộc)" className={`${input} mb-4 resize-none`} />
        <p className="mb-3 text-[18px] font-semibold">Địa chỉ giao hàng</p>
        <input name="address" required placeholder="Địa chỉ nhận hàng (Bắt buộc)" className={`${input} mb-5`} />
        <button disabled={!lines.length} className="h-12 w-full rounded-[5px] bg-secondary font-semibold uppercase text-white hover:bg-secondary-hover disabled:opacity-50">
          Đặt hàng
        </button>
      </form>
    </div>
  );
}
