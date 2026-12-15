export default function AgeVerification() {
  const handleYes = () => {
    // Guardar en localStorage que el usuario verificó edad
    localStorage.setItem('ageVerified', 'true');
    // Redirigir o mostrar contenido
    window.location.href = 'https://www.icgbet.com';
  };

  const handleExit = () => {
    window.close();
  };

  return (
    <div
      className="min-h-screen w-full flex flex-col items-center justify-center px-4 md:px-0"
      style={{
        backgroundImage: 'url(/igcbet-fondo-movil.webp)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed',
      }}
    >
      {/* Cambiar fondo en desktop */}
      <style>{`
        @media (min-width: 1024px) {
          body {
            background-image: url('/igcbet-fondo-escritorio.webp') !important;
          }
        }
      `}</style>

      {/* Card contenedor */}
      <div className="w-full max-w-md md:max-w-lg bg-black bg-opacity-40 border-2 border-lime rounded-3xl p-6 md:p-8 backdrop-blur-sm flex flex-col gap-6">
        
        {/* Header: Logo y sello 18+ */}
        <div className="flex justify-between items-start gap-4">
          <img
            src="/igcbet-logo.png"
            alt="iGCBET Logo"
            className="h-12 md:h-14 w-auto"
          />
          <div className="bg-black bg-opacity-60 border-2 border-white rounded-full w-16 h-16 flex items-center justify-center flex-shrink-0">
            <span className="text-white font-bold text-lg">18+</span>
          </div>
        </div>

        {/* Imagen cabecera multideporte */}
        <div className="w-full rounded-xl overflow-hidden border-2 border-lime">
          <img
            src="/igcbet-cabecera-multideporte.webp"
            alt="Multideporte"
            className="w-full h-auto"
          />
        </div>

        {/* Título */}
        <div className="text-center">
          <h1 className="text-white text-3xl md:text-4xl font-bold">
            ¿Tienes <span className="text-lime">18 años</span>
            <br />o más?
          </h1>
        </div>

        {/* Botón principal */}
        <button
          onClick={handleYes}
          className="w-full bg-lime text-black font-bold text-lg md:text-xl py-4 px-6 rounded-full hover:bg-lime hover:opacity-90 transition-all duration-200 flex items-center justify-center gap-2 group"
        >
          Sí, tengo 18 años o más
          <span className="group-hover:translate-x-1 transition-transform">→</span>
        </button>

        {/* Botón Salir */}
        <button
          onClick={handleExit}
          className="w-full text-white font-semibold text-lg py-3 px-6 rounded-full border-2 border-white hover:bg-white hover:bg-opacity-10 transition-all duration-200"
        >
          Salir
        </button>

        {/* Footer: Disclaimer */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm md:text-base border-t-2 border-white border-opacity-20 pt-6">
          <div className="flex items-center gap-2">
            <img
              src="/igcbet-juego-responsable.png"
              alt="Juego Responsable"
              className="h-8 md:h-10 w-auto"
            />
          </div>
          <p className="text-white text-opacity-80">
            Juega con responsabilidad. Al continuar, declaras tener 18 años o más.
          </p>
        </div>
      </div>
    </div>
  );
}
