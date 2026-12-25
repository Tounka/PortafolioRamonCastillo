import { useEffect, useState } from "react";

/* Escribe `git checkout <rama>` letra por letra. */
export const Comando = ({ rama, activa }) => {
  const [texto, setTexto] = useState("");
  useEffect(() => {
    if (!activa) return undefined;
    const completo = `git checkout ${rama}`;
    let n = 0;
    setTexto("");
    const reloj = setInterval(() => {
      n += 1;
      setTexto(completo.slice(0, n));
      if (n >= completo.length) clearInterval(reloj);
    }, 26);
    return () => clearInterval(reloj);
  }, [rama, activa]);
  return (
    <p className="cmd">
      <span>ramon@portafolio</span> <b>{texto}</b>
    </p>
  );
};
