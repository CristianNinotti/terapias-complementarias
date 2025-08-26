import { useState } from "react";
import Header from "@/components/site/Header";
import Footer from "@/components/site/Footer";
import SEO from "@/components/SEO";
import SesionesCard from "@/components/SesionesCard";
import SesionesModal from "@/components/SesionesModal";
import { sesionesData, type Sesion } from "@/lib/sesiones";
import BackgroundLayout from "@/components/BackgroundLayout";  // 👈 OK

const Sesiones = () => {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<Sesion | null>(null);

  const abrir = (s: Sesion) => {
    setActive(s);
    setOpen(true);
  };

  return (
    <BackgroundLayout>
      <SEO
        title="Sesiones | Terapias complementarias"
        description="Explorá nuestras sesiones: Reiki, Sonoterapia y Flores de Bach."
        canonicalPath="/sesiones"
      />
      <Header />

      {/* ⬅️ AUMENTO de padding por resolución grande para que respire */}
      {/* ⬅️ La clase container ya respeta tus container.screens (tope de ancho por 2xl/3xl/4xl) */}
      <main className="container mx-auto flex-1 py-12 md:py-16 2xl:py-20 3xl:py-24 4xl:py-28 min-h-[calc(100dvh-var(--header-h)-var(--footer-h))]">
        {/* ⬅️ Escalado tipográfico por FHD/2K/4K */}
        <h1
          className="relative text-3xl md:text-4xl 2xl:text-5xl 3xl:text-6xl 4xl:text-7xl
                     font-semibold tracking-tight text-emerald-800 mb-8 pb-2 
                     after:absolute after:bottom-0 after:left-0 after:h-[3px] after:w-[60px] after:bg-emerald-300 after:rounded-full"
        >
          Sesiones
        </h1>

        {/* ⬅️ GRID más densa a mayor resolución + gaps más amplios */}
        <div className="grid gap-6 md:grid-cols-3 2xl:grid-cols-4 3xl:grid-cols-5 4xl:grid-cols-6 2xl:gap-8 3xl:gap-10">
          {sesionesData.map((s) => (
            <SesionesCard key={s.title} data={s} onOpen={abrir} />
          ))}
        </div>

        {/* ⬅️ El modal no necesita cambios para layout, hereda tipografías globales si las hubiere */}
        <SesionesModal open={open} onOpenChange={setOpen} data={active} />
      </main>

      <Footer />
    </BackgroundLayout>
  );
};

export default Sesiones;
