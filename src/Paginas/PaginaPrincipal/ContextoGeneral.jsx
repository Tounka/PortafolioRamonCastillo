import { createContext, useCallback, useContext, useMemo, useState } from "react";

export const ContextoGeneral = createContext();

export const ContextoProviderGeneral = ({ children }) => {
  const [seccionSeleccionada, setSeccionSeleccionada] = useState("main");
  const [navegar, setNavegar] = useState(null);

  /* NavegacionEspacial registra aquí su función para que cualquier sección pueda moverse por el mapa. */
  const registrarNavegacion = useCallback((navegacion) => setNavegar(() => navegacion), []);
  const irASeccion = useCallback((seccion) => navegar?.(seccion), [navegar]);

  const valor = useMemo(
    () => ({ seccionSeleccionada, setSeccionSeleccionada, registrarNavegacion, irASeccion }),
    [seccionSeleccionada, registrarNavegacion, irASeccion],
  );
  return <ContextoGeneral.Provider value={valor}>{children}</ContextoGeneral.Provider>;
};

export const useSeccionActiva = (id) => useContext(ContextoGeneral).seccionSeleccionada === id;
