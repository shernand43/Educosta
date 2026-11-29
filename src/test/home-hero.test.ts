import { describe, expect, it } from "vitest";

import { homeHeroCopy, homeHeroImages, homeHeroTargets } from "@/components/hero/home-hero-data";

// Sections rendered on the home page; the hero CTAs must land on one of them.
const HOME_SECTION_IDS = ["servicios", "libros", "revistas", "noticias", "contacto"];

describe("Home hero", () => {
  it("sends both calls to action to sections that exist on the home page", () => {
    expect(HOME_SECTION_IDS).toContain(homeHeroTargets.services);
    expect(HOME_SECTION_IDS).toContain(homeHeroTargets.catalog);
    expect(homeHeroTargets.services).toBe("servicios");
    expect(homeHeroTargets.catalog).toBe("libros");
  });

  it("shows the photo and the EDUCOSTA logo from this project's assets", () => {
    expect(homeHeroImages.heroPhoto).toBeTruthy();
    expect(homeHeroImages.heroLogo).toBeTruthy();
  });

  it("keeps the brand name emphasized in the intro paragraph", () => {
    expect(homeHeroCopy.bodyBrand).toBe("EDUCOSTA");
    expect(homeHeroCopy.bodyRest).toContain("revistas científicas");
  });
});
