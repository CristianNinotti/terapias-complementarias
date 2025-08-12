import Header from "@/components/site/Header";
import Footer from "@/components/site/Footer";
import SEO from "@/components/SEO";

const Textos = () => {
  return (
    <div className="min-h-screen flex flex-col bg-background bg-cover bg-center"
      style={{
        backgroundImage: "url('/img/FondoBody2.png')",
        backgroundPosition: "center 80%" //
      }}>
      <SEO title="Textos | Terapias alternativas" description="Lecturas breves sobre bienestar, respiración consciente y descanso." canonicalPath="/textos" />
      <Header />
      <main className="container mx-auto flex-1 py-12 md:py-16">
        <h1 className="text-3xl md:text-4xl font-bold mb-6">Textos</h1>
        <div className="grid gap-6 md:grid-cols-2">
          <article className="rounded-lg border bg-card p-6">
            <h2 className="font-semibold mb-2">Respirar para soltar</h2>
            <p className="text-muted-foreground">Una guía simple de respiración consciente para el día a día.</p>
          </article>
          <article className="rounded-lg border bg-card p-6">
            <h2 className="font-semibold mb-2">Descanso y energía</h2>
            <p className="text-muted-foreground">Consejos prácticos para mejorar el sueño y recuperar vitalidad.</p>
          </article>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Textos;