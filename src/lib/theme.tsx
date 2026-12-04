import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

interface ThemeValue {
  siteDark: boolean;
  appDark: boolean;
  toggleSiteTheme: () => void;
  toggleAppTheme: () => void;
}

const ThemeContext = createContext<ThemeValue | null>(null);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [siteDark, setSiteDark] = useState(true);
  const [appDark, setAppDark] = useState(true);

  useEffect(() => {
    const html = document.documentElement;
    if (siteDark) {
      html.classList.add("dark");
    } else {
      html.classList.remove("dark");
    }
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      meta.setAttribute("content", siteDark ? "#09090B" : "#F8FAFC");
    }
  }, [siteDark]);

  const toggleSiteTheme = useCallback(() => {
    setSiteDark((prev) => {
      const next = !prev;
      setAppDark(next);
      return next;
    });
  }, []);

  const toggleAppTheme = useCallback(() => {
    setAppDark((prev) => !prev);
  }, []);

  const value = useMemo(
    () => ({ siteDark, appDark, toggleSiteTheme, toggleAppTheme }),
    [siteDark, appDark, toggleSiteTheme, toggleAppTheme],
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme(): ThemeValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used inside ThemeProvider");
  return ctx;
}
