import {
  createContext,
  PropsWithChildren,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import {
  applyFont,
  applyTheme,
  clearAppearancePreferences,
  FONTS,
  getFont,
  getTheme,
  initializeAppearance,
  loadFonts,
  persistFont,
  persistTheme,
} from "../utils/appearance";

interface AppearanceContextValue {
  theme: string;
  font: string;
  isSettingsOpen: boolean;
  setTheme: (themeId: string) => void;
  setFont: (fontId: string) => void;
  resetAppearance: () => void;
  openSettings: () => void;
  closeSettings: () => void;
  toggleSettings: () => void;
}

const AppearanceContext = createContext<AppearanceContextValue | null>(null);

export const AppearanceProvider = ({ children }: PropsWithChildren) => {
  const initial = initializeAppearance();
  const [theme, setThemeState] = useState(initial.theme);
  const [font, setFontState] = useState(initial.font);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  useEffect(() => {
    applyTheme(theme);
    persistTheme(theme);
  }, [theme]);

  useEffect(() => {
    applyFont(font);
    persistFont(font);
  }, [font]);

  useEffect(() => {
    if (!isSettingsOpen) return;
    loadFonts(FONTS.map((item) => item.id));
  }, [isSettingsOpen]);

  const setTheme = useCallback((themeId: string) => {
    const next = getTheme(themeId).id;
    setThemeState(next);
  }, []);

  const setFont = useCallback((fontId: string) => {
    const next = getFont(fontId).id;
    setFontState(next);
  }, []);

  const resetAppearance = useCallback(() => {
    clearAppearancePreferences();
    setThemeState("default");
    setFontState("default");
    applyTheme("default");
    applyFont("default");
  }, []);

  const openSettings = useCallback(() => setIsSettingsOpen(true), []);
  const closeSettings = useCallback(() => setIsSettingsOpen(false), []);
  const toggleSettings = useCallback(
    () => setIsSettingsOpen((open) => !open),
    []
  );

  const value = useMemo(
    () => ({
      theme,
      font,
      isSettingsOpen,
      setTheme,
      setFont,
      resetAppearance,
      openSettings,
      closeSettings,
      toggleSettings,
    }),
    [
      theme,
      font,
      isSettingsOpen,
      setTheme,
      setFont,
      resetAppearance,
      openSettings,
      closeSettings,
      toggleSettings,
    ]
  );

  return (
    <AppearanceContext.Provider value={value}>
      {children}
    </AppearanceContext.Provider>
  );
};

export const useAppearance = () => {
  const context = useContext(AppearanceContext);
  if (!context) {
    throw new Error("useAppearance must be used within an AppearanceProvider");
  }
  return context;
};
