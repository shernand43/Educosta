import { contactData } from "@/components/contacto/contact-data";

export const serviceRequestCopy = {
  button: "Solicitar servicio",
  heading: "¿Listo para empezar?",
  body: "Cuéntanos qué necesitas y te enviamos una propuesta con alcance, tiempos y documentos requeridos.",
  whatsappLabel: "Contáctanos por WhatsApp",
  whatsappPendingTitle: "Número oficial pendiente",
  contactTo: "/" as const,
  contactHash: "contacto" as const,
  privacyPolicyLabel: contactData.privacyPolicy.label,
};

/** Enlace de WhatsApp para un número dado, con el servicio ya escrito en el mensaje. */
export function whatsappServiceHref(base: string, service: { title: string }) {
  if (!base) return "";
  return `${base}?text=${encodeURIComponent(`Hola, quiero solicitar el servicio: ${service.title}`)}`;
}

/** Enlace con el número oficial; vacío mientras no esté asignado. */
export function serviceRequestWhatsAppHref(service: { title: string }) {
  return whatsappServiceHref(contactData.whatsappHref, service);
}
