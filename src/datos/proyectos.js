import { capturas, portadas, videos } from "./archivos";

/* "MTC MAQ" → "mtc-maq": así se llaman la captura (Img/Mosaico) y el video (Img/Video) de cada proyecto. */
const slug = (texto) =>
  texto
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

/* El orden de la lista es el orden en que aparecen en el mosaico. */
export const PROYECTOS = [
  {
    nombre: "MTC MAQ",
    descripcion:
      "Sitio para MTC MAQ, distribuidor de maquinaria de pavimentación y compactación. Incluye un inventario consultable por unidad con fotos y detalles, secciones separadas de renta y venta de equipo nuevo y usado, y cotización a un clic desde cada ficha.",
    tecnologias: ["Next.js", "React", "JavaScript"],
    url: "https://mtcmaq.com/",
  },
  {
    nombre: "CIMA Coaching",
    descripcion:
      "Sitio web para CIMA Coaching, firma de coaching empresarial y personal. Presenta sus servicios para personas, equipos y empresas, el catálogo de talleres y los próximos cursos con inscripción en línea y contacto directo por WhatsApp.",
    tecnologias: ["Next.js", "React", "JavaScript"],
    url: "https://cimacoaching.com/",
  },
  {
    nombre: "WOP",
    descripcion:
      "Desarrollé las herramientas web de WOP junto con Sitio Random, un proyecto enfocado en estación de servicios moderna que combina autolavado, cafetería y tienda de conveniencia en un mismo lugar.",
    tecnologias: ["Next.js", "React", "JavaScript"],
    url: "https://wopmx.com",
  },
  {
    nombre: "FiscalizaT",
    descripcion:
      "Desarrollé las herramientas web de FiscalizaT en colaboración con Sitio Random, una plataforma digital orientada a simplificar la gestión contable y administrativa de negocios.",
    tecnologias: ["Next.js", "React", "JavaScript"],
    url: "https://fiscalizat.com.mx/",
  },
  {
    nombre: "Exnocoach",
    descripcion:
      "Sitio web para Exnocoach, escuela y consultoría orientada a empresas familiares y procesos de sucesión. El proyecto combina una experiencia visual corporativa con secciones informativas, cursos y contacto directo.",
    tecnologias: ["Next.js", "HTML5", "CSS3", "JavaScript"],
    url: "https://escueladeherederos.mx/",
  },
  {
    nombre: "Grow to Go",
    descripcion:
      "Desarrollo de plataforma estratégica para Grow To Go, una firma líder en efectividad empresarial. El sitio proyecta una imagen corporativa sólida y facilita la conexión con servicios de planeación, análisis y rentabilidad mediante una arquitectura web optimizada.",
    tecnologias: ["Next.js", "CSS3", "JavaScript"],
    url: "https://growtogo.com.mx/",
  },
  {
    nombre: "Traalma",
    descripcion:
      "ERP interno para Traalma, empresa de reclutamiento y atracción de talento. El sistema centraliza la gestión de candidatos y procesos de empleo profesionales, incorporando integraciones con WhatsApp para agilizar la comunicación operativa.",
    tecnologias: ["Next.js", "React", "JavaScript"],
  },
  {
    nombre: "Promedix México",
    descripcion:
      "Sitio web para Promedix México, marca enfocada en la importación y distribución de equipo médico especializado. La landing page comunica confianza, contacto rápido y acceso claro a soluciones tecnológicas para el sector salud.",
    tecnologias: ["WordPress"],
  },
  {
    nombre: "ATG",
    descripcion:
      "Sitio web corporativo para ATG, empresa mexicana especializada en soportería y canalización eléctrica. Desarrollado en colaboración con Sitio Random.",
    tecnologias: ["WordPress"],
    url: "https://atgrecubrimientos.com",
  },
  {
    nombre: "iNNCi Lab",
    descripcion:
      "Landing page para iNNCi Lab, empresa dedicada a la inocuidad alimenticia, calidad e higiene industrial. Facilita el acceso a servicios de control microbiológico, análisis fisicoquímicos y asesoría especializada.",
    tecnologias: ["WordPress"],
    url: "https://inncilab.com/",
  },
  {
    nombre: "GAVA Logística",
    descripcion:
      "Implementación de la sección de Logística Integral para Productos GAVA, optimizando la presentación de servicios de transporte y distribución internacional. La interfaz destaca la cobertura global y la infraestructura estratégica del grupo, fortaleciendo su presencia digital en el sector industrial.",
    tecnologias: ["Next.js", "CSS3", "JavaScript"],
    url: "https://productosgava.com/es/logistica_integral.html",
  },
  {
    nombre: "Explore Mazatlán",
    descripcion:
      "Plataforma turística integral diseñada para Explore Mazatlán (MazaTours). El sitio facilita la reserva de paquetes especiales, tours personalizados y servicios de transporte privado, ofreciendo una experiencia de usuario fluida para los visitantes que buscan explorar los puntos más emblemáticos de Mazatlán.",
    tecnologias: ["Next.js", "Tailwind", "CSS3", "HTML5"],
    url: "https://exploremaztours.com/",
  },
  {
    nombre: "Cronos Atelier 3D",
    descripcion:
      "Landing para Cronos Atelier 3D, taller de impresión 3D en Guadalajara. Muestra bustos hechos a partir de una foto, prototipos y repuestos con una galería de modelos 3D interactivos, explica los materiales (PLA, PETG, TPU y resina HD) e incluye un cotizador en línea.",
    tecnologias: ["Next.js", "React", "Tailwind"],
    url: "https://cronosat.com/",
  },
  {
    nombre: "The White Cat",
    descripcion:
      "Landing para The White Cat, cafetería de waffles y café de especialidad en Huentitán, Guadalajara. Presenta el menú, el café en bolsa, horarios y ubicación con botón de cómo llegar, y está optimizada para búsquedas locales.",
    tecnologias: ["Next.js", "React", "Tailwind"],
    url: "https://thewhitecatcoffee.com/",
  },
  {
    nombre: "Traalma Landing",
    descripcion:
      "Nueva landing para Traalma, agencia de reclutamiento y selección de personal en Guadalajara. Separa el recorrido para empresas y para candidatos, con servicios, proceso de trabajo, vacantes, preguntas frecuentes y contacto directo por WhatsApp.",
    tecnologias: ["Next.js", "React", "Tailwind"],
    url: "https://traalma-propuesta.luisarraca.workers.dev/",
  },
  {
    nombre: "BGA México",
    descripcion:
      "Sitio web para BGA México, firma de auditoría de TI y seguridad para ERP, bases de datos y servidores. Presenta sus servicios, metodología y riesgos que atiende, con preguntas frecuentes y acceso directo para agendar un diagnóstico.",
    tecnologias: ["Next.js", "React"],
    url: "https://bga-preview.luisarraca.workers.dev/",
  },
  {
    nombre: "Smile Depot",
    descripcion:
      "Desarrollo de plataforma e-commerce especializada en suministros dentales para Smile Depot, implementada sobre la infraestructura de Shopify. El sitio ofrece una experiencia de compra optimizada para profesionales del sector dental, con una gestión eficiente de categorías, productos clínicos y de laboratorio, y promociones dinámicas.",
    tecnologias: ["Shopify", "CSS3", "JavaScript"],
    url: "https://smiledepot.mx/",
  },
  {
    nombre: "Zaldo",
    descripcion:
      "Aplicación web para gestión financiera personal. Permite administrar múltiples cuentas, visualizar el histórico de movimientos e interpretar métricas mensuales de gastos e ingresos de forma centralizada.",
    tecnologias: ["HTML5", "CSS3", "JavaScript", "React", "Firebase"],
    url: "https://zaldo-desarrollo.netlify.app/",
  },
  {
    nombre: "Invitación de Boda",
    descripcion:
      "Plataforma de invitaciones digitales responsivas y personalizables para bodas y eventos especiales, optimizada para móviles.",
    tecnologias: ["HTML5", "CSS3", "JavaScript", "React"],
    url: "https://te-invito-a-mi-evento.netlify.app/",
  },
  {
    nombre: "Portafolio iNNCi",
    descripcion:
      "Colección de soluciones desarrolladas en colaboración con iNNCi. Incluye sistemas de gestión interna, landing pages dinámicas y proyectos web públicos enriquecidos con integración de recursos 3D.",
    tecnologias: ["HTML5", "CSS3", "JavaScript", "React", "WordPress"],
    url: "https://aaaaajflsksjs.my.canva.site/portafolio-innci",
  },
  {
    nombre: "EUG Roofing",
    descripcion:
      "Sitio para empresa de techado residencial y comercial en el sur de California, con servicios de reemplazo, reparación y mantenimiento de techos.",
    tecnologias: ["WordPress", "Elementor"],
    url: "https://eugroofing.com",
  },
  {
    nombre: "Rivas Edge Construction",
    descripcion:
      "Empresa familiar de Los Ángeles dedicada a remodelación de cocinas y baños, pintura, techado, drywall y construcción general residencial.",
    tecnologias: ["WordPress", "Elementor"],
    url: "https://rivasedgeconstruction.com",
  },
  {
    nombre: "Magic Marble & Tile",
    descripcion:
      "Negocio familiar de segunda generación especializado en fabricación de mármol y piedra para cocinas y baños con acabados de alta calidad.",
    tecnologias: ["WordPress", "Elementor"],
    url: "https://magicmarbleandtile.com",
  },
  {
    nombre: "EM General Contractor",
    descripcion:
      "Contratista general en San Diego con más de 10 años de experiencia en construcción residencial y comercial de precisión y calidad.",
    tecnologias: ["WordPress", "Elementor"],
    url: "https://emgeneralcontractor.com",
  },
  {
    nombre: "Rainy Time Roofing",
    descripcion:
      "Empresa de techado confiable en Redlands, California, enfocada en comunicación honesta, trabajo de calidad y soluciones duraderas.",
    tecnologias: ["WordPress", "Elementor"],
    url: "https://rainytimeroofinginc.com",
  },
  {
    nombre: "Pro-Mexas Painting Corp",
    descripcion:
      "Empresa familiar de pintura residencial y comercial en el condado de San Diego, con preparación cuidadosa y acabados duraderos garantizados.",
    tecnologias: ["WordPress", "Elementor"],
    url: "https://promexaspainting.com",
  },
  {
    nombre: "Burrito Tile & Stone",
    descripcion:
      "Contratistas profesionales de piso y piedra en Anaheim, California, especializados en instalaciones de azulejo, mármol y acabados de calidad.",
    tecnologias: ["WordPress", "Elementor"],
    url: "https://burritotileandstone.com",
  },
  {
    nombre: "Procoat Drywall Inc.",
    descripcion:
      "Instalación, acabado, remodelación y reparación profesional de drywall para hogares y negocios en Santee y el condado de San Diego.",
    tecnologias: ["WordPress", "Elementor"],
    url: "https://procoatdrywallinc.com",
  },
  {
    nombre: "Avellaneda Construction",
    descripcion:
      "Contratista general con más de 30 años de experiencia construyendo proyectos residenciales y comerciales en el norte y sur de California.",
    tecnologias: ["WordPress", "Elementor"],
    url: "https://lightseagreen-gerbil-425464.hostingersite.com",
  },
  {
    nombre: "Iraheta Prime Pro Construction",
    descripcion:
      "Constructora licenciada y asegurada en el condado de Los Ángeles, especializada en construcción nueva, remodelaciones y proyectos a la medida.",
    tecnologias: ["WordPress", "Elementor"],
    url: "https://irahetaprimeconstruction.com",
  },
  {
    nombre: "MS Landscaping",
    descripcion:
      "Empresa de paisajismo y hardscape con más de 20 años de experiencia en Torrance, Palos Verdes y Redondo Beach, California.",
    tecnologias: ["WordPress", "Elementor"],
    url: "https://mslandscapepros.com",
  },
].map((proyecto) => ({ ...proyecto, imagen: capturas[slug(proyecto.nombre)] }));

const destacar = (proyecto, velocidad = 1) => ({
  ...proyecto,
  video: videos[slug(proyecto.nombre)],
  portada: portadas[slug(proyecto.nombre)],
  velocidad,
});
const buscar = (nombre) => PROYECTOS.find((proyecto) => proyecto.nombre === nombre);

/* Los tres favoritos, uno por pantalla. */
export const DESTACADOS = [
  destacar(buscar("The White Cat"), 0.6),
  destacar({
    nombre: "Dynapac PROTAC",
    descripcion:
      "Página de producto para MTC MAQ: una extendedora que riega la emulsión y tiende el asfalto en una sola pasada. La máquina se explica paso a paso al bajar.",
    tecnologias: ["Next.js", "React", "JavaScript"],
    url: "https://mtcmaq.com/protac/",
  }),
  destacar(buscar("Explore Mazatlán")),
];

export const MOSAICO = PROYECTOS.filter(
  ({ nombre, imagen }) => imagen && !DESTACADOS.some((destacado) => destacado.nombre === nombre),
);
