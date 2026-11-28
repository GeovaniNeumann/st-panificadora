import Image from "next/image";
import { siteConfig } from "@/data/site";
import { getWhatsAppLink } from "@/lib/whatsapp";
import Reveal from "./Reveal";
import WhatsAppIcon from "./WhatsAppIcon";

export default function Hero() {
  return (
    <section
      id="inicio"
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-[85vh] w-full items-center overflow-hidden"
    >
      {/* Imagem de Fundo APENAS para Mobile */}
      <div className="absolute inset-0 z-0 hidden max-lg:block">
        <Image
          src="/heromobile.webp"
          alt="ST Panificadora & Confeitaria"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        {/* Overlay escuro para garantir a leitura do texto sobre a imagem */}
        <div className="absolute inset-0 bg-brand-black/70" />
      </div>

      {/* Conteúdo Centralizado em Todas as Telas */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pt-24 pb-24 lg:px-8 lg:pt-32">
        <div className="mx-auto max-w-2xl text-center">
          
          {/* Promessa (Tamanho ajustado para a fonte Great Vibes) */}
          <Reveal>
            <p className="font-script text-3xl text-brand-gold-light sm:text-4xl lg:text-5xl">
              Pão fresquinho todos os dias!
            </p>
          </Reveal>

          {/* Título Principal */}
          <Reveal delay={100}>
            <h1
              id="hero-title"
              className="mt-4 font-serif text-4xl font-semibold leading-tight text-white sm:text-5xl md:text-6xl"
            >
              ST <span className="text-brand-gold">Panificadora</span> &amp; Confeitaria
            </h1>
          </Reveal>

          {/* Linha divisória sutil */}
          <Reveal delay={200}>
            <span
              aria-hidden="true"
              className="mx-auto mt-6 block h-px w-16 bg-brand-gold/50"
            />
          </Reveal>

          {/* Descrição Curta */}
          <Reveal delay={300}>
            <p className="mx-auto mt-6 max-w-md text-sm leading-relaxed text-gray-200 sm:text-base">
              Tradição e sabor em cada detalhe do jeito que sua família merece.
            </p>
          </Reveal>

          {/* Botão */}
          <Reveal delay={400}>
            <div className="mt-10">
              <a
                href={getWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-3 rounded-full bg-[#eab308] px-10 py-3 text-base font-bold text-brand-black shadow-lg shadow-brand-gold/10 transition-all hover:scale-105 hover:bg-yellow-400 active:scale-95 sm:text-lg"
              >
                <WhatsAppIcon className="h-5 w-5" />
                Faça seu pedido
              </a>
            </div>
          </Reveal>
          
        </div>
      </div>
    </section>
  );
}