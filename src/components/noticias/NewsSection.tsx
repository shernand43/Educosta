import { useCallback, useEffect, useState, type KeyboardEvent } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { newsItems } from "./news-data";
import { circularNewsIndex, NEWS_GROUP_SIZE, newsGroupStart } from "./news-navigation";

export function NewsSection() {
  const [viewportRef, api] = useEmblaCarousel({ loop: true, align: "start", slidesToScroll: 1, duration: 28 });
  const [selected, setSelected] = useState(0);
  const sync = useCallback(() => setSelected(api?.selectedScrollSnap() ?? 0), [api]);
  useEffect(() => {
    if (!api) return;
    sync();
    api.on("select", sync).on("reInit", sync);
    return () => { api.off("select", sync).off("reInit", sync); };
  }, [api, sync]);

  const move = (delta: number) => api?.scrollTo(circularNewsIndex(selected, delta, newsItems.length));
  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
      event.preventDefault();
      move(event.key === "ArrowRight" ? 1 : -1);
    }
  };

  return (
    <section id="noticias" aria-labelledby="noticias-title" className="bg-edu-night py-10 md:py-12">
      <div className="mx-auto max-w-5xl px-5 md:px-8">
        <p className="flex items-center gap-3 text-xs font-semibold uppercase text-edu-gold">
          <span aria-hidden className="h-px w-8 shrink-0 bg-edu-gold" />Noticias y publicaciones
        </p>
        <h2 id="noticias-title" className="mt-3 font-display text-2xl font-extrabold leading-tight text-edu-white md:text-3xl">
          Últimas noticias y Publicaciones
        </h2>
        <div className="news-shell relative mt-6">
          <Button variant="eduRoundOutline" size="round" className="news-prev absolute z-10" aria-label="Noticia anterior" onClick={() => move(-1)}>
            <ChevronLeft />
          </Button>
          <div ref={viewportRef} role="region" aria-roledescription="carrusel" aria-label="Noticias y publicaciones" tabIndex={0} onKeyDown={onKeyDown} className="news-viewport overflow-hidden outline-none focus-visible:ring-2 focus-visible:ring-ring">
            <div className="news-track flex touch-pan-y">
              {newsItems.map((item, index) => (
                <article key={item.id} data-news-index={index} aria-roledescription="diapositiva" aria-label={`${index + 1} de ${newsItems.length}: ${item.title}`} className="news-slide min-w-0 shrink-0">
                  <div className="news-card flex h-full flex-col overflow-hidden rounded-lg bg-card">
                    <div className="news-image relative block shrink-0 overflow-hidden bg-edu-dark/80">
                      {item.image && <img src={item.image.src} alt={item.image.alt} loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover" style={{ objectPosition: item.image.position }} />}
                      <span className={cn("absolute left-3 top-3 rounded-sm px-2 py-1 text-[10px] font-bold uppercase", item.kind === "research" ? "bg-edu-dark text-edu-white" : item.kind === "journal" ? "bg-primary text-primary-foreground" : "bg-edu-gold text-edu-dark")}>{item.category}</span>
                    </div>
                    <div className="flex flex-1 flex-col p-4">
                      <div className="flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1 text-[10px] text-muted-foreground">
                        {item.date && <><span>{item.date}</span><span aria-hidden className="h-1 w-1 rounded-full bg-edu-gold" /></>}<span>{item.source}</span>
                      </div>
                      <h3 className="mt-2 line-clamp-3 text-base font-extrabold leading-snug text-card-foreground">{item.title}</h3>
                      <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-muted-foreground">{item.description}</p>
                      {item.href ? (
                        <Button asChild variant="link" className="mt-auto h-auto justify-start self-start px-0 pb-0 pt-4 text-xs font-bold">
                          <a href={item.href} target="_blank" rel="noopener noreferrer">Leer más <ArrowUpRight className="size-3" /></a>
                        </Button>
                      ) : (
                        <Button disabled variant="link" className="mt-auto h-auto justify-start self-start px-0 pb-0 pt-4 text-xs font-bold">
                          Leer más <ArrowUpRight className="size-3" />
                        </Button>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
          <Button variant="eduRound" size="round" className="news-next absolute z-10" aria-label="Noticia siguiente" onClick={() => move(1)}>
            <ChevronRight />
          </Button>
        </div>
        <div className="mt-4 flex justify-center gap-1" aria-label="Grupos de noticias">
          {Array.from({ length: Math.ceil(newsItems.length / NEWS_GROUP_SIZE) }, (_, group) => (
            <Button key={group} variant="ghost" size="icon" aria-label={`Mostrar noticias ${newsGroupStart(group) + 1} a ${newsGroupStart(group) + 3}`} aria-current={Math.floor(selected / NEWS_GROUP_SIZE) === group ? "true" : undefined} onClick={() => api?.scrollTo(newsGroupStart(group))} className="h-7 w-10 hover:bg-transparent">
              <span aria-hidden className={cn("h-1 rounded-full transition-all motion-reduce:transition-none", Math.floor(selected / NEWS_GROUP_SIZE) === group ? "w-8 bg-edu-gold" : "w-5 bg-edu-silver/60")} />
            </Button>
          ))}
        </div>
        <p aria-live="polite" className="sr-only">Noticia {selected + 1} de {newsItems.length}</p>
      </div>
    </section>
  );
}