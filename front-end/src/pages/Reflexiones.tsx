import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Header from "@/components/site/Header";
import Footer from "@/components/site/Footer";
import SEO from "@/components/SEO";
import { X } from "lucide-react";
import BackgroundLayout from "@/components/BackgroundLayout";
import type { Variants } from "framer-motion";
import type { LucideIcon } from "lucide-react";
import { Ear, Wind, HeartHandshake, Eye, Sparkles, BedDouble } from "lucide-react";
import { reflexionesData, type Reflexion } from "@/lib/reflexiones";

const cardVariants: Variants = {

  hidden: { opacity: 0, y: 16 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: 0.06 * i,
      duration: 0.5,
      ease: [0.22, 1, 0.36, 1], // <- easeOut en bezier
    },
  }),
};

const tagIconMap: Record<string, LucideIcon> = {
  Presencia: Eye,
  Sanación: HeartHandshake,
  Escucha: Ear,
  Autenticidad: Sparkles,
  Respiración: Wind,
  Descanso: BedDouble,
};

const gridVariants: Variants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.12, delayChildren: 0.05 },
  },
};

const cardInView: Variants = {
  hidden: { opacity: 0, y: 24, scale: 0.98 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] }, // lento y suave
  },
};

export default function Reflexiones() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<Reflexion | null>(null);

  const abrir = (item: (typeof reflexionesData)[number]) => {
    setActive(item);
    setOpen(true);
  };

  const cerrar = () => {
    setOpen(false);
    setActive(null);
  };

  return (

    <BackgroundLayout>

      <SEO
        title="Reflexiones | Terapias complementarias"
        description="Frases y pensamientos para habitar la calma y la presencia."
        canonicalPath="/reflexiones"
      />
      <Header />

      <main className="container mx-auto flex-1 py-12 md:py-16 2xl:py-20 2xl:w-full 2xl:max-w-none 2xl:px-28">
        <h1 className="relative text-3xl md:text-4xl 2xl:text-5xl font-semibold tracking-tight text-emerald-800 mb-8 2xl:mb-10 pb-2
                       after:absolute after:bottom-0 after:left-0 after:h-[3px] after:w-[60px] after:bg-emerald-300 after:rounded-full">
          Reflexiones
        </h1>

        {/* Grid animado */}
        <motion.div
          className="grid gap-6 2xl:gap-8 md:grid-cols-2 2xl:grid-cols-3 items-stretch"
          variants={gridVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
        >

          {reflexionesData.map((item) => {
            const TagIcon = tagIconMap[item.tag] ?? Sparkles;
            return (
              <motion.article
                key={item.text}
                variants={cardInView}
                className="group relative cursor-pointer rounded-2xl border border-black/10 bg-white/80 backdrop-blur-sm p-6 2xl:p-7 shadow-sm
                          transition-[box-shadow,transform] duration-500 hover:-translate-y-1 hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-emerald-300
                          min-h-[160px] 2xl:min-h-[200px] h-full flex flex-col justify-between"
                onClick={() => abrir(item)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && abrir(item)}
              >
                {/* Halo sutil */}
                <div className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-br from-emerald-100/25 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

                {/* Comillas decorativas */}
                <div className="absolute -top-3 2xl:-top-4 -left-1 text-emerald-300/60 text-5xl 2xl:text-6xl select-none">“</div>

                {/* Texto */}
                <p className="relative z-[1] text-[15px] 2xl:text-xl leading-relaxed text-neutral-800 line-clamp-3 2xl:line-clamp-4 text-justify">
                  {item.text}
                </p>

                {/* Etiqueta + iconito */}
                <div className="mt-4 inline-flex items-center gap-2 text-xs 2xl:text-base text-emerald-800/90">
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-1 2xl:px-2.5 2xl:py-1.5 ring-1 ring-emerald-200">
                    <TagIcon size={14} className="text-emerald-700 2xl:h-4 2xl:w-4" />
                    {item.tag}
                  </span>
                  <span className="relative 2xl:text-lg inline-block text-emerald-700
                            after:absolute after:bottom-[-2px] after:left-1/2 after:translate-x-[-50%] after:h-[1px] after:w-0 after:bg-current
                            after:transition-all after:duration-500 group-hover:after:w-[60%]">
                    Leer
                  </span>
                </div>

                {/* “Respiración” al hover (sutil) */}
                <motion.div
                  aria-hidden
                  className="absolute inset-0 rounded-2xl"
                  initial={false}
                  whileHover={{ scale: 1.01 }}
                  transition={{ type: "spring", stiffness: 120, damping: 18 }}
                />
              </motion.article>
            );
          })}
        </motion.div>

      </main>

      <Footer />

      {/* Modal con Motion */}
      <AnimatePresence>
        {open && active && (
          <motion.div
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={cerrar}
            role="dialog"
            aria-modal="true"
          >
            <motion.div
              className="relative max-w-xl 2xl:max-w-3xl w-full max-h-[80vh] 2xl:max-h-[100vh] overflow-y-auto rounded-2xl border border-black/10 bg-white/90 backdrop-blur p-6 2xl:px-10 shadow-2xl pr-4 nice-scroll"
              initial={{ y: 24, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 24, opacity: 0 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                aria-label="Cerrar"
                onClick={cerrar}
                className="absolute top-3 right-3 text-emerald-900/80 hover:opacity-75 transition rounded-full p-1"
              >
                <X size={20} />
              </button>

              <div className="text-emerald-900/90 text-sm 2xl:text-lg font-medium mb-2">{active.tag}</div>
              <p className="text-neutral-800 text-lg 2xl:text-[1.5rem] leading-relaxed text-justify pr-2">
                {active.text}
              </p>

              {/* Línea zen y CTA suave */}
              <div className="mt-6 flex items-center justify-between">
                <span className="relative 2xl:text-lg inline-block text-emerald-800 after:absolute after:bottom-[-2px] after:left-0 after:h-[2px] after:w-[60px] after:bg-emerald-300 after:rounded-full">
                  Reflexión
                </span>
                <button
                  onClick={() => {
                    navigator.clipboard?.writeText(active.text).catch(() => { });
                  }}
                  className="text-sm 2xl:text-lg text-emerald-700 hover:opacity-80 transition"
                >
                  Copiar
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      
    </BackgroundLayout>
  );
}
