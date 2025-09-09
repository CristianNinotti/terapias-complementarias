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

      {/* Alineado con Reflexiones */}
      <main className="container mx-auto flex-1 py-12 md:py-16 2xl:py-20 2xl:w-full 2xl:max-w-none 2xl:px-28 3xl:px-28 3xl:py-20">
        <h1 className="relative text-3xl md:text-4xl 2xl:text-5xl 3xl:text-5xl font-semibold tracking-tight text-emerald-800 mb-8 2xl:mb-10 3xl:mb-10 pb-2
                       after:absolute after:bottom-0 after:left-0 after:h-[3px] after:w-[60px] after:bg-emerald-300 after:rounded-full">
          Sesiones
        </h1>

        {/* Grid coherente con Reflexiones */}
        <div className="grid gap-6 2xl:gap-8 md:grid-cols-2 2xl:grid-cols-3 items-stretch">
          {sesionesData.map((s) => (
            <SesionesCard key={s.title} data={s} onOpen={abrir} />
          ))}
        </div>

        <SesionesModal open={open} onOpenChange={setOpen} data={active} />
      </main>

      <Footer />
    </BackgroundLayout>
  );
};

export default Sesiones;
