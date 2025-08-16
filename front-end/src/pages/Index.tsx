import Header from "@/components/site/Header";
import Footer from "@/components/site/Footer";
import SEO from "@/components/SEO";

const Index = () => {
  return (
    <div id="inicio" className="min-h-screen flex flex-col bg-background relative overflow-hidden">
      <SEO
        title="Volver a mi | Terapias alternativas"
        description="Espacio de bienestar, calma y presencia. Terapias alternativas para tu equilibrio físico, emocional y energético."
        canonicalPath="/"
      />
      <Header />
      <main className="flex-1 relative overflow-hidden min-h-full w-full">
        {/* Video de fondo SOLO para el body (main) */}


        <div className="absolute inset-0 w-full h-full flex items-center justify-center z-0">
          <video
            src="/videos/Meditacion.mp4"
            autoPlay
            muted
            loop
            playsInline
            className="w-full h-full object-cover"
          ></video>
        </div>

        {/* Capa para oscurecer el video si lo deseas */}
        <div className="absolute top-0 left-0 w-full h-full bg-black/30 z-10" />
        <section className="container mx-auto py-16 md:py-24 relative z-20">
          <article className="mx-auto max-w-3xl text-center">
            <h1
              className="text-4xl md:text-5xl font-extrabold tracking-tight mb-6"
              style={{ color: "#FFF9F0" }}
            >
              Terapias alternativas para tu bienestar
            </h1>
            <p
              className="text-lg md:text-xl mb-8"
              style={{ color: "#FFF9F0" }}
            >
              Acompañamiento humano y respetuoso para reconectar con tu equilibrio físico, emocional y energético.
            </p>
          </article>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Index;
