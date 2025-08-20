// /src/components/Articulos.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import { articulos } from '../articulos';

const Articulos = () => {
  return (
    <div className="pt-[90px] min-h-[calc(100vh-90px)] relative flex flex-col items-center justify-center w-screen
                    bg-gradient-to-b from-[#2B0B00] via-[#5C2C00] to-[#1B1B0B] text-white overflow-hidden px-4 py-12">
      
      <div className="max-w-6xl w-full flex flex-col items-center text-center space-y-6">
        <h1 className="font-[Cinzel] font-bold text-white text-[clamp(2rem,6vw,4rem)] md:text-[clamp(3rem,6vw,6rem)] drop-shadow-lg">
          ARTÍCULOS
        </h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-8 w-full">
          {articulos.map((articulo) => (
            <div
              key={articulo.id}
              className="bg-[#3A1F00] bg-opacity-80 p-6 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <h3 className="font-[Cinzel] text-xl md:text-2xl font-bold text-yellow-400 mb-2">
                  {articulo.titulo}
                </h3>
                <p className="text-white text-[clamp(0.9rem,2.5vw,1rem)] md:text-[clamp(1rem,2vw,1.125rem)] leading-relaxed">
                  {articulo.descripcion}
                </p>
              </div>

              <Link to={`/articulo/${articulo.id}`}>
                <button className="mt-4 px-6 py-2 bg-yellow-500 hover:bg-yellow-400 text-black font-semibold rounded-lg shadow-lg transition-all duration-300 w-full">
                  Leer todo
                </button>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Articulos;
