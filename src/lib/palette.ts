// The text colours of each theme. MUST match src/styles/site.css.
// Used to compute the real lowest text contrast shown in every page's footer.
export const themes = {
  light: { bg: '#fdfdfc', text: { body: '#1a1a1a', secondary: '#575757' } },
  dark: { bg: '#121417', text: { body: '#e6e6e6', secondary: '#a3a9b0' } },
  highContrast: { bg: '#000000', text: { body: '#ffffff' } },
} as const;

// WCAG 2 relative luminance and contrast ratio.
const channel = (c: number) => { const s = c / 255; return s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4; };
const luminance = (hex: string) => {
  const n = parseInt(hex.slice(1), 16);
  return 0.2126 * channel((n >> 16) & 255) + 0.7152 * channel((n >> 8) & 255) + 0.0722 * channel(n & 255);
};
export const contrast = (a: string, b: string) => {
  const [x, y] = [luminance(a), luminance(b)].sort((p, q) => q - p);
  return (x + 0.05) / (y + 0.05);
};

/** Lowest contrast of any text colour against its background, across all themes. */
export const minContrast = Math.min(
  ...Object.values(themes).flatMap((t) => Object.values(t.text).map((c) => contrast(c, t.bg))),
);
export const contrastLabel = `${Math.floor(minContrast * 10) / 10}:1 (${minContrast >= 7 ? 'AAA' : minContrast >= 4.5 ? 'AA' : 'fails'})`;
