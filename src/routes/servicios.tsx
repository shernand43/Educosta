import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/navbar/Navbar";
import { ServiceDetail } from "@/components/servicios/ServiceDetail";
import { getServiceNavigation } from "@/components/servicios/services-data";
import { FooterSection } from "@/components/footer/FooterSection";
import { SectionDivider } from "@/components/shared/SectionDivider";

export const Route = createFileRoute("/servicios")({
  validateSearch: (search: Record<string, unknown>): { s?: string } =>
    typeof search["s"] === "string" ? { s: search["s"] } : {},
  loaderDeps: ({ search }) => ({ s: search.s }),
  loader: ({ deps }) => getServiceNavigation(deps.s),
  head: ({ loaderData }) => {
    const service = loaderData?.service;
    const title = service ? `${service.title} | Servicios EDUCOSTA` : "Servicios editoriales | EDUCOSTA";
    const description = service?.technicalSubtitle ?? "Metodología, entregables y especificaciones de los servicios editoriales de EDUCOSTA.";
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  component: ServicesPage,
});

function ServicesPage() {
  const selection = Route.useLoaderData();
  return (
    <>
      <Navbar />
      <ServiceDetail selection={selection} />
      <SectionDivider />
      <FooterSection />
    </>
  );
}