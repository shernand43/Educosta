import { services as serviceCatalog } from "@/components/servicios/services-data";
import policyAsset from "@/assets/legal/politica-tratamiento-datos-personales.pdf";

/** Número oficial de WhatsApp (con código de país, sin +). */
const whatsappNumber = "573016770529";

export const contactData = {
  privacyPolicy: {
    href: policyAsset,
    label: "Política de tratamiento de datos personales",
  },
  kicker: "Canales de atención",
  title: "Contáctanos",
  subtitle: "¿Tienes dudas sobre publicaciones, revistas científicas o asesorías? Escríbenos.",
  phone: "(+57) 605 336 2200",
  phoneHref: "tel:+576053362200",
  phoneDescription: "Línea de atención editorial y soporte a investigadores. Lunes a viernes de 8:00 a.m. a 5:00 p.m.",
  whatsappNumber,
  hasWhatsApp: whatsappNumber.length > 0,
  whatsappHref: whatsappNumber ? `https://wa.me/${whatsappNumber}` : "",
  /** Texto del botón flotante que acompaña al usuario en todas las páginas. */
  whatsappFloat: {
    label: "Escríbenos por WhatsApp",
    shortLabel: "WhatsApp",
  },
  email: "educosta@cuc.edu.co",
  emailDescription: "Envíanos tus propuestas editoriales, consultas sobre indexación o solicitudes institucionales.",
  services: [
    ...serviceCatalog.map((service) => ({ value: service.slug, label: service.title })),
    { value: "otro", label: "Consulta general" },
  ],
};

export function contactEmailDraft(fields: { name: string; phone: string; email: string; service: string; message: string }) {
  const service = contactData.services.find((option) => option.value === fields.service)?.label ?? fields.service;
  const body = `Nombre: ${fields.name}\nTeléfono: ${fields.phone}\nCorreo: ${fields.email}\nServicio: ${service}\n\n${fields.message}\n\nAutorizo el tratamiento de mis datos según la Ley 1581 de 2012.`;
  return `mailto:${contactData.email}?subject=${encodeURIComponent(`Consulta editorial: ${service}`)}&body=${encodeURIComponent(body)}`;
}

/** Devuelve el servicio del formulario solo si existe en la lista; si no, vacío. */
export function contactServiceFromParam(value: unknown) {
  return typeof value === "string" && contactData.services.some((option) => option.value === value) ? value : "";
}
