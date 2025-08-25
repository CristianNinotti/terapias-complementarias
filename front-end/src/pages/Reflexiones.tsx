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

const reflexionesData = [
  { text: "Tu poder no hace ruido, pero transforma todo.", tag: "Presencia" },
  { text: "Sanar no es volver a ser quien eras, es abrazar quien sos hoy.", tag: "Sanación" },
  { text: "Volver a mí es aprender a escuchar el silencio de adentro.", tag: "Escucha" },
  { text: "No necesitás parecerte a nadie para ser la más poderosa de tu lugar.", tag: "Autenticidad" },
  { text: "Respirá. Lo que no se suelta, pesa.", tag: "Respiración" },
  { text: "El descanso también es un acto de amor propio.", tag: "Descanso" },
] as const;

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
  const [active, setActive] = useState<(typeof reflexionesData)[number] | null>(null);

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

      <main className="container mx-auto flex-1 py-12 md:py-16 min-h-[calc(100dvh-var(--header-h)-var(--footer-h))]">
        <h1 className="relative text-3xl md:text-4xl font-semibold tracking-tight text-emerald-800 mb-8 pb-2
                       after:absolute after:bottom-0 after:left-0 after:h-[3px] after:w-[60px] after:bg-emerald-300 after:rounded-full">
          Reflexiones
        </h1>

        {/* Grid animado */}
        <motion.div
          className="grid gap-6 md:grid-cols-2"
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
                className="group relative cursor-pointer rounded-2xl border border-black/10 bg-white/80 backdrop-blur-sm p-6 shadow-sm
                   transition-[box-shadow,transform] duration-500 hover:-translate-y-1 hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-emerald-300"
                onClick={() => abrir(item)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && abrir(item)}
              >
                {/* Halo sutil */}
                <div className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-br from-emerald-100/25 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

                {/* Comillas decorativas */}
                <div className="absolute -top-3 -left-1 text-emerald-300/60 text-5xl select-none">“</div>

                {/* Texto */}
                <p className="relative z-[1] text-[15px] leading-relaxed text-neutral-800">
                  {item.text}
                </p>

                {/* Etiqueta + iconito */}
                <div className="mt-4 inline-flex items-center gap-2 text-xs text-emerald-800/90">
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-1 ring-1 ring-emerald-200">
                    <TagIcon size={14} className="text-emerald-700" />
                    {item.tag}
                  </span>
                  <span className="relative inline-block text-emerald-700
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
              className="relative max-w-xl w-full rounded-2xl border border-black/10 bg-white/90 backdrop-blur p-6 shadow-2xl"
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

              <div className="text-emerald-900/90 text-sm font-medium mb-2">{active.tag}</div>
              <p className="text-neutral-800 text-lg leading-relaxed">
                {active.text}
              </p>

              {/* Línea zen y CTA suave */}
              <div className="mt-6 flex items-center justify-between">
                <span className="relative inline-block text-emerald-800 after:absolute after:bottom-[-2px] after:left-0 after:h-[2px] after:w-[60px] after:bg-emerald-300 after:rounded-full">
                  Reflexión
                </span>
                <button
                  onClick={() => {
                    navigator.clipboard?.writeText(active.text).catch(() => { });
                  }}
                  className="text-sm text-emerald-700 hover:opacity-80 transition"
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
