import { Button } from "@/components/ui/button";
import logo from "@/assets/logo-lotus2.png"; // Cambiado a logo-lotus2.png
import { Link } from "react-router-dom";

const Header = () => {
  return (
    <header
      className="border-b"
      style={{ backgroundColor: "#F5E9DA" }}
    >
      <div className="container mx-auto flex items-center justify-between py-4">
        <Link to="/" className="flex items-center gap-3">
          <img
            src={logo}
            alt="Logo flor de loto - Terapias alternativas"
            width={36}
            height={36}
            loading="eager"
            fetchPriority="high"
            className="select-none"
          />
          <span
            className="text-lg font-semibold tracking-tight transition-all duration-200 hover:scale-125"
            style={{ display: "inline-block" }}
          >
            Volver a mi
          </span>
        </Link>
        <nav aria-label="Principal" className="hidden md:flex items-center gap-1">
          <Button variant="ghost" asChild>
            <Link to="/sesiones">Sesiones</Link>
          </Button>
          <Button variant="ghost" asChild>
            <Link to="/nosotros">Nosotros</Link>
          </Button>
          <Button variant="ghost" asChild>
            <Link to="/contacto">Contacto</Link>
          </Button>
          <Button variant="ghost" asChild>
            <Link to="/textos">Textos</Link>
          </Button>
        </nav>
      </div>
    </header>
  );
};

export default Header;
