import Header from "@/components/site/Header";
import Footer from "@/components/site/Footer";
import SEO from "@/components/SEO";
import { Button } from "@/components/ui/button";
import { FaInstagram, FaWhatsapp } from "react-icons/fa";
import { useState } from "react";
import { Loader2, CheckCircle2, XCircle } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import BackgroundLayout from "@/components/BackgroundLayout";

const Contacto = () => {
  // Estados
  const [sending, setSending] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState(false); // Modal de error (testear cuando la API esté caída)

  // Handler que me mantiene en la página y no me envía a FormSubmit
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSending(true);
    const form = e.currentTarget;
    const data = new FormData(form);

    // Seteado el ReplyTo
    const userEmail = data.get("Email"); // 
    if (userEmail) data.set("_replyto", String(userEmail));

    try {
      const res = await fetch("https://formsubmit.co/sesiones.complementarias@gmail.com", {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" }, // mejor manejo de errores
      });

      if (!res.ok) {
        // El servidor respondió 4xx/5xx
        throw new Error(`FormSubmit respondió ${res.status}`);
      }

      setSuccess(true);
      form.reset();
    } catch (err) {
      console.error(err);
      setError(true); // Mostramos el modal de error
    } finally {
      setSending(false);
    }
  };

  return (
    <BackgroundLayout>
      <div>
        <SEO
          title="Contacto | Terapias complementarias"
          description="Reservá tu sesión o escribinos por consultas. Estamos para ayudarte."
          canonicalPath="/contacto"
        />
        <Header />

        {/* ⬅️ Escalado de espacios por resolución grande */}
        <main className="container mx-auto flex-1 py-12 md:py-16 2xl:py-20 3xl:py-24 4xl:py-28">
          {/* ⬅️ max-w progresivo para FHD/2K/4K sin romper lectura */}
          <div className="mx-auto w-full max-w-2xl md:max-w-3xl 2xl:max-w-4xl 3xl:max-w-5xl 4xl:max-w-6xl px-4">
            {/* ⬅️ Tipografía escala por breakpoints grandes */}
            <h1
              className="relative text-3xl md:text-4xl 2xl:text-5xl 3xl:text-6xl 4xl:text-7xl
                         font-semibold tracking-tight text-emerald-800 mb-8 pb-2
                         after:absolute after:bottom-0 after:left-0 after:h-[3px] after:w-[60px] after:bg-emerald-300 after:rounded-full"
            >
              Contacto
            </h1>

            <p className="relative text-xl md:text-2xl 2xl:text-3xl 3xl:text-4xl 4xl:text-5xl font-semibold tracking-tight text-emerald-900 mb-8 pb-2">
              Coordiná tu sesión o escribime tus dudas.
            </p>

            <div className="flex flex-wrap gap-3 justify-center md:justify-start">
              <Button
                asChild
                // ⬅️ Botones con toques de tamaño en pantallas grandes
                className="bg-emerald-700 hover:bg-emerald-600 text-white text-base 2xl:text-lg 3xl:text-xl"
              >
                <a
                  href="https://www.instagram.com/terapiascomplementarias.ok"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2"
                >
                  <FaInstagram size={18} /> Instagram
                </a>
              </Button>

              <Button
                asChild
                className="bg-emerald-700 hover:bg-emerald-600 text-white text-base 2xl:text-lg 3xl:text-xl"
              >
                <a
                  href="https://wa.me/543416950445"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2"
                >
                  <FaWhatsapp size={18} /> WhatsApp
                </a>
              </Button>
            </div>

            {/* Formulario de contacto */}
            <section id="email-form" className="mt-8">
              <h2 className="relative text-2xl md:text-3xl 2xl:text-4xl 3xl:text-5xl font-semibold tracking-tight text-emerald-900 mb-8 pb-2">
                Escribime
              </h2>

              {/* ⬅️ Padding escala en pantallas grandes */}
              <div className="bg-background/70 backdrop-blur-sm rounded-xl p-4 md:p-6 2xl:p-8 3xl:p-10 shadow-lg">
                <form onSubmit={handleSubmit} className="grid gap-3 2xl:gap-4 3xl:gap-5">
                  <input type="hidden" name="_captcha" value="false" />
                  <input type="hidden" name="_subject" value="Nuevo contacto desde Volver a mí" />
                  <input type="hidden" name="_template" value="table" />
                  <input type="text" name="_honey" className="hidden" tabIndex={-1} autoComplete="off" />

                  {/* ⬅️ Inputs con tamaño de fuente y altura más cómodos en 2K/4K */}
                  <input
                    className="border rounded p-3 2xl:p-4 3xl:p-5 bg-background text-base 2xl:text-lg 3xl:text-xl"
                    type="text"
                    name="Nombre"
                    placeholder="Nombre"
                    required
                  />
                  <input
                    className="border rounded p-3 2xl:p-4 3xl:p-5 bg-background text-base 2xl:text-lg 3xl:text-xl"
                    type="text"
                    name="Apellido"
                    placeholder="Apellido"
                    required
                  />
                  <input
                    className="border rounded p-3 2xl:p-4 3xl:p-5 bg-background text-base 2xl:text-lg 3xl:text-xl"
                    type="email"
                    name="Email"
                    placeholder="Email"
                    required
                  />
                  <input
                    className="border rounded p-3 2xl:p-4 3xl:p-5 bg-background text-base 2xl:text-lg 3xl:text-xl"
                    type="tel"
                    name="Teléfono"
                    placeholder="Número de contacto"
                    pattern="[0-9+ ]+"
                    required
                  />
                  <textarea
                    className="border rounded p-3 2xl:p-4 3xl:p-5 bg-background min-h-[120px] 2xl:min-h-[160px] 3xl:min-h-[200px] text-base 2xl:text-lg 3xl:text-xl"
                    name="Mensaje"
                    placeholder="Mensaje"
                    required
                  />

                  {/* Botón con spinner */}
                  <Button
                    type="submit"
                    className="w-full bg-emerald-700 hover:bg-emerald-600 text-white h-11 2xl:h-12 3xl:h-14 text-base 2xl:text-lg 3xl:text-xl"
                    disabled={sending}
                  >
                    {sending ? (
                      <span className="flex items-center justify-center gap-2">
                        <Loader2 className="animate-spin" size={18} /> Enviando…
                      </span>
                    ) : (
                      "Enviar"
                    )}
                  </Button>
                </form>

                <p className="text-sm 2xl:text-base 3xl:text-lg font-medium text-muted-foreground mt-2 text-emerald-900">
                  Tus datos serán usados solo para responder tu consulta.
                </p>
              </div>
            </section>
          </div>
        </main>

        <Footer />

        {/* Modal de éxito */}
        {/* ⬅️ Un pelín más ancho en pantallas grandes */}
        <Dialog open={success} onOpenChange={setSuccess}>
          <DialogContent className="sm:max-w-md 2xl:max-w-lg 3xl:max-w-xl">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2 text-base 2xl:text-lg 3xl:text-xl">
                <CheckCircle2 size={22} className="text-green-600" />
                Mensaje enviado con éxito
              </DialogTitle>
            </DialogHeader>
            <p className="text-sm 2xl:text-base font-medium text-muted-foreground">
              Gracias por escribirnos. Te vamos a responder a la brevedad.
            </p>
            <div className="mt-4">
              <Button
                onClick={() => setSuccess(false)}
                className="w-full bg-emerald-700 hover:bg-emerald-600 text-white h-10 2xl:h-11"
              >
                Cerrar
              </Button>
            </div>
          </DialogContent>
        </Dialog>

        {/* Modal de error */}
        <Dialog open={error} onOpenChange={setError}>
          <DialogContent className="sm:max-w-md 2xl:max-w-lg 3xl:max-w-xl">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2 text-red-600 text-base 2xl:text-lg 3xl:text-xl">
                <XCircle size={22} className="text-red-600" />
                Error al enviar
              </DialogTitle>
            </DialogHeader>
            <p className="text-sm 2xl:text-base font-medium text-muted-foreground">
              No pudimos enviar su mensaje en este momento por un error en el servidor.
              Por favor, intente nuevamente más tarde o use otro medio de contacto.
            </p>
            <div className="mt-4">
              <Button
                onClick={() => setError(false)}
                className="w-full bg-emerald-700 hover:bg-emerald-600 text-white h-10 2xl:h-11"
              >
                Cerrar
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </BackgroundLayout>
  );
};

export default Contacto;
