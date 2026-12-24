import type { IconName } from "@/components/icons";

export type Field = {
  icon: IconName;
  label: string;
  /** Leave as null until there is a real answer. The page shows it as empty. */
  value: string | null;
  href?: string;
};

/** Everything the first page says about you lives here. */
export const profile = {
  name: "Meir",
  github: "https://github.com/meirrrrr",
  intro: "This is my corner of the internet. I’m still filling it in.",
  fields: [
    { icon: "person", label: "Name", value: "Meir" },
    { icon: "code", label: "GitHub", value: "meirrrrr", href: "https://github.com/meirrrrr" },
    { icon: "hammer", label: "Building", value: "This website" },
    { icon: "layers", label: "Made with", value: "Next.js" },
    { icon: "globe", label: "City", value: null },
    { icon: "box", label: "Work", value: null },
    { icon: "gamepad", label: "Favorite game", value: null },
    { icon: "wave", label: "Favorite song", value: null },
  ] satisfies Field[] as Field[],
};
