import { describe, expect, it } from "vitest";
import { circularNewsIndex, newsGroupStart } from "@/components/noticias/news-navigation";
import { newsItems } from "@/components/noticias/news-data";

describe("Noticias carousel rules", () => {
  it("contains nine cards", () => expect(newsItems).toHaveLength(9));
  it("advances one card with the side arrow", () => expect(circularNewsIndex(0, 1)).toBe(1));
  it("returns one card with the side arrow", () => expect(circularNewsIndex(4, -1)).toBe(3));
  it("continues from card nine to card one", () => expect(circularNewsIndex(8, 1)).toBe(0));
  it("returns from card one to card nine", () => expect(circularNewsIndex(0, -1)).toBe(8));
  it("selects groups of three with the indicators", () => {
    expect([0, 1, 2].map(newsGroupStart)).toEqual([0, 3, 6]);
  });
  it("includes the user's Instagram publication", () => {
    expect(newsItems[0]?.href).toBe("https://www.instagram.com/p/Db9LKzPpk-d/");
  });
});