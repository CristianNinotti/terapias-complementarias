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
      className="group relative cursor-pointer rounded-2xl border border-black/10 bg-white/80 backdrop-blur-sm 
                 p-4 shadow-sm transition-all duration-500 hover:-translate-y-1 hover:shadow-xl 
                 focus:outline-none focus:ring-2 focus:ring-emerald-300
                 xl:min-w-[360px] xl:min-h-[180px]
                 2xl:min-w-[380px] 2xl:min-h-[240px] 2xl:p-6
                 3xl:min-w-[480px] 3xl:min-h-[320px] 3xl:p-10"
    >
      {/* Halo sutil */}
      <div className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-br from-emerald-100/30 to-transparent 
                      opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

      {/* Icono + glow */}
      <div className="relative mb-2">
        <div className="absolute -inset-3 -z-10 rounded-full bg-gradient-to-tr from-emerald-200/40 to-cyan-200/20 
                        blur-xl opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
        <div className="h-8 w-8 xl:h-10 xl:w-10 2xl:h-14 2xl:w-14 3xl:h-20 3xl:w-20
                        rounded-full bg-emerald-50 ring-1 ring-emerald-200 
                        flex items-center justify-center transition-transform duration-500 group-hover:scale-105">
          <Icon className="text-emerald-600 xl:h-5 xl:w-5 2xl:h-6 2xl:w-6 3xl:h-12 3xl:w-12" size={20} />
        </div>
      </div>

      <h2 className="font-semibold tracking-tight text-emerald-800 
                     text-base md:text-lg xl:text-lg 2xl:text-2xl 3xl:text-4xl 
                     xl:py-1 2xl:py-1 3xl:p-3">
        {title}
      </h2>

      <p className="mt-1 text-sm xl:text-base 2xl:text-lg 3xl:text-2xl text-neutral-600">
        {desc}
      </p>

      {/* CTA */}
      <div className="mt-3 text-sm text-emerald-700 xl:text-base 2xl:text-lg 3xl:text-2xl">
        <span className="relative inline-block after:absolute after:bottom-[-2px] after:left-1/2 
                         after:translate-x-[-50%] after:h-[1px] after:w-0 after:bg-current 
                         after:transition-all after:duration-500 group-hover:after:w-[60%]">
          Ver más
        </span>
      </div>
    </article>
  );
}
