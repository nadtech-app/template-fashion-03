"use client";
import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

/** Scroll-snap row with prev/next buttons; `perView` classes set slide widths. */
export function Row({ children, slide }: { children: React.ReactNode[]; slide: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const go = (dir: number) => {
    const el = ref.current;
    if (el) el.scrollBy({ left: dir * (el.firstElementChild as HTMLElement).offsetWidth, behavior: "smooth" });
  };
  return (
    <div className="group relative">
      <div ref={ref} className="no-scrollbar -mx-[5px] flex snap-x snap-mandatory overflow-x-auto xl:-mx-[10px]">
        {children.map((c, i) => <div key={i} className={`shrink-0 snap-start px-[5px] xl:px-[10px] ${slide}`}>{c}</div>)}
      </div>
      {[-1, 1].map((d) => (
        <button key={d} onClick={() => go(d)} aria-label={d < 0 ? "Trước" : "Sau"}
          className={`absolute top-[35%] grid h-8 w-8 place-items-center rounded-full bg-white/80 shadow transition xl:opacity-0 xl:group-hover:opacity-100 ${d < 0 ? "-left-1" : "-right-1"}`}>
          {d < 0 ? <ChevronLeft size={18} /> : <ChevronRight size={18} />}
        </button>
      ))}
    </div>
  );
}

export function Hero({ images }: { images: string[] }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % images.length), 5000);
    return () => clearInterval(t);
  }, [images.length]);
  return (
    <div className="relative overflow-hidden rounded-lg">
      <div className="flex transition-transform duration-500" style={{ transform: `translateX(-${i * 100}%)` }}>
        {images.map((src, k) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img key={src} src={src} alt="" className="aspect-[1915/821] w-full shrink-0 object-cover" loading={k ? "lazy" : "eager"} />
        ))}
      </div>
      <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-2 rounded-full bg-black/10 px-2 py-1">
        {images.map((_, k) => (
          <button key={k} aria-label={`Banner ${k + 1}`} onClick={() => setI(k)} className={`h-2 w-2 rounded-full ${k === i ? "bg-[#333]" : "bg-[#aaa]"}`} />
        ))}
      </div>
    </div>
  );
}
