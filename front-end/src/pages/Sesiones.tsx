import { useState } from "react";
import Header from "@/components/site/Header";
import Footer from "@/components/site/Footer";
import SEO from "@/components/SEO";
import SesionesCard from "@/components/SesionesCard";
import SesionesModal from "@/components/SesionesModal";
import { sesionesData, type Sesion } from "@/lib/sesiones";

const Sesiones = () => {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<Sesion | null>(null);

  const abrir = (s: Sesion) => {
    setActive(s);
    setOpen(true);
  };

  return (
    <div
      className="min-h-dvh flex flex-col bg-background bg-cover bg-center"
      style={{ backgroundImage: "url('/img/FondoBody2.png')", backgroundPosition: "center 80%" }}
    >
      <SEO title="Sesiones | Terapias alternativas" description="Explorá nuestras sesiones: Reiki, Sonoterapia y Flores de Bach." canonicalPath="/sesiones" />
      <Header />

      <main className="container mx-auto flex-1 py-12 md:py-16 min-h-[calc(100dvh-var(--header-h)-var(--footer-h))]">
        <h1 className="relative text-3xl md:text-4xl font-semibold tracking-tight text-emerald-800 mb-8 pb-2 
                       after:absolute after:bottom-0 after:left-0 after:h-[3px] after:w-[60px] after:bg-emerald-300 after:rounded-full">
          Sesiones
        </h1>

        <div className="grid gap-6 md:grid-cols-3">
          {sesionesData.map((s) => (
            <SesionesCard key={s.title} data={s} onOpen={abrir} />
          ))}
        </div>

        <SesionesModal open={open} onOpenChange={setOpen} data={active} />
      </main>

      <Footer />
    </div>
  );
};

export default Sesiones;
