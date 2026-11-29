import { useEffect, useRef, type MouseEvent, type PointerEvent } from "react";
import { ArrowUpRight, Star } from "lucide-react";

import { Button } from "@/components/ui/button";
import { bookRows, catalogueTitles, featuredBooks, type Book, type FeaturedBook } from "./books-data";

function BookCard({ book, duplicate = false }: { book: Book; duplicate?: boolean }) {
  return (
    <a
      href={book.href}
      target="_blank"
      rel="noopener noreferrer"
      draggable={false}
      tabIndex={duplicate ? -1 : undefined}
      aria-label={`${book.title}. Abrir en el repositorio`}
      className="group block w-[clamp(7.5rem,13vw,10.5rem)] shrink-0 outline-none"
    >
      <div className="aspect-[2/3] overflow-hidden rounded-sm bg-edu-dark shadow-edu-card ring-edu-gold transition-transform duration-500 group-hover:-translate-y-2 group-focus-visible:ring-2">
        {book.cover ? (
          <img src={book.cover} alt="" loading="lazy" draggable={false} className="h-full w-full object-cover" />
        ) : (
          <div className="flex h-full flex-col justify-between border border-edu-gold/50 p-3 text-edu-white">
            <span className="text-[0.6rem] font-semibold text-edu-gold">EDUCOSTA</span>
            <span className="font-display text-sm leading-snug">{book.title}</span>
            <span className="text-[0.6rem] text-edu-gold">Portada pendiente</span>
          </div>
        )}
      </div>
    </a>
  );
}

function FeaturedBookCard({ book }: { book: FeaturedBook }) {
  return (
    <article className="relative flex items-center gap-4 overflow-hidden rounded-lg border border-edu-gold/60 bg-edu-white p-4 shadow-edu-card md:gap-6 md:p-5">
      <div className="relative aspect-[3/4] w-36 shrink-0 overflow-hidden rounded-sm bg-edu-dark shadow-edu-card ring-1 ring-edu-gold/40 sm:w-44 md:w-52">
        <img src={book.cover} alt={`Portada de ${book.title}`} loading="lazy" className="h-full w-full object-cover" />
      </div>
      <div className="min-w-0">
        <div className="flex items-center gap-2 text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-edu-gold">
          <Star className="h-3.5 w-3.5 fill-edu-gold" /> Selección editorial
        </div>
        <h3 className="mt-2 font-display text-xl font-bold tracking-tight text-edu-dark md:text-2xl">
          {book.title}
        </h3>
        {book.href && (
          <Button asChild variant="eduInvert" size="ctaCompact" className="mt-3">
            <a href={book.href} target="_blank" rel="noopener noreferrer">Leer libro <ArrowUpRight /></a>
          </Button>
        )}
      </div>
    </article>
  );
}

const SPEED = 40; // px per second

function Row({ items, reverse }: { items: Book[]; reverse?: boolean }) {
  const viewport = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const offset = useRef(0);
  const hover = useRef(false);
  const focused = useRef(false);
  const suppressClick = useRef(false);
  const drag = useRef<{ x: number; o: number; moved: boolean; pointerId: number } | null>(null);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    let last = performance.now();
    const tick = (t: number) => {
      const dt = (t - last) / 1000;
      last = t;
      const el = track.current;
      if (el) {
        const set = el.scrollWidth / COPIES;
        if (!hover.current && !focused.current && !drag.current && !reduce && !document.hidden) offset.current += (reverse ? -1 : 1) * SPEED * dt;
        offset.current = ((offset.current % set) + set) % set;
        el.style.transform = `translate3d(${-offset.current}px,0,0)`;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    const vp = viewport.current;
    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) {
        e.preventDefault();
        offset.current += e.deltaX;
      }
    };
    vp?.addEventListener("wheel", onWheel, { passive: false });
    return () => {
      cancelAnimationFrame(raf);
      vp?.removeEventListener("wheel", onWheel);
    };
  }, [reverse]);

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    suppressClick.current = false;
    drag.current = { x: e.clientX, o: offset.current, moved: false, pointerId: e.pointerId };
  };
  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!drag.current || drag.current.pointerId !== e.pointerId) return;
    const dx = e.clientX - drag.current.x;
    if (!drag.current.moved) {
      if (Math.abs(dx) <= 5) return;
      drag.current.moved = true;
      e.currentTarget.setPointerCapture?.(e.pointerId);
    }
    offset.current = drag.current.o - dx;
  };
  const endDrag = (e: PointerEvent<HTMLDivElement>) => {
    if (!drag.current || drag.current.pointerId !== e.pointerId) return;
    suppressClick.current = e.type !== "pointercancel" && drag.current.moved;
    drag.current = null;
    if (e.currentTarget.hasPointerCapture?.(e.pointerId)) e.currentTarget.releasePointerCapture(e.pointerId);
  };
  const onClickCapture = (e: MouseEvent) => {
    // Keyboard activation must remain available after a previous drag.
    if (suppressClick.current && e.detail !== 0) {
      e.preventDefault();
      e.stopPropagation();
    }
    suppressClick.current = false;
  };

  // Enough copies of the same row to fill wide screens; no book is shared between rows
  const copies = Array.from({ length: COPIES }, (_, c) => c);

  return (
    <div
      ref={viewport}
      onMouseEnter={() => (hover.current = true)}
      onMouseLeave={() => (hover.current = false)}
      onFocusCapture={() => (focused.current = true)}
      onBlurCapture={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) focused.current = false;
      }}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
      onLostPointerCapture={endDrag}
      onPointerLeave={(e) => {
        if (!e.currentTarget.hasPointerCapture?.(e.pointerId)) endDrag(e);
      }}
      onClickCapture={onClickCapture}
      className="books-fade cursor-grab touch-pan-y select-none overflow-hidden py-3 active:cursor-grabbing"
    >
      <div ref={track} className="flex w-max will-change-transform">
        {copies.map((c) => (
          <div key={c} className="flex shrink-0 gap-4 pr-4 md:gap-6 md:pr-6" aria-hidden={c > 0 || undefined}>
            {items.map((book) => <BookCard key={book.id} book={book} duplicate={c > 0} />)}
          </div>
        ))}
      </div>
    </div>
  );
}

const COPIES = 4;

export function BooksSection() {
  return (
    <section id="libros" aria-labelledby="libros-title" className="bg-edu-redband relative overflow-hidden py-14 text-edu-white md:py-20">
      <div className="mx-auto grid max-w-6xl gap-5 px-5 md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] md:items-end md:px-8">
        <div>
          <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.3em] text-edu-gold">
            <span className="h-px w-10 bg-edu-gold" /> Nuestro catálogo
          </div>
          <h2 id="libros-title" className="mt-3 font-display text-[clamp(1.6rem,4vw,2.9rem)] font-bold leading-[1.08] tracking-tight text-edu-white">
            Libros que <em className="font-medium text-edu-gold">transforman</em> el conocimiento
          </h2>
        </div>
        <div>
          <p className="text-sm leading-relaxed text-edu-white/80 md:text-base">
            Obras publicadas por EDUCOSTA, de acceso abierto. Pasa el cursor para detener una fila, arrástrala para recorrerla y haz clic en una portada para leerla.
          </p>
          <div className="mt-4 flex items-center gap-4">
            <Button asChild variant="eduInvert" size="ctaCompact">
              <a href="https://repositorio.cuc.edu.co" target="_blank" rel="noopener noreferrer">Explorar el catálogo <ArrowUpRight /></a>
            </Button>
            <span className="font-display text-sm font-bold text-edu-white"><span className="text-2xl text-edu-gold">{catalogueTitles}</span> títulos</span>
          </div>
        </div>
      </div>

      <div className="mx-auto mt-8 max-w-6xl px-5 md:mt-10 md:px-8">
        <div className="mb-4 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.24em] text-edu-white">
          <Star className="h-4 w-4 fill-edu-gold text-edu-gold" /> Libros estrella
          <span aria-hidden className="h-px flex-1 bg-edu-gold/50" />
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {featuredBooks.map((book) => <FeaturedBookCard key={book.id} book={book} />)}
        </div>
      </div>

      <div className="mx-auto mt-8 max-w-6xl space-y-5 px-5 md:mt-10 md:space-y-6 md:px-8">
        <div className="books-panel overflow-hidden rounded-md">
          <Row items={bookRows[0]} />
        </div>
        <div className="books-panel overflow-hidden rounded-md">
          <Row items={bookRows[1]} reverse />
        </div>
      </div>
    </section>
  );
}
