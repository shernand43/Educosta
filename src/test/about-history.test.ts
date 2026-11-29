import { describe, expect, it } from "vitest";
import {
  aboutCopy,
  historyStory,
  historyTomorrow,
} from "@/components/nosotros/about-data";

describe("historia de Sobre Nosotros", () => {
  it("se cuenta en párrafos, sin línea de tiempo", () => {
    expect(historyStory.length).toBeGreaterThanOrEqual(3);
    expect(historyStory.every((paragraph) => paragraph.length > 120)).toBe(true);
    expect(aboutCopy).not.toHaveProperty("copy21");
  });

  it("narra los datos reales de la constitución de EDUCOSTA", () => {
    const text = historyStory.join(" ");
    expect(text).toContain("28 de junio de 2017");
    expect(text).toContain("Cámara de Comercio de Barranquilla");
    expect(text).toContain("Junta Directiva");
    expect(text).not.toContain("Un sueño reconocido");
  });

  it("no publica la cifra de ingresos ni el capital social", () => {
    const text = historyStory.join(" ");
    expect(text).not.toContain("630.579.029");
    expect(text).not.toContain("10.000.000");
  });

  it("conserva solo el mensaje de mañana, con su llamada a escribirnos", () => {
    expect(historyTomorrow.eyebrow).toBe("Mañana");
    expect(historyTomorrow.title).toBe("Lo que nos depara");
    expect(historyTomorrow.cta).toBe("Hablemos de tu proyecto");
    expect(historyTomorrow.body).toContain("el próximo libro");
    expect(aboutCopy).not.toHaveProperty("copy149");
    expect(aboutCopy).not.toHaveProperty("copy154");
  });
});
