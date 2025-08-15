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
      className="group relative cursor-pointer rounded-2xl border border-black/10 bg-white/80 backdrop-blur-sm p-6 shadow-sm transition-all duration-500 hover:-translate-y-1 hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-emerald-300"
    >

      {/* Halo sutil */}
      <div className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-br from-emerald-100/30 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

      {/* Icono + glow */}
      <div className="relative mb-3">
        <div className="absolute -inset-3 -z-10 rounded-full bg-gradient-to-tr from-emerald-200/40 to-cyan-200/20 blur-xl opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
        <div className="h-10 w-10 rounded-full bg-emerald-50 ring-1 ring-emerald-200 flex items-center justify-center transition-transform duration-500 group-hover:scale-105">
          <Icon className="text-emerald-600" size={20} />
        </div>
      </div>

      <h2 className="font-semibold tracking-tight text-emerald-800">{title}</h2>
      <p className="mt-1 text-sm text-neutral-600">{desc}</p>

      {/* CTA sutil */}
      <div className="mt-4 text-sm text-emerald-700">
        <span className="relative inline-block after:absolute after:bottom-[-2px] after:left-1/2 after:translate-x-[-50%] after:h-[1px] after:w-0 after:bg-current after:transition-all after:duration-500 group-hover:after:w-[60%]">
          Ver más
        </span>
      </div>

    </article>
  );
}
