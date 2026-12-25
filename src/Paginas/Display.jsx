import styled from "styled-components";

/* Una casilla del mapa: ocupa toda la pantalla y solo se ve cuando está activa. */
export const Seccion = styled.section`
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  width: 100%;
  max-width: 100%;
  height: 100vh;
  height: 100dvh;
  overflow: hidden;
  background-color: black;
  opacity: ${(props) => (props.$activa ? 1 : 0)};
  pointer-events: ${(props) => (props.$activa ? "auto" : "none")};
  transition: opacity 0.6s ease;
`;
