
import { useState } from "react";

export function useLanguage() {
  const [language, setLanguage] = useState(() => {
    return localStorage.getItem("toolsy-language") || "en";
  });

  const changeLanguage = (nextLanguage) => {
    setLanguage(nextLanguage);
    localStorage.setItem("toolsy-language", nextLanguage);
  };

  return { language, changeLanguage };
}
