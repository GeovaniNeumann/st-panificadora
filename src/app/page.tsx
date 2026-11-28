import Header from "@/components/Header";
import Background from "@/components/Background"; // <-- ADICIONE ESTE IMPORT
import Hero from "@/components/Hero";
import About from "@/components/About";
import Differentials from "@/components/Differentials";
import Products from "@/components/Products";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

export default function Home() {
  return (
    <>
      <Background /> {/* <-- ADICIONE AQUI, FORA DO MAIN, NO TOPO */}
      
      <Header />
      <main>
        <Hero />
        <Differentials />
        <About />
        <Products />
        <Contact />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}