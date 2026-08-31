"use client";

import { useEffect, useRef } from "react";
import { useSiteSettings } from "./SiteSettings";

// The classic oneko.js sprite sheet: 256x128px, an 8-column x 4-row grid of
// 32px poses. Each entry below is [col, row] into that grid for one facing;
// most facings have two frames so the legs visibly alternate while running.
const SPRITE_SETS: Record<string, [number, number][]> = {
  idle: [[3, 3]],
  N: [
    [1, 2],
    [1, 3],
  ],
  NE: [
    [0, 2],
    [0, 3],
  ],
  E: [
    [3, 0],
    [3, 1],
  ],
  SE: [
    [5, 1],
    [5, 2],
  ],
  S: [
    [6, 3],
    [7, 2],
  ],
  SW: [
    [5, 3],
    [6, 1],
  ],
  W: [
    [4, 2],
    [4, 3],
  ],
  NW: [
    [1, 0],
    [1, 1],
  ],
};

function directionFor(dx: number, dy: number, distance: number): string {
  if (distance < 1) return "idle";
  let dir = "";
  if (dy / distance > 0.5) dir += "S";
  else if (dy / distance < -0.5) dir += "N";
  if (dx / distance > 0.5) dir += "E";
  else if (dx / distance < -0.5) dir += "W";
  return dir || "idle";
}

export default function Oneko() {
  const { catEnabled } = useSiteSettings();

  useEffect(() => {
    // No real cursor on touch-only devices — don't render a mouse-follower there.
    const isTouchOnly =
      typeof window !== "undefined" &&
      window.matchMedia("(hover: none) and (pointer: coarse)").matches;

    if (!catEnabled || isTouchOnly) return;

    const neko = document.createElement("div");
    neko.id = "oneko";

    Object.assign(neko.style, {
      width: "32px",
      height: "32px",
      position: "fixed",
      pointerEvents: "none",
      imageRendering: "pixelated",
      zIndex: "2147483647",
      backgroundImage: 'url("/oneko/oneko.gif")',
      backgroundRepeat: "no-repeat",
      backgroundPosition: "-96px -96px", // idle frame
      opacity: "0",
      transition: "opacity 0.3s ease",
    });

    document.body.appendChild(neko);
    requestAnimationFrame(() => {
      neko.style.opacity = "0.95";
    });

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;

    let nekoX = mouseX;
    let nekoY = mouseY;
    let walkCycle = 0;

    const handleMouseMove = (event: MouseEvent) => {
      mouseX = event.clientX;
      mouseY = event.clientY;
    };

    window.addEventListener("mousemove", handleMouseMove);

    // Capped run speed (px/frame) rather than a distance-proportional ease —
    // proportional movement made the cat blur across the screen on big cursor
    // jumps. Inside SLOW_RADIUS it decelerates smoothly to a clean stop.
    const RUN_SPEED = 2.1;
    const SLOW_RADIUS = 85;

    let rafId = 0;

    const animate = () => {
      const dx = mouseX - nekoX;
      const dy = mouseY - nekoY;
      const distance = Math.sqrt(dx * dx + dy * dy);

      let step = 0;
      if (distance > 0.5) {
        const speed =
          distance < SLOW_RADIUS ? RUN_SPEED * (distance / SLOW_RADIUS) : RUN_SPEED;
        step = Math.min(speed, distance);
        nekoX += (dx / distance) * step;
        nekoY += (dy / distance) * step;
      }

      neko.style.left = `${nekoX - 16}px`;
      neko.style.top = `${nekoY - 16}px`;

      const dir = directionFor(dx, dy, distance);

      if (dir === "idle" || step <= 0.05) {
        walkCycle = 0;
        neko.style.transform = "translateY(0)";
        const [col, row] = SPRITE_SETS.idle[0];
        neko.style.backgroundPosition = `-${col * 32}px -${row * 32}px`;
      } else {
        // Advance the run cycle slowly and in proportion to actual movement,
        // so the legs trot along in step with the (now slower) cat rather
        // than flickering through frames faster than the body is moving.
        walkCycle += step * 0.5;
        const frames = SPRITE_SETS[dir] ?? SPRITE_SETS.idle;
        const frameIndex = Math.floor(walkCycle / 13) % frames.length;
        const [col, row] = frames[frameIndex];
        neko.style.backgroundPosition = `-${col * 32}px -${row * 32}px`;
        // A tiny cute bob synced to the step cadence.
        const bob = Math.sin(walkCycle / 12) * 1.5;
        neko.style.transform = `translateY(${bob}px)`;
      }

      rafId = requestAnimationFrame(animate);
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      cancelAnimationFrame(rafId);
      neko.remove();
    };
  }, [catEnabled]);

  return null;
}
