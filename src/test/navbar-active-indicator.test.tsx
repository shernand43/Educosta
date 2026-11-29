import { cleanup, fireEvent, render } from "@testing-library/react";
import {
  RouterContextProvider,
  createMemoryHistory,
  createRootRoute,
  createRoute,
  createRouter,
} from "@tanstack/react-router";
import { afterEach, describe, expect, it } from "vitest";

import { Navbar } from "@/components/navbar/Navbar";
import { navigationItems } from "@/components/navbar/navbar-data";

const rootRoute = createRootRoute();
const homeRoute = createRoute({ getParentRoute: () => rootRoute, path: "/" });
const serviciosRoute = createRoute({ getParentRoute: () => rootRoute, path: "/servicios" });
const sobreRoute = createRoute({ getParentRoute: () => rootRoute, path: "/sobre-nosotros" });
const testRouteTree = rootRoute.addChildren([homeRoute, serviciosRoute, sobreRoute]);

function renderNavbarAt(path: string) {
  const router = createRouter({
    routeTree: testRouteTree,
    history: createMemoryHistory({ initialEntries: [path] }),
  });

  return render(
    <RouterContextProvider router={router}>
      <Navbar />
    </RouterContextProvider>,
  );
}

function indicatorCount(container: HTMLElement) {
  return (
    container.querySelectorAll('[aria-current="location"]').length +
    container.querySelectorAll(".edu-nav__flourish").length
  );
}

describe("Navbar active-link indicator", () => {
  afterEach(cleanup);

  it("marks no link as the current location while a service page is open", () => {
    const { container } = renderNavbarAt("/servicios?s=metricas-cientificas");
    expect(indicatorCount(container)).toBe(0);
  });

  it("marks no link as the current location after scrolling the home page", () => {
    const { container } = renderNavbarAt("/");
    fireEvent.scroll(window, { target: { scrollY: 1200 } });
    expect(indicatorCount(container)).toBe(0);
  });

  it("keeps every navigation link available without marking one as current", () => {
    const { container } = renderNavbarAt("/sobre-nosotros");
    const links = Array.from(container.querySelectorAll(".edu-nav__list .edu-nav__link"));
    expect(links).toHaveLength(navigationItems.length);
    expect(links.every((link) => link.getAttribute("href"))).toBe(true);
    expect(indicatorCount(container)).toBe(0);
  });
});
