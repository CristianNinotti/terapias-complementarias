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

        
      </main>
      <Footer />
    </div>
  );
};

export default Index;
