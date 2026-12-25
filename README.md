# Portafolio de Ramón Castillo

Portafolio personal hecho con React y Vite. En lugar de bajar por una página, se recorre como un mapa: el menú de rombos está en el centro y cada sección queda en una dirección.

**[Ver el sitio](https://tounka.github.io/PortafolioRamonCastillo/)**

```
                Contacto
                   │
Tecnologías ──── Inicio ──── Mi historia
                   │
                Proyectos
```

## Qué incluye

- **Inicio:** menú de rombos y retrato con efecto de tramado en WebGL.
- **Tecnologías:** capas isométricas que se recorren solas, de la interfaz a la nube.
- **Mi historia:** mi trayectoria dibujada como ramas de Git en un SVG generado con datos.
- **Proyectos:** tres destacados con video, uno por pantalla, y un mosaico con filtros.
- **Contacto:** WhatsApp, correo y redes.
- **Cursos:** reproductor con temario y avance guardado en el navegador.

Se puede usar con ratón, rueda, dedo o flechas del teclado. Cada sección tiene su propio enlace (`#proyectos`, `#timeline`…) y funciona con el botón de regresar del navegador.

## Tecnologías

React 18, Vite, styled-components, CSS, GSAP, Framer Motion y OGL (WebGL). Se publica en GitHub Pages.

## Correrlo en local

Necesitas [Bun](https://bun.sh).

```bash
bun install
bun run start     # http://localhost:3001
bun run build     # genera dist/
bun run deploy    # compila y publica en GitHub Pages
```

## Estructura

```
src/
├── datos/                    Textos, proyectos, tecnologías e historia
├── Img/                      Capturas, videos y logos
├── ComponentesGenerales/     Efectos reutilizables
├── hooks/
└── Paginas/PaginaPrincipal/
    ├── NavegacionEspacial.jsx    El mapa: transiciones, teclado e historial
    ├── MenuRombos.jsx
    ├── Compartido/               Contenedor de sección y gestos
    └── Seccion*/                 Una carpeta por sección, con sus estilos
```

### Agregar un proyecto

1. Añádelo a la lista de `src/datos/proyectos.js`.
2. Guarda su captura en `src/Img/Mosaico/` con el nombre en minúsculas y con guiones: "MTC MAQ" es `mtc-maq.webp`.

## Créditos

`DitherVeil`, `FoldText` y `ClickSpark` parten de componentes de [React Bits](https://reactbits.dev), adaptados para este sitio.
