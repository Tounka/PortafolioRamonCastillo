import { useEffect, useRef } from "react";
import { FaExternalLinkAlt } from "react-icons/fa";

const Video = ({ proyecto, reproducir, precargar }) => {
  const ref = useRef(null);

  useEffect(() => {
    const video = ref.current;
    video.playbackRate = proyecto.velocidad;
    if (reproducir) video.play().catch(() => {}); /* el navegador puede bloquearlo: queda la portada */
    else video.pause();
  }, [reproducir, proyecto]);

  return (
    <video
      ref={ref}
      src={proyecto.video}
      poster={proyecto.portada}
      muted
      loop
      playsInline
      preload={reproducir || precargar ? "auto" : "none"}
      aria-label={`Recorrido de ${proyecto.nombre} en una laptop`}
    />
  );
};

export const Destacado = ({ proyecto, visible, reproducir, precargar, ...pantalla }) => (
  <article className={`pane lap${visible ? " on" : ""}`} {...pantalla}>
    <Video proyecto={proyecto} reproducir={reproducir} precargar={precargar} />
    <div>
      <h3>{proyecto.nombre}</h3>
      <p>{proyecto.descripcion}</p>
      <p className="chips">
        {proyecto.tecnologias.map((t) => (
          <span key={t}>{t}</span>
        ))}
      </p>
      <a className="btn" href={proyecto.url} target="_blank" rel="noopener noreferrer">
        Ver sitio <FaExternalLinkAlt />
      </a>
    </div>
  </article>
);
