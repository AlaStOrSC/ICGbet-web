export default function AgeVerification() {
  const handleYes = () => {
    localStorage.setItem('ageVerified', 'true');
    window.location.href = 'https://www.icgbet.com';
  };

  const handleExit = () => {
    window.close();
  };

  return (
    <div
      className="min-h-screen w-full flex items-center justify-center p-4"
      style={{
        backgroundImage: 'url(/igcbet-fondo-movil.webp)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed',
      }}
    >
      <style>{`
        @media (min-width: 1024px) {
          #bg-container {
            background-image: url('/igcbet-fondo-escritorio.webp') !important;
          }
        }
      `}</style>

      {/* Contenedor principal con 4 divs */}
      <div id="bg-container" className="w-full max-w-2xl rounded-2xl overflow-hidden shadow-2xl">
        
        {/* DIV 1: Header Logo + Sello 18 - Verde apagadito */}
        <div className="bg-green-900 bg-opacity-40 px-6 md:px-8 py-6 md:py-8 flex justify-between items-center">
          <img
            src="/igcbet-logo.png"
            alt="iGCBET Logo"
            className="h-14 md:h-16 w-auto"
          />
          <div className="bg-black bg-opacity-60 border-2 border-white rounded-full w-16 h-16 md:w-20 md:h-20 flex items-center justify-center flex-shrink-0">
            <span className="text-white font-bold text-lg md:text-2xl">18+</span>
          </div>
        </div>

        {/* DIV 2: Banner Multideporte */}
        <div className="w-full overflow-hidden">
          <img
            src="/igcbet-cabecera-multideporte.webp"
            alt="Multideporte"
            className="w-full h-auto block"
          />
        </div>

        {/* DIV 3: Texto + Botones - Verde oscuro */}
        <div className="bg-green-950 bg-opacity-50 px-6 md:px-8 py-8 md:py-10 flex flex-col gap-6">
          <div className="text-center">
            <h1 className="text-white text-2xl md:text-3xl lg:text-4xl font-bold leading-tight">
              ¿Tienes <span className="text-lime-400">18 años</span>
              <br />
              o más?
            </h1>
          </div>

          {/* Botón Sí - Verde Kaki */}
          <button
            onClick={handleYes}
            className="w-full bg-lime-500 hover:bg-lime-600 text-black font-bold text-base md:text-lg py-4 px-6 rounded-lg transition-colors duration-200"
          >
            Sí, tengo 18 años o más
          </button>

          {/* Botón Salir - Sin background, centrado */}
          <button
            onClick={handleExit}
            className="w-full text-white font-semibold text-base md:text-lg py-3 px-6 hover:text-lime-400 transition-colors duration-200"
          >
            Salir
          </button>
        </div>

        {/* DIV 4: Juego Responsable - Verde casi negro */}
        <div className="bg-green-950 bg-opacity-80 px-6 md:px-8 py-6 md:py-8 flex flex-col md:flex-row items-center justify-center gap-4 md:gap-6">
          <div className="flex-shrink-0">
            <img
              src="/igcbet-juego-responsable.png"
              alt="Juego Responsable"
              className="h-12 md:h-14 w-auto"
            />
          </div>
          <p className="text-white text-sm md:text-base text-center md:text-left">
            Juega con responsabilidad. Al continuar, declaras tener 18 años o más.
          </p>
        </div>
      </div>
    </div>
  );
}

