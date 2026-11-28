"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Menu, X, MapPin, Phone } from "lucide-react";
import { navLinks, siteConfig } from "@/data/site";
import { getMapsLink, getWhatsAppLink } from "@/lib/whatsapp";
import Logo from "./Logo";
import SocialLinks from "./SocialLinks";
import WhatsAppIcon from "./WhatsAppIcon";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string>("inicio");
  const toggleRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  const close = useCallback(() => {
    setOpen(false);
    toggleRef.current?.focus();
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = navLinks
      .map((l) => document.getElementById(l.id))
      .filter((el): el is HTMLElement => el !== null);
    if (sections.length === 0 || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-40% 0px -50% 0px" },
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const onChange = (e: MediaQueryListEvent) => {
      if (e.matches) setOpen(false);
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    document.body.classList.toggle("menu-open", open);
    if (!open) return;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.classList.remove("menu-open");
    };
  }, [open, close]);

  const leftLinks = navLinks.slice(0, 3);
  const rightLinks = navLinks.slice(3);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-all duration-500 ${
          scrolled
            ? "border-b border-white/5 bg-brand-black/95 py-2 shadow-lg backdrop-blur-md"
            : "border-b border-transparent bg-transparent py-4"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          
          {/* --- LAYOUT MOBILE --- */}
          <div className="flex w-full items-center justify-end lg:hidden">
            <button
              ref={toggleRef}
              type="button"
              onClick={() => setOpen(true)}
              aria-expanded={open}
              aria-controls="menu-lateral"
              aria-label="Abrir menu"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/5 text-white backdrop-blur-sm transition-all duration-300 hover:border-brand-gold hover:bg-brand-gold hover:text-brand-black active:scale-95"
            >
              <Menu className="h-6 w-6" />
            </button>
          </div>

          {/* --- LAYOUT DESKTOP --- */}
          <div className="hidden w-full items-center lg:grid lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)]">
            
            {/* Links da Esquerda */}
            <nav aria-label="Navegação esquerda" className="justify-self-start">
              <ul className="flex items-center gap-8">
                {leftLinks.map((link) => {
                  const isActive = active === link.id;
                  return (
                    <li key={link.href}>
                      <a
                        href={link.href}
                        aria-current={isActive ? "page" : undefined}
                        className={`group relative inline-block py-2 text-sm font-bold uppercase tracking-wider transition-colors duration-300 ${
                          isActive ? "text-brand-gold" : "text-white hover:text-brand-gold-light"
                        }`}
                      >
                        {link.label}
                        <span
                          aria-hidden="true"
                          className={`absolute inset-x-0 -bottom-1 h-0.5 origin-left rounded-full bg-brand-gold transition-transform duration-300 ${
                            isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                          }`}
                        />
                      </a>
                    </li>
                  );
                })}
              </ul>
            </nav>

            {/* Logo Centralizada */}
            <a
              href="#inicio"
              aria-label={`${siteConfig.name} - ir para o início`}
              className="justify-self-center px-10 transition-transform duration-500 hover:scale-105"
            >
              <Logo className="scale-100 lg:scale-110" />
            </a>

            {/* Links da Direita + CTA */}
            <div className="flex items-center justify-end gap-8 justify-self-end">
              <nav aria-label="Navegação direita">
                <ul className="flex items-center gap-8">
                  {rightLinks.map((link) => {
                    const isActive = active === link.id;
                    return (
                      <li key={link.href}>
                        <a
                          href={link.href}
                          aria-current={isActive ? "page" : undefined}
                          className={`group relative inline-block py-2 text-sm font-bold uppercase tracking-wider transition-colors duration-300 ${
                            isActive ? "text-brand-gold" : "text-white hover:text-brand-gold-light"
                          }`}
                        >
                          {link.label}
                          <span
                            aria-hidden="true"
                            className={`absolute inset-x-0 -bottom-1 h-0.5 origin-left rounded-full bg-brand-gold transition-transform duration-300 ${
                              isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                            }`}
                          />
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </nav>

              <a
                href={getWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gold-gradient inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-bold text-brand-black shadow-md shadow-brand-gold/20 transition-all hover:scale-105 hover:brightness-110 active:scale-95"
              >
                <WhatsAppIcon className="h-4 w-4" />
                Faça seu pedido
              </a>
            </div>
          </div>

        </div>
      </header>

      {/* Fundo escurecido (somente mobile/tablet) */}
      <div
        aria-hidden="true"
        onClick={close}
        className={`fixed inset-0 z-50 bg-black/80 backdrop-blur-sm transition-opacity duration-500 lg:hidden ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />

      {/* Menu lateral escuro (somente mobile/tablet) */}
      <aside
        id="menu-lateral"
        role="dialog"
        aria-modal="true"
        aria-label="Menu de navegação"
        className={`fixed inset-y-0 right-0 z-50 flex w-[86%] max-w-sm flex-col overflow-y-auto border-l border-brand-gold/30 bg-brand-black shadow-2xl shadow-black transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] lg:hidden ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Cabeçalho do Menu (Apenas botão fechar) */}
        <div className="flex items-center justify-end border-b border-white/10 px-6 py-5">
          <button
            ref={closeRef}
            type="button"
            onClick={close}
            aria-label="Fechar menu"
            className="group inline-flex h-10 w-10 items-center justify-center rounded-full border border-brand-gold/40 text-brand-gold-light transition-all duration-300 hover:bg-brand-gold hover:text-brand-black"
          >
            <X className="h-5 w-5 transition-transform duration-300 group-hover:rotate-90" />
          </button>
        </div>

        {/* Navegação Mobile Simplificada */}
        <nav aria-label="Navegação mobile" className="flex flex-1 flex-col px-6 py-8">
          <ul className="flex flex-col gap-4">
            {navLinks.map((link) => {
              const isActive = active === link.id;
              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => setOpen(false)}
                    aria-current={isActive ? "page" : undefined}
                    className={`flex items-center py-2 text-xl font-bold uppercase tracking-wider transition-all duration-300 hover:translate-x-2 ${
                      isActive ? "text-brand-gold" : "text-white/80 hover:text-white"
                    }`}
                  >
                    {link.label}
                  </a>
                </li>
              );
            })}
          </ul>

          {/* Redes Sociais em Destaque */}
          <div className="mt-8 border-t border-white/10 pt-6">
            <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-gray-400 text-center">
              Siga-nos
            </p>
            <SocialLinks className="justify-center" />
          </div>

          {/* Botão CTA */}
          <div className="mt-auto pt-8">
            <a
              href={getWhatsAppLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-gold-gradient flex min-h-[52px] w-full items-center justify-center gap-2 rounded-full px-5 text-base font-bold text-brand-black shadow-lg shadow-brand-gold/20 transition-transform hover:scale-[1.02] active:scale-95"
            >
              <WhatsAppIcon className="h-5 w-5" />
              Faça seu pedido
            </a>
          </div>
        </nav>

        {/* Rodapé do Menu (Contatos) */}
        <div className="space-y-4 border-t border-white/10 bg-white/5 px-6 py-6 text-sm text-brand-gray">
          <a
            href={siteConfig.phoneHref}
            className="flex items-center gap-3 transition-colors hover:text-brand-gold-light"
          >
            <Phone className="h-4 w-4 shrink-0 text-brand-gold" aria-hidden="true" />
            {siteConfig.phoneDisplay}
          </a>
          <a
            href={getMapsLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-start gap-3 leading-relaxed transition-colors hover:text-brand-gold-light"
          >
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-gold" aria-hidden="true" />
            {siteConfig.address}
          </a>
        </div>
      </aside>
    </>
  );
}