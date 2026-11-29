import { FileText, Instagram, Linkedin, Mail, MapPin, Phone } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { footerData } from "./footer-data";

const headingClass = "mb-4 inline-block border-b-2 border-edu-gold pb-2 text-xs font-bold uppercase text-edu-gold";
const linkClass = "flex min-w-0 items-start gap-2 text-sm text-edu-white transition-colors hover:text-edu-gold focus-visible:outline-edu-gold";

export function FooterSection() {
  return (
    <footer id="footer" className="bg-edu-dark text-edu-white">
      <div className="mx-auto grid max-w-6xl gap-8 px-5 py-9 md:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] md:px-8 xl:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)_minmax(0,0.7fr)_minmax(0,1fr)_minmax(0,1.2fr)]">
        <div className="min-w-0 md:col-span-2 xl:col-span-1">
          <Link to="/" hash="inicio" aria-label="Educosta — volver al inicio" className="inline-block max-w-full focus-visible:outline-edu-gold">
            <img src={footerData.logo} alt="Educosta - Editorial Universitaria de la Costa" className="h-auto w-80 max-w-full" />
          </Link>
          <p className="mt-4 max-w-sm text-xs leading-relaxed text-edu-white/70">{footerData.about}</p>
        </div>
        <div className="min-w-0">
          <h3 className={headingClass}>Encuéntranos</h3>
          <ul className="grid gap-3">
            <li className={linkClass}><MapPin className="mt-0.5 size-4 shrink-0" /><span className="min-w-0">{footerData.address}</span></li>
            <li><a href={footerData.phoneHref} className={linkClass}><Phone className="mt-0.5 size-4 shrink-0" /><span className="min-w-0">{footerData.phone}</span></a></li>
            <li><a href={`mailto:${footerData.email}`} className={linkClass}><Mail className="mt-0.5 size-4 shrink-0" /><span className="min-w-0 break-words">{footerData.email}</span></a></li>
          </ul>
        </div>
        <div className="min-w-0">
          <h3 className={headingClass}>Redes sociales</h3>
          <ul className="grid gap-3">
            <li><a href={footerData.instagram} target="_blank" rel="noopener noreferrer" className={linkClass}><Instagram className="size-4 shrink-0" />Instagram</a></li>
            <li>{footerData.linkedin ? <a href={footerData.linkedin} target="_blank" rel="noopener noreferrer" className={linkClass}><Linkedin className="size-4 shrink-0" />LinkedIn</a> : <Button disabled variant="link" title="Pendiente del enlace del perfil" className="h-auto justify-start p-0 text-sm font-normal text-edu-white"><Linkedin />LinkedIn</Button>}</li>
          </ul>
        </div>
        <div className="min-w-0">
          <h3 className={headingClass}>Política de datos</h3>
          <a href={footerData.privacyPolicy.href} target="_blank" rel="noopener noreferrer" className={linkClass} aria-label={`${footerData.privacyPolicy.label} (PDF, abre en otra pestaña)`}>
            <FileText className="mt-0.5 size-4 shrink-0" /><span className="min-w-0">{footerData.privacyPolicy.label}<span className="mt-1 block text-xs text-edu-white/70">PDF</span></span>
          </a>
        </div>
        <div className="min-w-0 md:col-span-2 xl:col-span-1">
          <h3 className={headingClass}>Ubicación</h3>
          <div className="footer-map h-50 overflow-hidden rounded-lg border border-edu-gold bg-edu-dark xl:h-40">
            <iframe title="Mapa de ubicación de Educosta" src={footerData.mapUrl} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen className="block h-full w-full border-0" />
          </div>
        </div>
      </div>
      <div className="border-t border-edu-gold/60">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-5 py-4 md:flex-row md:items-center md:justify-between md:px-8">
          <p className="text-xs leading-relaxed text-edu-white/70">{footerData.copyright}</p>
          <a href={footerData.privacyPolicy.href} target="_blank" rel="noopener noreferrer" className={`${linkClass} text-xs`} aria-label={`${footerData.privacyPolicy.label} (PDF, abre en otra pestaña)`}>
            <FileText className="size-4 shrink-0" /><span>{footerData.privacyPolicy.label} (PDF)</span>
          </a>
        </div>
      </div>
    </footer>
  );
}