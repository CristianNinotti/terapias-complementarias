import Header from "@/components/site/Header";
import Footer from "@/components/site/Footer";
import SEO from "@/components/SEO";

const Index = () => {
  return (
    <div id="inicio" className="min-h-screen flex flex-col bg-background relative overflow-hidden">
      <SEO
        title="Terapias complementarias"
        description="Espacio de bienestar, calma y presencia. Terapias alternativas para tu equilibrio físico, emocional y energético."
        canonicalPath="/"
      />
      <Header />
      <main className="flex-1 relative overflow-hidden min-h-full">
        {/* Video de fondo SOLO para el body (main) */}
        <video
          src="/videos/HumoSahumerio.mp4"
          autoPlay
          muted
          loop
          playsInline
          className="absolute top-0 left-0 min-w-full min-h-full w-auto h-auto object-contain z-0"
        />
        {/* Difuminado arriba */}
        <div
          className="absolute top-0 left-0 w-full h-64 z-10 pointer-events-none"
          style={{
            background: "linear-gradient(to bottom, rgba(0,0,0,0.7) 0%, transparent 100%)"
          }}
        />
        {/* Difuminado abajo */}
        <div
          className="absolute bottom-0 left-0 w-full h-64 z-10 pointer-events-none"
          style={{
            background: "linear-gradient(to top, rgba(0,0,0,0.7) 0%, transparent 100%)"
          }}
        />
        {/* Capa para oscurecer el video si lo deseas */}
        <div className="absolute top-0 left-0 w-full h-full bg-black/3 z-10 pointer-events-none" />
        <section className="container mx-auto py-16 md:py-24 relative z-20">
          <article className="mx-auto max-w-3xl 2xl:max-w-6xl text-center">
            <h1
              className="text-4xl md:text-5xl 2xl:text-7xl font-extrabold tracking-tight mb-6"
              style={{ color: "#FFF9F0" }}
            >
              Terapias complementarias para tu bienestar
            </h1>
            <p
              className="text-lg 2xl:text-3xl md:text-xl mb-8"
              style={{ color: "#FFF9F0" }}
            >
              Te acompaño a transitar un proceso único de autoindagación y autoconocimiento, con el fin de dejar de ser quien crees ser, y comenzar a ser quien eres.
            </p>
          </article>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Index;
