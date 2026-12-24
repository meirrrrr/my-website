const paths = {
  person: <><circle cx="12" cy="7.5" r="3.5" /><path d="M5 20.5v-1a5 5 0 0 1 5-5h4a5 5 0 0 1 5 5v1" /></>,
  code: <path d="m8 7-5 5 5 5M16 7l5 5-5 5" />,
  hammer: <path d="m13 9-8.6 8.6a1.9 1.9 0 0 0 2.7 2.7L15.700 11.700M9.500 5.500C12 3 15.500 3 17.500 5l3.500 3.500-3.500 3.500-8-6.500Z" />,
  layers: <path d="m12 3 9 5-9 5-9-5 9-5ZM3 12.500l9 5 9-5M3 17l9 4.500 9-4.500" />,
  globe: <><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c3 2.700 4 5.700 4 9s-1 6.300-4 9c-3-2.700-4-5.700-4-9s1-6.300 4-9Z" /></>,
  box: <path d="m12 3 8 4.500v9L12 21l-8-4.500v-9L12 3ZM4 7.500l8 4.500 8-4.500M12 12v9" />,
  gamepad: <path d="M7.500 7h9a5 5 0 0 1 5 5.200l-.2 3.600a2.400 2.400 0 0 1-4.300 1.300L15.500 15h-7L7 17.100a2.400 2.400 0 0 1-4.300-1.300l-.2-3.600a5 5 0 0 1 5-5.200ZM8 9.700v3M6.500 11.200h3M15.500 11.200h.01M17.500 11.200h.01" />,
  wave: <path d="M3 10.500v3M7 7.500v9M11 4v16M15 8v8M19 10.500v3" />,
  stop: <path d="M8.300 3h7.400L21 8.300v7.400L15.700 21H8.300L3 15.700V8.300L8.300 3ZM9.500 9.500l5 5M14.500 9.500l-5 5" />,
  play: <path d="M7 4.500v15l12-7.500-12-7.500Z" />,
  out: <path d="M9 4H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h3M15 16l4-4-4-4M19 12H9" />,
};

export type IconName = keyof typeof paths;

export function Icon({ name, className }: { name: IconName; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      {paths[name]}
    </svg>
  );
}
