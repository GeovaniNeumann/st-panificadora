"use client";

import { useState } from "react";
import { MapPin, Phone, Clock, Heart, Navigation, Send, CreditCard, Car } from "lucide-react";
import { siteConfig } from "@/data/site";
import { getMapsLink, getWhatsAppLink } from "@/lib/whatsapp";
import Reveal from "./Reveal";

export default function Contact() {
  const [name, setName] = useState("");
  const [subject, setSubject] = useState("Pedido");
  const [message, setMessage] = useState("");

  const allSameTime = siteConfig.hours.every((h) => h.time === siteConfig.hours[0].time);
  const displayHours = allSameTime
    ? [{ day: "Seg a Dom", time: siteConfig.hours[0].time }]
    : siteConfig.hours;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = `Olá! Meu nome é ${name}.\nAssunto: ${subject}\nMensagem: ${message}`;
    const url = `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(text)}`;
    window.open(url, "_blank");
  };

  return (
    <section
      id="contato"
      aria-labelledby="contato-title"
      className="border-y border-brand-gold/40 bg-brand-black/70 backdrop-blur-md py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        <Reveal className="mb-12 text-center">
          <h2 id="contato-title" className="font-serif text-4xl font-semibold text-white sm:text-5xl">
            Fale Conosco
          </h2>
          <p className="mt-3 text-base text-gray-300">
            Estamos prontos para atender você. Faça seu pedido, tire dúvidas ou venha nos visitar!
          </p>
        </Reveal>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          
          {/* Coluna Esquerda: Formulário e Mapa */}
          <div className="flex flex-col gap-8">
            
            {/* Formulário */}
            <Reveal>
              <div className="rounded-3xl border border-brand-gold/30 bg-gradient-to-br from-brand-black to-brand-dark p-6 shadow-2xl shadow-black/50 sm:p-8">
                <h3 className="mb-6 flex items-center gap-2 font-serif text-2xl font-semibold text-white">
                  <Send className="h-6 w-6 text-brand-gold" />
                  Envie uma mensagem
                </h3>
                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                  <div>
                    <label htmlFor="name" className="mb-1 block text-sm font-medium text-gray-300">Seu Nome</label>
                    <input
                      type="text"
                      id="name"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-white placeholder-gray-500 focus:border-brand-gold focus:outline-none focus:ring-1 focus:ring-brand-gold"
                      placeholder="Como podemos te chamar?"
                    />
                  </div>
                  <div>
                    <label htmlFor="subject" className="mb-1 block text-sm font-medium text-gray-300">Assunto</label>
                    <select
                      id="subject"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      className="w-full rounded-lg border border-white/10 bg-brand-black px-4 py-3 text-white focus:border-brand-gold focus:outline-none focus:ring-1 focus:ring-brand-gold"
                    >
                      <option value="Pedido" className="bg-brand-black text-white">Fazer um Pedido</option>
                      <option value="Orçamento" className="bg-brand-black text-white">Orçamento para Eventos</option>
                      <option value="Dúvida" className="bg-brand-black text-white">Dúvida</option>
                      <option value="Elogio" className="bg-brand-black text-white">Elogio / Sugestão</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="message" className="mb-1 block text-sm font-medium text-gray-300">Mensagem</label>
                    <textarea
                      id="message"
                      required
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-white placeholder-gray-500 focus:border-brand-gold focus:outline-none focus:ring-1 focus:ring-brand-gold"
                      placeholder="Escreva sua mensagem aqui..."
                    />
                  </div>
                  
                  {/* BOTÃO AJUSTADO: py-3 alterado para py-2, min-h-[52px] para min-h-[44px] e px-6 para px-8 */}
                  <button
                    type="submit"
                    className="bg-gold-gradient mt-2 inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full px-8 py-2 text-base font-bold text-brand-black shadow-lg shadow-brand-gold/20 transition-all hover:scale-[1.02] hover:brightness-110 active:scale-95"
                  >
                    Enviar pelo WhatsApp
                  </button>
                </form>
              </div>
            </Reveal>

            {/* Mapa */}
            <Reveal delay={150}>
              <div className="relative h-64 overflow-hidden rounded-2xl border border-brand-gold/20 shadow-lg shadow-black/40">
                <iframe
                  src={`https://maps.google.com/maps?q=${encodeURIComponent(siteConfig.address)}&t=&z=15&ie=UTF8&iwloc=&output=embed`}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Mapa da Localização"
                  className="absolute inset-0 grayscale-[0.5] contrast-[1.1] invert-[0.9] hue-rotate-180"
                />
              </div>
            </Reveal>
          </div>

          {/* Coluna Direita */}
          <div className="flex flex-col gap-6">
            
            <Reveal delay={200}>
              <div className="rounded-2xl border border-brand-gold/30 bg-white/5 p-6 text-center">
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-brand-gold/10 text-brand-gold">
                  <MapPin className="h-8 w-8" strokeWidth={1.5} />
                </div>
                <h3 className="text-xl font-semibold text-white">Venha nos visitar</h3>
                <p className="mt-2 text-sm text-gray-300">{siteConfig.address}</p>
                <a
                  href={getMapsLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-brand-gold-light hover:text-white"
                >
                  <Navigation className="h-4 w-4" /> Traçar rota
                </a>
              </div>
            </Reveal>

            <Reveal delay={250}>
              <div className="flex items-start gap-4 rounded-2xl border border-white/5 bg-brand-black/40 p-6">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand-gold/10 text-brand-gold">
                  <Clock className="h-6 w-6" strokeWidth={1.6} />
                </div>
                <div className="w-full">
                  <h3 className="text-lg font-semibold text-white">Horário de Atendimento</h3>
                  <ul className="mt-2 space-y-1 text-sm">
                    {displayHours.map((h) => (
                      <li key={h.day} className="flex justify-between gap-4">
                        <span className="text-brand-gray">{h.day}</span>
                        <span className="font-medium text-white/90">{h.time}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>

            <Reveal delay={300}>
              <div className="flex items-start gap-4 rounded-2xl border border-white/5 bg-brand-black/40 p-6">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand-gold/10 text-brand-gold">
                  <Phone className="h-6 w-6" strokeWidth={1.6} />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white">Faça seu Pedido</h3>
                  <a
                    href={siteConfig.phoneHref}
                    className="mt-1 block text-lg font-medium text-brand-gold-light transition-colors hover:text-white"
                  >
                    {siteConfig.phoneDisplay}
                  </a>
                </div>
              </div>
            </Reveal>

            <Reveal delay={350}>
              <div className="grid grid-cols-2 gap-4">
                <div className="rounded-2xl border border-white/5 bg-brand-black/40 p-4 text-center">
                  <CreditCard className="mx-auto h-6 w-6 text-brand-gold" />
                  <p className="mt-2 text-sm font-medium text-white">Pagamento</p>
                  <p className="mt-1 text-xs text-gray-400">Cartões, Pix e Dinheiro</p>
                </div>
                <div className="rounded-2xl border border-white/5 bg-brand-black/40 p-4 text-center">
                  <Car className="mx-auto h-6 w-6 text-brand-gold" />
                  <p className="mt-2 text-sm font-medium text-white">Estacionamento</p>
                  <p className="mt-1 text-xs text-gray-400">Próprio e gratuito</p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={400}>
              <div className="flex items-center justify-center gap-3 rounded-2xl bg-brand-gold/10 p-4">
                <Heart className="h-5 w-5 text-brand-gold" />
                <p className="text-sm font-medium text-brand-gold-light">Qualidade que você confia. Sempre!</p>
              </div>
            </Reveal>

          </div>
        </div>
      </div>
    </section>
  );
}