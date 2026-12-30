"use client";

import { useId } from "react";
import { SIGNATURE_DOT, SIGNATURE_INK, SIGNATURE_STROKES, SIGNATURE_VIEWBOX } from "@/data/signature";
import { cn } from "@/lib/utils";

const TOTAL = SIGNATURE_STROKES.reduce((sum, s) => sum + s.length, 0);
/** Each stroke's place in the writing, as fractions of the whole duration. */
const TIMING = SIGNATURE_STROKES.map((stroke, i) => ({
  start: SIGNATURE_STROKES.slice(0, i).reduce((sum, s) => sum + s.length, 0) / TOTAL,
  share: stroke.length / TOTAL,
}));

interface Props {
  className?: string;
  /** Seconds the pen takes. */
  duration?: number;
  delay?: number;
  /** Hold before the first stroke until this turns true. */
  play?: boolean;
  dotClassName?: string;
}

/** The name, written stroke by stroke. The dot of the i is the site's sun. */
export function Signature({ className, duration = 1.7, delay = 0, play = true, dotClassName }: Props) {
  const maskId = useId();

  return (
    <svg
      viewBox={SIGNATURE_VIEWBOX}
      className={cn("signature overflow-visible", className)}
      data-play={play}
      aria-hidden
    >
      <mask id={maskId} maskUnits="userSpaceOnUse" x="0" y="0" width="680" height="160">
        {SIGNATURE_STROKES.map((stroke, i) => (
          <path
            key={i}
            d={stroke.d}
            pathLength={1}
            className="signature-stroke"
            style={{
              animationDuration: `${TIMING[i].share * duration}s`,
              animationDelay: `${delay + TIMING[i].start * duration}s`,
            }}
          />
        ))}
      </mask>
      <path d={SIGNATURE_INK} fill="currentColor" mask={`url(#${maskId})`} />
      <circle
        {...SIGNATURE_DOT}
        data-dot
        className={cn("signature-dot fill-disc", dotClassName)}
        style={{ animationDelay: `${delay + duration * 0.92}s` }}
      />
    </svg>
  );
}
