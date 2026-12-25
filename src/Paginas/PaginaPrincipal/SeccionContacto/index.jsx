import { useState } from "react";
import { FaEnvelope, FaFacebookF, FaInstagram, FaMapMarkerAlt, FaPhoneAlt, FaWhatsapp } from "react-icons/fa";
import { CONTACTO as C } from "../../../datos/contacto";
import foto from "../../../Img/RamonCastillo.webp";
import { Vista, Volver } from "../Compartido/Vista";
import { useSeccionActiva } from "../ContextoGeneral";
import "./contacto.css";

const MENSAJE = encodeURIComponent("Hola, Ramón. Vi tu portafolio y quiero platicarte de una vacante.");
const ASUNTO = encodeURIComponent("Vacante para Ramón Castillo");
const RAMA = "M 0 90 H 330 C 460 90 440 230 570 230";
const externo = { target: "_blank", rel: "noopener noreferrer" };

export const SeccionContacto = () => {
  const activa = useSeccionActiva("contacto");
  const [copiado, setCopiado] = useState(false);
  const copiarCorreo = async () => {
    try {
      await navigator.clipboard.writeText(C.correo);
    } catch {
      return;
    }
    setCopiado(true);
    setTimeout(() => setCopiado(false), 1400);
  };

  return (
    <Vista id="contacto" activa={activa}>
      <div className="con">
        <svg className="hilo" viewBox="0 0 1440 460" preserveAspectRatio="none" aria-hidden="true">
          <path className="equipo" pathLength="1" d="M 0 230 H 1440" />
          <path pathLength="1" d={`${RAMA} H 720`} />
          <path className="pulso" pathLength="1" d={`${RAMA} H 1440`} />
        </svg>
        <span className="et e1">ramon-castillo</span>
        <span className="et e2">tu-equipo</span>
        <div className="nodo">
          <i />
          <div className="rfoto">
            <div>
              <img src={foto} alt="Ramón Castillo" />
            </div>
          </div>
        </div>
        <div className="txt">
          <p className="cmd">
            git merge <span>ramon-castillo</span>
          </p>
          <h2>¿Me sumo a tu equipo?</h2>
          <p className="sub">
            Soy Ramón Castillo, desarrollador Full Stack. Trabajo con React y Next.js, y también he liderado
            equipos. Cuéntame de la vacante.
          </p>
          <div className="acc">
            <a className="btn" href={`${C.whatsapp}?text=${MENSAJE}`} {...externo}>
              <FaWhatsapp /> Escribir por WhatsApp
            </a>
            <a className="btn sec" href={`mailto:${C.correo}?subject=${ASUNTO}`}>
              <FaEnvelope /> Enviar un correo
            </a>
          </div>
          <p className="otros">
            <button type="button" title="Copiar correo" onClick={copiarCorreo}>
              <FaEnvelope /> {copiado ? "Correo copiado" : C.correo}
            </button>
            <a href={C.telefonoEnlace}>
              <FaPhoneAlt /> {C.telefono}
            </a>
            <span>
              <FaMapMarkerAlt /> {C.lugar}
            </span>
            <a href={C.instagram} {...externo}>
              <FaInstagram /> Instagram
            </a>
            <a href={C.facebook} {...externo}>
              <FaFacebookF /> Facebook
            </a>
          </p>
        </div>
        <Volver lado="aba" />
      </div>
    </Vista>
  );
};
