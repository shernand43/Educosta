import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { contactData } from "@/components/contacto/contact-data";
import { WhatsAppIcon } from "@/components/shared/WhatsAppIcon";
import { aboutCopy, aboutImages, historyStory, historyTomorrow } from "./about-data";

export function AboutPage() {
  return (
    <>
      <main className="about-page bg-background" id="sobre-nosotros">
        <section
          data-grain="on"
          data-pattern="on"
          className="edu-hero relative isolate overflow-hidden border-b-2 border-edu-gold"
        >
          <div className="grid min-h-[440px] lg:grid-cols-2">
            <div className="hero-red relative flex items-center px-8 py-16 sm:px-14 lg:pl-[max(3.5rem,calc((100vw-1200px)/2))]">
              <div className="relative z-10 max-w-xl">
                <p className="mb-5 flex items-center gap-3 text-xs font-semibold uppercase text-edu-gold">
                  <span className="hero-gold-rule h-px w-8"></span>
                  {aboutCopy.copy1}
                </p>
                <h1 className="font-display text-4xl font-semibold leading-[1.08] text-primary-foreground sm:text-5xl">
                  {aboutCopy.copy2}
                  <span className="kw">{aboutCopy.copy3}</span>
                  {aboutCopy.copy4} <span className="kw">{aboutCopy.copy5}</span>
                  {aboutCopy.copy6}
                </h1>
                <p className="mt-6 max-w-md text-lg leading-relaxed text-primary-foreground/85">
                  {aboutCopy.copy7}
                  <strong className="font-bold text-primary-foreground">{aboutCopy.copy8}</strong>
                  {aboutCopy.copy9}
                </p>
              </div>
            </div>
            <div className="relative hidden lg:-ml-24 lg:block bg-edu-red-deep">
              <div className="hero-photo absolute inset-0">
                <img
                  src={aboutImages.image11}
                  alt="Vistas del campus de la CUC en Barranquilla"
                  width="1456"
                  height="720"
                  className="h-full w-full object-cover"
                />
                <div className="hero-photo-blend absolute inset-0"></div>
                <div className="hero-photo-scalene absolute inset-0"></div>
                <img
                  src={aboutImages.image7}
                  alt="EDUCOSTA — Editorial Universitaria de la Costa"
                  width="920"
                  height="152"
                  className="hero-logo absolute bottom-6 right-8"
                />
              </div>
            </div>
          </div>
        </section>
        <div className="h-3.5 bg-edu-dark"></div>
        <section className="brand-history" aria-labelledby="history-heading">
          <div className="history-inner">
            <div className="history-intro">
              <header>
                <p className="history-eyebrow">
                  <span aria-hidden="true">{aboutCopy.copy12}</span>
                  {aboutCopy.copy13}
                </p>
                <h2 id="history-heading">
                  {aboutCopy.copy14}
                  <em>{aboutCopy.copy15}</em>
                </h2>
              </header>
            </div>
            <div className="history-journey">
              <div className="history-journey-side">
                <p className="history-journey-label">{aboutCopy.copy20}</p>
                <div className="history-origin">
                  <p>
                    {aboutCopy.copy16}
                    <strong>{aboutCopy.copy17}</strong>
                  </p>
                  <p>{aboutCopy.copy18}</p>
                  <p className="history-promise">{aboutCopy.copy19}</p>
                </div>
                <div className="history-tomorrow">
                  <p className="history-tomorrow-eyebrow">
                    {historyTomorrow.eyebrow}
                    <span aria-hidden="true"> / </span>
                    {historyTomorrow.title}
                  </p>
                  <p className="history-tomorrow-lead">{historyTomorrow.lead}</p>
                  <p className="history-tomorrow-body">{historyTomorrow.body}</p>
                  <Button asChild variant="ghost" className="h-auto whitespace-normal">
                    <Link to="/" hash="contacto" className="history-tomorrow-cta">
                      {historyTomorrow.cta}
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M5 12h14" />
                        <path d="m12 5 7 7-7 7" />
                      </svg>
                    </Link>
                  </Button>
                </div>
              </div>
              <div className="history-story">
                {historyStory.map((paragraph) => (
                  <p key={paragraph.slice(0, 24)}>{paragraph}</p>
                ))}
              </div>
            </div>
            <p className="history-ending">
              {aboutCopy.copy36}
              <span>{aboutCopy.copy37}</span>
            </p>
          </div>
        </section>
        <section className="mv" aria-labelledby="mv-heading">
          <div className="mv-inner">
            <header className="mv-head">
              <p className="history-eyebrow">
                <span aria-hidden="true">{aboutCopy.copy38}</span>
                {aboutCopy.copy39}
              </p>
              <h2 id="mv-heading">
                {aboutCopy.copy40}
                <em>{aboutCopy.copy41}</em>
              </h2>
            </header>
            <div className="mv-grid">
              <article className="mv-card mv-card--white">
                <div className="mv-photo">
                  <img
                    src={aboutImages.image8}
                    alt="Equipo editorial revisando juntos las pruebas de un libro"
                    width="1312"
                    height="1199"
                    loading="lazy"
                  />
                </div>
                <div className="mv-copy">
                  <p className="mv-label">{aboutCopy.copy42}</p>
                  <h3>{aboutCopy.copy43}</h3>
                  <p>{aboutCopy.copy44}</p>
                </div>
              </article>
              <article className="mv-card mv-card--red">
                <div className="mv-photo">
                  <img
                    src={aboutImages.image9}
                    alt="Investigadora sosteniendo su libro reci\u00e9n publicado en una biblioteca"
                    width="1024"
                    height="1536"
                    loading="lazy"
                  />
                </div>
                <div className="mv-copy">
                  <p className="mv-label">{aboutCopy.copy45}</p>
                  <h3>{aboutCopy.copy46}</h3>
                  <p>{aboutCopy.copy47}</p>
                </div>
              </article>
            </div>
          </div>
        </section>
        <section className="valores" aria-labelledby="valores-heading">
          <div className="valores-inner">
            <header className="valores-head">
              <p className="history-eyebrow">
                <span aria-hidden="true">{aboutCopy.copy48}</span>
                {aboutCopy.copy49}
              </p>
              <h2 id="valores-heading">
                {aboutCopy.copy50}
                <em>{aboutCopy.copy51}</em>
              </h2>
            </header>
            <p className="valores-intro">{aboutCopy.copy52}</p>
            <div className="valores-stage">
              <ul className="valores-grid">
                <li className="valores-card">
                  <p className="valores-num">{aboutCopy.copy53}</p>
                  <h3>{aboutCopy.copy54}</h3>
                  <p>{aboutCopy.copy55}</p>
                </li>
                <li className="valores-card">
                  <p className="valores-num">{aboutCopy.copy56}</p>
                  <h3>{aboutCopy.copy57}</h3>
                  <p>{aboutCopy.copy58}</p>
                </li>
                <li className="valores-card">
                  <p className="valores-num">{aboutCopy.copy59}</p>
                  <h3>{aboutCopy.copy60}</h3>
                  <p>{aboutCopy.copy61}</p>
                </li>
                <li className="valores-card">
                  <p className="valores-num">{aboutCopy.copy62}</p>
                  <h3>{aboutCopy.copy63}</h3>
                  <p>{aboutCopy.copy64}</p>
                </li>
              </ul>
              <div className="valores-crest">
                <img
                  src={aboutImages.image10}
                  alt="Símbolo de la universidad"
                  width="104"
                  height="104"
                />
              </div>
            </div>
            <p className="valores-foot">{aboutCopy.copy65}</p>
          </div>
        </section>
        <section className="equipo" aria-labelledby="equipo-heading">
          <div className="equipo-inner">
            <header className="equipo-head">
              <p className="history-eyebrow">
                <span aria-hidden="true">{aboutCopy.copy66}</span>
                {aboutCopy.copy67}
              </p>
              <h2 id="equipo-heading">
                {aboutCopy.copy68}
                <em>{aboutCopy.copy69}</em>
              </h2>
              <p className="equipo-intro">{aboutCopy.copy70}</p>
            </header>
            <ul className="equipo-grid">
              <li className="equipo-card">
                <div className="equipo-photo">
                  <img
                    src={aboutImages.image0}
                    alt="Retrato de Leidy Perez Coronell, Directora de EDUCOSTA"
                    width="1122"
                    height="1402"
                    loading="lazy"
                  />
                </div>
                <div className="equipo-body">
                  <p className="equipo-role">{aboutCopy.copy71}</p>
                  <h3>{aboutCopy.copy72}</h3>
                  <p className="equipo-text">{aboutCopy.copy73}</p>
                </div>
              </li>
              <li className="equipo-card">
                <div className="equipo-photo">
                  <img
                    src={aboutImages.image1}
                    alt="Retrato de Kevin Villareal Jiménez, Diagramación y soporte tecnológico"
                    width="1122"
                    height="1402"
                    loading="lazy"
                  />
                </div>
                <div className="equipo-body">
                  <p className="equipo-role">{aboutCopy.copy74}</p>
                  <h3>{aboutCopy.copy75}</h3>
                  <p className="equipo-text">{aboutCopy.copy76}</p>
                </div>
              </li>
              <li className="equipo-card">
                <div className="equipo-photo">
                  <img
                    src={aboutImages.image2}
                    alt="Retrato de Jhon Moreno, Analista de obras académicas"
                    width="1122"
                    height="1402"
                    loading="lazy"
                  />
                </div>
                <div className="equipo-body">
                  <p className="equipo-role">{aboutCopy.copy77}</p>
                  <h3>{aboutCopy.copy78}</h3>
                  <p className="equipo-text">{aboutCopy.copy79}</p>
                </div>
              </li>
              <li className="equipo-card">
                <div className="equipo-photo">
                  <img
                    src={aboutImages.image3}
                    alt="Retrato de Maria Claudia Escobar, Analista de producción científica"
                    width="1122"
                    height="1402"
                    loading="lazy"
                  />
                </div>
                <div className="equipo-body">
                  <p className="equipo-role">{aboutCopy.copy80}</p>
                  <h3>{aboutCopy.copy81}</h3>
                  <p className="equipo-text">{aboutCopy.copy82}</p>
                </div>
              </li>
            </ul>
          </div>
        </section>
        <section className="logros" aria-labelledby="logros-heading">
          <div className="logros-inner">
            <header className="logros-head">
              <p className="history-eyebrow">
                <span aria-hidden="true">{aboutCopy.copy83}</span>
                {aboutCopy.copy84}
              </p>
              <h2 id="logros-heading">
                {aboutCopy.copy85}
                <em>{aboutCopy.copy86}</em>
              </h2>
            </header>
            <ul className="logros-stats">
              <li>
                <strong>{aboutCopy.copy87}</strong>
                <span>{aboutCopy.copy88}</span>
              </li>
              <li>
                <strong>{aboutCopy.copy89}</strong>
                <span>{aboutCopy.copy90}</span>
              </li>
              <li>
                <strong>{aboutCopy.copy91}</strong>
                <span>{aboutCopy.copy92}</span>
              </li>
            </ul>
            <div className="logros-quotes">
              <figure className="logros-quote">
                <blockquote>
                  {aboutCopy.copy95}
                  {aboutCopy.copy96}
                  {aboutCopy.copy97}
                </blockquote>
                <figcaption>
                  <b>{aboutCopy.copy98}</b>
                  <span>{aboutCopy.copy99}</span>
                </figcaption>
              </figure>
              <figure className="logros-quote">
                <blockquote>
                  {aboutCopy.copy100}
                  {aboutCopy.copy101}
                  {aboutCopy.copy102}
                </blockquote>
                <figcaption>
                  <b>{aboutCopy.copy103}</b>
                  <span>{aboutCopy.copy104}</span>
                </figcaption>
              </figure>
              <figure className="logros-quote">
                <blockquote>
                  {aboutCopy.copy105}
                  {aboutCopy.copy106}
                  {aboutCopy.copy107}
                </blockquote>
                <figcaption>
                  <b>{aboutCopy.copy108}</b>
                  <span>{aboutCopy.copy109}</span>
                </figcaption>
              </figure>
            </div>
            <div className="logros-bottom">
              <div>
                <p className="logros-label">{aboutCopy.copy114}</p>
                <ul className="logros-allies">
                  <li>{aboutCopy.copy115}</li>
                  <li>{aboutCopy.copy116}</li>
                  <li>{aboutCopy.copy117}</li>
                  <li>{aboutCopy.copy118}</li>
                  <li>{aboutCopy.copy119}</li>
                  <li>{aboutCopy.copy120}</li>
                </ul>
              </div>
            </div>
          </div>
        </section>
        <section className="cta-final" id="contacto" aria-labelledby="cta-heading">
          <div className="cta-inner">
            <p className="history-eyebrow cta-eyebrow">
              <span aria-hidden="true">{aboutCopy.copy121}</span>
              {aboutCopy.copy122}
            </p>
            <h2 id="cta-heading">
              {aboutCopy.copy123}
              <em>{aboutCopy.copy124}</em>
            </h2>
            <p className="cta-text">{aboutCopy.copy125}</p>
            <div className="cta-actions">
              <Link to="/" hash="contacto" className="cta-btn cta-btn-solid">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  aria-hidden="true"
                >
                  <path d="M4 12h15M13 6l6 6-6 6" />
                </svg>
                {aboutCopy.copy127}
              </Link>
              <a
                href={contactData.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="cta-btn cta-btn-ghost"
              >
                <WhatsAppIcon />
                {aboutCopy.copy126}
              </a>
            </div>
            <Button asChild variant="ghost" className="h-auto whitespace-normal">
              <Link to="/" hash="libros" className="cta-catalog">
                {aboutCopy.copy128}
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  aria-hidden="true"
                >
                  <path d="M4 12h15M13 6l6 6-6 6" />
                </svg>
              </Link>
            </Button>
          </div>
        </section>
      </main>
    </>
  );
}
