import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/navbar/Navbar";
import { AboutPage } from "@/components/nosotros/AboutPage";
import { FooterSection } from "@/components/footer/FooterSection";
import { SectionDivider } from "@/components/shared/SectionDivider";

export const Route = createFileRoute("/sobre-nosotros")({
  head: () => ({
    meta: [
      { title: "Sobre Nosotros — Conócenos | EDUCOSTA" },
      {
        name: "description",
        content:
          "Conoce la historia, misión, visión, valores y equipo de EDUCOSTA, Editorial Universitaria de la Costa.",
      },
      { property: "og:title", content: "Sobre Nosotros — Conócenos | EDUCOSTA" },
      {
        property: "og:description",
        content: "Las personas, los valores y la historia detrás de cada publicación de EDUCOSTA.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AboutRoute,
});

function AboutRoute() {
  return (
    <>
      <Navbar />
      <AboutPage />
      <SectionDivider />
      <FooterSection />
    </>
  );
}
