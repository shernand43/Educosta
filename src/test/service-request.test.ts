import { describe, expect, it } from "vitest";

import * as serviceRequestData from "@/components/servicios/service-request-data";
import { contactData } from "@/components/contacto/contact-data";
import {
  serviceRequestCopy,
  serviceRequestWhatsAppHref,
  whatsappServiceHref,
} from "@/components/servicios/service-request-data";
import { services } from "@/components/servicios/services-data";

const firstService = services[0];
if (!firstService) throw new Error("No hay servicios definidos en services-data");

describe("solicitud de servicio desde /servicios", () => {
  it("lleva el botón Solicitar servicio al apartado Contáctanos de la página principal", () => {
    expect(serviceRequestCopy.contactTo).toBe("/");
    expect(serviceRequestCopy.contactHash).toBe("contacto");
  });

  it("usa el número oficial de WhatsApp en los enlaces", () => {
    expect(contactData.whatsappNumber).toBe("573016770529");
    expect(contactData.hasWhatsApp).toBe(true);
    expect(contactData.whatsappHref).toBe("https://wa.me/573016770529");
  });

  it("activa WhatsApp con el servicio pedido en el mensaje", () => {
    const href = serviceRequestWhatsAppHref(firstService);
    expect(href.startsWith("https://wa.me/573016770529?text=")).toBe(true);
    const text = decodeURIComponent(href.slice(href.indexOf("?text=") + "?text=".length));
    expect(text).toContain(firstService.title);
  });

  it("escribe el servicio en cualquier número que se le pase", () => {
    const href = whatsappServiceHref("https://wa.me/573001112233", firstService);
    expect(href.startsWith("https://wa.me/573001112233?text=")).toBe(true);
    const text = decodeURIComponent(href.slice(href.indexOf("?text=") + "?text=".length));
    expect(text).toContain(firstService.title);
  });

  it("ya no ofrece un borrador de correo para solicitar el servicio", () => {
    expect("serviceRequestDraft" in serviceRequestData).toBe(false);
    expect("email" in serviceRequestCopy).toBe(false);
    expect("phoneHref" in serviceRequestCopy).toBe(false);
  });
});
