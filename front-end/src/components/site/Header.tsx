import { Button } from "@/components/ui/button";
import logo from "@/assets/logo-lotus2.png"; // Cambiado a logo-lotus2.png
import { Link } from "react-router-dom";

const Header = () => {

  return (

    <header
      className="border-b shadow-[0_8px_24px_rgba(0,0,0,0.15)] [--header-h:5rem]"
      style={{ backgroundColor: "#F5E9DA" }}
    >
      <div className="container mx-auto flex items-center justify-between h-[var(--header-h)]">

        {/* Logo + nombre */}
        <Link to="/" className="flex items-center h-full">
          <img
            src={logo}
            alt="Logo flor de loto - Terapias alternativas"
            loading="eager"
            fetchPriority="high"
            className="block h-28 w-28 select-none"
          />
          <span
            className="relative text-lg font-semibold tracking-tight transition-transform duration-700
             hover:scale-105
             after:absolute after:inset-0 after:bg-gradient-to-r after:from-transparent after:via-white/20 after:to-transparent
             after:translate-x-[-100%] hover:after:translate-x-[100%]
             after:transition-transform after:duration-1000 after:pointer-events-none overflow-hidden"
            style={{ display: "inline-block" }}
          >
            Terapias complementarias
          </span>
        </Link>

        <nav aria-label="Principal" className="hidden md:flex items-center gap-1">
          <Button variant="navlink" asChild>
            <Link to="/sesiones">Sesiones</Link>
          </Button>
          <Button variant="navlink" asChild>
            <Link to="/sobremi">Sobre mí</Link>
          </Button>
          <Button variant="navlink" asChild>
            <Link to="/reflexiones">Reflexiones</Link>
          </Button>
          <Button variant="navlink" asChild>
            <Link to="/contacto">Contacto</Link>
          </Button>
        </nav>

      </div>
    </header>
  );
};

export default Header;
