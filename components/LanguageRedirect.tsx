"use client";

import { useEffect } from "react";

export default function LanguageRedirect() {
  useEffect(() => {
    const lang = navigator.language?.toLowerCase().startsWith("es") ? "es" : "en";
    window.location.replace(`/${lang}/`);
  }, []);
  return null;
}
