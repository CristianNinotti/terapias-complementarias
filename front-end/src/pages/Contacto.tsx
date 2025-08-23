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


  // ✅ Simulador de error (mismo nivel que handleSubmit) Con linea 163 a 181 BORRAR
  const simulateFailedFlow = () => {
    if (sending) return;      // evita dobles clics
    setSending(true);         // muestra el spinner del botón "Enviar"
    setTimeout(() => {
      setError(true);         // abre el modal de error
      setSending(false);      // apaga el spinner
    }, 1200);
  };
  // ✅ Simulador de error (mismo nivel que handleSubmit)  Con linea 163 a 181 BORRAR

  // Handler que me mantiene en la página y no me envía a FormSubmit
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSending(true);
    const form = e.currentTarget;
    const data = new FormData(form);

    // Seteado el ReplyTo
    const userEmail = data.get("email");
    if (userEmail) data.set("_replyto", String(userEmail));

    try {
      const res = await fetch("https://formsubmit.co/cristianninotti03@gmail.com", {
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
      <div

      >
        <SEO
          title="Contacto | Terapias alternativas"
          description="Reservá tu sesión o escribinos por consultas. Estamos para ayudarte."
          canonicalPath="/contacto"
        />
        <Header />

        <main className="container mx-auto flex-1 py-12 md:py-16">
          <div className="mx-auto w-full max-w-2xl md:max-w-3xl px-4">
            <h1
              className="relative text-3xl md:text-4xl font-semibold tracking-tight text-emerald-800 mb-8 pb-2
                       after:absolute after:bottom-0 after:left-0 after:h-[3px] after:w-[60px] after:bg-emerald-300 after:rounded-full"
            >
              Contacto
            </h1>

            <p className="relative text-xl md:text-2xl font-semibold tracking-tight text-emerald-900 mb-8 pb-2">
              Coordiná tu sesión o escribime tus dudas.
            </p>

            <div className="flex flex-wrap gap-3 justify-center md:justify-start">
              <Button asChild className="bg-emerald-700 hover:bg-emerald-600 text-white">
                <a
                  href="https://www.instagram.com/terapiascomplementarias.ok"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2"
                >
                  <FaInstagram size={18} /> Instagram
                </a>
              </Button>

              <Button asChild className="bg-emerald-700 hover:bg-emerald-600 text-white">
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
              <h2 className="relative text-2xl md:text-3xl font-semibold tracking-tight text-emerald-900 mb-8 pb-2">
                Escribime
              </h2>

              <div className="bg-background/70 backdrop-blur-sm rounded-xl p-4 md:p-6 shadow-lg">
                <form onSubmit={handleSubmit} className="grid gap-3">
                  <input type="hidden" name="_captcha" value="false" />
                  <input type="hidden" name="_subject" value="Nuevo contacto desde Volver a mí" />
                  <input type="hidden" name="_template" value="table" />
                  <input type="text" name="_honey" className="hidden" tabIndex={-1} autoComplete="off" />

                  <input
                    className="border rounded p-3 bg-background"
                    type="text"
                    name="name"
                    placeholder="Nombre"
                    required
                  />
                  <input className="border rounded p-3 bg-background" type="text" name="apellido" placeholder="Apellido" required />
                  <input
                    className="border rounded p-3 bg-background"
                    type="email"
                    name="email"
                    placeholder="Email"
                    required
                  />
                  <input className="border rounded p-3 bg-background" type="tel" name="telefono" placeholder="Número de contacto" pattern="[0-9+ ]+" required />
                  <textarea
                    className="border rounded p-3 bg-background min-h-[120px]"
                    name="message"
                    placeholder="Mensaje"
                    required
                  />

                  {/* Botón con spinner */}
                  <Button
                    type="submit"
                    className="w-full bg-emerald-700 hover:bg-emerald-600 text-white"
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

                {/*  Botón de prueba (solo en dev)  SIMULACION DE SERVICIO FORM SUBMIT CAIDO CAIDA linea 17 a 26 borrar tambien*/}
                {process.env.NODE_ENV !== "production" && (
                  <div className="mt-3">
                    <Button
                      type="button"
                      onClick={simulateFailedFlow}
                      disabled={sending}
                      className="bg-emerald-700 hover:bg-emerald-600 text-white"
                    >
                      {sending ? (
                        <span className="flex items-center justify-center gap-2">
                          <Loader2 className="animate-spin" size={18} /> Simulando…
                        </span>
                      ) : (
                        "Simular error de envío"
                      )}
                    </Button>
                  </div>
                )} {/*/*  Botón de prueba (solo en dev)  SIMULACION DE SERVICIO FORM SUBMIT CAIDO CAIDA linea 17 a 26 borrar tambien*/}

                <p className="text-sm font-medium text-muted-foreground mt-2 text-emerald-900">
                  Tus datos serán usados solo para responder tu consulta.
                </p>
              </div>
            </section>
          </div>
        </main>

        <Footer />

        {/* Modal de éxito */}
        <Dialog open={success} onOpenChange={setSuccess}>
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <CheckCircle2 size={22} className="text-green-600" />
                Mensaje enviado con éxito
              </DialogTitle>
            </DialogHeader>
            <p className="text-sm font-medium text-muted-foreground">
              Gracias por escribirnos. Te vamos a responder a la brevedad.
            </p>
            <div className="mt-4">
              <Button
                onClick={() => setSuccess(false)}
                className="w-full bg-emerald-700 hover:bg-emerald-600 text-white"
              >
                Cerrar
              </Button>
            </div>
          </DialogContent>
        </Dialog>

        {/* Modal de error */}
        <Dialog open={error} onOpenChange={setError}>
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2 text-red-600">
                <XCircle size={22} className="text-red-600" />
                Error al enviar
              </DialogTitle>
            </DialogHeader>
            <p className="text-sm font-medium text-muted-foreground">
              No pudimos enviar su mensaje en este momento por un error en el servidor.
              Por favor, intente nuevamente más tarde o use otro medio de contacto.
            </p>
            <div className="mt-4">
              <Button
                onClick={() => setError(false)}
                className="w-full bg-emerald-700 hover:bg-emerald-600 text-white"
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
