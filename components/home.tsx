import Link from "next/link";
import { books, byStatus, SAMPLE } from "@/lib/books";
import { profile } from "@/lib/profile";
import { Cover, Spine } from "./book";
import { Decode } from "./decode";
import { Heading, Rows } from "./rows";

export function Home() {
  const { name, groups, contact } = profile;
  const all = [...groups, contact];
  const rows = all.reduce((n, g) => n + g.rows.length, 0);
  const spines = [...byStatus("read"), ...byStatus("want")];

  return (
    // The lists sit mid-screen, and the shelf follows below them.
    <main className="flex w-full max-w-list flex-1 flex-col pt-[max(3.5rem,calc((100svh-34rem)/2))] pb-14">
      <div data-clear className="w-fit px-3 pb-8 md:pb-10">
        <h1 className="title"><Decode text={name} delay={150} stagger={70} /></h1>
      </div>

      <Rows groups={all} />

      <section className="pt-7">
        <Heading delay={400 + rows * 70}>Books</Heading>
        <Link href="/books" className="shelf shelf-short" aria-label={`Books, ${books.length} on the shelf`}>
          {byStatus("reading").map((book) => (
            <span key={book.title} data-clear className="mr-2.5"><Cover book={book} flat wait={600} /></span>
          ))}
          {spines.map((book, i) => (
            <span key={book.title} data-clear><Spine book={book} order={i + 3} /></span>
          ))}
        </Link>
        <Rows
          groups={[{ rows: [{ title: "All books", detail: SAMPLE ? "Samples for now" : "Reading, read and next", note: `${books.length}`, href: "/books" }] }]}
          from={rows + 1}
        />
      </section>
    </main>
  );
}
