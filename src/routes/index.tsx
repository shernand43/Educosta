import { createFileRoute } from "@tanstack/react-router";

import { Navbar } from "@/components/navbar/Navbar";
import { HomeHero } from "@/components/hero/HomeHero";
import { JournalsSection } from "@/components/revistas/JournalsSection";
import { BooksSection } from "@/components/libros/BooksSection";
import { SectionDivider } from "@/components/shared/SectionDivider";
import { ServicesSection } from "@/components/servicios/ServicesSection";
import { NewsSection } from "@/components/noticias/NewsSection";
import { ContactSection } from "@/components/contacto/ContactSection";
import { FooterSection } from "@/components/footer/FooterSection";

export const Route = createFileRoute("/")({
  validateSearch: (search: Record<string, unknown>): { servicio?: string } =>
    typeof search["servicio"] === "string" ? { servicio: search["servicio"] } : {},
  head: () => ({
    meta: [
      { title: "Servicios, publicaciones y noticias | EDUCOSTA" },
      {
        name: "description",
        content:
           "Servicios editoriales, libros, revistas científicas y noticias de investigación de EDUCOSTA, Editorial Universitaria de la Costa.",
      },
      { property: "og:title", content: "Servicios, publicaciones y noticias | EDUCOSTA" },
      {
        property: "og:description",
        content: "Explora los servicios editoriales, libros, revistas y noticias de investigación de EDUCOSTA.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
    <Navbar />
    <main id="inicio" className="min-h-screen bg-background">
      <HomeHero />
      <ServicesSection />
      <SectionDivider />
      <BooksSection />
      <SectionDivider />
      <JournalsSection />
      <SectionDivider />
      <NewsSection />
      <SectionDivider />
      <ContactSection />
    </main>
    <SectionDivider />
    <FooterSection />
    </>
  );
}
