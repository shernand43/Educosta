import { describe, expect, it } from "vitest";
import { contactData, contactEmailDraft, contactServiceFromParam } from "@/components/contacto/contact-data";

describe("Contact email draft", () => {
  it("includes entered information and resolves the selected service", () => {
    const draft = contactEmailDraft({ name: "Ana Pérez", phone: "+57 300 123 4567", email: "ana@example.com", service: "revistas-academicas", message: "Consulta sobre mi revista & edición" });
    expect(draft.startsWith("mailto:educosta@cuc.edu.co?")).toBe(true);
    const params = new URLSearchParams(draft.split("?")[1]);
    expect(params.get("subject")).toBe("Consulta editorial: Producción y publicación de revistas académicas");
    expect(params.get("body")).toContain("Nombre: Ana Pérez\nTeléfono: +57 300 123 4567\nCorreo: ana@example.com");
    expect(params.get("body")).toContain("Consulta sobre mi revista & edición");
  });

  it("lists the seven services plus a general enquiry", () => {
    expect(contactData.services).toHaveLength(8);
  });

  it("preselects only services that exist in the form", () => {
    expect(contactServiceFromParam("metricas-cientificas")).toBe("metricas-cientificas");
    expect(contactServiceFromParam("inventado")).toBe("");
  });
});
