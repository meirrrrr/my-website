"use client";

import { useEffect, useRef, useState } from "react";
import { profile } from "@/lib/profile";
import { createScatter } from "@/lib/scatter";
import { Decode } from "./decode";

export function Home() {
  const { name, bio, groups } = profile;
  const root = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const scatter = useRef<ReturnType<typeof createScatter>>(null);
  const [running, setRunning] = useState(true);
  const [pill, setPill] = useState({ top: 0, height: 0, over: false });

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

  const show = (row: HTMLElement) => setPill({ top: row.offsetTop, height: row.offsetHeight, over: true });
  const hide = () => setPill((p) => ({ ...p, over: false }));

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

        <div className="relative" onPointerLeave={hide}>
          <div
            aria-hidden="true"
            className="pill"
            data-over={pill.over}
            style={{ transform: `translateY(${pill.top}px)`, height: pill.height }}
          />
          {groups.map((group, g) => {
            const before = groups.slice(0, g).reduce((n, x) => n + x.rows.length, 0);
            return (
              <section key={group.heading} className="pb-7 last:pb-0">
                <h2 data-clear className="arrive w-fit px-3.25 pb-1 text-soft" style={{ animationDelay: `${400 + before * 70}ms` }}>
                  {group.heading}
                </h2>
                <ul>
                  {group.rows.map((row, r) => {
                    const i = before + r;
                    const later = { animationDelay: `${800 + i * 70}ms` };
                    const body = (
                      <>
                        <span data-clear className="flex min-w-0 flex-col sm:flex-row sm:gap-2.5">
                          <span>
                            <Decode text={row.title} delay={400 + i * 70} stagger={28} />
                          </span>
                          {row.detail && <span className="arrive text-soft" style={later}>{row.detail}</span>}
                        </span>
                        <span data-clear className="rule" style={{ "--wait": `${450 + i * 80}ms` } as React.CSSProperties} />
                        <span data-clear className="arrive whitespace-nowrap text-soft tabular-nums" style={later}>{row.note}</span>
                      </>
                    );
                    return (
                      <li key={row.title}>
                        {row.href ? (
                          <a
                            href={row.href}
                            className="row"
                            onPointerEnter={(e) => e.pointerType === "mouse" && show(e.currentTarget)}
                            onFocus={(e) => show(e.currentTarget)}
                            onBlur={hide}
                          >
                            {body}
                          </a>
                        ) : (
                          <div className="row" onPointerEnter={hide}>{body}</div>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </section>
            );
          })}
        </div>
      </main>

      <button
        data-clear
        type="button"
        onClick={() => setRunning((r) => !r)}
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
