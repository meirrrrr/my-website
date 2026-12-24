"use client";

import Link from "next/link";
import { useState } from "react";
import type { Group } from "@/lib/profile";
import { Decode } from "./decode";

/** Headed lists: a name, a thin line, a note. `from` is how many rows came before. */
export function Rows({ groups, from = 0 }: { groups: Group[]; from?: number }) {
  const [pill, setPill] = useState({ top: 0, height: 0, over: false });
  const show = (row: HTMLElement) => setPill({ top: row.offsetTop, height: row.offsetHeight, over: true });
  const hide = () => setPill((p) => ({ ...p, over: false }));

  return (
    <div className="relative" onPointerLeave={hide}>
      <div
        aria-hidden="true"
        className="pill"
        data-over={pill.over}
        style={{ transform: `translateY(${pill.top}px)`, height: pill.height }}
      />
      {groups.map((group, g) => {
        const before = from + groups.slice(0, g).reduce((n, x) => n + x.rows.length, 0);
        return (
          <section key={group.heading ?? g} className="pb-7 last:pb-0">
            {group.heading && <Heading delay={400 + before * 70}>{group.heading}</Heading>}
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
                      <Link
                        href={row.href}
                        className="row"
                        onPointerEnter={(e) => e.pointerType === "mouse" && show(e.currentTarget)}
                        onFocus={(e) => show(e.currentTarget)}
                        onBlur={hide}
                      >
                        {body}
                      </Link>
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
  );
}

export function Heading({ children, delay = 400 }: { children: React.ReactNode; delay?: number }) {
  return (
    <h2 data-clear className="arrive w-fit px-3.25 pb-1 text-soft" style={{ animationDelay: `${delay}ms` }}>
      {children}
    </h2>
  );
}
