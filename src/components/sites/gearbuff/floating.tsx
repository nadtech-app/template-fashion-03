"use client";
import { useEffect, useState } from "react";
import { ChevronUp, PhoneCall } from "lucide-react";
import { site } from "@/lib/gearbuff";

export function Floating() {
  const { contact } = site;
  const [top, setTop] = useState(false);
  useEffect(() => {
    const on = () => setTop(window.scrollY > 400);
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <>
      <a href={contact.zalo} target="_blank" rel="noopener" aria-label="Chat Zalo"
        className="fixed bottom-[100px] left-[25px] z-40 grid h-[42px] w-[42px] place-items-center rounded-full border-2 border-[#0068ff] bg-white text-[12px] font-bold text-[#0068ff] shadow">
        Zalo
      </a>
      <a href={`tel:${contact.phone}`}
        className="fixed bottom-[4px] left-0 z-40 m-[6px] flex items-center gap-3 rounded-full bg-[#c41e3a] py-1 pl-1 pr-5 text-white ring-[6px] ring-[#c41e3a]/30">
        <span className="grid h-[42px] w-[42px] place-items-center rounded-full bg-white text-[#c41e3a]"><PhoneCall size={20} /></span>
        <span className="leading-tight"><span className="block text-[11px]">Hotline tư vấn</span><span className="text-[17px] font-semibold">{contact.phoneDisplay}</span></span>
      </a>
      {top && (
        <button aria-label="Lên đầu trang" onClick={() => window.scrollTo({ top: 0 })}
          className="fixed bottom-5 right-5 z-40 grid h-10 w-10 place-items-center rounded-full bg-primary text-white shadow">
          <ChevronUp size={20} />
        </button>
      )}
    </>
  );
}
