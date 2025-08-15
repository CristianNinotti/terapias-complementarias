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

      <DialogContent className="sm:max-w-lg">
        {data && (
          <>

            <DialogHeader>
              <DialogTitle className="flex items-center gap-2 text-emerald-900">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-emerald-50 ring-1 ring-emerald-200">
                  <data.Icon size={18} className="text-emerald-600" />
                </span>
                {data.title}
              </DialogTitle>
              <DialogDescription className="text-neutral-600">
                {data.alt}
              </DialogDescription>
            </DialogHeader>

            <ul className="mt-3 list-disc pl-5 text-sm text-neutral-700 space-y-1">
              {data.detalle.map((li, idx) => (
                <li key={idx}>{li}</li>
              ))}
            </ul>

            <div className="mt-5 flex items-center justify-between">
              <a
                href="https://wa.me/543415155611"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-emerald-700 hover:opacity-80 transition-opacity"
              >
                Reservar por WhatsApp
              </a>
              <button
                onClick={() => onOpenChange(false)}
                className="rounded-md border border-black/10 px-3 py-1.5 text-sm hover:bg-black/5 transition"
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
