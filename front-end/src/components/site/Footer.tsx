import { Link } from "react-router-dom";
import { FaInstagram, FaWhatsapp } from "react-icons/fa";
import logo from "@/assets/logo-lotus2.png";

const Footer = () => {
  return (
    <footer
      className="border-t [--footer-h:64px]"
      style={{ backgroundColor: "#F5E9DA" }}
      aria-labelledby="site-footer"
    >
      <div className="container mx-auto px-4 py-6 grid gap-6 sm:grid-cols-2 items-center min-h-[var(--footer-h)]">
        {/* Izquierda: logo + nombre + frase */}
        <div className="flex items-center gap-3">
          <img
            src={logo}
            alt="Logo flor de loto"
            className="h-14 w-14 rounded-full select-none"
            loading="lazy"
          />
          <div>
            <h2 className="text-base font-semibold tracking-tight text-neutral-900">
              Volver a mi
            </h2>
            <p className="text-sm text-neutral-700">
              Espacio de bienestar, calma y presencia.
            </p>
          </div>
        </div>

        {/* Derecha: datos + redes */}
        <div className="text-sm text-neutral-900 sm:text-right space-y-1">
          <p className="font-semibold">Centro Terapéutico Oroño</p>
          <p>Bv. Oroño 435, Rosario, Santa Fe</p>
          <p>Lun–Vie 09:00–18:00 · Sáb 10:00–14:00</p>

          <div className="flex sm:justify-end gap-3 pt-1">
            <a
              href="https://www.instagram.com/fana_ninotti"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:opacity-80 transition-opacity duration-300"
              aria-label="Instagram"
            >
              <FaInstagram size={16} />
            </a>
            <a
              href="https://wa.me/543415155611"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:opacity-80 transition-opacity duration-300"
              aria-label="WhatsApp"
            >
              <FaWhatsapp size={16} />
            </a>
          </div>
        </div>
      </div>

      {/* Línea + copyright */}
      <div className="border-t border-black/10 py-2 text-center text-[11px] text-neutral-700">
        © {new Date().getFullYear()} Powered by RGN Software · Todos los derechos reservados
      </div>
    </footer>
  );
};

export default Footer;
