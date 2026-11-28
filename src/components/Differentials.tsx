import { Croissant, CakeSlice, Sandwich, Users } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { differentials } from "@/data/site";
import Reveal from "./Reveal";

const icons: Record<(typeof differentials)[number]["icon"], LucideIcon> = {
  bread: Croissant,
  cake: CakeSlice,
  snack: Sandwich,
  people: Users,
};

export default function Differentials() {
  return (
    <section aria-label="Nossos diferenciais" className="relative">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:py-14">
        <ul className="grid grid-cols-2 gap-y-8 lg:grid-cols-4 lg:gap-y-0">
          {differentials.map((item, index) => {
            const Icon = icons[item.icon];
            return (
              <li
                key={item.title}
                className={`${index % 2 === 0 ? "border-r border-brand-gold/40" : ""} ${
                  index !== differentials.length - 1 ? "lg:border-r" : "lg:border-r-0"
                } border-brand-gold/40`}
              >
                <Reveal delay={index * 110} className="group flex h-full flex-col items-center gap-3 px-3 text-center">
                  <Icon
                    className="h-10 w-10 text-brand-gold transition-transform duration-500 group-hover:-translate-y-1 group-hover:scale-110 sm:h-12 sm:w-12"
                    strokeWidth={1.4}
                    aria-hidden="true"
                  />
                  <span className="max-w-[11rem] text-sm leading-snug text-white sm:text-base">
                    {item.title}
                  </span>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
