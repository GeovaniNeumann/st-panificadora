import { MapPin, Phone, Clock } from "lucide-react";
import { navLinks, siteConfig } from "@/data/site";
import { getMapsLink, getWhatsAppLink } from "@/lib/whatsapp";
import Logo from "./Logo";
import Reveal from "./Reveal";
import { InstagramIcon, TikTokIcon } from "./SocialIcons";

export default function Footer() {
  return (
    <footer className="relative border-t border-brand-gold/20 bg-brand-black/90 backdrop-blur-md">
      {/* Linha decorativa no topo */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand-gold to-transparent"
      />

      <div className="mx-auto max-w-7xl px-4 pb-8 pt-16 sm:px-6 lg:px-8">
        {/* Ajuste no grid: 1ª coluna maior (1.5fr), as outras menores */}
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1.2fr_1fr] lg:gap-8">
          
          {/* Coluna 1: Logo e Frase */}
          <Reveal className="flex flex-col items-center text-center lg:items-start lg:text-left">
            <a
              href="#inicio"
              aria-label="Voltar ao topo"
              className="inline-block max-w-full transition-transform duration-300 hover:scale-105"
            >
              {/* Força o logo a não quebrar e a caber no container */}
              <div className="origin-left scale-90 lg:scale-100">
                <Logo size="lg" />
              </div>
            </a>
            <p className="mt-6 font-script text-2xl leading-snug text-brand-gold-light">
              "Porque cada momento merece um toque especial!"
            </p>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-gray-400">
              Tradição, sabor e dedicação em cada pão, doce e salgado que preparamos para você e sua família.
            </p>
          </Reveal>

          {/* Coluna 2: Navegação Rápida */}
          <Reveal delay={100} className="flex flex-col items-center text-center lg:items-start lg:text-left">
            <h3 className="text-lg font-semibold uppercase tracking-wider text-white">
              Navegação
            </h3>
            <span className="mt-2 block h-px w-12 bg-brand-gold/50" />
            <nav aria-label="Links do rodapé" className="mt-6">
              <ul className="flex flex-col gap-3">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="group inline-flex items-center gap-2 text-sm font-medium text-gray-400 transition-colors hover:text-brand-gold-light"
                    >
                      <span className="h-px w-0 bg-brand-gold transition-all duration-300 group-hover:w-4" />
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </Reveal>

          {/* Coluna 3: Contato e Endereço */}
          <Reveal delay={200} className="flex flex-col items-center text-center lg:items-start lg:text-left">
            <h3 className="text-lg font-semibold uppercase tracking-wider text-white">
              Contato
            </h3>
            <span className="mt-2 block h-px w-12 bg-brand-gold/50" />
            <ul className="mt-6 flex flex-col gap-4 text-sm text-gray-400">
              <li>
                <a
                  href={getMapsLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-start justify-center gap-3 transition-colors hover:text-brand-gold-light lg:justify-start"
                >
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-brand-gold transition-transform group-hover:scale-110" />
                  <span className="leading-relaxed">{siteConfig.address}</span>
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.phoneHref}
                  className="group flex items-center justify-center gap-3 transition-colors hover:text-brand-gold-light lg:justify-start"
                >
                  <Phone className="h-5 w-5 shrink-0 text-brand-gold transition-transform group-hover:scale-110" />
                  {siteConfig.phoneDisplay}
                </a>
              </li>
              <li>
                <div className="flex items-center justify-center gap-3 lg:justify-start">
                  <Clock className="h-5 w-5 shrink-0 text-brand-gold" />
                  <span>Seg a Dom: 05:00 às 20:00</span>
                </div>
              </li>
            </ul>
          </Reveal>

          {/* Coluna 4: Redes Sociais e CTA */}
          <Reveal delay={300} className="flex flex-col items-center text-center lg:items-start lg:text-left">
            <h3 className="text-lg font-semibold uppercase tracking-wider text-white">
              Siga-nos
            </h3>
            <span className="mt-2 block h-px w-12 bg-brand-gold/50" />
            <p className="mt-6 text-sm text-gray-400">
              Acompanhe nossas novidades e delícias diárias nas redes sociais.
            </p>
            
            <div className="mt-6 flex items-center gap-4">
              {/* Instagram */}
              <a
                href={siteConfig.social.instagram || "#"}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram da ST Panificadora"
                className="group flex h-11 w-11 items-center justify-center rounded-full border border-brand-gold/30 bg-white/5 text-brand-gold transition-all duration-300 hover:-translate-y-1 hover:border-brand-gold hover:bg-brand-gold hover:text-brand-black hover:shadow-lg hover:shadow-brand-gold/20"
              >
                <InstagramIcon className="h-5 w-5 transition-transform group-hover:scale-110" />
              </a>
              
              {/* TikTok */}
              <a
                href={siteConfig.social.tiktok || "#"}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="TikTok da ST Panificadora"
                className="group flex h-11 w-11 items-center justify-center rounded-full border border-brand-gold/30 bg-white/5 text-brand-gold transition-all duration-300 hover:-translate-y-1 hover:border-brand-gold hover:bg-brand-gold hover:text-brand-black hover:shadow-lg hover:shadow-brand-gold/20"
              >
                <TikTokIcon className="h-5 w-5 transition-transform group-hover:scale-110" />
              </a>
            </div>

            {/* Botão de WhatsApp Rápido */}
            <a
              href={getWhatsAppLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center justify-center gap-2 rounded-full border border-brand-gold/40 px-6 py-2.5 text-sm font-semibold text-brand-gold-light transition hover:bg-brand-gold hover:text-brand-black"
            >
              Fale conosco
            </a>
          </Reveal>
        </div>
      </div>

      {/* Barra inferior de direitos autorais */}
      <div className="border-t border-white/5 bg-brand-black py-6">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 text-center text-xs text-gray-500 sm:flex-row sm:px-6 lg:px-8">
          <p>
            © {new Date().getFullYear()} {siteConfig.name}. Todos os direitos reservados.
          </p>
          
          <p className="flex items-center gap-1">
            Desenvolvido por{" "}
            <a
              href="https://www.neumannwebsolutions.com.br/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-brand-gold transition-colors hover:text-brand-gold-light hover:underline"
            >
              Neumann Web Solutions
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}