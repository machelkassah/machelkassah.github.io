import { describe, it, expect } from "vitest";
import { experimental_AstroContainer as AstroContainer } from "astro/container";
import ProjectsPreview from "../src/components/ProjectsPreview.astro";
import ProjectsFull from "../src/components/ProjectsFull.astro";
import ProjectsPage from "../src/pages/projects.astro";

describe("ProjectsPreview (Home)", () => {
  it("shows Opsella with a link to /projects and omits unapproved employer/client projects", async () => {
    const container = await AstroContainer.create();
    const result = await container.renderToString(ProjectsPreview);
    expect(result).toContain('id="projects"');
    const opsellaIndex = result.indexOf("Opsella");
    expect(opsellaIndex).toBeGreaterThan(-1);
    expect(result).not.toContain("Daily Activity Log");
    expect(result).not.toContain("Incident Reporter");
    expect(result).not.toContain("GearHub");
    expect(result).not.toContain("DreamHome");
    expect(result).toContain('href="/projects"');
  });

  it("shows an in-development status", async () => {
    const container = await AstroContainer.create();
    const result = await container.renderToString(ProjectsPreview);
    expect(result).toContain("status-dot--progress");
  });
});

describe("ProjectsFull", () => {
  it("renders only independently shareable projects", async () => {
    const container = await AstroContainer.create();
    const result = await container.renderToString(ProjectsFull);
    expect(result).toContain("Opsella");
    expect(result).not.toContain("Daily Activity Log");
    expect(result).not.toContain("DreamHome");
  });

  it("includes stack and role only where the copy file provides them", async () => {
    const container = await AstroContainer.create();
    const result = await container.renderToString(ProjectsFull);
    expect(result).toContain("AdonisJS · MySQL");
    expect(result).toContain("My role:</strong> Product design and software development");
  });

  it("shows an in-development status", async () => {
    const container = await AstroContainer.create();
    const result = await container.renderToString(ProjectsFull);
    expect(result).toContain("status-dot--progress");
  });
});

describe("/projects page", () => {
  it("sets a dedicated title, description, and active nav state", async () => {
    const container = await AstroContainer.create();
    const result = await container.renderToString(ProjectsPage);
    expect(result).toContain("<title>Projects — Machel Kassah</title>");
    expect(result).toContain('aria-current="page"');
  });
});
