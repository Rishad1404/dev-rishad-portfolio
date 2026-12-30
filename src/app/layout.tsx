import type { Metadata, Viewport } from "next";
import { Archivo } from "next/font/google";
import "./globals.css";
import { introScript, themeScript } from "@/components/hero/intro-state";
import { ThemeProvider } from "@/components/providers/ThemeProvider";

const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-archivo",
});

const title = "Md. Rishad Islam | Full Stack Developer";
const description =
  "Full stack developer in Dinajpur, Bangladesh, building complete web products with Next.js, TypeScript, Express and PostgreSQL.";

export const metadata: Metadata = {
  metadataBase: new URL("https://rishad-islam.vercel.app"),
  title,
  description,
  keywords: [
    "Full Stack Developer",
    "Web Developer",
    "React",
    "Next.js",
    "Node.js",
    "TypeScript",
    "Portfolio",
    "Rishad Islam",
  ],
  authors: [{ name: "Md. Rishad Islam" }],
  alternates: { canonical: "/" },
  openGraph: { title, description, type: "website", url: "/" },
  twitter: { card: "summary_large_image", title, description },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#eef3ee" },
    { media: "(prefers-color-scheme: dark)", color: "#07150f" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning className={archivo.variable}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript + introScript }} />
      </head>
      <body className="font-sans">
        <noscript>
          <style>{`[data-reveal]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
