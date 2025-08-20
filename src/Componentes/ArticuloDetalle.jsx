import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import ReactMarkdown from "react-markdown";
import { articulos } from "../articulos";

const ArticuloDetalle = () => {
  const { id } = useParams();
  const articulo = articulos.find(a => a.id === id);
  const [contenido, setContenido] = useState("");

  useEffect(() => {
    if (articulo) {
      fetch(articulo.archivo)
        .then(res => res.text())
        .then(text => setContenido(text))
        .catch(err => console.error("Error cargando el Markdown:", err));
    }
  }, [articulo]);

  if (!articulo) return <div>Artículo no encontrado</div>;
  if (!contenido) return <div>Cargando artículo...</div>;

  return (
    <div className="min-h-[calc(100vh-90px)] min-w bg-red-800">
      <h1>{articulo.titulo}</h1>
      <ReactMarkdown>{contenido}</ReactMarkdown>
      <Link to="/articulos">Volver a artículos</Link>
    </div>
  );
};

export default ArticuloDetalle;