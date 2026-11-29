import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

// AboutPage only needs Link from the router; a plain anchor keeps the test free of router setup.
vi.mock("@tanstack/react-router", () => ({
  Link: ({
    children,
    to = "",
    hash = "",
    className,
  }: {
    children?: React.ReactNode;
    to?: string;
    hash?: string;
    className?: string;
  }) => (
    <a href={`${to}${hash ? `#${hash}` : ""}`} className={className}>
      {children}
    </a>
  ),
}));

import { contactData } from "@/components/contacto/contact-data";
import { AboutPage } from "@/components/nosotros/AboutPage";
import { aboutCopy } from "@/components/nosotros/about-data";

function renderCta() {
  const utils = render(<AboutPage />);
  const actions = utils.container.querySelector(".cta-actions");
  if (!actions) throw new Error("No hay acciones en el cierre de Sobre Nosotros");
  return { ...utils, links: Array.from(actions.querySelectorAll("a")) };
}

describe("botones de contacto de Sobre Nosotros", () => {
  it("pone Contáctanos primero y WhatsApp después, como en el resto del sitio", () => {
    const { links } = renderCta();

    expect(links[0]?.getAttribute("href")).toBe("/#contacto");
    expect(links[0]?.textContent?.trim()).toBe("Contáctanos");
    expect(links[1]?.getAttribute("href")).toBe("https://wa.me/573016770529");
  });

  it("abre WhatsApp con el número oficial en una pestaña nueva", () => {
    renderCta();

    const link = screen.getByRole("link", { name: aboutCopy.copy126 });
    expect(link.getAttribute("href")).toBe(contactData.whatsappHref);
    expect(link.getAttribute("target")).toBe("_blank");
    expect(link.getAttribute("rel")).toContain("noopener");
  });

  it("muestra los dos botones con sus textos", () => {
    const { links } = renderCta();

    expect(links.map((link) => link.textContent?.trim())).toEqual([
      aboutCopy.copy127,
      aboutCopy.copy126,
    ]);
    expect(links[0]?.hasAttribute("disabled")).toBe(false);
  });
});
