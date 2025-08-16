import { Link } from "react-router-dom";
import { Leaf } from "lucide-react";
import Header from "@/components/site/Header";
import Footer from "@/components/site/Footer";
import SEO from "@/components/SEO";

const NotFound = () => {

  return (

    <div
      className="min-h-dvh flex flex-col bg-background bg-cover bg-center"
      style={{ backgroundImage: "url('/img/FondoBody2.png')", backgroundPosition: "center 80%" }}
    >

      <SEO title="Página no encontrada" description="La ruta solicitada no está disponible." canonicalPath="/404" />
      <Header />

      <main className="container mx-auto flex-1 py-12 md:py-16 min-h-[calc(100dvh-var(--header-h)-var(--footer-h))]">
        <section className="mx-auto max-w-xl text-center">

          {/* Ícono con halo suave */}
          <div className="relative mx-auto mb-4 h-12 w-12">
            <div className="absolute -inset-3 -z-10 rounded-full bg-gradient-to-tr from-emerald-200/40 to-cyan-200/20 blur-xl" />
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-50 ring-1 ring-emerald-200">
              <Leaf size={22} className="text-emerald-600" />
            </div>
          </div>

          {/* Título */}
          <h1 className="text-4xl md:text-5xl font-semibold tracking-tight text-emerald-800">
            404
          </h1>

          {/* Subtítulo con subrayado zen */}
          <h2 className="relative mt-2 text-lg md:text-xl font-medium text-emerald-900 pb-2
                         after:absolute after:bottom-0 after:left-1/2 after:translate-x-[-50%]
                         after:h-[3px] after:w-[60px] after:bg-emerald-300 after:rounded-full">
            Página no encontrada
          </h2>

          <p className="mt-3 text-sm text-neutral-600">
            La ruta que buscás no existe o cambió de lugar. Respirá hondo, volvamos al inicio.
          </p>

          {/* Tarjeta vidriada con acciones */}
          <div className="mt-6">
            <Link
              to="/"
              className="rounded-md border border-emerald-200 px-4 py-2 text-sm text-emerald-800 bg-white hover:bg-emerald-50 transition"
            >
              Volver al inicio
            </Link>
          </div>

        </section>
      </main>

      <Footer />

    </div>
  );
};

export default NotFound;
