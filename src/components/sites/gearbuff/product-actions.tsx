"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { ShoppingCart } from "lucide-react";
import { addToCart } from "./cart";

export function AddCartButton({ href }: { href: string }) {
  const [done, setDone] = useState(false);
  return (
    <button
      title="Thêm vào giỏ hàng" aria-label="Thêm vào giỏ"
      onClick={() => { addToCart(href); setDone(true); setTimeout(() => setDone(false), 1200); }}
      className={`grid h-9 w-9 shrink-0 place-items-center rounded-full text-white transition xl:h-10 xl:w-10 ${done ? "bg-secondary" : "bg-primary hover:bg-primary-hover"}`}
    >
      <ShoppingCart size={18} />
    </button>
  );
}

export function BuyBox({ href }: { href: string }) {
  const router = useRouter();
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const clamp = (n: number) => Math.min(9999, Math.max(1, n || 1));
  return (
    <div className="grid grid-cols-12 items-end gap-3">
      <div className="col-span-4 lg:col-span-3">
        <span className="mb-2 block text-[14px]">Số lượng:</span>
        <div className="flex h-[42px] items-center rounded-[5px] border border-[#ccc]">
          <button className="w-8 text-lg" onClick={() => setQty(clamp(qty - 1))} aria-label="Giảm">-</button>
          <input aria-label="Số lượng" value={qty} onChange={(e) => setQty(clamp(+e.target.value.replace(/\D/g, "")))} className="w-full min-w-0 text-center outline-none" />
          <button className="w-8 text-lg" onClick={() => setQty(clamp(qty + 1))} aria-label="Tăng">+</button>
        </div>
      </div>
      <button
        onClick={() => { addToCart(href, qty); setAdded(true); }}
        className="col-span-8 h-[42px] rounded-[5px] border border-[#333] text-[15px] uppercase hover:bg-primary hover:text-white lg:col-span-9"
      >
        {added ? "Đã thêm vào giỏ hàng ✓" : "Thêm vào giỏ hàng"}
      </button>
      <button
        onClick={() => { addToCart(href, qty); router.push("/gio-hang.html"); }}
        className="col-span-12 h-[42px] rounded-[5px] bg-secondary text-[15px] font-medium uppercase text-white hover:bg-secondary-hover"
      >
        Mua ngay
      </button>
    </div>
  );
}
