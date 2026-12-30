"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useTransform } from "framer-motion";
import { Menu, Search, X } from "lucide-react";
import { CommandMenu } from "@/components/layout/CommandMenu";
import { ThemeToggle } from "@/components/layout/ThemeToggle";
import { Signature } from "@/components/motion/Signature";
import { navLinks } from "@/data/nav";
import { cn } from "@/lib/utils";

export function Navbar() {
  const { scrollY, scrollYProgress } = useScroll();
  const sun = useTransform(scrollYProgress, [0, 1], ["1.5%", "98.5%"]);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [commandOpen, setCommandOpen] = useState(false);
  const [take, setTake] = useState(0);
  const [active, setActive] = useState("");

  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 24));

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`);
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    document.querySelectorAll("main section[id]").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const close = () => setMenuOpen(false);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    const desktop = window.matchMedia("(min-width: 1024px)");
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    desktop.addEventListener("change", close);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      desktop.removeEventListener("change", close);
    };
  }, [menuOpen]);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 border-b border-transparent transition-colors duration-300",
          (scrolled || menuOpen) && "border-border bg-background",
        )}
      >
        <div className="shell flex h-18 items-center justify-between gap-4 lg:grid lg:grid-cols-[1fr_auto_1fr]">
          <a
            href="#home"
            onClick={() => setMenuOpen(false)}
            aria-label="Rishad Islam, back to top"
            onPointerEnter={() => setTake((n) => n + 1)}
            className="py-2 lg:justify-self-start"
          >
            <Signature
              key={take}
              duration={take ? 0.9 : 1.3}
              delay={take ? 0 : 0.2}
              className="h-9 w-auto lg:h-11"
            />
          </a>

          <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                aria-current={active === link.href ? "true" : undefined}
                className="relative rounded-full px-4 py-2 text-[0.95rem] font-medium"
              >
                {active === link.href && (
                  <motion.span
                    layoutId="nav-active"
                    className="absolute inset-0 -z-10 rounded-full bg-muted"
                    transition={{ type: "spring", stiffness: 380, damping: 34 }}
                  />
                )}
                {link.name}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2 lg:justify-self-end">
            <button
              type="button"
              onClick={() => setCommandOpen(true)}
              aria-label="Open quick menu"
              className="flex h-11 min-w-11 cursor-pointer items-center justify-center gap-2 rounded-full border text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground lg:px-4"
            >
              <Search className="size-4" aria-hidden />
              <span className="hidden lg:inline">Ctrl K</span>
            </button>
            <ThemeToggle />
            <button
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              className="grid size-11 cursor-pointer place-items-center rounded-full border lg:hidden"
            >
              {menuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </div>
        {/* The sun crosses the header's horizon as the page is read. */}
        <div
          aria-hidden
          className={cn(
            "pointer-events-none absolute inset-x-0 bottom-0 transition-opacity duration-300",
            scrolled ? "opacity-100" : "opacity-0",
          )}
        >
          <motion.span
            style={{ left: sun }}
            className="absolute -bottom-[5px] block size-2.5 -translate-x-1/2 rounded-full bg-disc"
          />
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            aria-label="Mobile"
            initial={{ y: "-100%" }}
            animate={{ y: 0 }}
            exit={{ y: "-100%" }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-40 flex flex-col justify-end gap-3 overflow-y-auto bg-background px-5 pt-24 pb-10 lg:hidden"
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="display text-[clamp(2.25rem,12vw,4rem)]"
              >
                {link.name}
              </a>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>

      <CommandMenu open={commandOpen} onOpenChange={setCommandOpen} />
    </>
  );
}
