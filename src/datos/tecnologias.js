import { SiOpenai, SiAnthropic } from "react-icons/si";
import { BsTerminalFill } from "react-icons/bs";
import { GiWingedLeg, GiCrabClaw } from "react-icons/gi";
import { logos } from "./archivos";

/* Tecnologías con logo propio en Img/Tecnologias/logos. */
const conLogo = (nombre, logo, descripcion) => ({ nombre, logo: logos[logo], descripcion });

/* Tecnologías que usan un icono de react-icons. */
const conIcono = (nombre, Icono, color, descripcion) => ({ nombre, Icono, color, descripcion });

export const CATEGORIAS = [
  {
    nombre: "Frontend",
    color: "#FCB71C",
    descripcion: "Interfaz, estilos y experiencias web.",
    tecnologias: [
      conLogo("React", "react", "Interfaces componibles construidas con componentes reutilizables."),
      conLogo("Next.js", "nextjs", "Aplicaciones React con rendimiento, rutas y renderizado híbrido."),
      conLogo("JavaScript", "javascript", "Lógica interactiva y comportamiento dinámico en el navegador."),
      conLogo("HTML5", "html5", "Estructura semántica y accesible para interfaces web."),
      conLogo("CSS3", "css3", "Estilos responsivos, layouts y microinteracciones visuales."),
      conLogo(
        "Styled Components",
        "styledcomponents",
        "Estilos encapsulados y mantenibles directamente en React.",
      ),
    ],
  },
  {
    nombre: "Backend y datos",
    color: "#5EC8F2",
    descripcion: "Lógica, bases de datos y servicios.",
    tecnologias: [
      conLogo("Node.js", "nodejs", "Servicios backend y APIs rápidas con JavaScript."),
      conLogo("Python", "python", "Automatización, lógica de servidor y herramientas de datos."),
      conLogo("PostgreSQL", "postgresql", "Base de datos relacional robusta para información crítica."),
      conLogo("Supabase", "supabase", "Backend abierto con PostgreSQL, auth y tiempo real."),
      conLogo("Firebase", "firebase", "Autenticación, datos y servicios cloud para productos web."),
    ],
  },
  {
    nombre: "CMS y e-commerce",
    color: "#C49BFF",
    descripcion: "Gestión de contenido y tiendas online.",
    tecnologias: [
      conLogo("Stripe", "stripe", "Pagos online seguros integrados al producto."),
      conLogo("Shopify", "shopify", "Tiendas online configuradas para vender con flexibilidad."),
      conLogo("WooCommerce", "woocommerce", "Comercio electrónico integrado dentro de WordPress."),
      conLogo("WordPress", "wordpress", "Sitios administrables y experiencias editoriales personalizadas."),
    ],
  },
  {
    nombre: "IA y agentes",
    color: "#FF8A6B",
    descripcion: "Modelos, asistentes y agentes de código.",
    tecnologias: [
      conIcono("ChatGPT", SiOpenai, "#fff", "Modelos de OpenAI integrados en flujos y productos."),
      conIcono("Anthropic", SiAnthropic, "#D97757", "Claude para asistentes, análisis y automatización."),
      conIcono("OpenCode", BsTerminalFill, "#fff", "Agente de código open source en la terminal."),
      conIcono("Hermes", GiWingedLeg, "#E8C46A", "Agente Hermes para tareas autónomas."),
      conIcono("OpenClaw", GiCrabClaw, "#FF5A4E", "Asistente personal open source basado en agentes."),
    ],
  },
  {
    nombre: "Cloud y flujo",
    color: "#6EE7A0",
    descripcion: "Infraestructura, despliegue y control de versiones.",
    tecnologias: [
      conLogo("GitHub", "github", "Control de versiones, colaboración y despliegues de código."),
      conLogo(
        "Google Cloud",
        "googlecloud",
        "Infraestructura cloud escalable para aplicaciones y servicios.",
      ),
    ],
  },
];
