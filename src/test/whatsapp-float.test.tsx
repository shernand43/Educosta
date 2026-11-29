import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { contactData } from "@/components/contacto/contact-data";
import { WhatsAppFloatButton } from "@/components/shared/WhatsAppFloatButton";

describe("botón flotante de WhatsApp", () => {
  it("aparece con el número oficial y abre el chat en otra pestaña", () => {
    render(<WhatsAppFloatButton />);

    const link = screen.getByRole("link", { name: contactData.whatsappFloat.label });
    expect(link.getAttribute("href")).toBe("https://wa.me/573016770529");
    expect(link.getAttribute("target")).toBe("_blank");
    expect(link.getAttribute("rel")).toContain("noopener");
    expect(link.className).toContain("fixed");
  });

  it("no se muestra cuando no hay número oficial", () => {
    const { container } = render(<WhatsAppFloatButton href="" />);
    expect(container.firstChild).toBeNull();
  });
});
