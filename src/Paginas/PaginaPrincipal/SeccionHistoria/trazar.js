const PRIMER_ANIO = 2021;
const ANIOS_VISIBLES = 5.98;
export const CARRIL_PRINCIPAL = 2;

/* Geometría del grafo: dónde cae cada año y carril, y el trazo SVG de cada rama. */
export const trazar = (anchoVisible, alto) => {
  const ancho = Math.max(anchoVisible, 860);
  const fin = ancho - 12;
  const paso = (alto - 74) / 3;
  const x = (anio) => 16 + ((anio - PRIMER_ANIO) / ANIOS_VISIBLES) * (ancho - 40);
  const y = (carril) => 34 + carril * paso;

  const camino = (rama) => {
    const x1 = x(rama.inicio);
    const y1 = y(rama.carril);
    const base = y(CARRIL_PRINCIPAL);
    if (rama.carril === CARRIL_PRINCIPAL) return `M ${x1} ${base} H ${fin}`;

    /* Sale de la rama principal con una curva y, si terminó, vuelve a unirse a ella. */
    const r = Math.min(46, paso);
    const x0 = x1 - r;
    const salida = `M ${x0} ${base} C ${x0 + r / 2} ${base} ${x0 + r / 2} ${y1} ${x1} ${y1}`;
    if (!rama.fin) return `${salida} H ${fin}`;
    const x2 = x(rama.fin);
    return `${salida} H ${x2 - r} C ${x2 - r / 2} ${y1} ${x2 - r / 2} ${base} ${x2} ${base}`;
  };

  return { ancho, x, y, camino };
};
