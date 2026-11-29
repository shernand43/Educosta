import { describe, expect, it } from "vitest";
import { aboutCopy } from "@/components/nosotros/about-data";

const TEAM = [
  { role: "Directora de EDUCOSTA", name: "Leidy Perez Coronell" },
  { role: "Diagramación y soporte tecnológico", name: "Kevin Villareal Jiménez" },
  { role: "Analista de obras académicas", name: "Jhon Moreno" },
  { role: "Analista de producción científica", name: "Maria Claudia Escobar" },
];

describe("equipo de Sobre Nosotros", () => {
  it("muestra a las cuatro personas con su cargo", () => {
    const pairs = [
      [aboutCopy.copy71, aboutCopy.copy72],
      [aboutCopy.copy74, aboutCopy.copy75],
      [aboutCopy.copy77, aboutCopy.copy78],
      [aboutCopy.copy80, aboutCopy.copy81],
    ];
    expect(pairs).toEqual(TEAM.map((member) => [member.role, member.name]));
  });

  it("ya no muestra los nombres de la plantilla anterior", () => {
    const text = Object.values(aboutCopy).join(" ");
    expect(text).not.toContain("Marta Díaz Ospino");
    expect(text).not.toContain("Andrés Polo Herrera");
    expect(text).not.toContain("Camila Rojas Vega");
    expect(text).not.toContain("Luis Mendoza Ariza");
  });
});
