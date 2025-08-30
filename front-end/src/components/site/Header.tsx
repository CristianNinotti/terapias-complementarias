import { Button } from "@/components/ui/button";
import logo from "@/assets/logo-lotus2.png"; // Cambiado a logo-lotus2.png
import { Link } from "react-router-dom";

const Header = () => {

  return (

    <header
      className="border-b shadow-[0_8px_24px_rgba(0,0,0,0.15)] [--header-h:5rem] 2xl:[--header-h:8rem]"
      style={{ backgroundColor: "#F5E9DA" }}
    >
      <div className="container mx-auto flex items-center justify-between h-[var(--header-h)]">

        {/* Logo + nombre */}
        <Link to="/" className="flex items-center h-full 2xl:-ml-12">
          <img
            src={logo}
            alt="Logo flor de loto - Terapias alternativas"
            loading="eager"
            fetchPriority="high"
            className="block h-28 w-28 2xl:h-32 2xl:w-32 select-none"
          />
          <span
            className="relative text-lg 2xl:text-2xl font-semibold tracking-tight transition-transform duration-700
             hover:scale-105
             after:absolute after:inset-0 after:bg-gradient-to-r after:from-transparent after:via-white/20 after:to-transparent
             after:translate-x-[-100%] hover:after:translate-x-[100%]
             after:transition-transform after:duration-1000 after:pointer-events-none overflow-hidden"
            style={{ display: "inline-block" }}
          >
            Terapias complementarias
          </span>
        </Link>

        <nav aria-label="Principal" className="hidden md:flex items-center gap-1 2xl:-mr-16">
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

      </div>
    </header>
  );
};

export default Header;
