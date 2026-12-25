import { useCallback, useContext, useEffect, useRef, useState } from "react";
import { crearRueda, useTeclas } from "../Compartido/gestos";
import { ContextoGeneral } from "../ContextoGeneral";

const DIRECCION = { ArrowRight: 1, ArrowDown: 1, PageDown: 1, ArrowLeft: -1, ArrowUp: -1, PageUp: -1 };
const DISTANCIA_MINIMA = 45;

/**
 * Una pantalla por gesto: rueda, dedo, ratón o teclado avanzan o retroceden un paso.
 * La última pantalla (el mosaico) sí tiene scroll y solo regresa cuando ya está hasta arriba.
 */
export const usePantallas = (activa, ultima) => {
  const { irASeccion } = useContext(ContextoGeneral);
  const [paso, setPaso] = useState(0);
  const raizRef = useRef(null);
  const pistaRef = useRef(null);
  const mosaicoRef = useRef(null);
  const ultimoScrollRef = useRef(0);

  const pasoRef = useRef(0);
  useEffect(() => {
    pasoRef.current = paso;
  }, [paso]);

  const ir = useCallback((destino) => setPaso(Math.max(0, Math.min(ultima, destino))), [ultima]);
  const enMosaico = useCallback(() => pasoRef.current === ultima, [ultima]);
  const mosaicoArriba = useCallback(
    () => mosaicoRef.current.scrollTop <= 0 && Date.now() - ultimoScrollRef.current > 250,
    [],
  );
  const alDesplazarMosaico = () => {
    ultimoScrollRef.current = Date.now();
  };

  useTeclas(activa, (tecla) => {
    const direccion = DIRECCION[tecla];
    if (!direccion) return false;
    if (tecla === "ArrowUp" && paso === 0) {
      irASeccion("main");
      return true;
    }
    const esVertical = /Down|Up/.test(tecla);
    if (enMosaico() && esVertical && !(direccion < 0 && mosaicoArriba())) {
      const distancia = tecla.startsWith("Page") ? 0.8 * mosaicoRef.current.clientHeight : 120;
      mosaicoRef.current.scrollBy({ top: direccion * distancia, behavior: "smooth" });
      return true;
    }
    ir(paso + direccion);
    return true;
  });

  useEffect(() => {
    const raiz = raizRef.current;
    const pista = pistaRef.current;
    const leerRueda = crearRueda();
    let gesto = null;
    let huboArrastre = false;

    const alGirar = (e) => {
      if (enMosaico() && !(e.deltaY < 0 && mosaicoArriba())) return;
      e.preventDefault();
      const direccion = leerRueda(e);
      if (direccion) ir(pasoRef.current + direccion);
    };

    const empezar = (x, y, desdeArriba) => {
      gesto = { x, y, distancia: 0, desdeArriba };
    };
    const mover = (x, y) => {
      const dx = x - gesto.x;
      const dy = y - gesto.y;
      const esVertical = Math.abs(dy) >= Math.abs(dx);
      const desplazaMosaico = enMosaico() && esVertical && !(dy > 0 && gesto.desdeArriba);
      gesto.distancia = desplazaMosaico ? 0 : esVertical ? dy : dx;
      if (Math.abs(gesto.distancia) > 8) {
        huboArrastre = true;
        raiz.classList.add("arrastra");
      }
      /* En los extremos la pantalla opone resistencia. */
      const enTope = (pasoRef.current === 0 && gesto.distancia > 0) || (enMosaico() && gesto.distancia < 0);
      raiz.style.setProperty("--arr", `${enTope ? gesto.distancia * 0.2 : gesto.distancia}px`);
    };
    const soltar = () => {
      if (!gesto) return;
      const { distancia } = gesto;
      gesto = null;
      raiz.classList.remove("arrastra");
      raiz.style.setProperty("--arr", "0px");
      if (Math.abs(distancia) > DISTANCIA_MINIMA) ir(pasoRef.current - Math.sign(distancia));
      /* El click llega después de soltar: se espera un momento antes de volver a aceptarlo. */
      setTimeout(() => {
        huboArrastre = false;
      }, 60);
    };

    const alTocar = ({ touches: [dedo] }) =>
      empezar(dedo.clientX, dedo.clientY, mosaicoRef.current.scrollTop <= 0);
    const alMoverDedo = (e) => {
      if (!gesto) return;
      mover(e.touches[0].clientX, e.touches[0].clientY);
      if (e.cancelable && gesto.distancia) e.preventDefault();
    };
    const alPresionar = (e) => {
      if (e.pointerType === "mouse" && e.button === 0) empezar(e.clientX, e.clientY, false);
    };
    const alMoverRaton = (e) => {
      if (gesto && e.pointerType === "mouse") mover(e.clientX, e.clientY);
    };
    const alSoltarRaton = (e) => {
      if (e.pointerType === "mouse") soltar();
    };
    const evitarArrastreNativo = (e) => e.preventDefault();
    const evitarClick = (e) => {
      if (!huboArrastre) return;
      e.preventDefault();
      e.stopPropagation();
    };

    /* Se registran a mano porque React no permite listeners no pasivos de rueda y toque. */
    const control = new AbortController();
    const { signal } = control;
    raiz.addEventListener("wheel", alGirar, { passive: false, signal });
    pista.addEventListener("touchstart", alTocar, { passive: true, signal });
    pista.addEventListener("touchmove", alMoverDedo, { passive: false, signal });
    pista.addEventListener("touchend", soltar, { signal });
    pista.addEventListener("touchcancel", soltar, { signal });
    pista.addEventListener("pointerdown", alPresionar, { signal });
    pista.addEventListener("dragstart", evitarArrastreNativo, { signal });
    pista.addEventListener("click", evitarClick, { capture: true, signal });
    window.addEventListener("pointermove", alMoverRaton, { signal });
    window.addEventListener("pointerup", alSoltarRaton, { signal });
    return () => control.abort();
  }, [enMosaico, ir, mosaicoArriba]);

  return { paso, ir, raizRef, pistaRef, mosaicoRef, alDesplazarMosaico };
};
