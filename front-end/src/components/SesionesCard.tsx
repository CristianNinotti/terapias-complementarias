import type { Sesion } from "@/lib/sesiones";

type Props = {
  data: Sesion;
  onOpen: (s: Sesion) => void;
};

export default function SessionCard({ data, onOpen }: Props) {
  const { title, desc, alt, Icon } = data;

  return (

    <article
      role="button"
      tabIndex={0}
      aria-label={alt}
      onClick={() => onOpen(data)}
      onKeyDown={(e) =>
        (e.key === "Enter" || e.key === " ") && onOpen(data)
      }
      className="group relative cursor-pointer rounded-2xl border border-black/10 bg-white/80 backdrop-blur-sm p-6 shadow-sm transition-all duration-500 hover:-translate-y-1 hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-emerald-300 3xl:min-w-[480px] 3xl:min-h-[360px] 3xl:p-10 "
    >

      {/* Halo sutil */}
      <div className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-br from-emerald-100/30 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

      {/* Icono + glow */}
      <div className="relative mb-3">
        <div className="absolute -inset-3 -z-10 rounded-full bg-gradient-to-tr from-emerald-200/40 to-cyan-200/20 blur-xl opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
        <div className="h-10 w-10 fhd:h-20 fhd:w-20 3xl:h-20 3xl:w-20 rounded-full bg-emerald-50 ring-1 ring-emerald-200 flex items-center justify-center transition-transform duration-500 group-hover:scale-105">
          <Icon className="text-emerald-600 fhd:h-8 fhd:w-8 3xl:h-12 3xl:w-12"  size={20} />
        </div>
      </div>

      <h2 className="font-semibold fhd:text-4xl fhd:py-2 tracking-tight text-emerald-800 3xl:text-4xl 3xl:p-3">{title}</h2>
      <p className="mt-1 text-sm fhd:text-2xl text-neutral-600 3xl:text-3xl">{desc}</p>

      {/* CTA sutil */}
      <div className="mt-4 text-sm text-emerald-700">
        <span className="relative inline-block after:absolute after:bottom-[-2px] after:left-1/2 after:translate-x-[-50%] after:h-[1px] after:w-0 after:bg-current after:transition-all after:duration-500 group-hover:after:w-[60%] fhd:text-2xl 3xl:text-4xl">
          Ver más
        </span>
      </div>

    </article>
  );
}
