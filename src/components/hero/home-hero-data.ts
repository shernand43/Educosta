import heroPhoto from "@/assets/nosotros/historia-editorial.jpg";
import heroLogo from "@/assets/nosotros/logo-educosta-blanco.png";

export const homeHeroImages = {
  heroPhoto,
  heroLogo,
};

export const homeHeroCopy = {
  eyebrow: "Servicios, libros y revistas",
  titleStart: "Todo lo que tu investigación necesita para ",
  titleKeyword1: "publicarse",
  titleMiddle: " y ",
  titleKeyword2: "llegar lejos",
  titleEnd: ".",
  bodyStart: "En ",
  bodyBrand: "EDUCOSTA",
  bodyRest:
    " reunimos servicios editoriales, libros, revistas científicas y noticias de investigación: un solo lugar para que tu trabajo se lea, se cite y llegue a donde debe.",
  ctaServices: "Ver servicios",
  ctaCatalog: "Explorar el catálogo",
};

/** Anchors the hero CTAs point at; both sections are rendered on the home page. */
export const homeHeroTargets = {
  services: "servicios",
  catalog: "libros",
} as const;
