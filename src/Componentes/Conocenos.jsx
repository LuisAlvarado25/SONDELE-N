import React from 'react';

const Conocenos = () => {
  return (
    <div className="min-h-[calc(100vh-90px)] relative flex flex-col items-center justify-center w-screen 
                    bg-gradient-to-b from-[#2B0B00] via-[#5C2C00] to-[#1B1B0B] text-white overflow-hidden px-4">

      {/* Capa de decoración tipo textura */}
      <div className="absolute inset-0 bg-[url('/textures/selva.jpg')] bg-cover bg-center opacity-20 pointer-events-none"></div>

      {/* Contenido */}
      <div className="relative flex flex-col items-center text-center space-y-6 max-w-4xl">
        {/* Título principal */}
        <h1 className="font-[Cinzel] font-bold text-white text-[clamp(2rem,6vw,4rem)] md:text-[clamp(3rem,6vw,6rem)] drop-shadow-lg">
          CONÓCENOS
        </h1>

        {/* Subtítulo */}
        <h2 className="font-[Cinzel] text-yellow-400 text-[clamp(1.5rem,4vw,3rem)] md:text-[clamp(2rem,5vw,4rem)] drop-shadow-md">
          Nuestra historia y pasión
        </h2>

        {/* Párrafo descriptivo */}
        <p className="text-white text-[clamp(1rem,3vw,1.25rem)] md:text-[clamp(1.125rem,2.5vw,1.5rem)] leading-relaxed max-w-3xl">
          En Son de León nos mueve la pasión por la música y la cultura afrocubana. Cada nota, cada ritmo y cada movimiento
          cuentan una historia que conecta tradición y modernidad. Ven y descubre nuestro universo, lleno de energía y
          alma.
        </p>

        {/* Botón */}
        <button className="mt-4 px-8 py-3 bg-yellow-500 hover:bg-yellow-400 text-black font-semibold rounded-lg shadow-lg transition-all duration-300 text-[clamp(1rem,3vw,1.5rem)]">
          Explorar más
        </button>
      </div>
    </div>
  );
};

export default Conocenos;
