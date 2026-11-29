import { describe, expect, it } from "vitest";

import { navigationItems } from "@/components/navbar/navbar-data";
import { serviceIndexFromHash } from "@/components/servicios/services-data";

describe("Navbar destinations", () => {
  it("opens Sobre Nosotros as a page instead of the footer", () => {
    expect(navigationItems.find((item) => item.id === "sobre-nosotros")?.href).toBe("/sobre-nosotros");
  });
  it("connects Contáctanos to the existing contact section", () => {
    expect(navigationItems.find((item) => item.id === "contacto")?.href).toBe("#contacto");
  });

  it("offers only working Explorar destinations while Autores has no section", () => {
    const explore = navigationItems.find((item) => item.id === "explorar");
    expect(explore?.children?.map((child) => child.href)).toEqual([
      "#libros",
      "#revistas",
      "#noticias",
    ]);
    expect(explore?.children?.some((child) => child.label === "Autores")).toBe(false);
  });

  it("provides a distinct destination for each of the seven services", () => {
    const serviceLinks = navigationItems.find((item) => item.id === "servicios")?.children;
    expect(serviceLinks).toHaveLength(7);
    expect(new Set(serviceLinks?.map((child) => child.href)).size).toBe(7);
  });
});

describe("Service hash navigation", () => {
  it("selects the fourth service from its navigation hash", () => {
    expect(serviceIndexFromHash("#servicio-04")).toBe(3);
  });

  it("ignores hashes that do not identify a service", () => {
    expect(serviceIndexFromHash("#contacto")).toBe(-1);
  });
});
