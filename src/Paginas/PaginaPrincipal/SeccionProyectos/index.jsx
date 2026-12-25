import { DESTACADOS } from "../../../datos/proyectos";
import { Vista, Volver } from "../Compartido/Vista";
import { useSeccionActiva } from "../ContextoGeneral";
import { Destacado } from "./Destacado";
import { Mosaico } from "./Mosaico";
import { usePantallas } from "./usePantallas";
import "./proyectos.css";

const ULTIMA = DESTACADOS.length;
const PASOS = [...DESTACADOS.map((p) => p.nombre), "Más proyectos"];

export const SeccionProyectos = () => {
  const activa = useSeccionActiva("proyectos");
  const { paso, ir, raizRef, pistaRef, mosaicoRef, alDesplazarMosaico } = usePantallas(activa, ULTIMA);

  /* --d es la distancia a la pantalla visible; React 18 solo escribe `inert` si es texto. */
  const pantalla = (k) => ({
    visible: k === paso,
    style: { "--d": k - paso },
    inert: k === paso ? undefined : "",
  });

  return (
    <Vista id="proyectos" activa={activa}>
      <div ref={raizRef} className={`pro${paso === ULTIMA ? " fin" : ""}`}>
        <Volver lado="arr" />
        <h2>Proyectos</h2>
        <div className="pista" ref={pistaRef}>
          {DESTACADOS.map((p, k) => (
            <Destacado
              key={p.nombre}
              proyecto={p}
              reproducir={activa && k === paso}
              precargar={activa && k === paso + 1}
              {...pantalla(k)}
            />
          ))}
          <Mosaico mosaicoRef={mosaicoRef} onScroll={alDesplazarMosaico} {...pantalla(ULTIMA)} />
        </div>
        <nav className="pasos" aria-label="Proyectos">
          {PASOS.map((nombre, k) => (
            <button
              key={nombre}
              type="button"
              className={k === paso ? "on" : ""}
              aria-label={nombre}
              aria-current={k === paso}
              onClick={() => ir(k)}
            >
              <i />
            </button>
          ))}
        </nav>
      </div>
    </Vista>
  );
};
