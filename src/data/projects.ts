export interface ProjectImage {
  src: string;
  alt: string;
  guidance: string;
}

export type ProjectStatusState = "live" | "progress";

export function projectStatusState(status: string): ProjectStatusState {
  return status === "Live" ? "live" : "progress";
}

export interface Project {
  slug: string;
  name: string;
  status: string;
  flagship: boolean;
  featuredOnHome: boolean;
  description: string;
  problem?: string;
  solution?: string;
  role?: string;
  stack?: string[];
  image: ProjectImage;
}

// Only independently shareable work is listed here. Client and employer work
// can be restored after the owner confirms that public disclosure is allowed.
export const projects: Project[] = [
  {
    slug: "opsella",
    name: "Opsella",
    status: "In development",
    flagship: true,
    featuredOnHome: true,
    description:
      "A point-of-sale and business management product in development for small and growing businesses, focused on inventory and sales workflows.",
    role: "Product design and software development",
    stack: ["AdonisJS", "MySQL"],
    image: {
      src: "/images/projects/opsella.jpg",
      alt: "Opsella product interface preview",
      guidance: "Product interface preview",
    },
  },
];
