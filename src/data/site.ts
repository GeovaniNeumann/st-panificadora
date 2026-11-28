export const siteConfig = {
  name: "ST Panificadora & Confeitaria",
  shortName: "ST Panificadora",
  title: "ST Panificadora & Confeitaria | Pães, Salgados, Doces e Bolos",
  description:
    "ST Panificadora & Confeitaria: pão fresquinho todos os dias, salgados, doces e bolos com qualidade, sabor e tradição. Faça seu pedido pelo WhatsApp.",
  // Defina a URL final do site (usada em metadataBase / Open Graph).
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.stpanificadora.com.br",
  whatsappNumber: "41998511986",
  phoneDisplay: "(41) 99851-1986",
  phoneHref: "tel:+5541998511986",
  address:
    "R. Paraiso, 658 - Roseira de São Sebastião, São José dos Pinhais - PR, 83070-150",
  hours: [
    { day: "Segunda-feira", time: "05:00 às 20:00" },
    { day: "Terça-feira", time: "05:00 às 20:00" },
    { day: "Quarta-feira", time: "05:00 às 20:00" },
    { day: "Quinta-feira", time: "05:00 às 20:00" },
    { day: "Sexta-feira", time: "05:00 às 20:00" },
    { day: "Sábado", time: "05:00 às 20:00" },
    { day: "Domingo", time: "05:00 às 20:00" },
  ],
  // Redes sociais. Deixe "" para ocultar o ícone.
  social: {
    tiktok: "https://www.tiktok.com/@thiagomontanni",
    instagram: "https://www.instagram.com/stpanificadoraeconfeitaria/",
    facebook: "",
  },
} as const;

// Imagens na pasta /public. Ajuste os nomes aqui, se necessário.
export const images = {
  hero: { src: "/panihero.webp", width: 1366, height: 768 },
  about: { src: "/paniabout.webp", width: 1366, height: 768 },
  background: "/fundo.webp",
  // Logo configurada para carregar da pasta public
  logo: "/logo.webp" as string | null,
} as const;

// Ordem do menu: Início, Sobre, Produtos, Contato.
export const navLinks = [
  { label: "Início", href: "#inicio", id: "inicio" },
  { label: "Sobre", href: "#sobre", id: "sobre" },
  { label: "Produtos", href: "#produtos", id: "produtos" },
  { label: "Contato", href: "#contato", id: "contato" },
] as const;

export const differentials = [
  { icon: "bread", title: "Pães Sempre Fresquinhos" },
  { icon: "cake", title: "Confeitaria Especializada" },
  { icon: "snack", title: "Salgados Deliciosos" },
  { icon: "people", title: "Atendimento de Qualidade" },
] as const;

/**
 * Fotos dos cards. Hoje são recortes da referência visual enviada; para melhorar a
 * nitidez, substitua os arquivos em /public (produto-*.webp) por fotos em alta resolução.
 */
export const products = [
  {
    id: "paes",
    title: "Pães",
    icon: "bread",
    image: { src: "/produto-paes.webp", width: 567, height: 441 },
    message: "Olá! Gostaria de saber mais sobre os pães da ST Panificadora.",
  },
  {
    id: "salgados",
    title: "Salgados",
    icon: "snack",
    image: { src: "/produto-salgados.webp", width: 558, height: 441 },
    message: "Olá! Gostaria de saber mais sobre os salgados da ST Panificadora.",
  },
  {
    id: "doces",
    title: "Doces",
    icon: "slice",
    image: { src: "/produto-doces.webp", width: 561, height: 441 },
    message: "Olá! Gostaria de saber mais sobre os doces da ST Panificadora.",
  },
  {
    id: "bolos",
    title: "Bolos",
    icon: "cake",
    image: { src: "/produto-bolos.webp", width: 561, height: 441 },
    message: "Olá! Gostaria de saber mais sobre os bolos da ST Panificadora.",
  },
] as const;