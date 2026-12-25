import { useContext, useEffect, useRef, useState } from "react";
import { FaAngleLeft, FaAngleRight } from "react-icons/fa";
import { HISTORIA } from "../../../datos/historia";
import { crearRueda, useTeclas } from "../Compartido/gestos";
import { Vista, Volver } from "../Compartido/Vista";
import { ContextoGeneral, useSeccionActiva } from "../ContextoGeneral";
import { Comando } from "./Comando";
import { CARRIL_PRINCIPAL, trazar } from "./trazar";
import "./historia.css";

const ULTIMA = HISTORIA.length - 1;
const ANIOS = [2021, 2022, 2023, 2024, 2025, 2026];
const DIGITOS = [...Array(10).keys()];

export const SeccionHistoria = () => {
  const activa = useSeccionActiva("timeline");
  const { irASeccion } = useContext(ContextoGeneral);
  const [etapa, setEtapa] = useState(0);
  const [medida, setMedida] = useState({ ancho: 0, alto: 0 });
  const grafo = useRef(null);
  const raiz = useRef(null);
  const toque = useRef(null);
  const h = HISTORIA[etapa];

  const ir = (k) => setEtapa(Math.max(0, Math.min(ULTIMA, k)));
  const mover = (d) => setEtapa((e) => Math.max(0, Math.min(ULTIMA, e + d)));

  useTeclas(activa, (tecla) => {
    const d = { ArrowRight: 1, ArrowLeft: -1 }[tecla];
    if (!d) return false;
    if (d < 0 && etapa === 0) irASeccion("main");
    else mover(d);
    return true;
  });

  useEffect(() => {
    const caja = grafo.current;
    const observador = new ResizeObserver(() =>
      setMedida({ ancho: caja.clientWidth, alto: caja.clientHeight }),
    );
    observador.observe(caja);
    const nodo = raiz.current;
    const rueda = crearRueda();
    const alGirar = (e) => {
      e.preventDefault();
      const d = rueda(e);
      if (d) mover(d);
    };
    nodo.addEventListener("wheel", alGirar, { passive: false });
    return () => {
      observador.disconnect();
      nodo.removeEventListener("wheel", alGirar);
    };
  }, []);

  const { ancho, alto } = medida;
  const g = ancho ? trazar(ancho, alto) : null;

  useEffect(() => {
    if (ancho)
      grafo.current.scrollTo({
        left: trazar(ancho, alto).x(HISTORIA[etapa].inicio) - ancho / 2,
        behavior: "smooth",
      });
  }, [etapa, ancho, alto]);

  const alSoltar = (e) => {
    const x = e.changedTouches[0].clientX - (toque.current ?? 0);
    if (toque.current !== null && Math.abs(x) > 50) mover(x < 0 ? 1 : -1);
    toque.current = null;
  };

  return (
    <Vista id="timeline" activa={activa}>
      <div
        ref={raiz}
        className="his"
        style={{ "--c": h.color }}
        onTouchStart={(e) => {
          toque.current = e.touches[0].clientX;
        }}
        onTouchEnd={alSoltar}
      >
        <Volver lado="izq" />
        <Comando rama={h.rama} activa={activa} />
        <div className="grafo" ref={grafo}>
          {g && (
            <svg width={g.ancho} height={alto} role="group" aria-label="Mi historia como ramas de Git">
              {ANIOS.map((a) => (
                <text key={a} className="eje" x={g.x(a)} y={alto - 6}>
                  {a}
                </text>
              ))}
              {HISTORIA.map((e, k) => {
                const x = g.x(e.inicio);
                const y = g.y(e.carril);
                const d = g.camino(e);
                return (
                  <g
                    key={e.rama}
                    className={`r${k === etapa ? " on" : ""}`}
                    style={{ "--c": e.color, "--k": k }}
                    onClick={() => ir(k)}
                  >
                    <path className="toca" d={d} />
                    <path className="linea" pathLength="1" d={d} />
                    <path className="pulso" pathLength="1" d={d} />
                    {e.fin && <circle cx={g.x(e.fin)} cy={g.y(CARRIL_PRINCIPAL)} r="5" />}
                    <rect
                      x={x - 9}
                      y={y - 9}
                      width="18"
                      height="18"
                      rx="4"
                      transform={`rotate(45 ${x} ${y})`}
                    />
                    <text x={x + 17} y={y - 13}>
                      {e.rama}
                    </text>
                  </g>
                );
              })}
            </svg>
          )}
        </div>
        <div className="det">
          <div className="anio" aria-hidden="true">
            {[...h.anio].map((n, j) => (
              <i key={j}>
                <span style={{ transform: `translateY(${-10 * n}%)` }}>
                  {DIGITOS.map((x) => (
                    <em key={x}>{x}</em>
                  ))}
                </span>
              </i>
            ))}
          </div>
          <article key={h.rama} aria-live="polite">
            <h2>{h.nombre}</h2>
            <p className="per">{h.periodo}</p>
            <p>{h.texto}</p>
          </article>
          <div className="img" key={`img-${h.rama}`}>
            <img
              src={h.imagen}
              alt={h.nombre}
              loading="lazy"
              className={h.fondo ? "logo" : ""}
              style={{ background: h.fondo }}
            />
          </div>
        </div>
        <nav>
          <button type="button" aria-label="Etapa anterior" disabled={etapa === 0} onClick={() => mover(-1)}>
            <FaAngleLeft />
          </button>
          <button
            type="button"
            aria-label="Etapa siguiente"
            disabled={etapa === ULTIMA}
            onClick={() => mover(1)}
          >
            <FaAngleRight />
          </button>
        </nav>
      </div>
    </Vista>
  );
};
