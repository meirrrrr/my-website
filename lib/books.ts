import { COLORS } from "./colors";

export type Status = "reading" | "want" | "read";
type Entry = { title: string; author: string; status: Status; /** Shorter title, if the full one is too long for a spine. */ spine?: string };

/** True while the list below is made up. The books page says so. */
export const SAMPLE = true;

const list: Entry[] = [
  { status: "reading", title: "The Pragmatic Programmer", author: "David Thomas, Andrew Hunt" },

  { status: "want", title: "Designing Data-Intensive Applications", spine: "Data-Intensive Applications", author: "Martin Kleppmann" },
  { status: "want", title: "Dune", author: "Frank Herbert" },
  { status: "want", title: "The Design of Everyday Things", spine: "Design of Everyday Things", author: "Don Norman" },
  { status: "want", title: "Refactoring UI", author: "Adam Wathan, Steve Schoger" },
  { status: "want", title: "The Path of Abai", author: "Mukhtar Auezov" },

  { status: "read", title: "Clean Code", author: "Robert C. Martin" },
  { status: "read", title: "Atomic Habits", author: "James Clear" },
  { status: "read", title: "Grokking Algorithms", author: "Aditya Bhargava" },
  { status: "read", title: "1984", author: "George Orwell" },
  { status: "read", title: "Deep Work", author: "Cal Newport" },
  { status: "read", title: "The Little Prince", author: "Antoine de Saint-Exupéry" },
  { status: "read", title: "The Martian", author: "Andy Weir" },
];

const MARKS = ["{ }", "=>", "&&", "[ ]", "!=", "??", "//", ">_", "#", "λ", "</>", "( )"];

function hash(text: string) {
  let h = 7;
  for (const c of text) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  return h;
}

/** Each book gets a color, a symbol and a size of its own, always the same ones. */
export const books = list.map((book, i) => {
  const h = hash(book.title);
  const spine = book.spine ?? book.title;
  return {
    ...book,
    spine,
    color: COLORS[(i * 3 + 4) % COLORS.length],
    mark: MARKS[(i * 5 + 10) % MARKS.length],
    width: 40 + (h % 5) * 5,
    height: Math.min(262, Math.max(164 + (h % 7) * 9, spine.length * 7.3 + 72)),
    bands: h % 3,
  };
});

export type Book = (typeof books)[number];

export const byStatus = (status: Status) => books.filter((b) => b.status === status);
