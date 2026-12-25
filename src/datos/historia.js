import universidad from "../Img/TimeLine/imgUniversidad.webp";
import gerente from "../Img/TimeLine/imgGerente.webp";
import practicas from "../Img/TimeLine/imgPracticas.webp";
import sitioRandom from "../Img/TimeLine/sitioRandom.webp";
import freelance from "../Img/TimeLine/freelance.webp";

/* inicio/fin en años con decimales; sin fin = sigue vigente. carril: 0 arriba, 2 la línea principal. */
export const HISTORIA = [
  {
    nombre: "Universidad",
    rama: "main",
    carril: 2,
    color: "#fcb71c",
    anio: "2021",
    periodo: "Desde 2021",
    inicio: 2021,
    imagen: universidad,
    texto:
      "Inicié la carrera de Ingeniería en Software en la UAdeO. Esta etapa ha sido fundamental para fortalecer mis conocimientos técnicos y crecer profesionalmente.",
  },
  {
    nombre: "Gerencia",
    rama: "gerencia",
    carril: 1,
    color: "#ff9a5c",
    anio: "2023",
    periodo: "2023 – 2025",
    inicio: 2023,
    fin: 2025,
    imagen: gerente,
    texto:
      "Asumí el reto de ocupar un puesto gerencial. Crecí en liderazgo y gestión, y en 2025 decidí cerrar ese ciclo para enfocarme por completo en el área tecnológica.",
  },
  {
    nombre: "iNNCi Lab",
    rama: "innci-lab",
    carril: 3,
    color: "#7fd1ae",
    anio: "2025",
    periodo: "Enero 2025 – hoy",
    inicio: 2025,
    imagen: practicas,
    fondo: "#fff",
    texto:
      "Colaboro como prestador de servicios en el desarrollo de soluciones web para clientes y para el equipo: retos técnicos nuevos, apoyo a compañeros y procesos más ágiles.",
  },
  {
    nombre: "Sitio Random",
    rama: "sitio-random",
    carril: 0,
    color: "#8ab8ff",
    anio: "2025",
    periodo: "Agosto 2025 – agosto 2026",
    inicio: 2025.6,
    fin: 2026.6,
    imagen: sitioRandom,
    fondo: "#1c1c1a",
    texto:
      "Desarrollador Full Stack. Diseñé y desarrollé soluciones web escalables con Next.js, orientadas al crecimiento de cada negocio.",
  },
  {
    nombre: "Freelance",
    rama: "freelance",
    carril: 1,
    color: "#ffe08a",
    anio: "2026",
    periodo: "Actualidad",
    inicio: 2026,
    imagen: freelance,
    texto:
      "Proyectos independientes para distintos sectores: CIMA Coaching, el catálogo de MTC MAQ, las reservas de Explore Mazatlán y el ERP de Traalma.",
  },
];
