import { Link } from "react-router-dom";
import { FaInstagram, FaWhatsapp } from "react-icons/fa";
import logo from "@/assets/logo-lotus2.png";

const Footer = () => {
  return (
    <footer
      className="border-t [--footer-h:64px] 3xl:min-h-[15rem] 4xl:min-h-[25rem]"
      style={{ backgroundColor: "#F5E9DA" }}
      aria-labelledby="site-footer" 
    >
      <div className="container mx-auto px-4 py-6 grid gap-6 sm:grid-cols-2 items-center min-h-[var(--footer-h)] 3xl:max-w-none 3xl:px-0
  4xl:min-h-[900px] 3xl:mx-0 4xl:mx-0 3xl:pl-0 4xl:pl-0 3xl:pr-0">

        {/* Izquierda: logo + nombre + frase */}
        <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-3 justify-center text-center sm:text-left sm:justify-start">
          <img
            src={logo}
            alt="Logo flor de loto"
            className="h-14 w-14 rounded-full select-none 3xl:h-28 3xl:w-28 4xl:h-28 4xl:w-28"
            loading="lazy"
          />
          <div>
            <h2 className="text-base font-semibold tracking-tight text-neutral-900 3xl:text-3xl 4xl:text-4xl">
              Terapias complementarias
            </h2>
            <p className="text-sm text-neutral-700 4xl:text-4xl 3xl:text-3xl">
              Espacio de bienestar, calma y presencia.
            </p>
          </div>
        </div>

        {/* Derecha: datos + redes */}
        <div className="text-sm text-neutral-900 text-center sm:text-right space-y-1
                sm:col-start-2 sm:col-end-3 sm:justify-self-end sm:pr-4
                3xl:text-2xl 4xl:text-3xl 3xl:justify-self-end 4xl:justify-self-end 3xl:pr-0
                w-full sm:w-fit 3xl:mr-8">
          <p className="font-semibold">Centro Terapéutico Oroño</p>
          <p>Bv. Oroño 435, Rosario, Santa Fe</p>
          <p>Lun–Vie 08:00–21:00 · Sáb 09:00–15:00</p>

          <div className="flex justify-center sm:justify-end gap-3 pt-1 ">
            <a
              href="https://www.instagram.com/terapiascomplementarias.ok"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:opacity-80 transition-opacity duration-300 3xl:p-3 "
              aria-label="Instagram"
            >
              <FaInstagram size={16}  className="h-4 w-4 3xl:h-7 3xl:w-7 4xl:h-8 4xl:w-8" />
            </a>
            <a
              href="https://wa.me/543416950445"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:opacity-80 transition-opacity duration-300"
              aria-label="WhatsApp"
            >
              <FaWhatsapp size={16} className="h-4 w-4 3xl:h-7 3xl:w-7 4xl:h-8 4xl:w-8"/>
            </a>
          </div>
        </div>
      </div>

      {/* Línea + copyright */}
      <div className="border-t border-black/10 py-2 text-center text-[11px] text-neutral-700 3xl:text-2xl">
        © {new Date().getFullYear()} Powered by RGN Software · Todos los derechos reservados
      </div>
    </footer>
  );
};

export default Footer;
