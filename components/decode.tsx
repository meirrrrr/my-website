"use client";

import { useEffect, useState } from "react";
import { COLORS } from "@/lib/colors";

const WIDE = "{}<>=&#$%?+~01*@";
// Slim letters get slim symbols, so neighbours never overlap.
const SLIM = ":;|!/()[]";
const STEP = 45;

function glyphFor(letter: string, at: number, tick: number) {
  const set = /[a-zA-Z0-9]/.test(letter) && !/[ijlrtfI1]/.test(letter) ? WIDE : SLIM;
  return set[(at * at * 3 + at * 5 + tick * (at % 3 + 1)) % set.length];
}

type Props = {
  text: string;
  /** Milliseconds before the first letter settles. */
  delay?: number;
  /** Milliseconds between one letter settling and the next. */
  stagger?: number;
};

/**
 * Text that starts as code symbols and settles into words, left to right.
 * Every letter keeps its final width the whole time, so nothing shifts.
 */
export function Decode({ text, delay = 0, stagger = 60 }: Props) {
  const letters = [...text];
  const [settled, setSettled] = useState(0);
  const [tick, setTick] = useState(0);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setSettled(letters.length);
      return;
    }
    const began = performance.now();
    const timer = setInterval(() => {
      const count = Math.floor((performance.now() - began - delay) / stagger) + 1;
      setSettled(Math.max(0, Math.min(count, letters.length)));
      setTick((t) => t + 1);
      if (count >= letters.length) clearInterval(timer);
    }, STEP);
    return () => clearInterval(timer);
  }, [text, delay, stagger, letters.length]);

  let index = 0;
  return (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {text.split(" ").map((word, w) => {
          const start = index;
          index += word.length + 1;
          return (
            <span key={w}>
              {w > 0 && " "}
              <span className="inline-block whitespace-nowrap">
                {[...word].map((letter, i) => {
                  const at = start + i;
                  const done = at < settled;
                  return (
                    <span key={i} className="decode-letter" data-done={done}>
                      <span className="decode-final">{letter}</span>
                      {!done && (
                        <span className="decode-glyph" style={{ color: COLORS[(at * 3 + tick) % COLORS.length] }}>
                          {glyphFor(letter, at, tick)}
                        </span>
                      )}
                    </span>
                  );
                })}
              </span>
            </span>
          );
        })}
      </span>
    </>
  );
}
