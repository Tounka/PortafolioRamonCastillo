import { useState } from "react";
import { MOSAICO } from "../../../datos/proyectos";

const FILTROS = ["Todos", "Next.js", "React", "WordPress", "Shopify"].map((nombre) => ({
  nombre,
  proyectos: nombre === "Todos" ? MOSAICO : MOSAICO.filter((p) => p.tecnologias.includes(nombre)),
}));

const Ficha = ({ proyecto, orden }) => {
  const Caja = proyecto.url ? "a" : "div";
  const enlace = proyecto.url && { href: proyecto.url, target: "_blank", rel: "noopener noreferrer" };
  return (
    <Caja className="ficha" style={{ "--j": orden % 6 }} {...enlace}>
      <img src={proyecto.imagen} alt={proyecto.nombre} loading="lazy" decoding="async" />
      <b>{proyecto.nombre}</b>
      <span>{proyecto.tecnologias.join(" · ")}</span>
    </Caja>
  );
};

export const Mosaico = ({ mosaicoRef, visible, ...pantalla }) => {
  const [filtro, setFiltro] = useState(FILTROS[0]);
  return (
    <div ref={mosaicoRef} className={`pane todos${visible ? " on" : ""}`} {...pantalla}>
      <h3 className="mas">Más proyectos</h3>
      <div className="filtros">
        {FILTROS.map((f) => (
          <button
            key={f.nombre}
            type="button"
            className={f === filtro ? "on" : ""}
            aria-pressed={f === filtro}
            onClick={() => setFiltro(f)}
          >
            {f.nombre} <em>{f.proyectos.length}</em>
          </button>
        ))}
      </div>
      <div className="mos">
        {filtro.proyectos.map((p, orden) => (
          <Ficha key={p.nombre} proyecto={p} orden={orden} />
        ))}
      </div>
    </div>
  );
};
