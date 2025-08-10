const Footer = () => {
  return (
    <footer className="border-t bg-card">
      <div className="container mx-auto grid gap-4 py-8 sm:grid-cols-2">
        <div>
          <p className="font-semibold">Dirección Centro Terapéutico Oroño</p>
          <p className="text-muted-foreground">Bv. Oroño 435, Rosario, Santa Fe, Argentina.</p>
        </div>
        <div>
          <p className="font-semibold">Horarios</p>
          <p className="text-muted-foreground">Lun-Vie 09:00 - 18:00 · Sáb 10:00 - 14:00</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
