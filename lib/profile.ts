export type Row = {
  title: string;
  /** Shown on the right: a year, a handle. */
  note: string;
  href?: string;
  /** A slot waiting for a real project. Replace these before going live. */
  placeholder?: boolean;
};

/** Everything the page says about you lives here. */
export const profile = {
  name: "Meir",
  bio: "I like websites that feel alive, so I’m building one.",
  rows: [
    { title: "This website", note: "2026", href: "https://github.com/meirrrrr/my-website" },
    { title: "Your project", note: "20__", placeholder: true },
    { title: "Your project", note: "20__", placeholder: true },
    { title: "Your project", note: "20__", placeholder: true },
    { title: "Your project", note: "20__", placeholder: true },
    { title: "GitHub", note: "@meirrrrr", href: "https://github.com/meirrrrr" },
  ] satisfies Row[] as Row[],
};
