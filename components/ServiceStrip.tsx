import { CalendarCheck, Headset, ShieldCheck, Truck } from "lucide-react";
import { services } from "@/lib/data";
import Reveal from "./anim/Reveal";

const icons = {
  headset: Headset,
  truck: Truck,
  shield: ShieldCheck,
  calendar: CalendarCheck,
} as const;

/** نوار خدمات فروشگاه — مطابق طرح مرجع با جداکننده‌های عمودی */
export default function ServiceStrip({ compact = false }: { compact?: boolean }) {
  return (
    <Reveal className="card-soft px-4 py-6 md:py-8">
      <ul className="grid grid-cols-2 md:grid-cols-4">
        {services.map((s, i) => {
          const Icon = icons[s.icon];
          return (
            <li
              key={s.id}
              className={`group flex flex-col items-center text-center gap-2.5 px-3 ${
                i !== 0 ? "md:border-r md:border-sand2/60" : ""
              } ${i >= 2 ? "border-t border-sand2/60 md:border-t-0 pt-4 md:pt-0" : ""}`}
            >
              <span className="grid place-items-center w-12 h-12 rounded-full bg-cream text-olive border border-sand2/50 transition-all duration-500 group-hover:scale-110 group-hover:bg-olive group-hover:text-cream group-hover:border-olive">
                <Icon size={21} strokeWidth={1.5} />
              </span>
              <div>
                <p className="text-sm font-extrabold text-ink">{s.title}</p>
                {!compact && (
                  <p className="mt-1 text-[11px] leading-5 text-muted">{s.desc}</p>
                )}
              </div>
            </li>
          );
        })}
      </ul>
    </Reveal>
  );
}
