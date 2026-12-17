"use client";

import { useState, useEffect } from "react";

export default function useTheme() {
  const isLocalStorageAvailable =
    typeof window !== "undefined" && window.localStorage;

  const localTheme =
    isLocalStorageAvailable && localStorage.getItem("app-theme") !== "light";

  const [theme, setTheme] = useState(localTheme);

  useEffect(() => {
    if (isLocalStorageAvailable) {
      document.documentElement.setAttribute(
        "app-theme",
        theme ? "dark" : "light",
      );
      localStorage.setItem("app-theme", theme ? "dark" : "light");
    }
  }, [theme, isLocalStorageAvailable]);

  return { theme, setTheme };
}
