import { expect, it } from "vitest";
import { featuredBooks } from "@/components/libros/books-data";

it("leaves Liderazgo motivacional without a destination for now", () => {
  const book = featuredBooks.find((item) => item.id === "star-01");
  expect(book).toBeDefined();
  expect(book?.href).toBeUndefined();
});

it("leaves Memorias del patriarca without a destination for now", () => {
  const book = featuredBooks.find((item) => item.id === "star-02");
  expect(book).toBeDefined();
  expect(book?.href).toBeUndefined();
});
