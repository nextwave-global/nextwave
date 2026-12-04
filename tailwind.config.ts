import type { Config } from "tailwindcss";
import plugin from "tailwindcss/plugin";

/**
 * Safari < 14.1 ignores `gap` on flexbox. layout.tsx adds `no-flex-gap` to
 * <html> on those browsers; these rules then fake the gap with margins.
 * Approximate for responsive direction changes (flex-col sm:flex-row).
 */
const flexGapFallback = plugin(({ addBase, theme, e }) => {
  const spacing = (theme("spacing") ?? {}) as Record<string, string>;
  const rules: Record<string, Record<string, string>> = {};

  for (const [key, value] of Object.entries(spacing)) {
    if (key === "px" || value === "0px") continue;

    const gap = `.${e(`gap-${key}`)}`;
    const gapX = `.${e(`gap-x-${key}`)}`;
    const gapY = `.${e(`gap-y-${key}`)}`;
    const root = ".no-flex-gap";

    rules[
      `${root} ${gap}:not(.grid):not(.flex-col):not(.flex-wrap) > * + *`
    ] = { marginLeft: value };
    rules[`${root} ${gap}.flex-col > * + *`] = { marginTop: value };
    rules[`${root} ${gap}.flex-wrap > *`] = {
      marginRight: value,
      marginBottom: value,
    };
    rules[`${root} .flex-wrap${gapX} > *`] = { marginRight: value };
    rules[`${root} .flex-wrap${gapY} > *`] = { marginBottom: value };
  }

  addBase(rules);
});

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    // lib/events.ts returns Tailwind class names (statusColor)
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      // Tailwind 4 defaulted borders to currentColor; keep that look
      borderColor: { DEFAULT: "currentColor" },
    },
  },
  plugins: [flexGapFallback],
};

export default config;
