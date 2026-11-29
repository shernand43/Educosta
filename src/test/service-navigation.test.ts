import { describe, expect, it } from "vitest";
import { getServiceNavigation, services } from "@/components/servicios/services-data";

describe("Service selection", () => {
  it("selects the service identified by the shared query slug", () => {
    expect(getServiceNavigation("indexacion-de-revistas").service?.number).toBe("06");
    expect(getServiceNavigation("indexacion-de-revistas").index).toBe(5);
  });

  it("defaults to the first service for missing or unknown selections", () => {
    expect(getServiceNavigation().service?.number).toBe("01");
    expect(getServiceNavigation("no-existe").service?.number).toBe("01");
  });

  it("provides adjacent services without leaving the catalog at either end", () => {
    const middle = getServiceNavigation("revistas-academicas");
    expect(middle.previous?.slug).toBe("proyectos-de-investigacion");
    expect(middle.next?.slug).toBe("edicion-de-publicaciones");
    expect(getServiceNavigation("articulos-cientificos").previous).toBeUndefined();
    expect(getServiceNavigation("metricas-cientificas").next).toBeUndefined();
  });

  it("automatically includes a newly appended service in selection and pagination", () => {
    const template = services[0];
    if (!template) throw new Error("Missing catalog fixture");
    const added = { ...template, number: "08", slug: "servicio-adicional" };
    services.push(added);
    try {
      expect(getServiceNavigation("servicio-adicional").service).toBe(added);
      expect(getServiceNavigation("metricas-cientificas").next).toBe(added);
    } finally {
      services.pop();
    }
  });
});