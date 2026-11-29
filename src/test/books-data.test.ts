import { describe, expect, it } from "vitest";
import { books, bookRows, catalogueTitles } from "@/components/libros/books-data";

describe("supplied book destinations", () => {
  it("preserves the supplied destination for bebed44b-17cc-423b-b5b4-75285cb96440", () => {
    expect(books.find((book) => book.id === "bebed44b-17cc-423b-b5b4-75285cb96440")?.href).toBe("https://repositorio.cuc.edu.co/entities/publication/bebed44b-17cc-423b-b5b4-75285cb96440");
  });
  it("preserves the supplied destination for b01ac51a-9cb1-456c-9b7d-4f17a3109a8f", () => {
    expect(books.find((book) => book.id === "b01ac51a-9cb1-456c-9b7d-4f17a3109a8f")?.href).toBe("https://repositorio.cuc.edu.co/entities/publication/b01ac51a-9cb1-456c-9b7d-4f17a3109a8f");
  });
  it("preserves the supplied destination for 04769185-e8b7-49ce-ab13-fa428221dd89", () => {
    expect(books.find((book) => book.id === "04769185-e8b7-49ce-ab13-fa428221dd89")?.href).toBe("https://repositorio.cuc.edu.co/entities/publication/04769185-e8b7-49ce-ab13-fa428221dd89");
  });
  it("preserves the supplied destination for a55cb521-6276-4471-a611-84613cc449eb", () => {
    expect(books.find((book) => book.id === "a55cb521-6276-4471-a611-84613cc449eb")?.href).toBe("https://repositorio.cuc.edu.co/entities/publication/a55cb521-6276-4471-a611-84613cc449eb");
  });
  it("preserves the supplied destination for ea93a231-5055-49eb-aac4-960e1baf99bd", () => {
    expect(books.find((book) => book.id === "ea93a231-5055-49eb-aac4-960e1baf99bd")?.href).toBe("https://repositorio.cuc.edu.co/entities/publication/ea93a231-5055-49eb-aac4-960e1baf99bd");
  });
  it("preserves the supplied destination for 59d1739f-de19-40c9-9cba-64670ed417bf", () => {
    expect(books.find((book) => book.id === "59d1739f-de19-40c9-9cba-64670ed417bf")?.href).toBe("https://repositorio.cuc.edu.co/entities/publication/59d1739f-de19-40c9-9cba-64670ed417bf");
  });
  it("preserves the supplied destination for 55b4e4ab-215b-4456-b044-8e8163571892", () => {
    expect(books.find((book) => book.id === "55b4e4ab-215b-4456-b044-8e8163571892")?.href).toBe("https://repositorio.cuc.edu.co/entities/publication/55b4e4ab-215b-4456-b044-8e8163571892");
  });
  it("preserves the supplied destination for 1493e85a-e8b1-47fe-bd26-9bc5bb006956", () => {
    expect(books.find((book) => book.id === "1493e85a-e8b1-47fe-bd26-9bc5bb006956")?.href).toBe("https://repositorio.cuc.edu.co/entities/publication/1493e85a-e8b1-47fe-bd26-9bc5bb006956");
  });
  it("preserves the supplied destination for 2864b3d5-092b-4171-847c-4a93e8d3a35b", () => {
    expect(books.find((book) => book.id === "2864b3d5-092b-4171-847c-4a93e8d3a35b")?.href).toBe("https://repositorio.cuc.edu.co/entities/publication/2864b3d5-092b-4171-847c-4a93e8d3a35b");
  });
  it("preserves the supplied destination for 12e91eae-c134-4643-8fb2-cab0c1535d37", () => {
    expect(books.find((book) => book.id === "12e91eae-c134-4643-8fb2-cab0c1535d37")?.href).toBe("https://repositorio.cuc.edu.co/entities/publication/12e91eae-c134-4643-8fb2-cab0c1535d37");
  });
  it("preserves the supplied destination for eb77631b-7d87-4461-aff2-a1841f001bed", () => {
    expect(books.find((book) => book.id === "eb77631b-7d87-4461-aff2-a1841f001bed")?.href).toBe("https://repositorio.cuc.edu.co/entities/publication/eb77631b-7d87-4461-aff2-a1841f001bed");
  });
  it("preserves the supplied destination for 2f14b320-0ea6-458c-88a1-9834c4ffda3e", () => {
    expect(books.find((book) => book.id === "2f14b320-0ea6-458c-88a1-9834c4ffda3e")?.href).toBe("https://repositorio.cuc.edu.co/entities/publication/2f14b320-0ea6-458c-88a1-9834c4ffda3e");
  });
  it("preserves the supplied destination for 0277a9c6-c973-4e95-9994-3ad8ba94a575", () => {
    expect(books.find((book) => book.id === "0277a9c6-c973-4e95-9994-3ad8ba94a575")?.href).toBe("https://repositorio.cuc.edu.co/entities/publication/0277a9c6-c973-4e95-9994-3ad8ba94a575");
  });
  it("preserves the supplied destination for 3fecc32f-f01f-4e39-98be-194a2f7cf37c", () => {
    expect(books.find((book) => book.id === "3fecc32f-f01f-4e39-98be-194a2f7cf37c")?.href).toBe("https://repositorio.cuc.edu.co/entities/publication/3fecc32f-f01f-4e39-98be-194a2f7cf37c");
  });
  it("preserves the supplied destination for 57550f88-cfac-4942-bba0-51b3c26617e3", () => {
    expect(books.find((book) => book.id === "57550f88-cfac-4942-bba0-51b3c26617e3")?.href).toBe("https://repositorio.cuc.edu.co/entities/publication/57550f88-cfac-4942-bba0-51b3c26617e3");
  });
  it("preserves the supplied destination for e6f8bd57-8553-476b-8df6-e7b199ad3acb", () => {
    expect(books.find((book) => book.id === "e6f8bd57-8553-476b-8df6-e7b199ad3acb")?.href).toBe("https://repositorio.cuc.edu.co/entities/publication/e6f8bd57-8553-476b-8df6-e7b199ad3acb");
  });
  it("preserves the supplied destination for a295930e-d4be-4cab-9959-9a87f9ed6e7b", () => {
    expect(books.find((book) => book.id === "a295930e-d4be-4cab-9959-9a87f9ed6e7b")?.href).toBe("https://repositorio.cuc.edu.co/entities/publication/a295930e-d4be-4cab-9959-9a87f9ed6e7b");
  });
  it("preserves the supplied destination for 1995bc42-4f7c-4a9c-8c07-a6a611c18a9d", () => {
    expect(books.find((book) => book.id === "1995bc42-4f7c-4a9c-8c07-a6a611c18a9d")?.href).toBe("https://repositorio.cuc.edu.co/entities/publication/1995bc42-4f7c-4a9c-8c07-a6a611c18a9d");
  });
  it("keeps all 18 supplied destinations in distinct rows", () => {
    expect(bookRows.flat()).toHaveLength(18);
    expect(new Set(bookRows.flat().map((book) => book.id)).size).toBe(18);
  });
});

describe("catálogo y portadas", () => {
  it("muestra los 150 títulos del catálogo, no los del carrusel", () => {
    expect(catalogueTitles).toBe(150);
    expect(books).toHaveLength(18);
  });

  it("usa la portada de Community en alta resolución", () => {
    const cover = books.find((book) => book.id === "ea93a231-5055-49eb-aac4-960e1baf99bd")?.cover ?? "";
    expect(decodeURIComponent(cover)).toContain("Community. Prácticas comunitarias y saberes feministas - alta resolución.jpg");
  });
});
