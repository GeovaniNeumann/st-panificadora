import Image from "next/image";
import { ArrowRight, Cake, CakeSlice, Croissant, Sandwich } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { products } from "@/data/site";
import { getWhatsAppLink } from "@/lib/whatsapp";
import Reveal from "./Reveal";

const icons: Record<(typeof products)[number]["icon"], LucideIcon> = {
  bread: Croissant,
  snack: Sandwich,
  slice: CakeSlice,
  cake: Cake,
};

export default function Products() {
  return (
    <section
      id="produtos"
      aria-labelledby="produtos-title"
      // Removido o 'section-fade'. Adicionado pt-4 para compensar e manter o respiro.
      className="relative z-10 py-16 pt-4 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Cabeçalho da Seção */}
        <Reveal className="text-center">
          <div className="flex items-center justify-center gap-3 sm:gap-5">
            {/* Linha Esquerda */}
            <span
              aria-hidden="true"
              className="line-grow h-px w-12 origin-right bg-gradient-to-l from-brand-gold to-transparent sm:w-20 lg:w-32"
            />
            
            {/* Título */}
            <h2
              id="produtos-title"
              className="shimmer font-script text-4xl sm:text-5xl lg:text-6xl"
            >
              Nossos Produtos
            </h2>
            
            {/* Linha Direita */}
            <span
              aria-hidden="true"
              className="line-grow h-px w-12 origin-left bg-gradient-to-r from-brand-gold to-transparent sm:w-20 lg:w-32"
            />
          </div>
          
          <p className="mt-2 text-base text-white sm:text-lg">
            Sabor e qualidade em cada mordida!
          </p>
        </Reveal>

        {/* Grid de Produtos */}
        <ul className="mt-10 grid grid-cols-1 gap-5 min-[560px]:grid-cols-2 sm:gap-6 lg:mt-14 lg:grid-cols-4">
          {products.map((product, index) => {
            const Icon = icons[product.icon];
            return (
              <li key={product.id}>
                <Reveal delay={index * 110} className="h-full">
                  <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-brand-gold/50 bg-brand-black/70 backdrop-blur-sm transition duration-500 hover:-translate-y-2 hover:border-brand-gold hover:shadow-2xl hover:shadow-brand-gold/20">
                    {/* Foto inteira, sem corte */}
                    <div className="relative overflow-hidden">
                      <Image
                        src={product.image.src}
                        alt={`${product.title} da ST Panificadora & Confeitaria`}
                        width={product.image.width}
                        height={product.image.height}
                        loading="lazy"
                        sizes="(min-width: 1024px) 25vw, (min-width: 560px) 50vw, 100vw"
                        className="h-auto w-full transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                      <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-brand-black to-transparent" />
                    </div>
                    <div className="flex flex-1 flex-col items-center gap-4 px-5 pb-6 pt-3 text-center">
                      <h3 className="flex items-center gap-2.5 text-xl font-semibold text-white">
                        <Icon className="h-6 w-6 text-brand-gold" strokeWidth={1.6} aria-hidden="true" />
                        {product.title}
                      </h3>
                      <a
                        href={getWhatsAppLink(product.message)}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Saiba mais sobre ${product.title}`}
                        className="mt-auto inline-flex min-h-11 items-center gap-2 rounded-full border border-brand-gold px-6 py-2 text-sm font-semibold text-brand-gold-light transition duration-300 hover:bg-brand-gold hover:text-brand-black active:scale-95"
                      >
                        Saiba mais
                        <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                      </a>
                    </div>
                  </article>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}