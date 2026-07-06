"use client";

import { ThemeProvider as NextThemesProvider } from "next-themes";
import type { ComponentProps } from "react";

type ThemeProviderProps = ComponentProps<typeof NextThemesProvider>;

/**
 * ThemeProvider — wraps next-themes.
 * Placed in root layout (Server Component can render this Client boundary).
 *
 * Config:
 *  - attribute="class"   → adds/removes "dark" | "light" class on <html>
 *  - defaultTheme="dark" → dark is default per brief
 *  - enableSystem=false  → ignore OS preference, user controls explicitly
 *  - disableTransitionOnChange=false → allow CSS transition on theme switch
 */
export function ThemeProvider({ children, ...props }: ThemeProviderProps) {
  return (
    <NextThemesProvider
      attribute="class"
      defaultTheme="dark"
      enableSystem={false}
      disableTransitionOnChange={false}
      {...props}
    >
      {children}
    </NextThemesProvider>
  );
}
