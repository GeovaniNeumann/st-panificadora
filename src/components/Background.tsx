"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { images } from "@/data/site";

/**
 * Fundo global (fundo.webp) fixo atrás de todas as seções.
 * Parallax leve + véu escuro que varia suavemente com a rolagem,
 * criando uma transição contínua entre as seções.
 */
export default function Background() {
  const imgRef = useRef<HTMLDivElement>(null);
  const veilRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    let raf = 0;
    const update = () => {
      raf = 0;
      const y = window.scrollY;
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const p = Math.min(1, y / max);
      if (imgRef.current) {
        imgRef.current.style.transform = `translate3d(0, ${(y * 0.04).toFixed(1)}px, 0) scale(1.1)`;
      }
      if (veilRef.current) {
        // Véu oscila entre ~0.5 e ~0.75 ao longo da página
        const o = 0.62 + 0.13 * Math.sin(p * Math.PI * 4);
        veilRef.current.style.opacity = o.toFixed(3);
      }
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-brand-black">
      <div ref={imgRef} className="absolute inset-0 will-change-transform" style={{ transform: "scale(1.1)" }}>
        <Image
          src={images.background}
          alt=""
          fill
          sizes="100vw"
          quality={80}
          className="object-cover object-center"
        />
      </div>
      <div ref={veilRef} className="absolute inset-0 bg-brand-black" style={{ opacity: 0.62 }} />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,rgba(8,7,6,0.65)_100%)]" />
    </div>
  );
}
