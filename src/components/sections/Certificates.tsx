"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Dialog } from "radix-ui";
import { ArrowUpRight, X } from "lucide-react";
import { Heading } from "@/components/motion/Heading";
import { certificates, type Certificate } from "@/data/certificates";

/** Resting angle and drop of each card, so four of them read as a hand of cards. */
const FAN = [
  { rotate: -7, y: 26 },
  { rotate: -2.5, y: 4 },
  { rotate: 2.5, y: 4 },
  { rotate: 7, y: 26 },
];

function CertificateCard({ certificate, index }: { certificate: Certificate; index: number }) {
  const { title, issuer, year, image, width, height, verifyUrl } = certificate;

  return (
    <Dialog.Root>
      <motion.li
        data-reveal
        className="certificate"
        style={{ "--tilt": `${FAN[index].rotate}deg`, "--drop": `${FAN[index].y}px` } as React.CSSProperties}
        initial={{ opacity: 0, y: 140 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "0px 0px -10% 0px" }}
        transition={{ type: "spring", stiffness: 110, damping: 17, delay: index * 0.1 }}
      >
        <Dialog.Trigger asChild>
          <button type="button" className="certificate-card" aria-label={`View certificate: ${title}`}>
            <Image
              src={image}
              alt=""
              width={width}
              height={height}
              sizes="(min-width: 1024px) 26vw, (min-width: 640px) 45vw, 90vw"
              className="aspect-[4/3] w-full object-cover"
            />
          </button>
        </Dialog.Trigger>
        <div className="mt-5 lg:mt-12">
          <h3 className="text-lg leading-snug font-bold tracking-tight text-balance">{title}</h3>
          <p className="mt-1 text-muted-foreground">
            {issuer}
            {year && `, ${year}`}
          </p>
          {verifyUrl && (
            <a
              href={verifyUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Verify ${title}`}
              className="mt-1 inline-flex h-11 items-center gap-1.5 font-semibold underline decoration-primary decoration-2 underline-offset-6"
            >
              Verify <ArrowUpRight className="size-4" aria-hidden />
            </a>
          )}
        </div>
      </motion.li>

      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-60 bg-black/75 data-[state=open]:animate-in data-[state=open]:fade-in-0" />
        <Dialog.Content
          aria-describedby={undefined}
          className="fixed top-1/2 left-1/2 z-70 w-[min(64rem,calc(100vw-2rem),calc((100svh-9rem)*1.33))] -translate-x-1/2 -translate-y-1/2 duration-300 data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-90"
        >
          <div className="mb-3 flex items-center justify-between gap-4 text-white">
            <Dialog.Title className="font-semibold text-balance">{title}</Dialog.Title>
            <Dialog.Close
              aria-label="Close certificate"
              className="grid size-11 shrink-0 cursor-pointer place-items-center rounded-full bg-white text-black outline-white"
            >
              <X className="size-5" />
            </Dialog.Close>
          </div>
          <Image
            src={image}
            alt={`Certificate for ${title}, issued by ${issuer} to Md. Rishad Islam`}
            width={width}
            height={height}
            sizes="(min-width: 1100px) 1024px, 95vw"
            className="h-auto w-full rounded-xl"
          />
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

export function Certificates() {
  return (
    <section id="certificates" className="shell overflow-x-clip py-24 lg:py-32">
      <Heading className="text-[clamp(2.75rem,7.5vw,7rem)]">Signed and sealed</Heading>
      <ul className="mt-12 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:mt-20 lg:grid-cols-4 lg:gap-x-6">
        {certificates.map((certificate, i) => (
          <CertificateCard key={certificate.title} certificate={certificate} index={i} />
        ))}
      </ul>
    </section>
  );
}
