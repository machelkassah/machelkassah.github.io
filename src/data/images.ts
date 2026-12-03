export interface ImageSlot {
  src: string;
  alt: string;
  guidance: string;
  aspect: string;
  width: number;
  height: number;
}

export const heroImage: ImageSlot = {
  src: "/images/hero-portrait.jpg",
  alt: "Machel Kassah seated at work wearing a light shirt",
  guidance: "Workplace portrait of Machel Kassah",
  aspect: "3/4",
  width: 960,
  height: 1280,
};

export const aboutSecondaryImage: ImageSlot = {
  src: "/images/about-secondary.jpg",
  alt: "Candid photo of Machel Kassah speaking into a microphone at an event, wearing a black shirt",
  guidance:
    "A more candid, working-context shot — at a desk, at a station, or presenting — to add texture beyond the hero headshot.",
  aspect: "736/1080",
  width: 736,
  height: 1080,
};
