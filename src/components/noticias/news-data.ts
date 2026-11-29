import topInvestigadores from "@/assets/noticias/investigadores-top-2.jpg";
import publicaArticulo from "@/assets/noticias/publica-articulo-cientifico.jpg";
import evaluacionAlzheimer from "@/assets/noticias/evaluacion-alzheimer.jpg";

export type NewsItem = {
  id: string;
  category: string;
  kind: "research" | "book" | "journal";
  title: string;
  description: string;
  date: string;
  source: string;
  href?: string;
  image?: { src: string; alt: string; position?: string };
};

const featured: NewsItem[] = [
  {
    id: "news-1",
    category: "Investigación",
    kind: "research",
    title: "Ocho investigadores CUC entre el top 2 % de los científicos más citados del mundo",
    description: "La Universidad de la Costa suma ocho investigadores al top 2 % de los científicos más citados del mundo, elaborado por Stanford University y Elsevier.",
    date: "",
    source: "Universidad de la Costa",
    href: "https://www.instagram.com/p/Db9LKzPpk-d/",
    image: { src: topInvestigadores, alt: "Pieza gráfica: ocho investigadores CUC entre el top 2 % de los científicos más citados del mundo", position: "center 25%" },
  },
  {
    id: "news-2",
    category: "Revistas",
    kind: "journal",
    title: "Publica tu artículo científico en Jurídicas CUC y Módulo Arquitectura CUC",
    description: "Jurídicas CUC (Q2 Scopus, Q2 WoS, Publindex A1) y Módulo Arquitectura CUC (Q2 Scopus, Publindex A2) reciben artículos. Más información en educosta@cuc.edu.co.",
    date: "",
    source: "EDUCOSTA",
    href: "https://www.instagram.com/p/Db9LKzPpk-d/",
    image: { src: publicaArticulo, alt: "Revistas Jurídicas CUC y Módulo Arquitectura CUC indexadas en Scopus", position: "center 35%" },
  },
  {
    id: "news-3",
    category: "Investigador CUC",
    kind: "research",
    title: "Una evaluación para detectar el Alzheimer: de 240 a menos de 25 minutos",
    description: "Conoce al Dr. Ernesto Barceló Martínez, investigador en evaluación neuropsicológica, envejecimiento, funciones cognitivas y enfermedad de Alzheimer.",
    date: "",
    source: "EDUCOSTA",
    href: "https://www.instagram.com/p/DcgaOcSlsS4/",
    image: { src: evaluacionAlzheimer, alt: "Dr. Ernesto Barceló Martínez, investigador CUC en Alzheimer", position: "center 20%" },
  },
];

// Remaining slots keep placeholder copy until real news is supplied.
const placeholders: NewsItem[] = Array.from({ length: 6 }, (_, index) => ({
  id: `news-${index + 4}`,
  category: "Lorem Ipsum",
  kind: index % 3 === 0 ? "research" : index % 3 === 1 ? "journal" : "book",
  title: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
  description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
  date: "Lorem Ipsum",
  source: "Lorem Ipsum",
}));

export const newsItems: NewsItem[] = [...featured, ...placeholders];
