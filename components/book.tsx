import type { Book } from "@/lib/books";

const vars = (v: Record<string, string>) => v as React.CSSProperties;

/** A book seen from the side. Books not read yet are only an outline. */
export function Spine({ book, order }: { book: Book; order: number }) {
  return (
    <span
      className="spine"
      data-empty={book.status === "want"}
      data-bands={book.bands}
      style={vars({ "--color": book.color, "--w": `${book.width}px`, "--h": `${book.height}px`, "--wait": `${500 + order * 55}ms` })}
    >
      <span className="spine-title">{book.spine}</span>
      <span className="spine-mark" aria-hidden="true">{book.mark}</span>
    </span>
  );
}

/** A book facing you. */
export function Cover({ book, flat, wait = 500 }: { book: Book; flat?: boolean; wait?: number }) {
  return (
    <span className="cover" data-flat={flat} style={vars({ "--color": book.color, "--wait": `${wait}ms` })}>
      <span className="cover-front">
        <span className="cover-art" aria-hidden="true">{book.mark}</span>
        <span className="cover-title">{book.title}</span>
        <span className="cover-author">{book.author}</span>
      </span>
    </span>
  );
}
