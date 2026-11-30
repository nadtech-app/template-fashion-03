"use client";
import { useState } from "react";
import { ChevronDown, Frown, Laugh, Smile } from "lucide-react";
import { Stars } from "./ui";

export function Gallery({ images, alt }: { images: string[]; alt: string }) {
  const [i, setI] = useState(0);
  return (
    <div>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={images[i]} alt={alt} className="aspect-square w-full object-contain" />
      <div className="mt-4 flex flex-wrap gap-2">
        {images.map((src, k) => (
          <button key={src} onClick={() => setI(k)} aria-label={`Ảnh ${k + 1}`}
            className={`h-[68px] w-[68px] overflow-hidden rounded border-2 ${k === i ? "border-primary" : "border-line"}`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={src} alt="" loading="lazy" className="h-full w-full object-cover" />
          </button>
        ))}
      </div>
    </div>
  );
}

/** Clamps content to `max` px with a fade and an expand button, like the source's .max-height-content. */
export function Collapse({ max, label, children }: { max: number; label: string; children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <div>
      <div className="relative overflow-hidden" style={open ? undefined : { maxHeight: max }}>
        {children}
        {!open && <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-white" />}
      </div>
      <div className="my-4 text-center">
        <button onClick={() => setOpen(!open)} className="inline-flex items-center gap-2 rounded border border-line bg-page px-4 py-2 text-[14px]">
          {open ? "Thu gọn" : label} <ChevronDown size={14} className={open ? "rotate-180" : ""} />
        </button>
      </div>
    </div>
  );
}

const FACES = [["Thích", Laugh], ["Bình thường", Smile], ["Không thích", Frown]] as const;

export function Vote({ total, label }: { total: string; label: string }) {
  const [voted, setVoted] = useState<number | null>(null);
  return (
    <div className="flex flex-wrap items-center justify-between gap-4 rounded-lg bg-page p-4">
      <div className="flex items-center gap-3">
        <span className="grid h-12 w-12 place-items-center rounded-full bg-star text-[22px] font-bold text-white">{total || 5}</span>
        <div><Stars size={20} /><span className="text-[12px] text-text">{voted !== null ? "Cảm ơn bạn đã bình chọn!" : label}</span></div>
      </div>
      <span className="text-[13px] text-text">Bạn có thích bài viết này không?</span>
      <div className="flex gap-4">
        {FACES.map(([t, Icon], k) => (
          <button key={t} onClick={() => setVoted(k)} className={`flex flex-col items-center gap-1 text-[11px] ${voted === k ? "text-secondary" : ""}`}>
            <Icon size={30} className="text-star" /> {t}
          </button>
        ))}
      </div>
    </div>
  );
}
