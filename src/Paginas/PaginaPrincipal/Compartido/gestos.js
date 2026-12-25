import { useEffect, useRef } from "react";

/* Escucha las flechas antes que el mapa. Si `alPulsar` devuelve true, el mapa ya no se mueve. */
export const useTeclas = (activa, alPulsar) => {
  const alPulsarRef = useRef(alPulsar);
  useEffect(() => {
    alPulsarRef.current = alPulsar;
  });

  useEffect(() => {
    if (!activa) return undefined;
    const manejar = (e) => {
      if (e.ctrlKey || e.metaKey || e.altKey || !alPulsarRef.current(e.key)) return;
      e.preventDefault();
      e.stopPropagation();
    };
    window.addEventListener("keydown", manejar, true);
    return () => window.removeEventListener("keydown", manejar, true);
  }, [activa]);
};

const PAUSA_ENTRE_GESTOS = 180;
const ESPERA_GESTO_NUEVO = 600;
const ESPERA_MISMO_GESTO = 1600;

/* Un gesto de rueda o trackpad cuenta una sola vez, aunque siga llegando inercia. Devuelve -1, 0 o 1. */
export const crearRueda = () => {
  let ultimoEvento = -Infinity;
  let ultimoGiro = -Infinity;
  return (e) => {
    const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
    const gestoNuevo = e.timeStamp - ultimoEvento > PAUSA_ENTRE_GESTOS;
    ultimoEvento = e.timeStamp;
    const espera = gestoNuevo ? ESPERA_GESTO_NUEVO : ESPERA_MISMO_GESTO;
    if (Math.abs(delta) < 6 || e.timeStamp - ultimoGiro < espera) return 0;
    ultimoGiro = e.timeStamp;
    return Math.sign(delta);
  };
};
