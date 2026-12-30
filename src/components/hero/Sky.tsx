"use client";

import { useEffect, useRef } from "react";
import { useTheme } from "next-themes";

const VERTEX = "attribute vec2 p; void main(){ gl_Position = vec4(p, 0.0, 1.0); }";
/** By day, print dots swell in waves leaving the sun. By night, a few of them become stars. */
const FRAGMENT = `
precision highp float;
uniform vec2 u_size;
uniform vec2 u_sun;
uniform vec2 u_pointer;
uniform float u_radius;
uniform float u_time;
uniform float u_scale;
uniform float u_night;
float hash(vec2 v) { return fract(sin(dot(v, vec2(127.1, 311.7))) * 43758.5453); }
void main() {
  vec2 px = vec2(gl_FragCoord.x, u_size.y - gl_FragCoord.y) / u_scale;
  float pitch = 15.0;
  float row = floor(px.y / pitch);
  vec2 shifted = vec2(px.x + mod(row, 2.0) * pitch * 0.5, px.y);
  vec2 cell = floor(shifted / pitch);
  vec2 local = (fract(shifted / pitch) - 0.5) * pitch;
  vec2 center = px - local;

  float d = distance(center, u_sun);
  float reach = 1.0 - smoothstep(u_radius * 0.95, u_radius * 2.5, d);
  float wave = 0.5 + 0.5 * sin(d * 0.034 - u_time * 1.5);
  float touch = 1.0 - smoothstep(0.0, 130.0, distance(center, u_pointer));

  float day = reach * (0.5 + 2.7 * wave * wave) + touch * 2.6;
  float seed = hash(cell);
  float star = step(0.955, seed) * (0.7 + 1.1 * hash(cell + 7.0))
    * (0.55 + 0.45 * sin(u_time * (0.6 + seed) + seed * 900.0))
    * (1.0 - smoothstep(0.45, 0.95, px.y * u_scale / u_size.y));
  float night = star + reach * wave * wave * 1.1 + touch * 1.8;

  float radius = mix(day, night, u_night);
  float a = (1.0 - smoothstep(radius - 0.6, radius + 0.6, length(local))) * step(0.15, radius);
  vec3 ink = mix(vec3(0.898, 0.137, 0.231), vec3(0.90, 0.94, 0.91), u_night);
  a *= mix(0.42, 0.34 + 0.5 * step(0.955, seed), u_night);
  gl_FragColor = vec4(ink * a, a);
}`;

export function Sky() {
  const ref = useRef<HTMLCanvasElement>(null);
  const nightRef = useRef(false);
  const redrawRef = useRef<() => void>(() => {});
  const { resolvedTheme } = useTheme();

  useEffect(() => {
    nightRef.current = resolvedTheme === "dark";
    redrawRef.current();
  }, [resolvedTheme]);

  useEffect(() => {
    const canvas = ref.current;
    const section = canvas?.parentElement;
    const disc = section?.querySelector<HTMLElement>(".hero-disc");
    const gl = canvas?.getContext("webgl", { alpha: true });
    if (!canvas || !section || !disc || !gl) return;

    const program = gl.createProgram();
    for (const [type, source] of [
      [gl.VERTEX_SHADER, VERTEX],
      [gl.FRAGMENT_SHADER, FRAGMENT],
    ] as const) {
      const shader = gl.createShader(type);
      if (!shader) return;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      gl.attachShader(program, shader);
    }
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
    gl.useProgram(program);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const position = gl.getAttribLocation(program, "p");
    gl.enableVertexAttribArray(position);
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);
    const uniform = (name: string) => gl.getUniformLocation(program, name);
    const u = {
      size: uniform("u_size"),
      sun: uniform("u_sun"),
      pointer: uniform("u_pointer"),
      radius: uniform("u_radius"),
      time: uniform("u_time"),
      scale: uniform("u_scale"),
      night: uniform("u_night"),
    };

    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const scale = Math.min(window.devicePixelRatio || 1, 1.5);
    const pointer = { x: -999, y: -999, tx: -999, ty: -999 };
    let visible = true;
    let frame = 0;

    const draw = (now: number) => {
      frame = 0;
      // Measured from layout, so the disc's entrance and parallax don't disturb the waves.
      const stage = disc.closest<HTMLElement>("[data-portrait-stage]") ?? section;
      const sunX = stage.offsetLeft + stage.offsetWidth / 2;
      const sunY = stage.offsetTop + stage.offsetHeight * 0.96 - disc.offsetHeight / 2;
      pointer.x += (pointer.tx - pointer.x) * 0.12;
      pointer.y += (pointer.ty - pointer.y) * 0.12;
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(u.size, canvas.width, canvas.height);
      gl.uniform2f(u.sun, sunX, sunY);
      gl.uniform2f(u.pointer, pointer.x, pointer.y);
      gl.uniform1f(u.radius, disc.offsetWidth / 2);
      gl.uniform1f(u.time, still ? 2 : now / 1000);
      gl.uniform1f(u.scale, scale);
      gl.uniform1f(u.night, nightRef.current ? 1 : 0);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      if (visible && !still) schedule();
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(draw);
    };
    redrawRef.current = schedule;

    const resize = new ResizeObserver(() => {
      canvas.width = Math.round(canvas.clientWidth * scale);
      canvas.height = Math.round(canvas.clientHeight * scale);
      schedule();
    });
    resize.observe(canvas);
    const watch = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) schedule();
    });
    watch.observe(canvas);

    const onMove = (e: PointerEvent) => {
      if (still || e.pointerType === "touch") return;
      const box = canvas.getBoundingClientRect();
      pointer.tx = e.clientX - box.left;
      pointer.ty = e.clientY - box.top;
      if (pointer.x < -500) Object.assign(pointer, { x: pointer.tx, y: pointer.ty });
    };
    section.addEventListener("pointermove", onMove);
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      watch.disconnect();
      redrawRef.current = () => {};
      section.removeEventListener("pointermove", onMove);
    };
  }, []);

  return <canvas ref={ref} aria-hidden className="pointer-events-none absolute inset-0 size-full" />;
}
