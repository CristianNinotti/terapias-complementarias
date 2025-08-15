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
        <h1 className="relative text-3xl md:text-4xl font-semibold tracking-tight text-emerald-800 mb-8 pb-2 
                       after:absolute after:bottom-0 after:left-0 after:h-[3px] after:w-[60px] after:bg-emerald-300 after:rounded-full">Nosotros</h1>
        <p className="relative text-1.5xl md:text-1xl font-semibold tracking-tight text-emerald-700 mb-8 pb-2 ">
          Somos un espacio dedicado al bienestar. Acompañamos procesos personales con escucha, calidez y técnicas suaves que promueven equilibrio físico, emocional y energético.
        </p>
      </main>
      <Footer />
    </div>
  );
};

export default Nosotros;