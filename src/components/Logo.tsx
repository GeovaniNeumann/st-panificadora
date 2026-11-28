import Image from "next/image";
import { images, siteConfig } from "@/data/site";

type Props = {
  size?: "sm" | "lg";
  className?: string;
};

export default function Logo({ size = "sm", className = "" }: Props) {
  if (images.logo) {
    // AUMENTADO: sm de 60 para 80, lg de 96 para 110
    const height = size === "lg" ? 110 : 80; 
    const width = size === "lg" ? 320 : 240;

    return (
      <Image
        src={images.logo}
        alt={siteConfig.name}
        width={width}
        height={height}
        className={`h-auto w-auto ${className}`}
        style={{ maxHeight: height }}
        priority
      />
    );
  }

  // Fallback de texto (caso a imagem não carregue)
  const big = size === "lg";
  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <span className={`font-script leading-none text-gold-gradient ${big ? "text-6xl" : "text-4xl"}`}>
        ST
      </span>
      <span className="flex flex-col text-left leading-tight">
        <span className={`font-semibold uppercase tracking-[0.2em] text-white ${big ? "text-lg" : "text-sm"}`}>
          Panificadora
        </span>
        <span className={`uppercase tracking-[0.25em] text-brand-gold ${big ? "text-sm" : "text-[11px]"}`}>
          &amp; Confeitaria
        </span>
      </span>
    </span>
  );
}