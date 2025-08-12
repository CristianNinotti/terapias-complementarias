import Header from "@/components/site/Header";
import Footer from "@/components/site/Footer";
import SEO from "@/components/SEO";
import { Button } from "@/components/ui/button";
import { FaInstagram, FaWhatsapp } from "react-icons/fa";
import { FaEnvelope } from "react-icons/fa";
import { useState } from "react";
import { Loader2, CheckCircle2 } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";

const Contacto = () => {
  // Estados de spinner (Enviado el form)
  const [sending, setSending] = useState(false);
  const [success, setSuccess] = useState(false);

  // Handler que em mantiene en a pagina y no me envia a FormSubmit
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSending(true);
    const form = e.currentTarget;
    const data = new FormData(form);

    // Seteado el Replayto
    const userEmail = data.get("email");
    if (userEmail) data.set("_replyto", String(userEmail));

    try {
      await fetch("https://formsubmit.co/cristianninotti03@gmail.com", {
        method: "POST",
        body: data,
      });
      setSuccess(true);
      form.reset();
    } catch (err) {
      console.error(err);
      alert("No se pudo enviar. Probá de nuevo en unos minutos.");
    } finally {
      setSending(false);
    }
  };

  return (
    <div
      className="min-h-screen flex flex-col bg-background bg-cover bg-center"
      style={{
        backgroundImage: "url('/img/FondoBody2.png')",
        backgroundPosition: "center 80%",
      }}
    >
      <SEO
        title="Contacto | Terapias alternativas"
        description="Reservá tu sesión o escribinos por consultas. Estamos para ayudarte."
        canonicalPath="/contacto"
      />
      <Header />

      <main className="container mx-auto flex-1 py-12 md:py-16">
        <div className="mx-auto w-full max-w-2xl md:max-w-3xl px-4">
          <h1 className="text-3xl md:text-4xl font-bold mb-3">Contacto</h1>
          <p className="text-white mb-6">Coordiná tu sesión o escribinos tus dudas.</p>

          <div className="flex flex-wrap gap-3 justify-center md:justify-start">
            <Button asChild>
              <a
                href="https://www.instagram.com/fana_ninotti"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2"
              >
                <FaInstagram size={18} /> Instagram
              </a>
            </Button>

            <Button
              onClick={() =>
                document.getElementById("email-form")?.scrollIntoView({ behavior: "smooth" })
              }
            >
              <span className="flex items-center gap-2">
                <FaEnvelope size={18} /> Email
              </span>
            </Button>

            <Button asChild>
              <a
                href="https://wa.me/543415155611"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2"
              >
                <FaWhatsapp size={18} /> WhatsApp
              </a>
            </Button>
          </div>

          {/* Formulario de contacto*/}
          <section id="email-form" className="mt-8">
            <h2 className="text-2xl font-semibold mb-4">Escribinos</h2>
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
                <input
                  className="border rounded p-3 bg-background"
                  type="email"
                  name="email"
                  placeholder="Email"
                  required
                />
                <textarea
                  className="border rounded p-3 bg-background min-h-[120px]"
                  name="message"
                  placeholder="Mensaje"
                  required
                />

                {/* Boton Spinner */}
                <Button type="submit" className="w-full" disabled={sending}>
                  {sending ? (
                    <span className="flex items-center justify-center gap-2">
                      <Loader2 className="animate-spin" size={18} /> Enviando…
                    </span>
                  ) : (
                    "Enviar"
                  )}
                </Button>
              </form>

              <p className="text-sm text-muted-foreground mt-2">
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
          <p className="text-sm text-muted-foreground">
            Gracias por escribirnos. Te vamos a responder a la brevedad.
          </p>
          <div className="mt-4">
            <Button onClick={() => setSuccess(false)} className="w-full">
              Cerrar
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Contacto;
