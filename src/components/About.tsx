import Image from "next/image";
import { images } from "@/data/site";
import Reveal from "./Reveal";

export default function About() {
  return (
    <section
      id="sobre"
      aria-labelledby="sobre-title"
      className="section-fade py-16 sm:py-20 lg:py-28"
    >
      <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16 lg:px-8">
        
        {/* Coluna de Texto */}
        <Reveal direction="up">
          <h2
            id="sobre-title"
            className="text-3xl font-medium leading-tight text-white sm:text-4xl lg:text-5xl"
          >
            Tradição e Qualidade
          </h2>
          <p className="shimmer mt-1 font-script text-5xl font-semibold leading-tight sm:text-6xl lg:text-7xl">
            em São José dos Pinhais
          </p>
          <span
            aria-hidden="true"
            className="line-grow mt-4 block h-px w-28 bg-gradient-to-r from-brand-gold to-transparent"
          />
          <p className="mt-5 max-w-md text-base leading-relaxed text-gray-200 sm:text-lg">
            Na ST Panificadora &amp; Confeitaria, unimos tradição, sabor e dedicação para
            oferecer sempre o melhor para você e sua família.
          </p>
          
          {/* Botão alterado para guiar o usuário aos produtos */}
          <a
            href="#produtos"
            className="bg-gold-gradient group mt-8 inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-7 py-3 text-base font-semibold text-brand-black transition hover:scale-105 hover:brightness-110 active:scale-95"
          >
            Ver nossos produtos
            <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">
              →
            </span>
          </a>
        </Reveal>

        {/* Coluna da Imagem (Suavizada e Integrada) */}
        <Reveal direction="up" delay={150}>
          <div className="relative">
            {/* Brilho quente atrás da imagem (sutil) */}
            <div
              aria-hidden="true"
              className="absolute -inset-6 rounded-[2rem] bg-brand-gold/5 blur-3xl"
            />
            
            {/* Container da Imagem sem borda dura */}
            <div className="relative overflow-hidden rounded-2xl shadow-2xl shadow-black/80">
              <Image
                src={images.about.src}
                alt="Padeiro polvilhando farinha sobre a massa de pão, ao lado de espigas de trigo"
                width={images.about.width}
                height={images.about.height}
                loading="lazy"
                sizes="(min-width: 1024px) 55vw, 100vw"
                className="h-auto w-full object-cover brightness-90 contrast-95 saturate-[0.85]"
              />
              
              {/* Overlay de gradiente para fundir a imagem com o fundo escuro */}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-brand-black via-transparent to-transparent opacity-80 mix-blend-multiply" />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-brand-black/40 via-transparent to-transparent mix-blend-multiply" />
            </div>
          </div>
        </Reveal>
        
      </div>
    </section>
  );
}