import { useState } from "react";
import { Button } from "@/components/ui/button";
import logo from "@/assets/logo-lotus2.png"; // Cambiado a logo-lotus2.png
import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react";

const Header = () => {

  const [open, setOpen] = useState(false);

  return (

    <header
      className="border-b shadow-[0_8px_24px_rgba(0,0,0,0.15)] [--header-h:5rem] 2xl:[--header-h:8rem]"
      style={{ backgroundColor: "#F5E9DA" }}
    >
      <div className="container mx-auto flex items-center justify-between h-[var(--header-h)]">

        {/* Logo + nombre */}
        <Link to="/" className="flex items-center gap-x-2 h-full -ml-2 md:ml-0 3xl:-ml-12">
          <img
            src={logo}
            alt="Logo flor de loto - Terapias alternativas"
            loading="eager"
            fetchPriority="high"
            className="block h-20 w-20 md:h-28 md:w-28 2xl:h-32 2xl:w-32 select-none"
          />
          <span
            className="relative text-base md:text-lg 2xl:text-2xl font-semibold tracking-tight transition-transform duration-700
             hover:scale-105
             after:absolute after:inset-0 after:bg-gradient-to-r after:from-transparent after:via-white/20 after:to-transparent
             after:translate-x-[-100%] hover:after:translate-x-[100%]
             after:transition-transform after:duration-1000 after:pointer-events-none overflow-hidden"
            style={{ display: "inline-block" }}
          >
            Terapias complementarias
          </span>
        </Link>

        <nav aria-label="Principal" className="hidden md:flex items-center gap-2 3xl:-mr-12">
          <Button variant="navlink" asChild className="text-sm 2xl:text-2xl px-3 2xl:px-4">
            <Link to="/sesiones">Sesiones</Link>
          </Button>
          <Button variant="navlink" asChild className="text-sm 2xl:text-2xl px-3 2xl:px-4">
            <Link to="/sobremi">Sobre mí</Link>
          </Button>
          <Button variant="navlink" asChild className="text-sm 2xl:text-2xl px-3 2xl:px-4">
            <Link to="/reflexiones">Reflexiones</Link>
          </Button>
          <Button variant="navlink" asChild className="text-sm 2xl:text-2xl px-3 2xl:px-4">
            <Link to="/contacto">Contacto</Link>
          </Button>
        </nav>

        {/* BOTÓN HAMBURGUESA (mobile) */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden p-2 text-emerald-800 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-300"
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={open}
          aria-controls="mobile-menu"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>

        {open && (
          <div
            id="mobile-menu"
            className="absolute top-[var(--header-h)] left-0 w-full bg-[#F5E9DA] shadow-md flex flex-col items-center gap-4 py-6 md:hidden z-50"
          >
            <Link to="/sesiones" onClick={() => setOpen(false)} className="text-emerald-900 text-base">
              Sesiones
            </Link>
            <Link to="/sobremi" onClick={() => setOpen(false)} className="text-emerald-900 text-base">
              Sobre mí
            </Link>
            <Link to="/reflexiones" onClick={() => setOpen(false)} className="text-emerald-900 text-base">
              Reflexiones
            </Link>
            <Link to="/contacto" onClick={() => setOpen(false)} className="text-emerald-900 text-base">
              Contacto
            </Link>
          </div>
        )}

      </div>
    </header>
  );
};

export default Header;
