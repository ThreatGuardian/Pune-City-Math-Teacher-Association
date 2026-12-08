import {
  createContext,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react';

interface ScrollThemeContextValue {
  /** True while the user is scrolled inside the middle dark editorial chapters */
  isDarkTheme: boolean;
  setIsDarkTheme: (dark: boolean) => void;
}

const ScrollThemeContext = createContext<ScrollThemeContextValue>({
  isDarkTheme: false,
  setIsDarkTheme: () => {},
});

export function ScrollThemeProvider({ children }: { children: ReactNode }) {
  const [isDarkTheme, setIsDarkTheme] = useState(false);

  const value = useMemo(
    () => ({ isDarkTheme, setIsDarkTheme }),
    [isDarkTheme],
  );

  return (
    <ScrollThemeContext.Provider value={value}>
      {children}
    </ScrollThemeContext.Provider>
  );
}

export function useScrollTheme() {
  return useContext(ScrollThemeContext);
}
