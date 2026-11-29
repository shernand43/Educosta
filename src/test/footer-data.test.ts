import { describe, expect, it } from "vitest";
import { footerData } from "@/components/footer/footer-data";

describe("Footer destinations", () => {
  it("uses the supplied Instagram profile", () => {
    expect(footerData.instagram).toBe("https://www.instagram.com/educosta_unicostacol/");
  });
  it("uses the supplied LinkedIn profile", () => {
    expect(footerData.linkedin).toBe("https://www.linkedin.com/company/editorialeducosta/posts/");
  });
  it("uses the corrected contact email", () => {
    expect(footerData.email).toBe("educosta@cuc.edu.co");
  });
});