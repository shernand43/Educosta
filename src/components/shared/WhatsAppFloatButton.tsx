import { contactData } from "@/components/contacto/contact-data";
import { WhatsAppIcon } from "./WhatsAppIcon";

/**
 * Botón flotante de WhatsApp: queda fijo en la esquina inferior derecha y acompaña
 * al usuario mientras recorre cualquier página. Sin número oficial no se muestra.
 */
export function WhatsAppFloatButton({ href = contactData.whatsappHref }: { href?: string }) {
  if (!href) return null;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={contactData.whatsappFloat.label}
      className="group fixed bottom-5 right-5 z-40 inline-flex items-center rounded-full border border-edu-gold bg-edu-green px-4 py-4 text-edu-white shadow-edu-gold transition-[transform,background-color] duration-200 hover:scale-105 hover:bg-edu-green/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-edu-gold motion-reduce:transition-none md:bottom-7 md:right-7"
    >
      <span
        aria-hidden
        className="hidden max-w-0 overflow-hidden whitespace-nowrap text-sm font-semibold opacity-0 transition-all duration-300 group-hover:max-w-56 group-hover:gap-2 group-hover:opacity-100 group-focus-visible:max-w-56 group-focus-visible:gap-2 group-focus-visible:opacity-100 md:inline-block"
      >
        {contactData.whatsappFloat.label}
      </span>
      <WhatsAppIcon className="size-6 shrink-0" />
    </a>
  );
}
