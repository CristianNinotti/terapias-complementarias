import Header from "@/components/site/Header";
import Footer from "@/components/site/Footer";
import SEO from "@/components/SEO";

const SobreMi = () => {

  return (

    <div
      className="min-h-screen flex flex-col bg-[#f0d4ad] bg-no-repeat"
      style={{
        backgroundImage: "url('/img/FondoHojitaBody2.png')",
        backgroundPosition: "left",
        backgroundSize: "38%"
      }}
    >

      <SEO
        title="Sobre mí | Terapias complementarias "
        description="Conocé nuestro enfoque humano y respetuoso para tu bienestar integral."
        canonicalPath="/sombremi"
      />
      <Header />

      <main className="container mx-auto flex-1 py-12 md:py-16">
        {/* Título */}
        <h1 className="relative text-3xl md:text-4xl font-semibold tracking-tight text-emerald-800 mb-10 pb-2
                       after:absolute after:bottom-0 after:left-0 after:h-[3px] after:w-[60px] after:bg-emerald-300 after:rounded-full 3xl:text-7xl">
          Sobre mí
        </h1>

        {/* Intro */}
        <section className="space-y-4 text-neutral-700">
          <p className="text-lg leading-relaxed 3xl:text-4xl">
            Soy <span className="font-semibold text-emerald-800">Agustina Peña</span> , terapéutica holística y acompañante en bioneuroemoción, dedicada a ayudar a las personas a ordenar más rápida y conscientemente su vida física, psicológica y emocional.
            Creemos en la importancia de la calma, la presencia y el equilibrio como pilares para una vida plena.
          </p>
          <p className="text-lg leading-relaxed 3xl:text-4xl">
            A través de las sesiones particulares y cursos grupales que imparto, acompaño a los consultantes a realizar cambios de percepción respecto a una situación o conflicto que se repite en sus vidas.
          </p>
        </section>

        {/* Valores */}
        <section className="mt-12 grid gap-8 md:grid-cols-3">
          <div className="rounded-2xl bg-white/80 backdrop-blur-sm p-6 3xl:p-24 border border-black/10 shadow-sm">
            <h2 className="font-semibold text-emerald-800 mb-2 3xl:text-4xl 3xl:mb-6">🌱 Autoindagación</h2>
            <p className="text-sm text-neutral-700 3xl:text-2xl">
              Es una herramienta de autoconciencia que implica cuestionar el diálogo interno y las creencias inconscientes para identificar y transformar las causas de nuestros conflictos y autosabotaje.
            </p>
          </div>
          <div className="rounded-2xl bg-white/80 backdrop-blur-sm p-6 3xl:p-24 border border-black/10 shadow-sm">
            <h2 className="font-semibold text-emerald-800 mb-2 3xl:text-4xl 3xl:mb-6">🌸 Responsabilidad Personal</h2>
            <p className="text-sm text-neutral-700 3xl:text-2xl">
              Se trata de un camino para hacerse cargo de uno mismo, renunciar a culpar a otros y, a través de la comprensión, encontrar la paz interior y la capacidad de transformar la propia vida.
            </p>
          </div>
          <div className="rounded-2xl bg-white/80 backdrop-blur-sm p-6 3xl:p-24 border border-black/10 shadow-sm">
            <h2 className="font-semibold text-emerald-800 mb-2 3xl:text-4xl 3xl:mb-6">✨ Cambio de percepción</h2>
            <p className="text-sm text-neutral-700 3xl:text-2xl">
              La meta es cambiar la forma de interpretar los sucesos y conflictos, dándoles un nuevo sentido para gestionarlos de manera más equilibrada y saludable.
            </p>
          </div>
        </section>

        {/* Cierre */}
        <section className="mt-16 max-w-2xl text-center mx-auto ">
          <p className="text-lg text-emerald-900 font-medium leading-relaxed 3xl:text-4xl">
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

export default SobreMi;
