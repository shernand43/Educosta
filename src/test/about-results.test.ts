import { describe, expect, it } from "vitest";
import { aboutCopy } from "@/components/nosotros/about-data";

describe("resultados de Sobre Nosotros", () => {
  it("muestra las tres cifras acordadas", () => {
    expect(aboutCopy.copy87).toBe("150");
    expect(aboutCopy.copy88).toBe("libros publicados");
    expect(aboutCopy.copy89).toBe("2");
    expect(aboutCopy.copy90).toBe("años de trayectoria");
    expect(aboutCopy.copy91).toBe("+300");
    expect(aboutCopy.copy92).toBe("autores acompañados");
  });

  it("no publica el porcentaje ni los reconocimientos", () => {
    expect(aboutCopy).not.toHaveProperty("copy93");
    expect(aboutCopy).not.toHaveProperty("copy94");
    expect(aboutCopy).not.toHaveProperty("copy110");
    expect(aboutCopy).not.toHaveProperty("copy111");
    expect(aboutCopy).not.toHaveProperty("copy112");
    expect(aboutCopy).not.toHaveProperty("copy113");
    expect(aboutCopy.copy114).toBe("Nos indexan y respaldan");
  });
});
