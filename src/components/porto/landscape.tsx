"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { drawScene, type Scene } from "./scenery";

export type { Scene } from "./scenery";

export function Landscape({ scene }: { scene: Scene }) {
  const sheet = useRef<HTMLImageElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const image = sheet.current!;
    const surface = canvas.current!;
    const ctx = surface.getContext("2d");
    if (!ctx) return;

    // Each strip is 480 × 108: still, background, then optional foreground.
    // Draw at twice that resolution for half-pixel movement and crisp edges.
    ctx.setTransform(2, 0, 0, 2, 0, 0);
    ctx.imageSmoothingEnabled = false;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const train = scene === "experience" ? new window.Image() : null;
    if (train) train.src = "/landscapes/express.png";

    let visible = false;
    let frame = 0;
    let elapsed = 0;
    let last = 0;
    function tick(time: number) {
      if (last) elapsed += Math.min(time - last, 64) / 1000;
      last = time;
      drawScene(ctx!, image, scene, elapsed, train);
      frame = requestAnimationFrame(tick);
    }

    function sync() {
      cancelAnimationFrame(frame);
      last = 0;
      if (motion.matches) {
        ctx!.clearRect(0, 0, 480, 108);
      } else if (
        visible &&
        !document.hidden &&
        image.naturalWidth &&
        (!train || train.naturalWidth)
      ) {
        frame = requestAnimationFrame(tick);
      }
    }

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    observer.observe(surface);
    motion.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    image.addEventListener("load", sync);
    train?.addEventListener("load", sync);
    return () => {
      visible = false;
      observer.disconnect();
      cancelAnimationFrame(frame);
      motion.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
      image.removeEventListener("load", sync);
      train?.removeEventListener("load", sync);
    };
  }, [scene]);

  return (
    <div
      aria-hidden
      className="mb-8 flex justify-center overflow-hidden rounded-md"
    >
      <div className="relative aspect-[480/108] w-full min-w-[498px] shrink-0 overflow-hidden [image-rendering:pixelated]">
        <Image
          ref={sheet}
          alt=""
          src={`/landscapes/${scene}.png`}
          priority
          unoptimized
          width={480}
          height={scene === "music" || scene === "projects" ? 216 : 324}
          className="absolute top-0 w-full"
        />
        <canvas
          ref={canvas}
          width={960}
          height={216}
          className="absolute inset-0 size-full"
        />
      </div>
    </div>
  );
}
