export type Row = {
  title: string;
  detail?: string;
  /** Shown on the right: years, a handle. */
  note: string;
  href?: string;
};

export type Group = { heading?: string; rows: Row[] };

/** Everything the page says about you lives here. */
export const profile = {
  name: "Meirzhan Amangaliyev",
  /** Not on the page: shown by search engines and link previews. */
  summary: "Software engineer in Almaty.",
  groups: [
    {
      heading: "Work",
      rows: [
        { title: "Kaspi Travel", detail: "Software engineer", note: "2026 – now", href: "https://travel.kaspi.kz/" },
        { title: "Yandex ID", detail: "Software engineer intern", note: "2025", href: "https://yandex.ru/id/about" },
      ],
    },
    {
      heading: "Education",
      rows: [
        { title: "SDU University", detail: "Bachelor’s, ICPC quarterfinalist", note: "2022 – 2026" },
      ],
    },
  ] satisfies Group[] as Group[],
  contact: {
    heading: "Contact",
    rows: [
      { title: "LinkedIn", note: "in/meirzhan", href: "https://linkedin.com/in/meirzhan" },
      { title: "GitHub", note: "@meirrrrr", href: "https://github.com/meirrrrr" },
    ],
  } satisfies Group as Group,
};
