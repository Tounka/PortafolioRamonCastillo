/* Archivos indexados por nombre, sin ruta ni extensión: { "mtc-maq": "/assets/mtc-maq-abc123.webp" } */
const porNombre = (archivos) =>
  Object.fromEntries(
    Object.entries(archivos).map(([ruta, url]) => [
      ruta
        .split("/")
        .pop()
        .replace(/\.\w+$/, ""),
      url,
    ]),
  );

export const logos = porNombre(
  import.meta.glob("../Img/Tecnologias/logos/*.svg", { eager: true, import: "default" }),
);
export const capturas = porNombre(
  import.meta.glob("../Img/Mosaico/*.webp", { eager: true, import: "default" }),
);
export const videos = porNombre(import.meta.glob("../Img/Video/*.mp4", { eager: true, import: "default" }));
export const portadas = porNombre(
  import.meta.glob("../Img/Video/*.webp", { eager: true, import: "default" }),
);
