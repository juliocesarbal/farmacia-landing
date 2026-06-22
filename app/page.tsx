import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Hospital from "@/components/Hospital";
import Servicios from "@/components/Servicios";
import Equipo from "@/components/Equipo";
import Sistema from "@/components/Sistema";
import Academico from "@/components/Academico";
import Soporte from "@/components/Soporte";
import Contacto from "@/components/Contacto";
import Footer from "@/components/Footer";
import ChatWidget from "@/components/ChatWidget";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <Hero />
        <Hospital />
        <Servicios />
        <Equipo />
        <Sistema />
        <Academico />
        <Soporte />
        <Contacto />
      </main>
      <Footer />
      <ChatWidget />
    </>
  );
}
