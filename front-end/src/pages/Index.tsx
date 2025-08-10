import Header from "@/components/site/Header";
import Footer from "@/components/site/Footer";
import { Button } from "@/components/ui/button";

const Index = () => {
  return (
    <div id="inicio" className="min-h-screen flex flex-col bg-background">
      <Header />
      <main className="flex-1">
        <section className="container mx-auto py-16 md:py-24">
          <article className="mx-auto max-w-3xl text-center">
            <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-6">
              Terapias alternativas para tu bienestar
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground mb-8">
              Acompañamiento humano y respetuoso para reconectar con tu equilibrio físico, emocional y energético.
            </p>
            <div className="flex items-center justify-center gap-3">
              <Button variant="hero" size="lg" asChild>
                <a href="/contacto">Reserva tu sesión</a>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <a href="/sesiones">Ver sesiones</a>
              </Button>
            </div>
          </article>
        </section>

        <section className="bg-accent/40">
          <div className="container mx-auto py-14 md:py-20">
            <h2 className="text-2xl md:text-3xl font-semibold mb-8">Sesiones destacadas</h2>
            <div className="grid gap-6 md:grid-cols-3">
              <article className="rounded-lg border bg-card p-6 shadow-sm transition-transform duration-200 hover:-translate-y-0.5">
                <h3 className="font-semibold mb-2">Reiki</h3>
                <p className="text-muted-foreground">Energía para armonizar cuerpo y mente.</p>
              </article>
              <article className="rounded-lg border bg-card p-6 shadow-sm transition-transform duration-200 hover:-translate-y-0.5">
                <h3 className="font-semibold mb-2">Sonoterapia</h3>
                <p className="text-muted-foreground">Vibración y sonido para liberar tensiones.</p>
              </article>
              <article className="rounded-lg border bg-card p-6 shadow-sm transition-transform duration-200 hover:-translate-y-0.5">
                <h3 className="font-semibold mb-2">Flores de Bach</h3>
                <p className="text-muted-foreground">Esencias florales para el equilibrio emocional.</p>
              </article>
            </div>
          </div>
        </section>

        <section>
          <div className="container mx-auto py-14 md:py-20">
            <h2 className="text-2xl md:text-3xl font-semibold mb-4">Nosotros</h2>
            <p className="text-muted-foreground max-w-3xl">
              Somos un espacio dedicado al bienestar integral. Trabajamos con técnicas suaves y respetuosas para acompañarte en tu proceso personal.
            </p>
          </div>
        </section>

        <section className="bg-secondary/50">
          <div className="container mx-auto py-14 md:py-20">
            <h2 className="text-2xl md:text-3xl font-semibold mb-6">Textos</h2>
            <div className="grid gap-6 md:grid-cols-2">
              <article className="rounded-lg border bg-card p-6">
                <h3 className="font-semibold mb-2">Respirar para soltar</h3>
                <p className="text-muted-foreground">Una breve guía de respiración consciente para el día a día.</p>
              </article>
              <article className="rounded-lg border bg-card p-6">
                <h3 className="font-semibold mb-2">Descanso y energía</h3>
                <p className="text-muted-foreground">Consejos simples para mejorar la calidad del sueño.</p>
              </article>
            </div>
          </div>
        </section>

        <section>
          <div className="container mx-auto py-14 md:py-20">
            <h2 className="text-2xl md:text-3xl font-semibold mb-4">Contacto</h2>
            <p className="text-muted-foreground mb-6">Escribinos para coordinar tu primera sesión.</p>
            <div className="flex gap-3">
              <Button asChild>
                <a href="mailto:hola@terapias.com">hola@terapias.com</a>
              </Button>
              <Button variant="outline" asChild>
                <a href="tel:+5491112345678">+54 9 11 1234-5678</a>
              </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Index;
