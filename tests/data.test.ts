import { describe, it, expect } from "vitest";
import { site } from "../src/data/site";
import { heroImage, aboutSecondaryImage } from "../src/data/images";
import { experience } from "../src/data/experience";
import { skills } from "../src/data/skills";
import { projects, projectStatusState } from "../src/data/projects";
import { ventures } from "../src/data/ventures";
import { leadership } from "../src/data/leadership";
import { education, certifications } from "../src/data/education";
import { contact } from "../src/data/contact";

describe("site data", () => {
  it("matches the copy file's name, headline, and positioning statement", () => {
    expect(site.name).toBe("Machel Kassah");
    expect(site.headline).toBe("Operations Technologist & Digital Systems Builder");
    expect(site.positioningStatement).toBe(
      "I design practical digital systems, strengthen operational processes, and turn real business problems into working technology — spanning compliance, software development, and data."
    );
  });

  it("has the two hero CTAs from the copy file", () => {
    expect(site.heroCtaPrimary).toEqual({ label: "Get in touch", href: "#contact" });
    expect(site.heroCtaSecondary).toEqual({ label: "View my work", href: "/projects" });
  });

  it("has exactly the 4 About paragraphs from the copy file, in order, with Enthrive/DeleOps/Opsella emphasized", () => {
    expect(site.about.paragraphs).toHaveLength(4);
    expect(site.about.paragraphs[0]).toContain("intersection of operations, compliance, and technology");
    expect(site.about.paragraphs[2]).toContain("<strong>Enthrive</strong>");
    expect(site.about.paragraphs[2]).toContain("<strong>DeleOps</strong>");
    expect(site.about.paragraphs[2]).toContain("<strong>Opsella</strong>");
    expect(site.about.paragraphs[3]).toContain("drawn to problems that sit between people, process, and technology");
  });
});

describe("site images", () => {
  it("defines the hero portrait at its real photo's aspect ratio and path", () => {
    expect(heroImage.aspect).toBe("3/4");
    expect(heroImage.src).toBe("/images/hero-portrait.jpg");
    expect(heroImage.width).toBe(960);
    expect(heroImage.height).toBe(1280);
  });

  it("defines the secondary About photo at its real photo's aspect ratio and path", () => {
    expect(aboutSecondaryImage.aspect).toBe("736/1080");
    expect(aboutSecondaryImage.src).toBe("/images/about-secondary.jpg");
  });
});

describe("experience data", () => {
  it("has all 6 roles in reverse chronological order", () => {
    expect(experience).toHaveLength(6);
    expect(experience.map((e) => e.company)).toEqual([
      "E-Tracking, Ghana Link Network Services",
      "E-Tracking, Ghana Link Network Services",
      "Hekimax Solutions Ltd",
      "Hekimax Solutions Ltd",
      "Hekimax Solutions Ltd",
      "University of Education, Winneba",
    ]);
    expect(experience.map((e) => e.role)).toEqual([
      "Safety and Compliance Officer",
      "Field Technician",
      "Operations Lead",
      "Technical Support Manager",
      "Sales & Customer Support Technician",
      "Teaching Assistant",
    ]);
    expect(experience.every((e) => !("dates" in e))).toBe(true);
  });

  it("has the current role's 4 bullets verbatim", () => {
    expect(experience[0].bullets).toEqual([
      "Support compliance monitoring and operational risk reporting",
      "Help improve reporting processes and management visibility",
      "Analyze operational information to identify process issues",
      "Contribute to practical tools that reduce manual work",
    ]);
  });

  it("has no phone numbers or CV references anywhere in the data", () => {
    const json = JSON.stringify(experience).toLowerCase();
    expect(json).not.toMatch(/resume|cv download|\+233|phone/);
  });
});

describe("skills data", () => {
  it("has all 5 categories in the copy file's order", () => {
    expect(skills.map((s) => s.category)).toEqual([
      "Operations & Compliance",
      "Software Development",
      "Infrastructure & Deployment",
      "Digital & Creative",
      "Business & Leadership",
    ]);
  });

  it("has the exact item count per category from the copy file", () => {
    const counts = Object.fromEntries(skills.map((s) => [s.category, s.items.length]));
    expect(counts).toEqual({
      "Operations & Compliance": 8,
      "Software Development": 11,
      "Infrastructure & Deployment": 5,
      "Digital & Creative": 5,
      "Business & Leadership": 5,
    });
  });

  it("includes the Infrastructure item with an ampersand verbatim in the data", () => {
    expect(skills[2].items).toContain("Web server & domain configuration");
  });
});

describe("projects data", () => {
  it("publishes only the independently shareable Opsella project", () => {
    expect(projects).toHaveLength(1);
    expect(projects[0].slug).toBe("opsella");
  });

  it("marks Opsella as the sole flagship, featured on Home", () => {
    const flagship = projects.filter((p) => p.flagship);
    expect(flagship).toHaveLength(1);
    expect(flagship[0].slug).toBe("opsella");
    expect(flagship[0].featuredOnHome).toBe(true);
  });

  it("features only Opsella on Home", () => {
    const featured = projects.filter((p) => p.featuredOnHome).map((p) => p.slug).sort();
    expect(featured).toEqual(["opsella"]);
  });

  it("uses a qualitative project status instead of unsupported percentages", () => {
    const statuses = Object.fromEntries(projects.map((p) => [p.slug, p.status]));
    expect(statuses).toEqual({
      opsella: "In development",
    });
  });

  it("gives every project an image path and non-empty alt text", () => {
    for (const project of projects) {
      expect(project.image.src).toMatch(/^\/images\/projects\/.+\.jpg$/);
      expect(project.image.guidance.length).toBeGreaterThan(0);
      expect(project.image.alt.length).toBeGreaterThan(0);
    }
  });

  it("describes the Opsella role and stack", () => {
    const withRole = projects.filter((p) => p.role).map((p) => p.slug).sort();
    expect(withRole).toEqual(["opsella"]);
  });

  it("projectStatusState maps published and development statuses", () => {
    expect(projectStatusState("Live")).toBe("live");
    expect(projectStatusState("In development")).toBe("progress");
  });
});

describe("ventures data", () => {
  it("has exactly the 3 ventures from the copy file, no more", () => {
    expect(ventures).toHaveLength(3);
    expect(ventures.map((v) => v.name)).toEqual(["Enthrive", "DeleOps", "Opsella"]);
  });
});

describe("leadership data", () => {
  it("has the 2 items from the copy file", () => {
    expect(leadership).toEqual([
      "Volunteer, Google Developer Conference, Ghana 2025",
      "Member, Linux Accra User Group",
    ]);
  });
});

describe("education data", () => {
  it("has the 3 degrees from the copy file, without invented years", () => {
    expect(education).toHaveLength(3);
    for (const degree of education) {
      expect(degree.credential).not.toMatch(/\d{4}/);
    }
    expect(education[0]).toEqual({ credential: "MSc Computer Science", institution: "University of Ghana, Legon" });
  });

  it("has the 3 certifications from the copy file", () => {
    expect(certifications).toEqual([
      "Microsoft Technology Associate",
      "GI-KACE Data Science Certificate",
      "GI-KACE Data Analysis with Python Certificate",
    ]);
  });
});

describe("contact data", () => {
  it("has both emails labeled correctly", () => {
    expect(contact.personalEmail).toBe("machelkassah@gmail.com");
    expect(contact.businessEmail).toBe("deleoperations@gmail.com");
  });

  it("has no phone number field", () => {
    expect(contact).not.toHaveProperty("phone");
  });

  it("has the Web3Forms endpoint and a real (non-placeholder) access key", () => {
    expect(contact.formEndpoint).toBe("https://api.web3forms.com/submit");
    expect(contact.web3formsAccessKey).toBeTruthy();
    expect(contact.web3formsAccessKey).not.toBe("YOUR_WEB3FORMS_ACCESS_KEY");
  });
});
