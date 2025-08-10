import Header from "@/components/site/Header";
import Footer from "@/components/site/Footer";
import SEO from "@/components/SEO";
import { Button } from "@/components/ui/button";

const Contacto = () => {
  return (
    <div className="min-h-screen flex flex-col bg-background bg-cover bg-center"
      style={{
        backgroundImage: "url('/img/FondoBody.png')",
        backgroundPosition: "center 80%" //
      }}>
      <SEO title="Contacto | Terapias alternativas" description="Reservá tu sesión o escribinos por consultas. Estamos para ayudarte." canonicalPath="/contacto" />
      <Header />
      <main className="container mx-auto flex-1 py-12 md:py-16">
        <h1 className="text-3xl md:text-4xl font-bold mb-6">Contacto</h1>
        <p className="text-muted-foreground mb-6">Coordiná tu sesión o escribinos tus dudas.</p>
        <div className="flex gap-3">
          <Button asChild>
            <a href="mailto:hola@terapias.com">hola@terapias.com</a>
          </Button>
          <Button variant="outline" asChild>
            <a href="tel:+5491112345678">+54 9 11 1234-5678</a>
          </Button>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Contacto;