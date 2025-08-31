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
        backgroundSize: "38%",
      }}
    >
      <SEO
        title="Sobre mí | Terapias complementarias "
        description="Conocé nuestro enfoque humano y respetuoso para tu bienestar integral."
        canonicalPath="/sombremi"
      />
      <Header />

      {/* En 2K (3xl): el main se vuelve flex-col y ocupa el alto */}
      <main className="container mx-auto flex-1 py-6 md:py-16 text-left
                 3xl:max-w-none 3xl:mx-0 3xl:px-28 3xl:py-20 3xl:flex 3xl:flex-col
                 4xl:py-28">
        {/* Título fijo arriba */}
        <h1
          className="relative text-3xl md:text-4xl 2xl:text-5xl 4xl:text-7xl
             font-semibold tracking-tight text-emerald-800 mb-6 pb-2
             after:absolute after:bottom-0 after:left-0 after:h-[3px] after:w-[60px] after:bg-emerald-300 after:rounded-full
             fhd:text-5xl 3xl:text-5xl 3xl:mt-0 3xl:mb-10"
        >
          Sobre mí
        </h1>



        {/* Solo en 2K: distribuimos Intro + Valores + Cierre para ocupar el alto disponible */}
        <div className="3xl:flex 3xl:flex-1 3xl:flex-col 3xl:justify-evenly">
          {/* Intro */}
          <section className="space-y-8 text-neutral-700 3xl:-mt-6">
            <p className="text-lg leading-relaxed 3xl:text-4xl">
              Soy <span className="font-semibold text-emerald-800">Agustina Peña</span>, terapéutica holística y acompañante en bioneuroemoción, dedicada a ayudar a las personas a ordenar más rápida y conscientemente su vida física, psicológica y emocional.
              Creemos en la importancia de la calma, la presencia y el equilibrio como pilares para una vida plena.
            </p>
            <p className="text-lg leading-relaxed 3xl:text-4xl">
              A través de las sesiones particulares y cursos grupales que imparto, acompaño a los consultantes a realizar cambios de percepción respecto a una situación o conflicto que se repite en sus vidas.
            </p>
          </section>



          {/* Valores (más anchas y menos altas) */}
          <section className="mt-12 grid gap-12 grid-cols-[repeat(auto-fit,minmax(320px,1fr))] items-stretch">
            <div className="rounded-2xl bg-white/80 backdrop-blur-sm p-7 2xl:p-6 3xl:p-8 border border-black/10 shadow-sm
                            min-h-[140px] 2xl:min-h-[170px] 3xl:min-h-[250px] flex flex-col gap-6">
              <h2 className="font-semibold text-emerald-800 3xl:text-4xl">🌱 Autoindagación</h2>
              <p className="text-sm text-neutral-700 3xl:text-2xl line-clamp-4">
                Es una herramienta de autoconciencia que implica cuestionar el diálogo interno y las creencias inconscientes para identificar y transformar las causas de nuestros conflictos y autosabotaje.
              </p>
            </div>

            <div className="rounded-2xl bg-white/80 backdrop-blur-sm p-6 2xl:p-7 3xl:p-8 border border-black/10 shadow-sm
                            min-h-[140px] 2xl:min-h-[170px] 3xl:min-h-[250px] flex flex-col gap-6">
              <h2 className="font-semibold text-emerald-800 3xl:text-4xl">🌸 Responsabilidad Personal</h2>
              <p className="text-sm text-neutral-700 3xl:text-2xl line-clamp-4">
                Se trata de un camino para hacerse cargo de uno mismo, renunciar a culpar a otros y, a través de la comprensión, encontrar la paz interior y la capacidad de transformar la propia vida.
              </p>
            </div>

            <div className="rounded-2xl bg-white/80 backdrop-blur-sm p-6 2xl:p-7 3xl:p-8 border border-black/10 shadow-sm
                            min-h-[140px] 2xl:min-h-[170px] 3xl:min-h-[250px] flex flex-col gap-6">
              <h2 className="font-semibold text-emerald-800 3xl:text-4xl">✨ Cambio de percepción</h2>
              <p className="text-sm text-neutral-700 3xl:text-2xl line-clamp-4">
                La meta es cambiar la forma de interpretar los sucesos y conflictos, dándoles un nuevo sentido para gestionarlos de manera más equilibrada y saludable.
              </p>
            </div>
          </section>




          {/* Cierre */}
          <section className="mt-16 max-w-2xl 3xl:max-w-5xl text-center mx-auto">
            <p className="text-lg text-emerald-900 font-medium leading-relaxed 3xl:text-3xl">
              Nuestro propósito es que encuentres en cada sesión una oportunidad de <br />
              <span className="font-semibold text-emerald-800">volver a vos mismo</span>,
              reconectar con tu esencia y descubrir la serenidad que siempre estuvo ahí.
            </p>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default SobreMi;



