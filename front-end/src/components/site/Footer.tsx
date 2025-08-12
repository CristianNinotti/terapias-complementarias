const Footer = () => {
  return (
    <footer className="border-t" style={{ backgroundColor: "#F5E9DA" }}>
      <div className="container mx-auto grid gap-4 py-8 sm:grid-cols-2 text-center">
        <div>
          <p className="font-semibold" style={{ color: "#000" }}>
            Dirección Centro Terapéutico Oroño
          </p>
          <p style={{ color: "#000" }}>
            Bv. Oroño 435, Rosario, Santa Fe, Argentina.
          </p>
        </div>
        <div>
          <p className="font-semibold" style={{ color: "#000" }}>
            Horarios
          </p>
          <p style={{ color: "#000" }}>
            Lun-Vie 09:00 - 18:00 · Sáb 10:00 - 14:00
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
