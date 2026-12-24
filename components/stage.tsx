"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { createScatter } from "@/lib/scatter";

/** The moving background and its button. Stays in place while pages change. */
export function Stage({ children }: { children: React.ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const scatter = useRef<ReturnType<typeof createScatter>>(null);
  // Unknown until we have asked whether the visitor wants less motion.
  const [choice, setRunning] = useState<boolean | null>(null);
  const running = choice ?? true;
  const path = usePathname();

  useEffect(() => {
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const s = createScatter(canvas.current!, {
      avoid: () => root.current!.querySelectorAll("[data-clear]"),
      still,
    });
    scatter.current = s;
    setRunning(!still);
    return () => s.destroy();
  }, []);

  useEffect(() => {
    if (choice !== null) scatter.current?.setRunning(choice);
  }, [choice]);
  useEffect(() => scatter.current?.refresh(), [path]);

  return (
    <div
      ref={root}
      className="relative isolate flex min-h-svh flex-col items-center px-3 pb-8"
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse") return;
        const box = canvas.current!.getBoundingClientRect();
        scatter.current?.point({ x: e.clientX - box.left, y: e.clientY - box.top });
      }}
      onPointerLeave={() => scatter.current?.point(null)}
    >
      <canvas ref={canvas} aria-hidden="true" className="absolute inset-0 -z-10 size-full font-mono" />
      {children}
      <button
        data-clear
        type="button"
        onClick={() => setRunning(!running)}
        aria-label={running ? "Stop the background" : "Play the background"}
        className="grid size-11 place-items-center rounded-full bg-white/10 text-ink backdrop-blur-sm transition hover:bg-white/20 active:scale-92"
      >
        <svg viewBox="0 0 16 16" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" aria-hidden="true" className="size-3.5">
          {running ? <path d="M3 3h10v10H3z" /> : <path d="M4 2.5v11L13.5 8z" />}
        </svg>
      </button>
    </div>
  );
}
