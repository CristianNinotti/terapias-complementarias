import { Link } from "react-router-dom";
import { Leaf } from "lucide-react";
import Header from "@/components/site/Header";
import Footer from "@/components/site/Footer";
import SEO from "@/components/SEO";
import { Button } from "@/components/ui/button";
import { Home } from "lucide-react";
import BackgroundLayout from "@/components/BackgroundLayout";

const NotFound = () => {

  return (

    <BackgroundLayout>

      <SEO title="Página no encontrada" description="La ruta solicitada no está disponible." canonicalPath="/404" />
      <Header />

      <main className="container mx-auto flex-1 py-12 md:py-16 2xl:py-20">
        <section className="mx-auto max-w-xl 2xl:max-w-3xl text-center">

          {/* Ícono con halo suave */}
          <div className="relative mx-auto mb-4 h-12 w-12 2xl:mb-10 2xl:h-14 2xl:w-14">
            <div className="absolute -inset-3 -z-10 rounded-full bg-gradient-to-tr from-emerald-200/40 to-cyan-200/20 blur-xl" />
            <div className="flex h-12 w-12 2xl:h-20 2xl:w-20 items-center justify-center rounded-full bg-emerald-50 ring-1 ring-emerald-200">
              <Leaf size={22} className="h-5 w-5 2xl:h-10 2xl:w-10 text-emerald-600" />
            </div>
          </div>

          {/* Título */}
          <h1 className="text-4xl md:text-5xl 2xl:text-8xl font-semibold tracking-tight text-emerald-800">
            404
          </h1>

          {/* Subtítulo con subrayado zen */}
          <h2 className="relative mt-2 2xl:mt-6 text-lg md:text-xl 2xl:text-3xl font-medium text-emerald-900 pb-2
                         after:absolute after:bottom-0 after:left-1/2 after:translate-x-[-50%]
                         after:h-[3px] after:w-[60px] after:bg-emerald-300 after:rounded-full">
            Página no encontrada
          </h2>

          <p className="mt-3 text-sm 2xl:text-xl text-neutral-600">
            La ruta que buscás no existe o cambió de lugar. Respirá hondo, volvamos al inicio.
          </p>

          {/* Tarjeta vidriada con acciones */}
          <div className="mt-6 2xl:mt-10">
            <Button asChild className="bg-emerald-700 hover:bg-emerald-600 text-white text-sm 2xl:text-xl px-4 2xl:px-6 py-2 2xl:py-8 rounded-lg">
              <Link to="/" className="flex items-center gap-2">
                <Home size={18} className="transform origin-center 2xl:scale-125" />
                Volver al inicio
              </Link>
            </Button>
          </div>

        </section>
      </main>

      <Footer />

    </BackgroundLayout>
  );
};

export default NotFound;
