import { Link, useNavigate } from "@tanstack/react-router";
import { Layers, Send, Settings2, Target } from "lucide-react";
import { type ReactNode } from "react";

import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { contactData } from "@/components/contacto/contact-data";
import { WhatsAppIcon } from "@/components/shared/WhatsAppIcon";
import { cn } from "@/lib/utils";
import { getServiceNavigation, services } from "./services-data";
import { serviceRequestCopy, serviceRequestWhatsAppHref } from "./service-request-data";

type DetailProps = { selection: ReturnType<typeof getServiceNavigation> };

const outlineLinkClass =
  "inline-flex h-12 items-center gap-2 rounded-sm border border-edu-gold/70 px-4 text-sm font-semibold text-primary-foreground transition-colors hover:bg-edu-gold hover:text-edu-dark focus-visible:outline-edu-gold";

function WhatsAppContact({ href }: { href: string }) {
  if (!href) {
    return (
      <button type="button" disabled title={serviceRequestCopy.whatsappPendingTitle} className={`${outlineLinkClass} cursor-not-allowed opacity-60`}>
        <WhatsAppIcon className="size-4" />{serviceRequestCopy.whatsappLabel}
      </button>
    );
  }
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={outlineLinkClass}>
      <WhatsAppIcon className="size-4" />{serviceRequestCopy.whatsappLabel}
    </a>
  );
}

function SectionHeading({ number, icon, children }: { number: string; icon: ReactNode; children: ReactNode }) {
  return (
    <div className="mb-6 flex items-center gap-3">
      <span className="text-edu-gold">{icon}</span>
      <h2 className="font-display text-xl font-bold text-edu-dark">{children}</h2>
      <span aria-hidden className="ml-auto text-xs font-semibold text-muted-foreground">{number}</span>
    </div>
  );
}

export function ServiceDetail({ selection }: DetailProps) {
  const navigate = useNavigate({ from: "/servicios" });
  const { service } = selection;
  if (!service) return null;

  const whatsappHref = serviceRequestWhatsAppHref(service);

  return (
    <main className="min-h-screen bg-background">
      <header className="relative overflow-hidden bg-primary text-primary-foreground">
        <div aria-hidden className="absolute inset-0 bg-ruled" />
        <div className="relative mx-auto max-w-6xl px-5 py-8 md:px-8 md:py-10">
          <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-normal text-edu-gold">
            <span aria-hidden className="h-px w-10 bg-edu-gold" />EDUCOSTA / Servicios
          </p>
          <h1 className="mt-3 max-w-4xl font-display text-3xl font-bold leading-tight md:text-4xl">{service.title}</h1>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Button asChild variant="eduRound" size="cta">
              <Link to={serviceRequestCopy.contactTo} hash={serviceRequestCopy.contactHash} search={{ servicio: service.slug }}>
                <Send />{serviceRequestCopy.button}
              </Link>
            </Button>
            <WhatsAppContact href={whatsappHref} />
          </div>
        </div>
      </header>

      <div className="mx-auto grid max-w-6xl gap-8 px-5 py-7 md:px-8 lg:grid-cols-[16rem_minmax(0,1fr)] lg:gap-10 lg:py-10">
        <aside aria-label="Selector de servicios" className="min-w-0">
          <div className="lg:sticky lg:top-8">
            <p id="service-select-label" className="mb-3 text-xs font-semibold uppercase tracking-normal text-muted-foreground">Nuestros servicios</p>
            <div className="lg:hidden">
              <Select value={service.slug} onValueChange={(s) => { void navigate({ search: { s } }); }}>
                <SelectTrigger aria-labelledby="service-select-label" className="h-12 bg-background text-left text-foreground hover:bg-edu-red-hover hover:text-primary-foreground">
                  <SelectValue>{service.tag}</SelectValue>
                </SelectTrigger>
                <SelectContent className="bg-background text-foreground">
                  {services.map((item) => (
                    <SelectItem key={item.slug} value={item.slug} className="py-3 focus:bg-edu-red-hover focus:text-primary-foreground data-[state=checked]:bg-edu-red-hover data-[state=checked]:text-primary-foreground">
                      {item.title}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <nav aria-label="Servicios" className="hidden border-t border-border lg:block">
              {services.map((item) => (
                <Button key={item.slug} asChild variant="unstyled" size="unstyled" className={cn(
                  "flex w-full items-start justify-start gap-3 whitespace-normal rounded-none border-b border-border border-l-2 px-3 py-4 text-left transition-colors hover:bg-edu-red-hover hover:text-primary-foreground focus-visible:bg-edu-red-hover focus-visible:text-primary-foreground",
                  item.slug === service.slug ? "border-l-edu-gold bg-edu-red-hover text-primary-foreground" : "border-l-transparent bg-background text-muted-foreground",
                )}>
                  <Link to="/servicios" search={{ s: item.slug }} aria-current={item.slug === service.slug ? "page" : undefined}>
                    <span className="text-sm leading-snug">{item.title}</span>
                  </Link>
                </Button>
              ))}
            </nav>
          </div>
        </aside>

        <div className="min-w-0">
          <article key={service.slug} className="service-detail-enter" aria-label={service.title}>
            <figure className="relative h-40 overflow-hidden rounded-md bg-edu-dark sm:h-48">
              <img src={service.image} alt={service.imageAlt} className="svc-photo h-full w-full object-cover" />
              <div aria-hidden className="svc-photo-tone absolute inset-0" />
              <div aria-hidden className="absolute inset-3 border border-edu-gold/60" />
              <span className="absolute left-6 top-6 rounded-sm bg-primary px-2 py-1 text-xs font-bold text-primary-foreground">{service.tag}</span>
            </figure>
            <div className="relative mt-6 border-b border-border pb-7">
              <p className="text-base font-medium leading-relaxed text-primary">{service.technicalSubtitle}</p>
            </div>

            <section aria-labelledby="scope-heading" className="py-8">
              <h2 id="scope-heading" className="mb-4 font-display text-xl font-bold">Alcance del servicio</h2>
              <div className="space-y-4 text-sm leading-relaxed text-muted-foreground md:text-base">
                {service.deepDescription.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              </div>
            </section>

            <section aria-label="Arquitectura y metodología" className="border-t border-border py-8">
              <SectionHeading number="01" icon={<Layers className="size-5" />}>Arquitectura y metodología</SectionHeading>
              <ol className="space-y-6">
                {service.methodology.map((stage, step) => (
                  <li key={stage.title} className="grid grid-cols-[2rem_minmax(0,1fr)] gap-4">
                    <span className="flex size-8 items-center justify-center rounded-sm bg-edu-red-hover font-display text-xs font-bold text-primary-foreground">{String(step + 1).padStart(2, "0")}</span>
                    <div>
                      <h3 className="text-base font-bold leading-snug">{stage.title}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{stage.description}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </section>

            <section aria-label="Tecnologías y especificaciones" className="border-t border-border py-8">
              <SectionHeading number="02" icon={<Settings2 className="size-5" />}>Tecnologías y especificaciones</SectionHeading>
              <dl className="divide-y divide-border border-y border-border">
                {service.specifications.map((spec) => (
                  <div key={spec.label} className="grid gap-2 py-4 sm:grid-cols-[10rem_minmax(0,1fr)] sm:gap-5">
                    <dt className="text-sm font-semibold">{spec.label}</dt>
                    <dd className="text-sm leading-relaxed text-muted-foreground">{spec.value}</dd>
                  </div>
                ))}
              </dl>
            </section>

            <section aria-label="Casos de uso" className="border-t border-border py-8">
              <SectionHeading number="03" icon={<Target className="size-5" />}>Casos de uso</SectionHeading>
              <div className="grid gap-4 sm:grid-cols-3">
                {service.useCases.map((useCase) => (
                  <div key={useCase.title} className="rounded-md border border-edu-dark bg-edu-dark p-4 text-primary-foreground">
                    <h3 className="text-sm font-bold text-edu-gold">{useCase.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-primary-foreground">{useCase.description}</p>
                  </div>
                ))}
              </div>
            </section>

            <section aria-label="Consideraciones de alcance" className="mb-8 border-l-2 border-edu-gold bg-primary px-5 py-4 text-primary-foreground">
              <h2 className="text-sm font-bold text-edu-gold">Consideraciones de alcance</h2>
              <p className="mt-2 text-sm leading-relaxed text-primary-foreground">{service.scopeNote}</p>
            </section>

            <section aria-labelledby="request-heading" className="mb-8 border border-edu-dark bg-edu-dark p-6 text-primary-foreground">
              <h2 id="request-heading" className="font-display text-xl font-bold text-edu-gold">{serviceRequestCopy.heading}</h2>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-primary-foreground">{serviceRequestCopy.body}</p>
              <div className="mt-5 flex flex-wrap items-center gap-3">
                <Button asChild variant="eduRound" size="cta">
                  <Link to={serviceRequestCopy.contactTo} hash={serviceRequestCopy.contactHash} search={{ servicio: service.slug }}>
                    <Send />{serviceRequestCopy.button}
                  </Link>
                </Button>
                <WhatsAppContact href={whatsappHref} />
              </div>
            </section>
          </article>
        </div>
      </div>
    </main>
  );
}
