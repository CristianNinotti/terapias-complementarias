import Header from "@/components/site/Header";
import Footer from "@/components/site/Footer";
import SEO from "@/components/SEO";

const Sesiones = () => {
  return (
    <div className="min-h-screen flex flex-col bg-background bg-cover bg-center"
      style={{
        backgroundImage: "url('/img/FondoBody2.png')",
        backgroundPosition: "center 80%" //
      }}
    >
      <SEO title="Sesiones | Terapias alternativas" description="Explorá nuestras sesiones: Reiki, Sonoterapia y Flores de Bach." canonicalPath="/sesiones" />
      <Header />
      <main className="container mx-auto flex-1 py-12 md:py-16">
        <h1 className="text-3xl md:text-4xl font-bold mb-6">Sesiones</h1>
        <div className="grid gap-6 md:grid-cols-3">
          <article className="rounded-lg border bg-card p-6 shadow-sm">
            <h2 className="font-semibold mb-2">Reiki</h2>
            <p className="text-muted-foreground">Armonización energética para equilibrar cuerpo y mente.</p>
          </article>
          <article className="rounded-lg border bg-card p-6 shadow-sm">
            <h2 className="font-semibold mb-2">Sonoterapia</h2>
            <p className="text-muted-foreground">Vibraciones sonoras para soltar tensiones y calmar el sistema nervioso.</p>
          </article>
          <article className="rounded-lg border bg-card p-6 shadow-sm">
            <h2 className="font-semibold mb-2">Flores de Bach</h2>
            <p className="text-muted-foreground">Esencias florales para acompañar procesos emocionales.</p>
          </article>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Sesiones;