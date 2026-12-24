export type Row = {
  title: string;
  detail?: string;
  /** Shown on the right: years, a handle. */
  note: string;
  href?: string;
};

export type Group = { heading: string; rows: Row[] };

/** Everything the page says about you lives here. */
export const profile = {
  name: "Meirzhan Amangaliyev",
  bio: "Software engineer in Almaty. I work on flight booking at Kaspi Travel.",
  groups: [
    {
      heading: "Work",
      rows: [
        { title: "Kaspi Travel", detail: "Software engineer", note: "2026 – now", href: "https://travel.kaspi.kz/" },
        { title: "Yandex ID", detail: "Software engineer intern", note: "2025", href: "https://yandex.ru/id/about" },
        { title: "Aktiv Consulting", detail: "Software engineer", note: "2024 – 2025", href: "https://otchety.kz/" },
      ],
    },
    {
      heading: "Projects",
      rows: [
        { title: "This website", detail: "Next.js and a lot of symbols", note: "2026", href: "https://github.com/meirrrrr/my-website" },
        { title: "Queue system", detail: "1st of 40 teams at a hackathon", note: "2025" },
        { title: "AI math trainer", detail: "For grades 6–7, 400+ users", note: "2024" },
      ],
    },
    {
      heading: "Education",
      rows: [
        { title: "IETU", detail: "Master’s in computer science", note: "2026 – now" },
        { title: "SDU University", detail: "Bachelor’s, ICPC quarterfinalist", note: "2022 – 2026" },
      ],
    },
    {
      heading: "Contact",
      rows: [
        { title: "LinkedIn", note: "in/meirzhan", href: "https://linkedin.com/in/meirzhan" },
        { title: "GitHub", note: "@meirrrrr", href: "https://github.com/meirrrrr" },
      ],
    },
  ] satisfies Group[] as Group[],
};
