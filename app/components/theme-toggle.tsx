"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

// Ang toggle lang ang naghihintay mag-load, para hindi blangko ang buong page.
export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  if (!mounted) {
    return <span className="inline-block w-[92px] h-[30px]" aria-hidden />;
  }

  const isDark = resolvedTheme === "dark";

  return (
    <button
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className="px-3 py-1 text-sm border border-foreground/20 rounded-md hover:bg-foreground/10 transition"
    >
      {isDark ? "Light Mode" : "Dark Mode"}
    </button>
  );
}
