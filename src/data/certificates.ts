export interface Certificate {
  title: string;
  issuer: string;
  year?: string;
  image: string;
  width: number;
  height: number;
  /** Public page where the issuer confirms the certificate. */
  verifyUrl?: string;
}

export const certificates: Certificate[] = [
  {
    title: "Next Level AI-Driven Software Engineering Bootcamp",
    issuer: "Programming Hero",
    image: "/certificates/next-level.webp",
    width: 1600,
    height: 1138,
    verifyUrl: "https://web.programming-hero.com/verification?validationNumber=PHL2B6WEB9-00481019",
  },
  {
    title: "Web Development Fundamentals",
    issuer: "IBM SkillsBuild",
    year: "2026",
    image: "/certificates/web-development-fundamentals.webp",
    width: 1056,
    height: 793,
    verifyUrl: "https://www.credly.com/badges/8c38977e-14e4-433a-a036-a8808e7e19dc",
  },
  {
    title: "Complete Web Development, with Excellence",
    issuer: "Programming Hero",
    image: "/certificates/complete-web-development.webp",
    width: 990,
    height: 763,
  },
  {
    title: "Introduction to JavaScript",
    issuer: "Bohubrihi",
    year: "2024",
    image: "/certificates/introduction-to-javascript.webp",
    width: 991,
    height: 763,
  },
];
