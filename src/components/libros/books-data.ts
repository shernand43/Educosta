import c0 from "@/assets/libros/3C.c. 2.0 comunicación, capitalismo, y crítica en la Colombia digital.jpg";
import c1 from "@/assets/libros/Análisis de requerimiento para la implementación de Laboratorios Remotos.jpg";
import c2 from "@/assets/libros/Articulación Pedagogía - Tecnología.jpg";
import c3 from "@/assets/libros/Aspectos generales de la potestad punitiva del Estado.jpg";
import c4 from "@/assets/libros/Calidad ambiental y contaminantes emergentes una mirada hacia la cienaga de Mallorquin y Arroyo Leon.jpg";
import c5 from "@/assets/libros/Ciclón ¡la investigación es la vía! Apropiación Social y Conformación de Comunidades.jpg";
import c6 from "@/assets/libros/Coastal risk.jpg";
import community from "@/assets/libros/Community. Prácticas comunitarias y saberes feministas - alta resolución.jpg";
import c8 from "@/assets/libros/Comunicación política en la esfera pública digital representaciones, poder y subjevitidades.jpg";
import c9 from "@/assets/libros/Contemporary trends in legal and political knowledge.jpg";
import c10 from "@/assets/libros/DOCEO Reflexiones desde la enseñanza y el aprendizaje de la Arquitectura Vol.3.jpg";
import c11 from "@/assets/libros/Del lenguaje y la comunicación .jpg";
import c12 from "@/assets/libros/Dialéctica de los estímulos.jpg";
import c13 from "@/assets/libros/Guía de buenas prácticas de educación inclusiva.jpg";
import c14 from "@/assets/libros/Las 100 empresas más grande del departamento del Atlántico ﻿.jpg";
import c15 from "@/assets/libros/No violencia, perdón y reconciliación.jpg";
import comunicacionPolitica from "@/assets/libros/Comunicación política, relaciones de poder y opinión pública en la Red.jpg";
import clausulasAbusivas from "@/assets/libros/Las cláusulas abusivas en las normas de protección al consumidor.jpg";
import liderazgo from "@/assets/libros/liderazgo motivacional.jpg.jpeg";
import memorias from "@/assets/libros/memorias del patriarca.jpeg";

export type Book = { id: string; title: string; cover?: string; href: string };
export type FeaturedBook = { id: string; title: string; cover: string; href?: string };

// Titles and destinations supplied in imagenes.zip / libros/links.txt.
export const books: Book[] = [
  { id: "bebed44b-17cc-423b-b5b4-75285cb96440", title: "No violencia, perdón y reconciliación", href: "https://repositorio.cuc.edu.co/entities/publication/bebed44b-17cc-423b-b5b4-75285cb96440", cover: c15 },
  { id: "b01ac51a-9cb1-456c-9b7d-4f17a3109a8f", title: "Las 100 empresas más grande del departamento del Atlántico", href: "https://repositorio.cuc.edu.co/entities/publication/b01ac51a-9cb1-456c-9b7d-4f17a3109a8f", cover: c14 },
  { id: "04769185-e8b7-49ce-ab13-fa428221dd89", title: "Aspectos generales de la potestad punitiva del Estado", href: "https://repositorio.cuc.edu.co/entities/publication/04769185-e8b7-49ce-ab13-fa428221dd89", cover: c3 },
  { id: "a55cb521-6276-4471-a611-84613cc449eb", title: "Coastal risk", href: "https://repositorio.cuc.edu.co/entities/publication/a55cb521-6276-4471-a611-84613cc449eb", cover: c6 },
  { id: "ea93a231-5055-49eb-aac4-960e1baf99bd", title: "Community. Prácticas socioculturales y narrativas transmedia", href: "https://repositorio.cuc.edu.co/entities/publication/ea93a231-5055-49eb-aac4-960e1baf99bd", cover: community },
  { id: "59d1739f-de19-40c9-9cba-64670ed417bf", title: "Comunicación política, relaciones de poder y opinión pública en la Red", href: "https://repositorio.cuc.edu.co/entities/publication/59d1739f-de19-40c9-9cba-64670ed417bf", cover: comunicacionPolitica },
  { id: "55b4e4ab-215b-4456-b044-8e8163571892", title: "Contemporary trends in legal and political knowledge", href: "https://repositorio.cuc.edu.co/entities/publication/55b4e4ab-215b-4456-b044-8e8163571892", cover: c9 },
  { id: "2864b3d5-092b-4171-847c-4a93e8d3a35b", title: "3C.c. 2.0 comunicación, capitalismo, y crítica en la Colombia digital", href: "https://repositorio.cuc.edu.co/entities/publication/2864b3d5-092b-4171-847c-4a93e8d3a35b", cover: c0 },
  { id: "12e91eae-c134-4643-8fb2-cab0c1535d37", title: "Análisis de requerimiento para la implementación de Laboratorios Remotos", href: "https://repositorio.cuc.edu.co/entities/publication/12e91eae-c134-4643-8fb2-cab0c1535d37", cover: c1 },
  { id: "eb77631b-7d87-4461-aff2-a1841f001bed", title: "Articulación Pedagogía - Tecnología", href: "https://repositorio.cuc.edu.co/entities/publication/eb77631b-7d87-4461-aff2-a1841f001bed", cover: c2 },
  { id: "2f14b320-0ea6-458c-88a1-9834c4ffda3e", title: "Calidad ambiental y contaminantes emergentes: una mirada hacia la cienaga de Mallorquín y Arroyo León", href: "https://repositorio.cuc.edu.co/entities/publication/2f14b320-0ea6-458c-88a1-9834c4ffda3e", cover: c4 },
  { id: "0277a9c6-c973-4e95-9994-3ad8ba94a575", title: "Ciclón ¡la investigación es la vía! Apropiación Social y Conformación de Comunidades", href: "https://repositorio.cuc.edu.co/entities/publication/0277a9c6-c973-4e95-9994-3ad8ba94a575", cover: c5 },
  { id: "1493e85a-e8b1-47fe-bd26-9bc5bb006956", title: "Del lenguaje y la comunicación", href: "https://repositorio.cuc.edu.co/entities/publication/1493e85a-e8b1-47fe-bd26-9bc5bb006956", cover: c11 },
  { id: "3fecc32f-f01f-4e39-98be-194a2f7cf37c", title: "Las cláusulas abusivas en las normas de protección al consumidor", href: "https://repositorio.cuc.edu.co/entities/publication/3fecc32f-f01f-4e39-98be-194a2f7cf37c", cover: clausulasAbusivas },
  { id: "57550f88-cfac-4942-bba0-51b3c26617e3", title: "Comunicación política en la esfera pública digital: representaciones, poder y subjevitidades", href: "https://repositorio.cuc.edu.co/entities/publication/57550f88-cfac-4942-bba0-51b3c26617e3", cover: c8 },
  { id: "e6f8bd57-8553-476b-8df6-e7b199ad3acb", title: "Dialéctica de los estímulos", href: "https://repositorio.cuc.edu.co/entities/publication/e6f8bd57-8553-476b-8df6-e7b199ad3acb", cover: c12 },
  { id: "a295930e-d4be-4cab-9959-9a87f9ed6e7b", title: "DOCEO Reflexiones desde la enseñanza y el aprendizaje de la Arquitectura Vol.3", href: "https://repositorio.cuc.edu.co/entities/publication/a295930e-d4be-4cab-9959-9a87f9ed6e7b", cover: c10 },
  { id: "1995bc42-4f7c-4a9c-8c07-a6a611c18a9d", title: "Guía de buenas prácticas de educación inclusiva", href: "https://repositorio.cuc.edu.co/entities/publication/1995bc42-4f7c-4a9c-8c07-a6a611c18a9d", cover: c13 },
];

// Each title appears in only one row; missing covers retain their real links.
export const bookRows: [Book[], Book[]] = [books.slice(0, 9), books.slice(9)];

/** Títulos del catálogo completo. El carrusel muestra una selección, no los 150. */
export const catalogueTitles = 150;

// Featured covers are supplied; repository destinations await the user.
export const featuredBooks: FeaturedBook[] = [
  { id: "star-01", title: "Liderazgo motivacional", cover: liderazgo },
  { id: "star-02", title: "Memorias del patriarca", cover: memorias },
];
