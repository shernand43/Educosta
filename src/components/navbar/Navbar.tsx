import { useEffect, useRef, useState, type AnchorHTMLAttributes } from "react";
import { Link } from "@tanstack/react-router";

import { cn } from "@/lib/utils";
import { navbarData, navigationItems } from "./navbar-data";

type NavigationLinkProps = Pick<
  AnchorHTMLAttributes<HTMLAnchorElement>,
  | "children"
  | "className"
  | "aria-label"
  | "aria-haspopup"
  | "aria-expanded"
  | "aria-controls"
  | "onClick"
  | "onKeyDown"
> & { href: string };

function NavigationLink({ href, ...props }: NavigationLinkProps) {
  if (href.startsWith("/servicios")) {
    const slug = new URLSearchParams(href.split("?")[1] ?? "").get("s");
    return <Link to="/servicios" search={slug ? { s: slug } : {}} {...props} />;
  }
  if (href === "/sobre-nosotros") return <Link to="/sobre-nosotros" {...props} />;
  return <Link to="/" hash={href?.startsWith("#") ? href.slice(1) : "inicio"} {...props} />;
}

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [openMobileItem, setOpenMobileItem] = useState<string | null>(null);
  const headerRef = useRef<HTMLElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 12);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    document.documentElement.classList.add("edu-nav-lock");
    const frame = requestAnimationFrame(() => panelRef.current?.querySelector("a")?.focus());

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        setOpenMobileItem(null);
        requestAnimationFrame(() => menuButtonRef.current?.focus());
        return;
      }
      if (event.key !== "Tab" || !panelRef.current) return;
      const focusable = Array.from(
        panelRef.current.querySelectorAll<HTMLElement>("a[href], button:not([disabled])"),
      ).filter((element) => getComputedStyle(element).visibility !== "hidden");
      const first = focusable[0];
      const last = focusable.at(-1);
      if (!first || !last) return;
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    const onPointerDown = (event: PointerEvent) => {
      if (event.target instanceof Node && !headerRef.current?.contains(event.target)) {
        setMenuOpen(false);
        setOpenMobileItem(null);
      }
    };
    const onResize = () => {
      if (window.innerWidth >= 900) {
        setMenuOpen(false);
        setOpenMobileItem(null);
      }
    };
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("resize", onResize);
    return () => {
      cancelAnimationFrame(frame);
      document.documentElement.classList.remove("edu-nav-lock");
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("resize", onResize);
    };
  }, [menuOpen]);

  useEffect(
    () => () => {
      if (closeTimer.current) clearTimeout(closeTimer.current);
    },
    [],
  );

  const closeMenus = (href?: string) => {
    setMenuOpen(false);
    setOpenMobileItem(null);
    setOpenDropdown(null);
    if (href?.startsWith("#servicio-") && window.location.hash === href) {
      window.dispatchEvent(new Event("hashchange"));
    }
  };

  const openDesktopItem = (id: string) => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setOpenDropdown(id);
  };

  const closeDesktopItem = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setOpenDropdown(null), 120);
  };

  return (
    <div className={cn("edu-navbar", scrolled && "edu-navbar--scrolled")}>
      <header ref={headerRef} className="edu-nav-shell">
        <nav className="edu-nav" aria-label="Navegación principal">
          <div className="edu-nav__content">
            <NavigationLink
              className="edu-nav__logo-link"
              href="#inicio"
              aria-label="Educosta — ir al inicio"
              onClick={() => closeMenus()}
            >
              <span
                className="edu-nav__logo"
                role="img"
                aria-label={navbarData.logoAlt}
                style={{
                  maskImage: `url(${navbarData.logo})`,
                  WebkitMaskImage: `url(${navbarData.logo})`,
                }}
              />
            </NavigationLink>

            <ul className="edu-nav__list" role="list">
              {navigationItems.map((item) => {
                const isOpen = openDropdown === item.id;
                return (
                  <li
                    key={item.id}
                    className={cn(item.children && "edu-nav__item--dropdown", isOpen && "is-open")}
                    onMouseEnter={() => item.children && openDesktopItem(item.id)}
                    onMouseLeave={() => item.children && closeDesktopItem()}
                    onFocus={() => item.children && openDesktopItem(item.id)}
                    onBlur={(event) => {
                      if (
                        !(event.relatedTarget instanceof Node) ||
                        !event.currentTarget.contains(event.relatedTarget)
                      ) {
                        setOpenDropdown(null);
                      }
                    }}
                  >
                    <NavigationLink
                      href={item.href}
                      className={cn(
                        "edu-nav__link",
                        item.id === "contacto" && "edu-nav__link--contact",
                      )}
                      aria-haspopup={item.children ? "true" : undefined}
                      aria-expanded={item.children ? isOpen : undefined}
                      aria-controls={item.children ? `${item.id}-submenu` : undefined}
                      onClick={() => closeMenus(item.href)}
                      onKeyDown={(event) => {
                        if (event.key === "Escape") {
                          setOpenDropdown(null);
                          event.currentTarget.focus();
                        }
                      }}
                    >
                      {item.label}
                      {item.children && <span className="edu-nav__chevron" aria-hidden="true" />}
                    </NavigationLink>
                    {item.children && (
                      <ul id={`${item.id}-submenu`} className="edu-nav__dropdown" role="list">
                        {item.children.map((child) => (
                          <li key={child.href}>
                            <NavigationLink
                              href={child.href}
                              className="edu-nav__dropdown-link"
                              onClick={() => closeMenus(child.href)}
                            >
                              {child.label}
                            </NavigationLink>
                          </li>
                        ))}
                      </ul>
                    )}
                  </li>
                );
              })}
            </ul>

            <button
              ref={menuButtonRef}
              className="edu-nav__hamburger"
              type="button"
              aria-expanded={menuOpen}
              aria-controls="edu-nav-mobile-panel"
              aria-label={menuOpen ? "Cerrar menú de navegación" : "Abrir menú de navegación"}
              onClick={() => {
                setMenuOpen((open) => !open);
                if (!menuOpen) setOpenDropdown(null);
              }}
            >
              <svg
                className="edu-books"
                viewBox="0 0 32 32"
                width="34"
                height="34"
                aria-hidden="true"
              >
                <rect
                  className="edu-books__book edu-books__book--1 text-edu-red"
                  x="6"
                  y="5"
                  width="20"
                  height="6"
                  rx="1.5"
                  fill="currentColor"
                />
                <rect
                  className="edu-books__book edu-books__book--2 text-edu-gold"
                  x="4"
                  y="13"
                  width="24"
                  height="6"
                  rx="1.5"
                  fill="currentColor"
                />
                <rect
                  className="edu-books__book edu-books__book--3 text-edu-dark"
                  x="7"
                  y="21"
                  width="19"
                  height="6"
                  rx="1.5"
                  fill="currentColor"
                />
                <g className="edu-books__open text-edu-red" fill="currentColor">
                  <path d="M16 9 C13 7, 9 7, 4 8.5 V24 C9 22.5, 13 22.5, 16 25 Z" />
                  <path d="M16 9 C19 7, 23 7, 28 8.5 V24 C23 22.5, 19 22.5, 16 25 Z" />
                  <path
                    className="text-edu-gold"
                    d="M16 9 V25"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    fill="none"
                  />
                </g>
              </svg>
            </button>
          </div>

          <div
            ref={panelRef}
            id="edu-nav-mobile-panel"
            className={cn("edu-nav__mobile-panel", menuOpen && "edu-nav__mobile-panel--open")}
            role="dialog"
            aria-modal="true"
            aria-label="Menú de navegación móvil"
            inert={!menuOpen}
          >
            <ul className="edu-nav__mobile-list" role="list">
              {navigationItems.map((item) => {
                const isOpen = openMobileItem === item.id;
                return (
                  <li
                    key={item.id}
                    className={cn(item.children && "edu-nav__item--accordion", isOpen && "is-open")}
                  >
                    <div className="edu-nav__row">
                      {item.children ? (
                        <button
                          type="button"
                          className="edu-nav__link edu-nav__accordion-trigger"
                          aria-expanded={isOpen}
                          aria-controls={`mobile-${item.id}-submenu`}
                          onClick={() => setOpenMobileItem(isOpen ? null : item.id)}
                        >
                          <span>{item.label}</span>
                          <span className="edu-nav__chevron" aria-hidden="true" />
                        </button>
                      ) : (
                        <NavigationLink
                          href={item.href}
                          className={cn(
                            "edu-nav__link",
                            item.id === "contacto" && "edu-nav__link--contact",
                          )}
                          onClick={() => closeMenus(item.href)}
                        >
                          {item.label}
                        </NavigationLink>
                      )}
                    </div>
                    {item.children && (
                      <div id={`mobile-${item.id}-submenu`} className="edu-nav__subwrap">
                        <ul className="edu-nav__sublist" role="list">
                          {item.children.map((child) => (
                            <li key={child.href}>
                              <NavigationLink
                                href={child.href}
                                className="edu-nav__sublink"
                                onClick={() => closeMenus(child.href)}
                              >
                                {child.label}
                              </NavigationLink>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
          <svg className="edu-nav__ornament" viewBox="0 0 240 12" aria-hidden="true">
            <g>
              <polygon points="0,6 98,4.5 98,7.5" />
              <circle cx="104" cy="6" r="1.5" />
            </g>
            <g>
              <polygon points="240,6 142,4.5 142,7.5" />
              <circle cx="136" cy="6" r="1.5" />
            </g>
            <polygon points="120,2 124,6 120,10 116,6" />
          </svg>
        </nav>
      </header>
      <div className="edu-nav-spacer" aria-hidden="true" />
    </div>
  );
}
