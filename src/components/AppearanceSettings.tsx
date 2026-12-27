import { useEffect, useMemo, useRef, useState } from "react";
import { HiOutlineXMark } from "react-icons/hi2";
import { useAppearance } from "../context/AppearanceProvider";
import {
  FONTS,
  THEME_CATEGORIES,
  THEMES,
  type ThemeFilter,
} from "../utils/appearance";
import "./styles/AppearanceSettings.css";

const AppearanceSettings = () => {
  const {
    theme,
    font,
    isSettingsOpen,
    setTheme,
    setFont,
    resetAppearance,
    closeSettings,
  } = useAppearance();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<ThemeFilter>("all");
  const panelRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);

  const filteredThemes = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return THEMES.filter((item) => {
      const matchesCategory =
        category === "all" || item.categories.includes(category);
      const matchesQuery =
        normalized.length === 0 || item.name.toLowerCase().includes(normalized);
      return matchesCategory && matchesQuery;
    });
  }, [category, query]);

  const selectedFont = FONTS.find((item) => item.id === font) ?? FONTS[0];
  const selectedTheme = THEMES.find((item) => item.id === theme) ?? THEMES[0];

  useEffect(() => {
    if (!isSettingsOpen) return;

    const timer = window.setTimeout(() => searchRef.current?.focus(), 80);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeSettings();
      }
    };

    const onPointerDown = (event: MouseEvent) => {
      const target = event.target as Node | null;
      if (!target) return;
      if (panelRef.current?.contains(target)) return;
      if ((target as HTMLElement).closest?.("[data-appearance-toggle]")) return;
      closeSettings();
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("mousedown", onPointerDown);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("mousedown", onPointerDown);
    };
  }, [isSettingsOpen, closeSettings]);

  if (!isSettingsOpen) return null;

  return (
    <div className="appearance-overlay" data-lenis-prevent>
      <div
        ref={panelRef}
        className="appearance-panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby="appearance-title"
        data-lenis-prevent
      >
        <div className="appearance-header">
          <div>
            <h2 id="appearance-title">Appearance</h2>
            <p>
              {selectedTheme.name} · {selectedFont.name}
            </p>
          </div>
          <button
            type="button"
            className="appearance-icon-btn"
            onClick={closeSettings}
            aria-label="Close appearance settings"
            data-cursor="disable"
          >
            <HiOutlineXMark />
          </button>
        </div>

        <div className="appearance-body">
          <label className="appearance-search">
            <span className="sr-only">Search themes</span>
            <input
              ref={searchRef}
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search themes"
              data-cursor="disable"
            />
          </label>

          <div className="appearance-categories" role="tablist" aria-label="Theme categories">
            {THEME_CATEGORIES.map((item) => (
              <button
                key={item}
                type="button"
                role="tab"
                aria-selected={category === item}
                className={`appearance-chip ${category === item ? "is-active" : ""}`}
                onClick={() => setCategory(item)}
                data-cursor="disable"
              >
                {item[0].toUpperCase() + item.slice(1)}
              </button>
            ))}
          </div>

          <div className="appearance-theme-grid">
            {filteredThemes.map((item) => (
              <button
                key={item.id}
                type="button"
                className={`appearance-theme-card ${theme === item.id ? "is-selected" : ""}`}
                onClick={() => setTheme(item.id)}
                aria-pressed={theme === item.id}
                data-cursor="disable"
              >
                <span className="appearance-swatches" aria-hidden="true">
                  {item.swatches.map((color) => (
                    <span key={color} style={{ background: color }} />
                  ))}
                </span>
                <span className="appearance-theme-name">{item.name}</span>
                {theme === item.id && (
                  <span className="appearance-selected-label">Selected</span>
                )}
              </button>
            ))}
          </div>

          {filteredThemes.length === 0 && (
            <p className="appearance-empty">No themes match that search.</p>
          )}

          <div className="appearance-fonts">
            <h3>Font</h3>
            <p
              className="appearance-font-preview"
              style={{ fontFamily: selectedFont.family }}
            >
              The quick brown fox jumps over the lazy dog.
            </p>
            <div className="appearance-font-list">
              {FONTS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className={`appearance-font-btn ${font === item.id ? "is-selected" : ""}`}
                  style={{ fontFamily: item.family }}
                  onClick={() => setFont(item.id)}
                  aria-pressed={font === item.id}
                  data-cursor="disable"
                >
                  {item.name}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="appearance-footer">
          <button
            type="button"
            className="appearance-reset"
            onClick={resetAppearance}
            data-cursor="disable"
          >
            Reset to Default
          </button>
          <button
            type="button"
            className="appearance-close"
            onClick={closeSettings}
            data-cursor="disable"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default AppearanceSettings;
