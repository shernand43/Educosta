import { cleanup, fireEvent, render } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { BooksSection } from "@/components/libros/BooksSection";

afterEach(() => { cleanup(); vi.unstubAllGlobals(); });

function setup() {
  vi.stubGlobal("matchMedia", () => ({ matches: false }));
  const { container } = render(<BooksSection />);
  const row = container.querySelector(".books-fade");
  const link = row?.querySelector("a");
  if (!row || !link) throw new Error("Missing book row");
  return { row, link };
}

function pointer(target: Element, type: string, x: number) {
  fireEvent(target, new MouseEvent(type, { bubbles: true, clientX: x, button: 0 }));
}

function click(link: Element, detail = 1) {
  const event = new MouseEvent("click", { bubbles: true, cancelable: true, detail });
  // Prevent external navigation after observing the carousel's capture handler.
  let blocked = false;
  let reachedLink = false;
  link.addEventListener("click", (e) => { reachedLink = true; blocked = e.defaultPrevented; e.preventDefault(); }, { once: true });
  link.dispatchEvent(event);
  return blocked || !reachedLink;
}

describe("book pointer interactions", () => {
  it("allows a normal click with minor pointer movement", () => {
    const { row, link } = setup();
    pointer(link, "pointerdown", 100);
    pointer(row, "pointermove", 103);
    pointer(link, "pointerup", 103);
    expect(click(link)).toBe(false);
  });

  it("blocks a drag release but allows the next click", () => {
    const { row, link } = setup();
    pointer(link, "pointerdown", 100);
    pointer(row, "pointermove", 180);
    pointer(row, "pointerup", 180);
    const event = new MouseEvent("click", { bubbles: true, cancelable: true, detail: 1 });
    fireEvent(link, event);
    expect(event.defaultPrevented).toBe(true);
    pointer(link, "pointerdown", 100);
    pointer(link, "pointerup", 100);
    expect(click(link)).toBe(false);
  });

  it("allows selection after the browser cancels a gesture", () => {
    const { row, link } = setup();
    pointer(link, "pointerdown", 100);
    pointer(row, "pointermove", 180);
    pointer(row, "pointercancel", 180);
    expect(click(link)).toBe(false);
  });
});