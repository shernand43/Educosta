import { Link } from "@tanstack/react-router";

import { Button } from "@/components/ui/button";
import { homeHeroCopy, homeHeroImages, homeHeroTargets } from "./home-hero-data";

/**
 * Home-page hero: same layout as the Sobre Nosotros hero (red panel + photo
 * with the EDUCOSTA logo), with copy that introduces the whole home page.
 */
export function HomeHero() {
  return (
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
              {homeHeroCopy.eyebrow}
            </p>
            <h1 className="font-display text-4xl font-semibold leading-[1.08] text-primary-foreground sm:text-5xl">
              {homeHeroCopy.titleStart}
              <span className="kw">{homeHeroCopy.titleKeyword1}</span>
              {homeHeroCopy.titleMiddle}
              <span className="kw">{homeHeroCopy.titleKeyword2}</span>
              {homeHeroCopy.titleEnd}
            </h1>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-primary-foreground/85">
              {homeHeroCopy.bodyStart}
              <strong className="font-bold text-primary-foreground">{homeHeroCopy.bodyBrand}</strong>
              {homeHeroCopy.bodyRest}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild variant="ghost" className="h-auto whitespace-normal">
                <Link
                  to="/"
                  hash={homeHeroTargets.services}
                  className="rounded-sm border border-transparent bg-edu-red-deep px-6 py-3 text-sm font-semibold text-edu-gold transition hover:brightness-125"
                >
                  {homeHeroCopy.ctaServices}
                </Link>
              </Button>
              <Button asChild variant="ghost" className="h-auto whitespace-normal">
                <Link
                  to="/"
                  hash={homeHeroTargets.catalog}
                  className="rounded-sm border border-primary-foreground/40 px-6 py-3 text-sm font-semibold text-primary-foreground transition hover:border-edu-gold hover:text-edu-gold"
                >
                  {homeHeroCopy.ctaCatalog}
                </Link>
              </Button>
            </div>
          </div>
        </div>
        <div className="relative hidden lg:-ml-24 lg:block bg-edu-red-deep">
          <div className="hero-photo absolute inset-0">
            <img
              src={homeHeroImages.heroPhoto}
              alt="Producción editorial en la mesa de trabajo de EDUCOSTA"
              width="1280"
              height="960"
              className="h-full w-full object-cover"
            />
            <div className="hero-photo-blend absolute inset-0"></div>
            <div className="hero-photo-scalene absolute inset-0"></div>
            <img
              src={homeHeroImages.heroLogo}
              alt="EDUCOSTA — Editorial Universitaria de la Costa"
              width="920"
              height="152"
              className="hero-logo absolute bottom-6 right-8"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
