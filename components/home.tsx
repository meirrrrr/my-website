"use client";

import { useEffect, useRef, useState } from "react";
import { profile } from "@/lib/profile";
import { createScatter } from "@/lib/scatter";
import { Decode } from "./decode";

export function Home() {
  const { name, bio, rows } = profile;
  const root = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const scatter = useRef<ReturnType<typeof createScatter>>(null);
  const [running, setRunning] = useState(true);
  const [active, setActive] = useState(0);
  const [over, setOver] = useState(false);

  useEffect(() => {
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const s = createScatter(canvas.current!, {
      avoid: () => root.current!.querySelectorAll("[data-clear]"),
      still,
    });
    scatter.current = s;
    if (still) setRunning(false);
    return () => s.destroy();
  }, []);

  useEffect(() => scatter.current?.setRunning(running), [running]);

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

      <main className="flex w-full max-w-list flex-1 flex-col justify-center py-14">
        <div data-clear className="w-fit px-3 pb-8 md:pb-10">
          <h1 className="font-medium"><Decode text={name} delay={150} stagger={70} /></h1>
          <p className="text-soft text-balance"><Decode text={bio} delay={300} stagger={14} /></p>
        </div>

        <ul className="relative" onPointerLeave={() => setOver(false)}>
          <li
            role="presentation"
            className="pill"
            data-over={over}
            style={{ transform: `translateY(${active * 100}%)` }}
          />
          {rows.map((row, i) => {
            const body = (
              <>
                <span data-clear>
                  <Decode text={row.title} delay={450 + i * 90} stagger={28} />
                </span>
                <span data-clear className="rule" style={{ "--wait": `${500 + i * 110}ms` } as React.CSSProperties} />
                <span data-clear className="note" style={{ animationDelay: `${900 + i * 110}ms` }}>{row.note}</span>
              </>
            );
            const enter = () => {
              setActive(i);
              setOver(true);
            };
            return (
              <li key={i} onPointerEnter={(e) => e.pointerType === "mouse" && enter()}>
                {row.href ? (
                  <a href={row.href} className="row" onFocus={enter} onBlur={() => setOver(false)}>{body}</a>
                ) : (
                  <div className="row">{body}</div>
                )}
              </li>
            );
          })}
        </ul>
      </main>

      <button
        data-clear
        type="button"
        onClick={() => setRunning((r) => !r)}
        aria-label={running ? "Stop the background" : "Play the background"}
        className="grid size-13 place-items-center rounded-full border border-white/30 bg-white/8 text-ink backdrop-blur-sm transition hover:border-white/60 hover:bg-white/15 active:scale-92"
      >
        <svg viewBox="0 0 16 16" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" aria-hidden="true" className="size-4">
          {running ? <path d="M3 3h10v10H3z" /> : <path d="M4 2.5v11L13.5 8z" />}
        </svg>
      </button>
    </div>
  );
}
