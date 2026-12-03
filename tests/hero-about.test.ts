import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";
import { experimental_AstroContainer as AstroContainer } from "astro/container";
import Hero from "../src/components/Hero.astro";
import About from "../src/components/About.astro";

const heroSource = readFileSync(new URL("../src/components/Hero.astro", import.meta.url), "utf-8");

describe("Hero", () => {
  it("renders name, headline, positioning statement, and both CTAs", async () => {
    const container = await AstroContainer.create();
    const result = await container.renderToString(Hero);
    expect(result).toContain('id="home"');
    expect(result).toContain("Machel Kassah");
    expect(result).toContain("Operations Technologist");
    expect(result).toContain("Digital Systems Builder");
    expect(result).toContain(">Get in touch<");
    expect(result).toContain(">View my work<");
    expect(result).toContain('href="/projects"');
    expect(result).toContain('href="#contact"');
  });

  it("renders the real hero photo, not a placeholder", async () => {
    const container = await AstroContainer.create();
    const result = await container.renderToString(Hero);
    expect(result).toContain('src="/images/hero-portrait.jpg"');
    expect(result).toContain('alt="Machel Kassah seated at work wearing a light shirt"');
    expect(result).toContain('width="960" height="1280"');
    expect(result).toContain('fetchpriority="high"');
  });

  it("shows the project status in the grounded hero ledger", async () => {
    const container = await AstroContainer.create();
    const result = await container.renderToString(Hero);
    expect(result).toContain("hero__ledger");
    expect(result).toContain("Opsella</a> — In development");
    expect(result).toContain("status-dot--progress");
  });

  it("uses a clear framed photo with an offset accent outline", () => {
    expect(heroSource).toContain("hero__portrait-wrap::after");
    expect(heroSource).toContain("object-position: 50% 30%");
    expect(heroSource).not.toContain("mask-image");
  });

  it("shows a live status readout and a facts rule with the real current role and location", async () => {
    const container = await AstroContainer.create();
    const result = await container.renderToString(Hero);
    expect(result).toContain("status-dot--progress");
    expect(result).toContain("Safety and Compliance Officer");
    expect(result).toContain("Accra, Ghana");
  });
});

describe("About", () => {
  it("has id=about and renders all 4 paragraphs with Enthrive/DeleOps/Opsella emphasized", async () => {
    const container = await AstroContainer.create();
    const result = await container.renderToString(About);
    expect(result).toContain('id="about"');
    expect(result).toContain("intersection of operations, compliance, and technology");
    expect(result).toContain("<strong>Enthrive</strong>");
    expect(result).toContain("<strong>DeleOps</strong>");
    expect(result).toContain("<strong>Opsella</strong>");
    expect(result).toContain("drawn to problems that sit between people, process, and technology");
  });

  it("keeps the hero portrait out of the About section instead of duplicating it", async () => {
    const container = await AstroContainer.create();
    const result = await container.renderToString(About);
    expect(result).not.toContain('src="/images/hero-portrait.jpg"');
  });
});
