import type { Metadata } from "next";
import Link from "next/link";
import { Cover } from "@/components/book";
import { Decode } from "@/components/decode";
import { Heading } from "@/components/rows";
import { Shelf } from "@/components/shelf";
import { Tilt } from "@/components/tilt";
import { byStatus, SAMPLE } from "@/lib/books";
import { profile } from "@/lib/profile";

const title = `Books – ${profile.name}`;
const description = "What I’m reading, what I want to read and what I’ve read.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: { type: "website", siteName: profile.name, title, description, images: `${process.env.PAGES_BASE_PATH ?? ""}/opengraph-image.png` },
};

export default function Books() {
  const reading = byStatus("reading");
  const want = byStatus("want");
  const read = byStatus("read");

  return (
    <main className="flex w-full max-w-list flex-1 flex-col py-14">
      <div className="px-3 pb-10">
        <Link data-clear href="/" className="block w-fit py-2 text-soft transition-colors hover:text-ink">{profile.name}</Link>
        <h1 data-clear className="title w-fit"><Decode text="Books" delay={150} stagger={110} /></h1>
        {SAMPLE && <p data-clear className="arrive mt-3 w-fit text-soft">Sample books for now. The real list is coming.</p>}
      </div>

      {reading.length > 0 && (
        <section className="pb-12">
          <Heading>Reading now</Heading>
          <ul className="flex flex-col gap-10 px-3.25 pt-5">
            {reading.map((book, i) => (
              <li key={book.title} className="flex flex-wrap items-end gap-x-10 gap-y-6">
                <div data-clear><Tilt><Cover book={book} wait={450 + i * 120} /></Tilt></div>
                <div data-clear className="max-w-80 pb-2">
                  <h3 className="text-2xl leading-tight font-medium tracking-[-0.02em] text-balance"><Decode text={book.title} delay={500} stagger={30} /></h3>
                  <p className="arrive pt-1.5 text-soft" style={{ animationDelay: "900ms" }}>{book.author}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>
      )}

      {want.length > 0 && (
        <section className="pb-12">
          <Heading delay={550}>Want to read</Heading>
          <Shelf books={want} from={2} />
        </section>
      )}

      {read.length > 0 && (
        <section className="pb-6">
          <Heading delay={700}>Read</Heading>
          <Shelf books={read} from={5} />
        </section>
      )}
    </main>
  );
}
