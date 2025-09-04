const BackgroundLayout = ({ children }) => {
  return (
    <div
      className="
    min-h-dvh flex flex-col
    bg-[#f0d4ad]
    bg-no-repeat bg-left-top
    bg-[url('/img/FondoHojitaBody2.png')]
    bg-[length:38%]
    fhd:bg-[length:34%]
    3xl:bg-[length:30%]
    4xl:bg-[length:28%]
  "
    >
      {children}
    </div>
  );
};

export default BackgroundLayout;