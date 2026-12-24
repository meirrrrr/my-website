"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";
import { createCodeField, TICK } from "@/lib/code-field";
import { profile } from "@/lib/profile";
import { Decode } from "./decode";
import { Icon } from "./icons";

const formatClock = (ms: number) => {
  const s = Math.floor(ms / 1000);
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
};

export function Board() {
  const { name, fields, intro, github } = profile;
  const filled = fields.filter((f) => f.value).length;

  const canvas = useRef<HTMLCanvasElement>(null);
  const bar = useRef<HTMLDivElement>(null);
  const clock = useRef<HTMLSpanElement>(null);
  const field = useRef<ReturnType<typeof createCodeField>>(null);
  const [running, setRunning] = useState(true);
  const [intros, setIntros] = useState(0);

  useEffect(() => {
    let shown = "";
    const f = createCodeField(canvas.current!, (elapsed) => {
      bar.current!.style.transform = `scaleX(${1 - (elapsed % TICK) / TICK})`;
      const text = formatClock(elapsed);
      if (text !== shown) clock.current!.textContent = shown = text;
    });
    field.current = f;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) setRunning(false);
    return () => f.destroy();
  }, []);

  useEffect(() => field.current?.setRunning(running), [running]);

  function waveFrom(el: Element) {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const box = canvas.current!.getBoundingClientRect();
    const r = el.getBoundingClientRect();
    field.current?.wave(r.left + r.width / 2 - box.left, r.top + r.height / 2 - box.top);
  }

  function tapBackground(e: PointerEvent<HTMLDivElement>) {
    if ((e.target as Element).closest("a, button, [data-solid]")) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const box = canvas.current!.getBoundingClientRect();
    field.current?.wave(e.clientX - box.left, e.clientY - box.top);
  }

  return (
    <div className="relative isolate flex min-h-svh flex-col overflow-clip" onPointerDown={tapBackground}>
      <canvas ref={canvas} aria-hidden="true" className="absolute inset-0 -z-10 size-full font-mono" />

      <div ref={bar} aria-hidden="true" className="h-1 origin-left bg-flame" />

      <header data-solid className="border-b border-edge bg-night">
        <div className="mx-auto flex max-w-board items-center gap-3 px-4 py-3 sm:px-8 md:gap-5 md:py-4">
          <button
            type="button"
            onClick={(e) => {
              setIntros((n) => n + 1);
              waveFrom(e.currentTarget);
            }}
            aria-label="Replay the intro"
            className="tile"
          >
            <span key={intros} className="tile-reel" aria-hidden="true">
              <span>{"{"}</span>
              <span>;</span>
              <span>#</span>
              <span>{name[0]}</span>
            </span>
          </button>
          <div className="min-w-0">
            <p className="text-label">Get to know me</p>
            <div className="mt-1 flex items-center gap-2.5">
              <span className="tabular-nums">
                <span aria-hidden="true">{filled}/{fields.length}</span>
                <span className="sr-only">{filled} of {fields.length} answers filled in</span>
              </span>
              <span key={intros} aria-hidden="true" className="flex gap-1.5">
                {fields.map((f, i) => (
                  <span
                    key={f.label}
                    className="dot"
                    data-filled={i < filled}
                    style={{ animationDelay: `${1100 + i * 140}ms` }}
                  />
                ))}
              </span>
            </div>
          </div>
          <span ref={clock} role="timer" aria-label="Time on this page" className="ml-auto text-2xl font-semibold tabular-nums text-label">
            0:00
          </span>
          <a href={github} aria-label="Open my GitHub" className="grid size-11 shrink-0 place-items-center rounded-full border border-edge bg-lift text-label transition-colors hover:bg-edge hover:text-chalk">
            <Icon name="out" className="size-5" />
          </a>
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-board flex-1 flex-col justify-center gap-7 px-4 py-7 sm:px-8 md:gap-12 md:py-10 short:gap-6 short:py-5">
        <div key={intros} data-quiet className="w-fit">
          <h1 className="text-hero font-extrabold">
            <Decode text={`Hi, I’m ${name}`} delay={450} stagger={85} />
          </h1>
          <p className="intro mt-3 max-w-xl text-lg text-balance text-label md:mt-5 md:text-xl">{intro}</p>
        </div>

        <dl data-solid className="grid grid-cols-2 gap-x-5 gap-y-7 rounded-card border border-edge bg-card p-5 pb-8 shadow-card md:gap-x-8 md:gap-y-10 md:p-8 md:pb-10 lg:grid-cols-4 short:gap-y-5 short:p-6">
          {fields.map((f, i) => {
            const answer = f.value && <Decode key={intros} text={f.value} delay={1100 + i * 140} stagger={35} />;
            return (
              <div key={f.label} className="min-w-0">
                <dt className="flex items-center gap-2 text-label">
                  <Icon name={f.icon} className="size-4.5 shrink-0" />
                  {f.label}
                </dt>
                <dd className={`mt-1 border-b-2 font-hand text-xl md:text-2xl ${f.href ? "border-flame" : "border-line"}`}>
                  {f.href ? (
                    <a href={f.href} className="flex min-h-11 items-center transition-colors hover:text-flame">
                      <span>{answer}</span>
                    </a>
                  ) : (
                    <span className="flex min-h-11 items-center">
                      {answer ? <span>{answer}</span> : (
                        <>
                          <span aria-hidden="true" className="italic text-empty">null</span>
                          <span className="sr-only">Not filled in yet</span>
                        </>
                      )}
                    </span>
                  )}
                </dd>
              </div>
            );
          })}
        </dl>
      </main>

      <footer data-solid className="sticky bottom-0 border-t border-edge bg-night">
        <div className="mx-auto max-w-board px-4 pt-3 pb-6 text-center sm:px-8 md:pb-7">
          <p className="text-label">
            {running ? "Press stop to freeze the symbols" : "Frozen. Press go to start again"}
          </p>
          <button
            type="button"
            onClick={(e) => {
              setRunning((r) => !r);
              waveFrom(e.currentTarget);
            }}
            className="stop mt-2.5"
          >
            <Icon name={running ? "stop" : "play"} className="size-7" />
            {running ? "STOP" : "GO"}
          </button>
        </div>
      </footer>
    </div>
  );
}
