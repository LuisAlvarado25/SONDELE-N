import React from 'react';

const Contacto = () => {
  return (
    <div className="min-h-[calc(100vh-90px)] relative flex flex-col items-center justify-center w-screen 
                    bg-gradient-to-b from-[#1B1B0B] via-[#2B0B00] to-[#5C2C00] text-white overflow-hidden px-4">

      {/* Capa de decoración tipo textura */}
      <div className="absolute inset-0 bg-[url('/textures/selva.jpg')] bg-cover bg-center opacity-20 pointer-events-none"></div>

      {/* Contenido */}
      <div className="relative flex flex-col items-center text-center space-y-6 max-w-3xl w-full">
        {/* Título principal */}
        <h1 className="font-[Cinzel] font-bold text-white text-[clamp(2rem,6vw,4rem)] md:text-[clamp(3rem,6vw,6rem)] drop-shadow-lg">
          CONTACTO
        </h1>

        {/* Subtítulo */}
        <h2 className="font-[Cinzel] text-yellow-400 text-[clamp(1.5rem,4vw,3rem)] md:text-[clamp(2rem,5vw,4rem)] drop-shadow-md">
          Hablemos de tu proyecto
        </h2>

        {/* Formulario */}
        <form className="w-full max-w-lg flex flex-col space-y-4 mt-4">
          <input
            type="text"
            placeholder="Nombre"
            className="px-4 py-3 rounded-lg bg-white text-black placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-yellow-500 transition"
          />
          <input
            type="email"
            placeholder="Correo electrónico"
            className="px-4 py-3 rounded-lg bg-white text-black placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-yellow-500 transition"
          />
          <textarea
            placeholder="Mensaje"
            rows={5}
            className="px-4 py-3 rounded-lg bg-white text-black placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-yellow-500 transition resize-none"
          />
          <button
            type="submit"
            className="px-6 py-3 bg-yellow-500 hover:bg-yellow-400 text-black font-semibold rounded-lg shadow-lg transition-all duration-300 text-[clamp(1rem,3vw,1.5rem)]"
          >
            Enviar
          </button>
        </form>
      </div>
    </div>
  );
};

export default Contacto;
