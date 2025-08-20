import React from 'react';
import logo from '../assets/SONLOGO.png';

const Inicio = () => {
  return (
    <div className="min-h-[calc(100vh-90px)] relative flex items-center justify-center w-screen 
                    bg-gradient-to-b from-[#5C2C00] via-[#2B0B00] to-[#1B1B0B] text-white overflow-hidden">

      {/* Capa de decoración tipo textura */}
      <div className="absolute inset-0 bg-[url('/textures/selva.jpg')] bg-cover bg-center opacity-20 pointer-events-none"></div>

      {/* Contenido */}
      <div className="relative flex flex-col items-center text-center space-y-6 px-4">
        {/* Logo con animación */}
        <img 
          src={logo} 
          alt="Son de León" 
          className="w-64 md:w-80 lg:w-96 drop-shadow-xl animate-logoEntrance" 
        />

        {/* Texto principal responsive */}
        <h1 className="font-[Cinzel] font-bold text-white 
                       text-[clamp(2rem,5vw,4rem)] md:text-[clamp(3rem,6vw,6rem)]">
          BIENVENIDOS AL PORTAL
        </h1>
        <h2 className="font-[Cinzel] text-yellow-400 drop-shadow-md 
                       text-[clamp(1.5rem,4vw,3rem)] md:text-[clamp(2.5rem,5vw,5rem)]">
          SON DE LEÖN
        </h2>

     
      </div>

      {/* Animaciones personalizadas */}
      <style jsx>{`
        @keyframes logoEntrance {
          0% { opacity: 0; transform: scale(0.8); }
          100% { opacity: 1; transform: scale(1); }
        }

        @keyframes logoPulse {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.05); }
        }

        .animate-logoEntrance {
          animation: logoEntrance 1s ease-out forwards, logoPulse 2s ease-in-out 1s infinite;
        }
      `}</style>
    </div>
  );
};

export default Inicio;
