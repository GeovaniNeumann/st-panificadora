import { siteConfig } from "@/data/site";

export const DEFAULT_WHATSAPP_MESSAGE =
  "Olá! Gostaria de fazer um pedido na ST Panificadora & Confeitaria.";

/** Gera o link do WhatsApp com mensagem personalizável. */
export function getWhatsAppLink(message: string = DEFAULT_WHATSAPP_MESSAGE): string {
  return `https://wa.me/55${siteConfig.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

/** Link de busca/rota no Google Maps para o endereço da loja. */
export function getMapsLink(): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(siteConfig.address)}`;
}
