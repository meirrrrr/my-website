"use client";

import { useState } from "react";
import type { Book } from "@/lib/books";
import { Spine } from "./book";

/** A shelf of spines. Point at one, or tap it, to see what it is. */
export function Shelf({ books, from = 0 }: { books: Book[]; from?: number }) {
  const [at, setAt] = useState(0);
  const chosen = books[at];
  if (!chosen) return null;

  return (
    <>
      <ul className="shelf">
        {books.map((book, i) => (
          <li key={book.title} data-clear>
            <button
              type="button"
              className="spine-button"
              aria-label={`${book.title}, ${book.author}`}
              aria-pressed={i === at}
              onClick={() => setAt(i)}
              onFocus={() => setAt(i)}
              onPointerEnter={(e) => e.pointerType === "mouse" && setAt(i)}
            >
              <Spine book={book} order={from + i} />
            </button>
          </li>
        ))}
      </ul>
      <p className="row" aria-live="polite">
        <span data-clear>{chosen.title}</span>
        <span data-clear className="rule" style={{ "--wait": "600ms" } as React.CSSProperties} />
        <span data-clear className="text-right text-soft">{chosen.author}</span>
      </p>
    </>
  );
}
