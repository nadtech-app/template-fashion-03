import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { site } from "@/lib/gearbuff";
import { Floating } from "./floating";

const FB = "M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z";

// Footer page links that exist in this clone; the source leaves the others as "#".
const LINKS: Record<string, string> = { "Giới thiệu": "/gioi-thieu-1258c.html", "Liên hệ": "/lien-he.html" };

export function Footer() {
  const { footer, contact } = site;
  return (
    <>
      <footer className="bg-black text-[15px] text-foot">
        <div className="mx-auto grid max-w-[1440px] gap-8 px-4 py-10 md:grid-cols-3 xl:grid-cols-12 xl:px-[30px] xl:py-[50px]">
          <div className="md:col-span-2 xl:col-span-4">
            <p className="mb-4 text-lg font-semibold uppercase text-white">{footer.company}</p>
            <p className="mb-4 leading-relaxed">{footer.registration.map((l) => <span key={l} className="block">{l}</span>)}</p>
            <a href={contact.mapUrl} target="_blank" rel="noopener" className="mb-3 flex items-center gap-2 not-italic">
              <MapPin size={15} className="text-primary" /> Trụ sở: {contact.address}
            </a>
            <p className="mb-3 flex items-center gap-2"><Phone size={15} className="text-primary" />Hotline: <a href={`tel:${contact.phone}`} className="font-semibold">{contact.phoneDisplay}</a></p>
            <p className="flex items-center gap-2"><Mail size={15} className="text-primary" />Email: <a href={`mailto:${contact.email}`} className="font-semibold">{contact.email}</a></p>
          </div>
          {footer.columns.map((col) => (
            <div key={col.title} className="xl:col-span-2">
              <p className="mb-4 text-lg font-semibold uppercase text-white">{col.title}</p>
              <ul className="space-y-3 font-semibold">
                {col.links.map((l) => (
                  <li key={l}>{LINKS[l] ? <Link href={LINKS[l]} className="hover:text-white">{l}</Link> : <span>{l}</span>}</li>
                ))}
              </ul>
            </div>
          ))}
          <div className="xl:col-span-4">
            <p className="mb-4 text-lg font-semibold uppercase text-white">{footer.connectTitle}</p>
            <ul className="mb-5 flex gap-[10px]">
              <li>
                <a href={contact.facebook} target="_blank" rel="noopener" aria-label="Facebook" className="grid h-10 w-10 place-items-center rounded bg-[#f4f4f7] text-black hover:bg-secondary hover:text-white">
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><path d={FB} /></svg>
                </a>
              </li>
              <li>
                <a href={contact.zalo} target="_blank" rel="noopener" aria-label="Zalo" className="grid h-10 w-10 place-items-center rounded bg-[#f4f4f7] text-[11px] font-bold text-[#0068ff] hover:bg-secondary hover:text-white">Zalo</a>
              </li>
            </ul>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={footer.badge} alt="Thông báo Website với Bộ Công Thương" className="h-[56px] w-auto" />
          </div>
        </div>
        <div className="border-t border-white/10 py-5 text-center text-sm">
          Copyright© 2026 - {site.name} · Design &amp; development by{" "}
          <a href="https://nadtech.app/" target="_blank" rel="noopener" className="font-semibold text-white">NAD</a> {" · "}<a href="https://maps.app.goo.gl/nGjwQy53cUoebNkU9">Google Maps</a>
        </div>
      </footer>
      <Floating />
    </>
  );
}
