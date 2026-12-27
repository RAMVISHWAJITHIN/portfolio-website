export const THEME_STORAGE_KEY = "portfolio_theme";
export const FONT_STORAGE_KEY = "portfolio_font";

export const THEME_CATEGORIES = [
  "all",
  "light",
  "dark",
  "colorful",
  "minimal",
  "professional",
] as const;

export type ThemeCategory = (typeof THEME_CATEGORIES)[number];
export type ThemeFilter = ThemeCategory;

export interface ThemeDefinition {
  id: string;
  name: string;
  categories: Exclude<ThemeCategory, "all">[];
  scheme: "light" | "dark";
  swatches: [string, string, string, string];
}

export interface FontDefinition {
  id: string;
  name: string;
  family: string;
  google?: string;
}

export const THEMES: ThemeDefinition[] = [
  {
    id: "default",
    name: "Default",
    categories: ["dark", "professional"],
    scheme: "dark",
    swatches: ["#0b080c", "#c2a4ff", "#eae5ec", "#fb8dff"],
  },
  {
    id: "professional-light",
    name: "Professional Light",
    categories: ["light", "professional"],
    scheme: "light",
    swatches: ["#f7f8fa", "#1f4b99", "#1b1f24", "#d9dee7"],
  },
  {
    id: "professional-dark",
    name: "Professional Dark",
    categories: ["dark", "professional"],
    scheme: "dark",
    swatches: ["#16181d", "#8ea0b8", "#e8edf4", "#2a3038"],
  },
  {
    id: "corporate-blue",
    name: "Corporate Blue",
    categories: ["dark", "professional"],
    scheme: "dark",
    swatches: ["#0b1f3a", "#4c8dff", "#f4f7fb", "#16325c"],
  },
  {
    id: "slate",
    name: "Slate",
    categories: ["dark", "minimal", "professional"],
    scheme: "dark",
    swatches: ["#1c2128", "#9aa7b5", "#e6ebf0", "#2c333d"],
  },
  {
    id: "midnight",
    name: "Midnight",
    categories: ["dark"],
    scheme: "dark",
    swatches: ["#05040a", "#b794f6", "#f3eefe", "#1a1428"],
  },
  {
    id: "amoled",
    name: "AMOLED",
    categories: ["dark"],
    scheme: "dark",
    swatches: ["#000000", "#ffffff", "#f5f5f5", "#1a1a1a"],
  },
  {
    id: "graphite",
    name: "Graphite",
    categories: ["dark", "minimal"],
    scheme: "dark",
    swatches: ["#1a1a1a", "#c0c0c0", "#f0f0f0", "#2b2b2b"],
  },
  {
    id: "deep-purple",
    name: "Deep Purple",
    categories: ["dark", "colorful"],
    scheme: "dark",
    swatches: ["#160b24", "#c4a1ff", "#f4ecff", "#2a1840"],
  },
  {
    id: "cyberpunk",
    name: "Cyberpunk",
    categories: ["dark", "colorful"],
    scheme: "dark",
    swatches: ["#07060a", "#ff4fd8", "#f8f4ff", "#7a5cff"],
  },
  {
    id: "neon-green",
    name: "Neon Green",
    categories: ["dark", "colorful"],
    scheme: "dark",
    swatches: ["#07110a", "#39ff88", "#e9fff2", "#12301c"],
  },
  {
    id: "dracula",
    name: "Dracula",
    categories: ["dark", "colorful"],
    scheme: "dark",
    swatches: ["#282a36", "#ff79c6", "#f8f8f2", "#bd93f9"],
  },
  {
    id: "sunset",
    name: "Sunset",
    categories: ["colorful", "dark"],
    scheme: "dark",
    swatches: ["#2a1210", "#ff7a59", "#ffe8dc", "#ff5d8f"],
  },
  {
    id: "ocean",
    name: "Ocean",
    categories: ["colorful", "dark"],
    scheme: "dark",
    swatches: ["#061826", "#3ec6d8", "#e7fbff", "#1b4f72"],
  },
  {
    id: "forest",
    name: "Forest",
    categories: ["colorful", "dark"],
    scheme: "dark",
    swatches: ["#0d1710", "#7dba6a", "#eef6ea", "#1f3a28"],
  },
  {
    id: "emerald",
    name: "Emerald",
    categories: ["colorful", "dark"],
    scheme: "dark",
    swatches: ["#101614", "#2ecc71", "#eafff3", "#1c2b24"],
  },
  {
    id: "rose",
    name: "Rose",
    categories: ["light", "colorful"],
    scheme: "light",
    swatches: ["#fff5f7", "#d4537e", "#4a2433", "#f3d0db"],
  },
  {
    id: "lavender",
    name: "Lavender",
    categories: ["light", "colorful"],
    scheme: "light",
    swatches: ["#f7f3ff", "#7c5cbf", "#2f2544", "#e4d9f7"],
  },
  {
    id: "cherry",
    name: "Cherry",
    categories: ["colorful", "dark"],
    scheme: "dark",
    swatches: ["#2a1014", "#e85d75", "#fff1e8", "#7a2433"],
  },
  {
    id: "solarized",
    name: "Solarized",
    categories: ["colorful", "light"],
    scheme: "light",
    swatches: ["#fdf6e3", "#268bd2", "#073642", "#eee8d5"],
  },
  {
    id: "minimal-white",
    name: "Minimal White",
    categories: ["light", "minimal"],
    scheme: "light",
    swatches: ["#ffffff", "#111111", "#222222", "#ececec"],
  },
  {
    id: "warm-cream",
    name: "Warm Cream",
    categories: ["light", "minimal"],
    scheme: "light",
    swatches: ["#f6efe4", "#8a5a3b", "#3d2b1f", "#eadcc8"],
  },
  {
    id: "soft-pastel",
    name: "Soft Pastel",
    categories: ["light", "minimal", "colorful"],
    scheme: "light",
    swatches: ["#f8f4fb", "#8aa2d6", "#3d4454", "#f0d9e8"],
  },
  {
    id: "nordic",
    name: "Nordic",
    categories: ["light", "minimal"],
    scheme: "light",
    swatches: ["#f4f7f8", "#5b7c8d", "#243038", "#d9e2e7"],
  },
  {
    id: "sandstone",
    name: "Sandstone",
    categories: ["light", "minimal"],
    scheme: "light",
    swatches: ["#f3eadb", "#a67c52", "#3f3226", "#e4d3b8"],
  },
];

export const FONTS: FontDefinition[] = [
  { id: "default", name: "Default", family: '"Geist", sans-serif' },
  {
    id: "inter",
    name: "Inter",
    family: '"Inter", sans-serif',
    google: "Inter:wght@400;500;600;700",
  },
  {
    id: "poppins",
    name: "Poppins",
    family: '"Poppins", sans-serif',
    google: "Poppins:wght@400;500;600;700",
  },
  {
    id: "roboto",
    name: "Roboto",
    family: '"Roboto", sans-serif',
    google: "Roboto:wght@400;500;700",
  },
  {
    id: "space-grotesk",
    name: "Space Grotesk",
    family: '"Space Grotesk", sans-serif',
    google: "Space+Grotesk:wght@400;500;600;700",
  },
  {
    id: "outfit",
    name: "Outfit",
    family: '"Outfit", sans-serif',
    google: "Outfit:wght@400;500;600;700",
  },
  {
    id: "manrope",
    name: "Manrope",
    family: '"Manrope", sans-serif',
    google: "Manrope:wght@400;500;600;700",
  },
  {
    id: "montserrat",
    name: "Montserrat",
    family: '"Montserrat", sans-serif',
    google: "Montserrat:wght@400;500;600;700",
  },
  {
    id: "nunito",
    name: "Nunito",
    family: '"Nunito", sans-serif',
    google: "Nunito:wght@400;500;600;700",
  },
  {
    id: "lato",
    name: "Lato",
    family: '"Lato", sans-serif',
    google: "Lato:wght@400;700",
  },
  {
    id: "playfair-display",
    name: "Playfair Display",
    family: '"Playfair Display", serif',
    google: "Playfair+Display:wght@400;600;700",
  },
  {
    id: "fira-code",
    name: "Fira Code",
    family: '"Fira Code", monospace',
    google: "Fira+Code:wght@400;500;600;700",
  },
];

export const THEME_IDS = THEMES.map((theme) => theme.id);
export const FONT_IDS = FONTS.map((font) => font.id);

const FONT_LINK_ID = "portfolio-font-link";

export function isThemeId(value: string | null): value is string {
  return Boolean(value && THEME_IDS.includes(value));
}

export function isFontId(value: string | null): value is string {
  return Boolean(value && FONT_IDS.includes(value));
}

export function readStoredTheme(): string {
  try {
    const stored = localStorage.getItem(THEME_STORAGE_KEY);
    return isThemeId(stored) ? stored : "default";
  } catch {
    return "default";
  }
}

export function readStoredFont(): string {
  try {
    const stored = localStorage.getItem(FONT_STORAGE_KEY);
    return isFontId(stored) ? stored : "default";
  } catch {
    return "default";
  }
}

export function getTheme(id: string): ThemeDefinition {
  return THEMES.find((theme) => theme.id === id) ?? THEMES[0];
}

export function getFont(id: string): FontDefinition {
  return FONTS.find((font) => font.id === id) ?? FONTS[0];
}

export function applyTheme(themeId: string) {
  const theme = getTheme(themeId);
  const root = document.documentElement;
  root.dataset.theme = theme.id;
  root.dataset.scheme = theme.scheme;

  const background =
    theme.id === "default"
      ? "#0b080c"
      : getComputedStyle(root).getPropertyValue("--backgroundColor").trim() ||
        theme.swatches[0];

  if (document.body) {
    document.body.style.backgroundColor = background;
  }
}

export function applyFont(fontId: string) {
  const font = getFont(fontId);
  document.documentElement.dataset.font = font.id;
  if (font.id === "default") {
    document.documentElement.style.removeProperty("--portfolioFont");
    return;
  }
  document.documentElement.style.setProperty("--portfolioFont", font.family);
  loadFonts([font.id]);
}

export function persistTheme(themeId: string) {
  try {
    if (themeId === "default") {
      localStorage.removeItem(THEME_STORAGE_KEY);
    } else {
      localStorage.setItem(THEME_STORAGE_KEY, themeId);
    }
  } catch {
    // Ignore storage failures and keep the in-memory preference.
  }
}

export function persistFont(fontId: string) {
  try {
    if (fontId === "default") {
      localStorage.removeItem(FONT_STORAGE_KEY);
    } else {
      localStorage.setItem(FONT_STORAGE_KEY, fontId);
    }
  } catch {
    // Ignore storage failures and keep the in-memory preference.
  }
}

export function clearAppearancePreferences() {
  try {
    localStorage.removeItem(THEME_STORAGE_KEY);
    localStorage.removeItem(FONT_STORAGE_KEY);
  } catch {
    // Ignore storage failures.
  }
}

export function loadFonts(fontIds: string[]) {
  const families = fontIds
    .map((id) => getFont(id).google)
    .filter((value): value is string => Boolean(value));

  if (families.length === 0) return;

  const href = `https://fonts.googleapis.com/css2?${families
    .map((family) => `family=${family}`)
    .join("&")}&display=swap`;

  let link = document.getElementById(FONT_LINK_ID) as HTMLLinkElement | null;
  if (!link) {
    link = document.createElement("link");
    link.id = FONT_LINK_ID;
    link.rel = "stylesheet";
    document.head.appendChild(link);
  }

  if (link.href !== href) {
    link.href = href;
  }
}

export function initializeAppearance() {
  const theme = readStoredTheme();
  const font = readStoredFont();
  applyTheme(theme);
  applyFont(font);
  return { theme, font };
}
