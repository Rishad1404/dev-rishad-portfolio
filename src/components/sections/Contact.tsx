"use client";

import { useEffect, useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { ArrowUpRight, Check, Copy, LoaderCircle, Send } from "lucide-react";
import { Heading } from "@/components/motion/Heading";
import { Reveal } from "@/components/motion/Reveal";
import { contactInfo, socials } from "@/data/socials";

type Status = "idle" | "loading" | "success" | "mail" | "error";

const SERVICE_ID = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
const TEMPLATE_ID = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
const PUBLIC_KEY = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

/** Used when EmailJS is not configured: hands the message to the visitor's email app. */
function openInMailApp(form: HTMLFormElement) {
  const data = new FormData(form);
  const subject = encodeURIComponent(`Portfolio message from ${data.get("from_name")}`);
  const body = encodeURIComponent(
    `${data.get("message")}\n\n${data.get("from_name")}\n${data.get("from_email")}`,
  );
  window.location.href = `mailto:${contactInfo.email}?subject=${subject}&body=${body}`;
}

const field =
  "mt-2 w-full rounded-2xl border border-foreground/25 bg-background px-5 text-lg outline-none transition-colors placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-primary/30";

function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    if (!SERVICE_ID || !TEMPLATE_ID || !PUBLIC_KEY) {
      openInMailApp(form);
      setStatus("mail");
      return;
    }
    setStatus("loading");
    try {
      await emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, form, PUBLIC_KEY);
      form.reset();
      setStatus("success");
    } catch {
      setStatus("error");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 rounded-[2rem] bg-card p-6 sm:p-10">
      <div className="grid gap-6 sm:grid-cols-2">
        <label className="block font-semibold">
          Your name
          <input name="from_name" autoComplete="name" required className={`${field} h-14 font-normal`} />
        </label>
        <label className="block font-semibold">
          Email address
          <input
            name="from_email"
            type="email"
            autoComplete="email"
            required
            className={`${field} h-14 font-normal`}
          />
        </label>
      </div>
      <label className="block font-semibold">
        What are you building?
        <textarea name="message" required rows={6} className={`${field} resize-y py-4 font-normal`} />
      </label>
      <button
        type="submit"
        disabled={status === "loading"}
        className="inline-flex h-14 w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-primary px-8 text-lg font-semibold text-primary-foreground transition-transform active:scale-[0.98] disabled:cursor-wait disabled:opacity-70 sm:w-auto"
      >
        {status === "loading" ? (
          <>
            <LoaderCircle className="size-5 animate-spin" aria-hidden /> Sending
          </>
        ) : (
          <>
            <Send className="size-5" aria-hidden /> Send message
          </>
        )}
      </button>
      <p role="status" className="min-h-6 font-medium">
        {status === "success" && "Message sent. I'll reply to the address you gave."}
        {(status === "error" || status === "mail") && (
          <>
            {status === "mail"
              ? "Your email app should open with the message ready to send. If it doesn't, write to"
              : "The message didn't send. Please email me at"}{" "}
            <a className="underline" href={`mailto:${contactInfo.email}`}>
              {contactInfo.email}
            </a>
            .
          </>
        )}
      </p>
    </form>
  );
}

function CopyEmail() {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(contactInfo.email);
      setCopied(true);
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${contactInfo.email}`;
    }
  };

  return (
    <button
      type="button"
      onClick={copy}
      aria-label={copied ? "Email address copied" : "Copy email address"}
      className="grid size-11 shrink-0 cursor-pointer place-items-center rounded-full border transition-colors hover:bg-muted"
    >
      {copied ? <Check className="size-4 text-primary" /> : <Copy className="size-4" />}
    </button>
  );
}

export function Contact() {
  return (
    <section id="contact" className="shell pt-24 pb-28 lg:pt-32 lg:pb-40">
      <Heading className="text-[clamp(2.75rem,9.5vw,9rem)]">Let’s build yours</Heading>

      <div className="mt-12 grid gap-14 lg:mt-20 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20">
        <Reveal>
          <p className="max-w-[38ch] text-xl leading-relaxed text-pretty">
            Have a product in mind, or a team that needs another pair of hands? Send the details and I&apos;ll
            get back to you as soon as I can.
          </p>
          <div className="mt-8 flex items-center gap-3">
            <a
              href={`mailto:${contactInfo.email}`}
              className="text-lg font-semibold break-all underline decoration-primary decoration-2 underline-offset-8 sm:text-xl"
            >
              {contactInfo.email}
            </a>
            <CopyEmail />
          </div>
          <a
            href={`tel:${contactInfo.phone}`}
            className="mt-3 inline-flex h-11 items-center text-lg font-semibold tabular-nums"
          >
            {contactInfo.phone}
          </a>

          <ul className="mt-8 border-t">
            {socials.map((social) => (
              <li key={social.name} className="border-b">
                <a
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex h-14 items-center gap-4 font-medium transition-[padding] duration-300 hover:pl-3"
                >
                  <social.icon className="size-5" aria-hidden />
                  {social.name}
                  <ArrowUpRight
                    className="ml-auto size-5 text-muted-foreground transition-colors group-hover:text-primary"
                    aria-hidden
                  />
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal delay={0.12}>
          <ContactForm />
        </Reveal>
      </div>
    </section>
  );
}
