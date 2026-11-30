import { FileCheck, MessagesSquare, ShieldCheck, Truck } from "lucide-react";
import { site } from "@/lib/gearbuff";

const ICONS = [Truck, FileCheck, MessagesSquare, ShieldCheck];

export function Benefits() {
  return (
    <div className="mx-auto grid max-w-[1440px] grid-cols-2 gap-2 px-4 pb-5 xl:grid-cols-4 xl:gap-5 xl:px-[30px]">
      {site.benefits.map((b, i) => {
        const Icon = ICONS[i];
        return (
          <div key={b.title} className="flex flex-col gap-3 rounded-lg border border-line bg-white p-4 xl:flex-row xl:gap-5 xl:px-5 xl:py-5">
            <Icon size={32} strokeWidth={1.6} className="shrink-0 text-primary" />
            <div>
              <h4 className="mb-1 text-[13px] font-medium xl:text-[15px]">{b.title}</h4>
              <p className="text-[11px] xl:text-[12px]">{b.desc}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
