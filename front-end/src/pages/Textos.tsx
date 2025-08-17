import { useState } from "react";
import Header from "@/components/site/Header";
import Footer from "@/components/site/Footer";
import SEO from "@/components/SEO";
import { Card } from "@/components/ui/card";
import { X, Maximize2 } from "lucide-react";
import BackgroundLayout from "@/components/BackgroundLayout";

const textosData = [
  { src: "/img/Frase1.jpeg", alt: "Tu poder no hace ruido pero transforma todo" },
  { src: "/img/Frase2.jpeg", alt: "Sanar no es volver a ser quien eras" },
  { src: "/img/Frase3.jpeg", alt: "Volver a mí desde adentro" },
  { src: "/img/Frase4.jpeg", alt: "No necesitas parecerte a nadie para ser la más poderosa de tu lugar" },
  { src: "/img/Frase5.jpeg", alt: "Respirar para soltar 3" },
  { src: "/img/Frase6.jpeg", alt: "Descanso y energía 4" },
];

const Textos = () => {
  const [hovered, setHovered] = useState<{ src: string; alt: string } | null>(null);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") setHovered(null);
  };

  return (
    <BackgroundLayout>
      <SEO
        title="Textos | Terapias alternativas"
        description="Lecturas breves sobre bienestar, respiración consciente y descanso."
        canonicalPath="/textos"
      />
      <Header />

      <main
        className="container mx-auto flex-1 py-12 md:py-16 min-h-[calc(100dvh-var(--header-h)-var(--footer-h))]"
        onKeyDown={handleKeyDown}
        tabIndex={-1}
      >
        <h1
          className="relative text-3xl md:text-4xl font-semibold tracking-tight text-emerald-800 mb-8 pb-2
                     after:absolute after:bottom-0 after:left-0 after:h-[3px] after:w-[60px] after:bg-emerald-300 after:rounded-full"
        >
          Frases Sanadoras
        </h1>

        <div className="grid gap-6 md:grid-cols-2">
          {textosData.map((item, i) => (
            <Card
              key={i}
              className="relative group overflow-hidden p-0 hover:shadow-md transition cursor-pointer"
              onClick={() => setHovered(item)}
            >
              <img
                src={item.src}
                alt={item.alt}
                className="block w-full aspect-[16/9] object-cover transition duration-300 group-hover:brightness-110 group-hover:scale-[1.02]"
                loading="lazy"
              />
              <div className="pointer-events-none absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition duration-300">
                <div className="rounded-md bg-black/55 backdrop-blur px-2 py-1 flex items-center gap-1">
                  <Maximize2 size={16} className="text-white" />
                  <span className="text-xs text-white">Ver</span>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </main>

      <Footer />

      {hovered && (
        <div
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setHovered(null)}
          role="dialog"
          aria-modal="true"
        >
          <button
            aria-label="Cerrar imagen"
            onClick={() => setHovered(null)}
            className="absolute top-4 right-4 text-white bg-black/60 rounded-full p-2 hover:bg-black/80 transition"
          >
            <X size={24} />
          </button>

          <img
            src={hovered.src}
            alt={hovered.alt}
            className="max-w-[90vw] max-h-[85vh] object-contain rounded-lg shadow-xl"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </BackgroundLayout>
  );
};

export default Textos;
