export interface Project {
  id: string;
  title: string;
  kind: string;
  summary: string;
  highlights: string[];
  techStack: string[];
  liveUrl: string;
  githubUrl: string;
  serverUrl: string;
  image: string;
  secondImage?: string;
  /** Card colour, taken from the product's own branding. */
  tone: string;
}

export const projects: Project[] = [
  {
    id: "nutrisync",
    title: "NutriSync",
    kind: "AI nutrition platform",
    summary:
      "Describe a meal in plain English and get its calories and macros back. Google Gemini reads the sentence; the dashboards track the trend.",
    highlights: [
      "Natural-language meal analysis with the Gemini API",
      "Calorie, macro and weekly progress charts in Recharts",
      "Recipe collection filtered by cuisine, difficulty and nutrition",
      "Admin command center for users, roles and recipe moderation",
    ],
    techStack: [
      "Next.js",
      "TypeScript",
      "Gemini API",
      "Express.js",
      "PostgreSQL",
      "Prisma",
      "Better Auth",
      "TanStack Query",
      "Tailwind CSS",
      "shadcn/ui",
      "Framer Motion",
      "React Hook Form",
      "Zod",
      "Vercel",
    ],
    liveUrl: "https://nutri-sync-two.vercel.app",
    githubUrl: "https://github.com/Rishad1404/nutri-sync-frontend",
    serverUrl: "https://github.com/Rishad1404/nutri-sync-backend",
    image: "/projects/nutrisync.webp",
    secondImage: "/projects/nutrisync-recipes.webp",
    tone: "#0c5530",
  },
  {
    id: "scholar-track",
    title: "Scholar Track",
    kind: "Scholarship management SaaS",
    summary:
      "Universities publish scholarships, review applications and manage their subscription in one place. Students find and track them in another.",
    highlights: [
      "Subscription tiers kept in sync by Stripe webhooks",
      "Secure cross-domain authentication",
      "Admin dashboard with optimistic updates",
    ],
    techStack: [
      "Next.js",
      "TypeScript",
      "Express.js",
      "PostgreSQL",
      "Prisma",
      "Stripe",
      "TanStack Query",
      "Tailwind CSS",
      "shadcn/ui",
      "Better Auth",
      "React Hook Form",
      "Zod",
      "Vercel",
    ],
    liveUrl: "https://frontend-scholar-track.vercel.app",
    githubUrl: "https://github.com/Rishad1404/frontend-scholar-track",
    serverUrl: "https://github.com/Rishad1404/backend-scholar-track",
    image: "/projects/scholar-track.webp",
    tone: "#14496b",
  },
  {
    id: "medicine-corner",
    title: "Medicine Corner",
    kind: "Online pharmacy",
    summary:
      "A pharmacy storefront with an assistant that suggests medicines from a plain-language question, using retrieval-augmented generation.",
    highlights: [
      "RAG chatbot for medicine suggestions",
      "Live inventory and order tracking for admins",
      "Instant client-side filtering and verified reviews",
    ],
    techStack: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "shadcn/ui",
      "Express.js",
      "PostgreSQL",
      "Prisma",
      "Vercel",
    ],
    liveUrl: "https://medicine-corner-client.vercel.app",
    githubUrl: "https://github.com/Rishad1404/medicine-corner-client",
    serverUrl: "https://github.com/Rishad1404/medicine-corner-server",
    image: "/projects/medicine-corner.webp",
    tone: "#a81354",
  },
  {
    id: "study-mate",
    title: "Study Mate",
    kind: "Group study platform",
    summary:
      "Friends set each other assignments, submit their work and grade one another, so nobody has to study alone.",
    highlights: [
      "Create, submit and peer-grade assignments",
      "MERN stack with accountability tracking",
    ],
    techStack: ["React", "JavaScript", "Tailwind CSS", "Node.js", "Express.js", "MongoDB"],
    liveUrl: "https://stydy-mate.netlify.app",
    githubUrl: "https://github.com/Rishad1404/assignment-11-client",
    serverUrl: "https://github.com/Rishad1404/assignment-11-server",
    image: "/projects/study-mate.webp",
    tone: "#4d4a17",
  },
];
