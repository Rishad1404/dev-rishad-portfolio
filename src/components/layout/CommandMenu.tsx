"use client";

import { useEffect, useMemo, useState } from "react";
import { Dialog } from "radix-ui";
import { ArrowUpRight, Copy, CornerDownLeft, Download, Hash, SunMoon, type LucideIcon } from "lucide-react";
import { useThemeWipe } from "@/hooks/use-theme-wipe";
import { navLinks } from "@/data/nav";
import { projects } from "@/data/projects";
import { contactInfo, socials } from "@/data/socials";
import { cn } from "@/lib/utils";

interface Command {
  label: string;
  hint: string;
  icon: LucideIcon;
  run: () => void;
}

interface Props {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const openTab = (url: string) => window.open(url, "_blank", "noopener,noreferrer");

export function CommandMenu({ open, onOpenChange }: Props) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        onOpenChange(!open);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onOpenChange]);

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-60 bg-black/50 data-[state=open]:animate-in data-[state=open]:fade-in-0" />
        <Dialog.Content
          aria-describedby={undefined}
          className="fixed top-[14vh] left-1/2 z-70 w-[min(36rem,calc(100vw-2rem))] -translate-x-1/2 overflow-hidden rounded-3xl border bg-background data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:slide-in-from-top-4"
        >
          <Dialog.Title className="sr-only">Quick menu</Dialog.Title>
          <CommandList close={() => onOpenChange(false)} />
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

/** Mounted only while the dialog is open, so the query resets itself. */
function CommandList({ close }: { close: () => void }) {
  const { isDark, toggle } = useThemeWipe();
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(0);

  const commands = useMemo<Command[]>(
    () => [
      ...navLinks.map((link) => ({
        label: link.name,
        hint: "Section",
        icon: Hash,
        run: () => document.querySelector(link.href)?.scrollIntoView(),
      })),
      {
        label: isDark ? "Switch to light mode" : "Switch to dark mode",
        hint: "Theme",
        icon: SunMoon,
        run: () => toggle(),
      },
      {
        label: "Copy email address",
        hint: contactInfo.email,
        icon: Copy,
        run: () => void navigator.clipboard.writeText(contactInfo.email).catch(() => {}),
      },
      { label: "Open resume", hint: "PDF", icon: Download, run: () => openTab("/resume.pdf") },
      { label: "Open CV", hint: "PDF", icon: Download, run: () => openTab("/cv.pdf") },
      ...projects.map((project) => ({
        label: project.title,
        hint: "Live site",
        icon: ArrowUpRight,
        run: () => openTab(project.liveUrl),
      })),
      ...socials.map((social) => ({
        label: social.name,
        hint: "Profile",
        icon: ArrowUpRight,
        run: () => openTab(social.url),
      })),
    ],
    [isDark, toggle],
  );

  const results = commands.filter((c) =>
    `${c.label} ${c.hint}`.toLowerCase().includes(query.trim().toLowerCase()),
  );

  const runCommand = (command?: Command) => {
    if (!command) return;
    close();
    // Let the dialog release its scroll lock before scrolling or switching theme.
    setTimeout(command.run, 60);
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      e.preventDefault();
      runCommand(results[selected]);
    } else if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      if (!results.length) return;
      const step = e.key === "ArrowDown" ? 1 : -1;
      const next = (selected + step + results.length) % results.length;
      setSelected(next);
      document.getElementById(`command-${next}`)?.scrollIntoView({ block: "nearest" });
    }
  };

  return (
    <>
      <input
        autoFocus
        role="combobox"
        aria-expanded
        aria-controls="command-list"
        aria-activedescendant={results.length ? `command-${selected}` : undefined}
        aria-label="Search the site"
        value={query}
        onChange={(e) => {
          setQuery(e.target.value);
          setSelected(0);
        }}
        onKeyDown={onKeyDown}
        placeholder="Jump to a section, project or link"
        className="h-16 w-full border-b bg-transparent px-6 text-lg outline-none placeholder:text-muted-foreground"
      />
      <ul id="command-list" role="listbox" aria-label="Commands" className="max-h-[50vh] overflow-y-auto p-2">
        {results.map((command, i) => (
          <li
            key={command.label}
            id={`command-${i}`}
            role="option"
            aria-selected={i === selected}
            onPointerMove={() => setSelected(i)}
            onClick={() => runCommand(command)}
            className={cn(
              "flex h-12 cursor-pointer items-center gap-3 rounded-2xl px-4",
              i === selected && "bg-muted",
            )}
          >
            <command.icon className="size-4 shrink-0 text-muted-foreground" aria-hidden />
            <span className="font-medium">{command.label}</span>
            <span className="ml-auto truncate text-sm text-muted-foreground">{command.hint}</span>
            {i === selected && <CornerDownLeft className="size-4 shrink-0" aria-hidden />}
          </li>
        ))}
        {!results.length && (
          <li className="px-4 py-8 text-center text-muted-foreground">Nothing matches “{query}”.</li>
        )}
      </ul>
    </>
  );
}
