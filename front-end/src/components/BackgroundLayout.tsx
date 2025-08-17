const BackgroundLayout = ({ children }) => {
  return (
    <div
      className="min-h-[900px] flex flex-col bg-[#f0d4ad] bg-no-repeat"
      style={{
        backgroundImage: "url('/img/FondoHojitaBody2.png')",
        backgroundPosition: "left",
        backgroundSize: "38%",
      }}
    >
      {children}
    </div>
  );
};

export default BackgroundLayout;