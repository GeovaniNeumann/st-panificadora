import Image from "next/image";
import { getWhatsAppLink } from "@/lib/whatsapp";
import Reveal from "./Reveal";
import WhatsAppIcon from "./WhatsAppIcon";

export default function Hero() {
  return (
    <section
      id="inicio"
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-[85vh] w-full items-end overflow-hidden"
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
        {/* Overlay leve + gradiente inferior só onde há texto */}
        <div className="absolute inset-0 bg-brand-black/20" />
        <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-brand-black/80 via-brand-black/40 to-transparent" />
      </div>

      {/* Conteúdo mínimo, posicionado na base */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pb-14 pt-24 lg:px-8 lg:pb-20 lg:pt-32">
        <div className="mx-auto max-w-2xl text-center">
          <Reveal>
            <h1
              id="hero-title"
              className="font-serif text-3xl font-semibold leading-tight text-white drop-shadow-lg sm:text-4xl md:text-5xl"
            >
              ST <span className="text-brand-gold">Panificadora</span> &amp;
              Confeitaria
            </h1>
          </Reveal>

          <Reveal delay={150}>
            <p className="mt-3 font-script text-2xl text-brand-gold-light drop-shadow sm:text-3xl">
              Pão fresquinho todos os dias!
            </p>
          </Reveal>

          <Reveal delay={300}>
            <div className="mt-7">
              <a
                href={getWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-3 rounded-full bg-[#eab308] px-8 py-3 text-base font-bold text-brand-black shadow-lg shadow-brand-gold/10 transition-all hover:scale-105 hover:bg-yellow-400 active:scale-95"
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