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
      className="relative isolate flex min-h-svh flex-col items-center px-3 pt-14 pb-8 md:pt-17"
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse") return;
        const box = canvas.current!.getBoundingClientRect();
        scatter.current?.point({ x: e.clientX - box.left, y: e.clientY - box.top });
      }}
      onPointerLeave={() => scatter.current?.point(null)}
    >
      <canvas ref={canvas} aria-hidden="true" className="absolute inset-0 -z-10 size-full font-mono" />

      {/* One mark per row; the one you are on opens up. */}
      <div data-clear aria-hidden="true" className="flex h-5 gap-2.5">
        {rows.map((_, i) => (
          <span key={i} className="mark" data-active={i === active} />
        ))}
      </div>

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
                <span data-clear className={row.placeholder ? "text-soft" : undefined}>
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
        className="min-h-11 px-3 text-soft transition-colors hover:text-ink"
      >
        {running ? "Pause the symbols" : "Play the symbols"}
      </button>
    </div>
  );
}
