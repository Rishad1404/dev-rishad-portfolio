"use client";

import { useEffect, useRef, useState } from "react";
import { useTheme } from "next-themes";
import { INTRO_DONE, isIntroPlaying } from "@/components/hero/intro-state";

const SRC = "/portrait.webp";
const ASPECT = 500 / 425;
/** Distance between dots in CSS pixels: fine enough that the eyes always read. */
const pitchFor = (width: number) => Math.max(2.4, width / 185);
const INTRO_MS = 1700;

const VERTEX = `
attribute vec2 a_home;
attribute vec2 a_tone;   // x: darkness, y: lightness
attribute vec2 a_seed;
uniform vec2 u_size;
uniform vec2 u_pointer;
uniform float u_cell;
uniform float u_lens;
uniform float u_intro;
uniform float u_dark;
varying float v_alpha;
void main() {
  vec2 pos = a_home * u_size;

  // Dots fall into place, bottom rows last.
  float t = clamp(u_intro * 1.7 - (a_home.y * 0.45 + a_seed.x * 0.25), 0.0, 1.0);
  float ease = 1.0 - pow(1.0 - t, 4.0);
  pos += (a_seed - 0.5) * u_size * vec2(0.9, 0.7) * (1.0 - ease);

  // The lens pushes dots outward and shrinks the ones inside it.
  vec2 away = pos - u_pointer;
  float d = length(away);
  float inside = u_lens > 1.0 ? 1.0 - smoothstep(u_lens * 0.92, u_lens * 1.12, d) : 0.0;
  pos += normalize(away + 0.001) * inside * u_lens * 0.12;

  float tone = mix(a_tone.x, a_tone.y, u_dark);
  gl_PointSize = u_cell * 1.42 * sqrt(tone) * (1.0 - inside);
  v_alpha = ease;
  vec2 clip = pos / u_size * 2.0 - 1.0;
  gl_Position = vec4(clip.x, -clip.y, 0.0, 1.0);
}`;

const FRAGMENT = `
precision mediump float;
uniform vec3 u_ink;
varying float v_alpha;
void main() {
  float d = length(gl_PointCoord - 0.5);
  float a = (1.0 - smoothstep(0.42, 0.5, d)) * v_alpha;
  gl_FragColor = vec4(u_ink * a, a);
}`;

function createProgram(gl: WebGLRenderingContext) {
  const program = gl.createProgram();
  for (const [type, source] of [
    [gl.VERTEX_SHADER, VERTEX],
    [gl.FRAGMENT_SHADER, FRAGMENT],
  ] as const) {
    const shader = gl.createShader(type);
    if (!shader) return null;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  return gl.getProgramParameter(program, gl.LINK_STATUS) ? program : null;
}

/** Reads the photo on a staggered grid: [x, y, darkness, lightness, seed, seed] per dot. */
function sampleDots(image: HTMLImageElement, width: number) {
  const cols = Math.round(width / pitchFor(width));
  const rows = Math.round(cols / ASPECT);
  const canvas = document.createElement("canvas");
  canvas.width = cols * 2;
  canvas.height = rows;
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  if (!ctx) return new Float32Array();
  ctx.drawImage(image, 0, 0, canvas.width, rows);
  const { data } = ctx.getImageData(0, 0, canvas.width, rows);

  const dots: number[] = [];
  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < cols; x++) {
      const sx = x * 2 + (y % 2);
      const i = (y * canvas.width + sx) * 4;
      if (data[i + 3] < 128) continue;
      const luma = (0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2]) / 255;
      const light = Math.min(1, Math.max(0, (luma - 0.05) / 0.85));
      dots.push(
        (sx + 0.5) / canvas.width,
        (y + 0.5) / rows,
        Math.pow(1 - light, 1.5),
        Math.pow(light, 0.85),
        Math.random(),
        Math.random(),
      );
    }
  }
  return new Float32Array(dots);
}

/**
 * The portrait as a halftone print. Ink flips with the theme, and a lens under
 * the pointer parts the dots to show the photograph beneath.
 */
export function HalftonePortrait() {
  const rootRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const photoRef = useRef<HTMLImageElement>(null);
  const darkRef = useRef(false);
  const redrawRef = useRef<() => void>(() => {});
  const [ready, setReady] = useState(false);
  const { resolvedTheme } = useTheme();

  useEffect(() => {
    darkRef.current = resolvedTheme === "dark";
    redrawRef.current();
  }, [resolvedTheme]);

  useEffect(() => {
    const root = rootRef.current;
    const canvas = canvasRef.current;
    const photo = photoRef.current;
    if (!root || !canvas || !photo) return;

    const gl = canvas.getContext("webgl", { alpha: true, premultipliedAlpha: true });
    const program = gl && createProgram(gl);
    if (!gl || !program) return; // The plain photo stays visible.

    gl.useProgram(program);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    ["a_home", "a_tone", "a_seed"].forEach((name, i) => {
      const location = gl.getAttribLocation(program, name);
      gl.enableVertexAttribArray(location);
      gl.vertexAttribPointer(location, 2, gl.FLOAT, false, 24, i * 8);
    });
    const uniform = (name: string) => gl.getUniformLocation(program, name);
    const u = {
      size: uniform("u_size"),
      pointer: uniform("u_pointer"),
      cell: uniform("u_cell"),
      lens: uniform("u_lens"),
      intro: uniform("u_intro"),
      dark: uniform("u_dark"),
      ink: uniform("u_ink"),
    };

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    let lens = 0;
    let lensTarget = 0;
    let count = 0;
    let width = 0;
    let height = 0;
    let introStart = 0;
    let frame = 0;
    let disposed = false;

    const draw = (now: number) => {
      frame = 0;
      if (disposed || !count || isIntroPlaying()) return;
      if (!introStart) introStart = now;
      const intro = reduced ? 1 : Math.min(1, (now - introStart) / INTRO_MS);
      const follow = reduced ? 1 : 0.16;
      pointer.x += (pointer.tx - pointer.x) * follow;
      pointer.y += (pointer.ty - pointer.y) * follow;
      lens += (lensTarget - lens) * (reduced ? 1 : 0.1);

      const dark = darkRef.current;
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.uniform2f(u.size, width * dpr, height * dpr);
      gl.uniform2f(u.pointer, pointer.x * dpr, pointer.y * dpr);
      gl.uniform1f(u.cell, pitchFor(width) * dpr);
      gl.uniform1f(u.lens, lens * dpr);
      gl.uniform1f(u.intro, intro);
      gl.uniform1f(u.dark, dark ? 1 : 0);
      if (dark) gl.uniform3f(u.ink, 0.9, 0.94, 0.91);
      else gl.uniform3f(u.ink, 0.04, 0.165, 0.12);
      gl.drawArrays(gl.POINTS, 0, count);

      const mask = `radial-gradient(circle ${Math.max(0, lens * 1.14)}px at ${pointer.x}px ${pointer.y}px, #000 94%, transparent)`;
      photo.style.maskImage = mask;
      photo.style.webkitMaskImage = mask;

      const moving =
        intro < 1 ||
        Math.abs(lensTarget - lens) > 0.3 ||
        Math.abs(pointer.tx - pointer.x) > 0.2 ||
        Math.abs(pointer.ty - pointer.y) > 0.2;
      if (moving) schedule();
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(draw);
    };
    redrawRef.current = schedule;

    const image = new Image();
    const layout = () => {
      if (!image.naturalWidth || !root.clientWidth) return;
      width = root.clientWidth;
      height = root.clientHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      const dots = sampleDots(image, width);
      count = dots.length / 6;
      gl.bufferData(gl.ARRAY_BUFFER, dots, gl.STATIC_DRAW);
      schedule();
    };
    const observer = new ResizeObserver(layout);
    image.onload = () => {
      if (disposed) return;
      setReady(true);
      observer.observe(root);
    };
    image.src = SRC;

    const onMove = (e: PointerEvent) => {
      const box = root.getBoundingClientRect();
      pointer.tx = e.clientX - box.left;
      pointer.ty = e.clientY - box.top;
      if (lens < 1) {
        pointer.x = pointer.tx;
        pointer.y = pointer.ty;
      }
      lensTarget = width * 0.2;
      schedule();
    };
    const onLeave = () => {
      lensTarget = 0;
      schedule();
    };
    window.addEventListener(INTRO_DONE, schedule);
    const stage = root.closest<HTMLElement>("[data-portrait-stage]") ?? root;
    stage.addEventListener("pointermove", onMove);
    stage.addEventListener("pointerdown", onMove);
    stage.addEventListener("pointerleave", onLeave);
    stage.addEventListener("pointercancel", onLeave);

    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
      observer.disconnect();
      redrawRef.current = () => {};
      window.removeEventListener(INTRO_DONE, schedule);
      stage.removeEventListener("pointermove", onMove);
      stage.removeEventListener("pointerdown", onMove);
      stage.removeEventListener("pointerleave", onLeave);
      stage.removeEventListener("pointercancel", onLeave);
    };
  }, []);

  return (
    <div ref={rootRef} data-portrait className="relative aspect-[500/425] w-full select-none">
      <div
        aria-hidden
        className="absolute inset-0 bg-(--silhouette) transition-opacity duration-1000"
        style={{
          opacity: ready ? 1 : 0,
          maskImage: `url(${SRC})`,
          maskSize: "100% 100%",
          WebkitMaskImage: `url(${SRC})`,
          WebkitMaskSize: "100% 100%",
        }}
      />
      <canvas ref={canvasRef} aria-hidden className="absolute inset-0 size-full" />
      {/* eslint-disable-next-line @next/next/no-img-element -- masked every frame, and must match the sampled file */}
      <img
        ref={photoRef}
        src={SRC}
        alt="Portrait of Md. Rishad Islam"
        draggable={false}
        className="absolute inset-0 size-full"
      />
    </div>
  );
}
