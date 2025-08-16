import Header from "@/components/site/Header";
import Footer from "@/components/site/Footer";
import SEO from "@/components/SEO";

const Nosotros = () => {

  return (
    
    <div
      className="min-h-[900px] flex flex-col bg-[#f0d4ad] bg-no-repeat"
      style={{
        backgroundImage: "url('/img/FondoHojitaBody2.png')", 
        backgroundPosition: "left",
        backgroundSize: "38%"
      }}
    >

      <SEO
        title="Nosotros | Terapias alternativas"
        description="Conocé nuestro enfoque humano y respetuoso para tu bienestar integral."
        canonicalPath="/nosotros"
      />
      <Header />

      <main className="container mx-auto flex-1 py-12 md:py-16">
        {/* Título */}
        <h1 className="relative text-3xl md:text-4xl font-semibold tracking-tight text-emerald-800 mb-10 pb-2
                       after:absolute after:bottom-0 after:left-0 after:h-[3px] after:w-[60px] after:bg-emerald-300 after:rounded-full">
          Sobre nosotros
        </h1>

        {/* Intro */}
        <section className="space-y-4 text-neutral-700">
          <p className="text-lg leading-relaxed">
            Somos un <span className="font-semibold text-emerald-800">espacio de bienestar</span> dedicado a acompañar a cada persona en su camino de sanación y autoconocimiento.
            Creemos en la importancia de la calma, la presencia y el equilibrio como pilares para una vida plena.
          </p>
          <p className="text-lg leading-relaxed">
            Nuestro enfoque es <span className="italic">humano, cercano y respetuoso</span>, combinando técnicas suaves con escucha activa y un profundo compromiso con el cuidado integral.
          </p>
        </section>

        {/* Valores */}
        <section className="mt-12 grid gap-8 md:grid-cols-3">
          <div className="rounded-2xl bg-white/80 backdrop-blur-sm p-6 border border-black/10 shadow-sm">
            <h2 className="font-semibold text-emerald-800 mb-2">🌱 Escucha</h2>
            <p className="text-sm text-neutral-700">
              Brindamos un espacio seguro para expresarte con libertad y sin juicios.
            </p>
          </div>
          <div className="rounded-2xl bg-white/80 backdrop-blur-sm p-6 border border-black/10 shadow-sm">
            <h2 className="font-semibold text-emerald-800 mb-2">🌸 Calma</h2>
            <p className="text-sm text-neutral-700">
              Creamos un entorno sereno que invita a bajar el ritmo y conectar con tu interior.
            </p>
          </div>
          <div className="rounded-2xl bg-white/80 backdrop-blur-sm p-6 border border-black/10 shadow-sm">
            <h2 className="font-semibold text-emerald-800 mb-2">✨ Equilibrio</h2>
            <p className="text-sm text-neutral-700">
              Acompañamos tu proceso hacia la armonía física, emocional y energética.
            </p>
          </div>
        </section>

        {/* Cierre */}
        <section className="mt-16 max-w-2xl text-center mx-auto">
          <p className="text-lg text-emerald-900 font-medium leading-relaxed">
            Nuestro propósito es que encuentres en cada sesión una oportunidad de <br />
            <span className="font-semibold text-emerald-800">volver a vos mismo</span>,  
            reconectar con tu esencia y descubrir la serenidad que siempre estuvo ahí.
          </p>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Nosotros;
