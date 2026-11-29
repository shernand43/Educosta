import { useEffect, useState, type FormEvent } from "react";
import { useSearch } from "@tanstack/react-router";
import { Mail, Phone, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { contactData, contactEmailDraft, contactServiceFromParam } from "./contact-data";

const fieldClass = "h-12 min-w-0 rounded-lg border-transparent bg-background px-4 text-foreground shadow-none focus-visible:ring-edu-gold";

export function ContactSection() {
  const [service, setService] = useState("");
  const [notice, setNotice] = useState("");
  const requested = useSearch({ strict: false, select: (search) => contactServiceFromParam((search as Record<string, unknown>)["servicio"]) });
  useEffect(() => { if (requested) setService(requested); }, [requested]);
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!service) { setNotice("Selecciona un servicio de interés."); return; }
    const data = new FormData(event.currentTarget);
    const read = (key: string) => String(data.get(key) ?? "");
    window.location.href = contactEmailDraft({ name: read("nombre"), phone: read("telefono"), email: read("correo"), service, message: read("mensaje") });
    setNotice("El borrador está listo para abrirse en tu aplicación de correo. El mensaje aún no se ha enviado.");
  }

  return (
    <section id="contacto" aria-labelledby="contacto-title" className="bg-edu-redband py-10 text-primary-foreground md:py-12">
      <div className="mx-auto max-w-5xl px-5 md:px-8">
        <header className="mb-7">
          <p className="flex items-center gap-3 text-xs font-semibold uppercase text-primary-foreground"><span aria-hidden className="h-px w-8 shrink-0 bg-edu-gold" />{contactData.kicker}</p>
          <h2 id="contacto-title" className="mt-3 text-2xl font-extrabold leading-tight text-primary-foreground md:text-3xl">{contactData.title}</h2>
          <p className="mt-2 text-sm leading-relaxed text-primary-foreground/90">{contactData.subtitle}</p>
        </header>
        <form onSubmit={submit} className="mb-9 flex flex-col gap-5">
          <div className="grid min-w-0 gap-5 sm:grid-cols-2 sm:gap-x-7">
            <Input className={fieldClass} aria-label="Nombre completo" name="nombre" autoComplete="name" placeholder="Nombre completo" minLength={3} required />
            <Input className={fieldClass} aria-label="Teléfono" type="tel" name="telefono" autoComplete="tel" placeholder="Teléfono (Ej: +57 300 000 0000)" pattern="[0-9+\s]{10,16}" />
            <Input className={fieldClass} aria-label="Correo electrónico" type="email" name="correo" autoComplete="email" placeholder="Correo electrónico" required />
            <Select value={service} onValueChange={(value) => { if (value) setService(value); }} required name="servicio">
              <SelectTrigger aria-label="Servicio de interés" className={`${fieldClass} whitespace-normal text-left`}><SelectValue placeholder="Selecciona un servicio de interés">{contactData.services.find((option) => option.value === service)?.label}</SelectValue></SelectTrigger>
              <SelectContent>{contactData.services.map((option) => <SelectItem key={option.value} value={option.value}>{option.label}</SelectItem>)}</SelectContent>
            </Select>
          </div>
          <Textarea className="min-h-36 rounded-lg border-transparent bg-background px-4 py-3 text-foreground shadow-none focus-visible:ring-edu-gold" name="mensaje" aria-label="Mensaje" placeholder="Escribe tu mensaje aquí..." required />
          <label className="flex items-start gap-3 text-xs leading-relaxed text-primary-foreground sm:text-sm">
            <input type="checkbox" required name="consentimiento" className="mt-1 size-4 shrink-0 accent-edu-gold" />
            <span>Autorizo el tratamiento de mis datos según la <a href={contactData.privacyPolicy.href} target="_blank" rel="noopener noreferrer" className="font-semibold underline underline-offset-4 hover:text-edu-gold focus-visible:outline-edu-gold" aria-label={`${contactData.privacyPolicy.label} (PDF, abre en otra pestaña)`}>política de datos personales</a> (Ley 1581 de 2012).</span>
          </label>
          <Button type="submit" variant="eduInvert" size="ctaCompact" className="self-start"><Send />Enviar mensaje</Button>
          {notice && <p role="status" className="text-sm text-primary-foreground">{notice}</p>}
        </form>
        <div className="grid gap-5 sm:grid-cols-2">
          <article className="rounded-lg bg-edu-dark p-6 text-edu-white">
            <div className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-3"><Phone className="size-7 shrink-0" /><h3 className="min-w-0 text-lg font-bold"><a href={contactData.phoneHref} className="break-words hover:underline">{contactData.phone}</a></h3></div>
            <p className="mt-3 text-sm leading-relaxed">{contactData.phoneDescription}</p>
          </article>
          <article className="rounded-lg bg-background p-6 text-foreground">
            <div className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-3"><Mail className="size-7 shrink-0 text-primary" /><h3 className="min-w-0 text-lg font-bold"><a href={`mailto:${contactData.email}`} className="break-words hover:text-primary hover:underline">{contactData.email}</a></h3></div>
            <p className="mt-3 text-sm leading-relaxed">{contactData.emailDescription}</p>
          </article>
        </div>
      </div>
    </section>
  );
}