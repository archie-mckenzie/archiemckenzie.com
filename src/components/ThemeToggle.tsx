"use client";

import { useGT } from "gt-next";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

export default function ThemeToggle() {
  const gt = useGT();
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const isDark = mounted && resolvedTheme === "dark";

  return (
    <button
      className="theme-toggle"
      type="button"
      aria-label={isDark ? gt`Switch to light mode` : gt`Switch to dark mode`}
      title={isDark ? gt`Light mode` : gt`Dark mode`}
      onClick={() => setTheme(isDark ? "light" : "dark")}
    >
      <span aria-hidden="true" className="theme-toggle__light">◐</span>
      <span aria-hidden="true" className="theme-toggle__dark">◑</span>
    </button>
  );
}
