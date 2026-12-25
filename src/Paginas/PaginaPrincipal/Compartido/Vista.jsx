import { useContext } from "react";
import { FaAngleDown, FaAngleLeft, FaAngleRight, FaAngleUp } from "react-icons/fa";
import { Seccion } from "../../Display";
import { ContextoGeneral } from "../ContextoGeneral";
import "./vista.css";

const FLECHAS = { izq: FaAngleLeft, der: FaAngleRight, arr: FaAngleUp, aba: FaAngleDown };

/* Contenedor de una sección del mapa. Fuera de la vista sus animaciones se detienen; al entrar empiezan de nuevo. */
export const Vista = ({ id, activa, children }) => (
  <Seccion id={id} $activa={activa}>
    <div className={`vista${activa ? " activa" : ""}`}>{children}</div>
  </Seccion>
);

/* Rombo amarillo que regresa al menú. */
export const Volver = ({ lado }) => {
  const { irASeccion } = useContext(ContextoGeneral);
  const Flecha = FLECHAS[lado];
  return (
    <button
      type="button"
      className={`volver v-${lado}`}
      aria-label="Volver al menú"
      onClick={() => irASeccion("main")}
    >
      <Flecha />
    </button>
  );
};
