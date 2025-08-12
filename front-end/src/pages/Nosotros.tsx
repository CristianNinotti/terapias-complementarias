import Header from "@/components/site/Header";
import Footer from "@/components/site/Footer";
import SEO from "@/components/SEO";

const Nosotros = () => {
  return (
    <div className="min-h-screen flex flex-col bg-background bg-cover bg-center"
      style={{
        backgroundImage: "url('/img/FondoBody2.png')",
        backgroundPosition: "center 80%" //
      }}>
      <SEO title="Nosotros | Terapias alternativas" description="Conocé nuestro enfoque humano y respetuoso para tu bienestar integral." canonicalPath="/nosotros" />
      <Header />
      <main className="container mx-auto flex-1 py-12 md:py-16">
        <h1 className="text-3xl md:text-4xl font-bold mb-6">Nosotros</h1>
        <p className="text-muted-foreground max-w-3xl">
          Somos un espacio dedicado al bienestar. Acompañamos procesos personales con escucha, calidez y técnicas suaves que promueven equilibrio físico, emocional y energético.
        </p>
      </main>
      <Footer />
    </div>
  );
};

export default Nosotros;