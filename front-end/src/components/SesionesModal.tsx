import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import type { Sesion } from "@/lib/sesiones";

type Props = {
  open: boolean;
  onOpenChange: (v: boolean) => void;
  data: Sesion | null;
};

export default function SessionModal({ open, onOpenChange, data }: Props) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      {/* 
        - Base: ancho confortable
        - fhd/3xl/4xl: ampliamos max-width para 2K/4K
        - max-h y overflow: scroll interno si hay mucho texto
        - padding escala en resoluciones altas
      */}
      <DialogContent
        className="
          sm:max-w-xl
          max-w-[92vw]
          fhd:max-w-[70vw]
          3xl:max-w-[56vw]
          4xl:max-w-[44vw]
          max-h-[86vh]
          overflow-y-auto
          p-6
          fhd:p-8
          3xl:p-10
          rounded-2xl
        "
      >
        {data && (
          <>
            <DialogHeader>
              <DialogTitle
                className="
                  flex items-center gap-2
                  text-emerald-900
                  text-xl
                  md:text-2xl
                  fhd:text-3xl
                  3xl:text-4xl
                "
              >
                <span
                  className="
                    inline-flex items-center justify-center
                    h-9 w-9
                    fhd:h-12 fhd:w-12
                    3xl:h-14 3xl:w-14
                    rounded-full bg-emerald-50 ring-1 ring-emerald-200
                  "
                >
                  <data.Icon
                    className="text-emerald-600 h-5 w-5 fhd:h-7 fhd:w-7 3xl:h-8 3xl:w-8"
                  />
                </span>
                {data.title}
              </DialogTitle>

              <DialogDescription
                className="
                  text-neutral-600
                  mt-1
                  text-sm
                  md:text-base
                  fhd:text-xl
                  3xl:text-2xl
                "
              >
                {data.alt}
              </DialogDescription>
            </DialogHeader>

            <ul
              className="
                mt-4
                list-disc pl-5
                text-sm md:text-base
                fhd:text-xl
                3xl:text-2xl
                text-neutral-700
                space-y-2
                fhd:space-y-3
                3xl:space-y-4
              "
            >
              {data.detalle.map((li, idx) => (
                <li key={idx}>{li}</li>
              ))}
            </ul>

            <div
              className="
                mt-6
                flex items-center justify-between
                gap-4
              "
            >
              <a
                href="https://wa.me/543416950445"
                target="_blank"
                rel="noopener noreferrer"
                className="
                  text-sm md:text-base
                  fhd:text-xl
                  3xl:text-2xl
                  text-emerald-700 hover:opacity-80 transition-opacity
                "
              >
                Reservar por WhatsApp
              </a>

              <button
                onClick={() => onOpenChange(false)}
                className="
                  rounded-md border border-black/10
                  px-3 py-1.5
                  text-sm md:text-base
                  fhd:text-xl
                  3xl:text-2xl
                  hover:bg-black/5 transition
                "
              >
                Cerrar
              </button>
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
