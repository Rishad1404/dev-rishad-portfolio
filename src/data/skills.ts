import {
  SiBetterauth,
  SiCss,
  SiDocker,
  SiExpress,
  SiFramer,
  SiGit,
  SiGooglecolab,
  SiGooglegemini,
  SiHtml5,
  SiJavascript,
  SiMongodb,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiPrisma,
  SiPython,
  SiReact,
  SiReacthookform,
  SiReactquery,
  SiShadcnui,
  SiStripe,
  SiTailwindcss,
  SiTypescript,
  SiUltralytics,
  SiVercel,
  SiZod,
} from "react-icons/si";
import type { IconType } from "react-icons";

export interface Skill {
  name: string;
  icon: IconType;
  category: "Frontend" | "Backend" | "Database" | "Machine learning" | "Tools";
}

/** The physical key each skill lives on. Names match `techStack` in projects.ts. */
export const skillKeys: Record<string, Skill> = {
  Q: { name: "PostgreSQL", icon: SiPostgresql, category: "Database" },
  W: { name: "Tailwind CSS", icon: SiTailwindcss, category: "Frontend" },
  E: { name: "Express.js", icon: SiExpress, category: "Backend" },
  R: { name: "React", icon: SiReact, category: "Frontend" },
  T: { name: "TypeScript", icon: SiTypescript, category: "Frontend" },
  Y: { name: "TanStack Query", icon: SiReactquery, category: "Frontend" },
  U: { name: "YOLO", icon: SiUltralytics, category: "Machine learning" },
  I: { name: "Stripe", icon: SiStripe, category: "Backend" },
  O: { name: "Node.js", icon: SiNodedotjs, category: "Backend" },
  P: { name: "Prisma", icon: SiPrisma, category: "Database" },
  A: { name: "Gemini API", icon: SiGooglegemini, category: "Backend" },
  S: { name: "shadcn/ui", icon: SiShadcnui, category: "Frontend" },
  D: { name: "Docker", icon: SiDocker, category: "Tools" },
  F: { name: "Framer Motion", icon: SiFramer, category: "Frontend" },
  G: { name: "Git", icon: SiGit, category: "Tools" },
  H: { name: "HTML5", icon: SiHtml5, category: "Frontend" },
  J: { name: "JavaScript", icon: SiJavascript, category: "Frontend" },
  K: { name: "React Hook Form", icon: SiReacthookform, category: "Frontend" },
  L: { name: "Google Colab", icon: SiGooglecolab, category: "Machine learning" },
  Z: { name: "Zod", icon: SiZod, category: "Backend" },
  X: { name: "Python", icon: SiPython, category: "Machine learning" },
  C: { name: "CSS3", icon: SiCss, category: "Frontend" },
  V: { name: "Vercel", icon: SiVercel, category: "Tools" },
  B: { name: "Better Auth", icon: SiBetterauth, category: "Backend" },
  N: { name: "Next.js", icon: SiNextdotjs, category: "Frontend" },
  M: { name: "MongoDB", icon: SiMongodb, category: "Database" },
};

export const keyboardRows = ["QWERTYUIOP", "ASDFGHJKL", "ZXCVBNM"];
