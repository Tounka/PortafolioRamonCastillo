import { useEffect, useState } from "react";
import { PROYECTOS } from "../../../datos/proyectos";
import { CATEGORIAS } from "../../../datos/tecnologias";
import { Vista, Volver } from "../Compartido/Vista";
import { useSeccionActiva } from "../ContextoGeneral";
import "./tecnologias.css";

const TOTAL = CATEGORIAS.length;
const PASO = 4200;
const PAUSA = 14000;

const Logo = ({ de: { Icono, color, logo } }) =>
  Icono ? (
    <i className="ico" style={{ color }}>
      <Icono />
    </i>
  ) : (
    <img className="ico" src={logo} alt="" />
  );

export const SeccionTecnologias = () => {
  const activa = useSeccionActiva("tecnologias");
  const [capa, setCapa] = useState(0);
  const [auto, setAuto] = useState(true);
  const actual = CATEGORIAS[capa];
  const usos = PROYECTOS.filter((p) => actual.tecnologias.some((t) => p.tecnologias.includes(t.nombre)));

  /* Se recorre sola; si alguien elige una capa, espera antes de seguir. */
  useEffect(() => {
    if (!activa) return undefined;
    const reloj = setTimeout(
      () => {
        setCapa((c) => (c + 1) % TOTAL);
        setAuto(true);
      },
      auto ? PASO : PAUSA,
    );
    return () => clearTimeout(reloj);
  }, [activa, capa, auto]);

  const elegir = (k) => {
    setCapa(k);
    setAuto(false);
  };
  const inclinar = (e) => {
    if (e.pointerType !== "mouse") return;
    const gira = e.currentTarget.querySelector(".gira");
    gira.style.transform = `translate(${(e.clientX / window.innerWidth - 0.5) * 26}px, ${(e.clientY / window.innerHeight - 0.5) * 18}px)`;
  };

  return (
    <Vista id="tecnologias" activa={activa}>
      <div className={`tec${auto ? " auto" : ""}`} onPointerMove={inclinar}>
        <header>
          <h2>Tecnologías</h2>
          <p className="sub">Las herramientas con las que construyo, de la interfaz a la nube.</p>
          <div className="capas">
            {CATEGORIAS.map((c, k) => (
              <button
                key={c.nombre}
                type="button"
                className={k === capa ? "on" : ""}
                aria-pressed={k === capa}
                style={{ "--c": c.color }}
                onClick={() => elegir(k)}
              >
                <span>{c.nombre}</span>
              </button>
            )).reverse()}
          </div>
        </header>
        <div className="iso">
          <div className="gira">
            <div className="pila">
              {CATEGORIAS.map((c, k) => (
                <div
                  key={c.nombre}
                  className={`placa${k === capa ? " on" : ""}${k > capa ? " sube" : ""}`}
                  style={{ "--k": k, "--c": c.color }}
                  onClick={() => elegir(k)}
                >
                  {c.tecnologias.map((t, j) => (
                    <span key={t.nombre} className="salta" style={{ "--j": j }}>
                      <Logo de={t} />
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
        <aside key={capa}>
          <h3 style={{ color: actual.color }}>{actual.nombre}</h3>
          <p>{actual.descripcion}</p>
          <ul>
            {actual.tecnologias.map((t, j) => (
              <li key={t.nombre} style={{ "--j": j }}>
                <Logo de={t} />
                <div>
                  <b>{t.nombre}</b>
                  <span>{t.descripcion}</span>
                </div>
              </li>
            ))}
          </ul>
          {usos.length > 1 && (
            <p className="usos">
              En {usos.length} proyectos, como {usos[0].nombre} y {usos[1].nombre}
            </p>
          )}
        </aside>
        <Volver lado="der" />
      </div>
    </Vista>
  );
};
