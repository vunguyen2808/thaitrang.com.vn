import { useCallback, useEffect, useMemo } from "react";
import { useTranslation } from "react-i18next";

import { Dates } from "../utils/Dates";

export const useLanguage = () => {
  const { i18n } = useTranslation();

  const handleChangeLanguage = useCallback(
    async (locale) => {
      Dates.setLocale(locale);
      if (typeof window !== "undefined") {
        localStorage.setItem("lng", locale);
      }
      await i18n.changeLanguage(locale);
    },
    [i18n]
  );

  useEffect(() => {
    if (typeof window !== "undefined") {
      const localLanguage = localStorage.getItem("lng") || "vi";
      localLanguage && handleChangeLanguage(localLanguage);
    }
  }, [handleChangeLanguage]);

  return useMemo(
    () => ({ language: i18n.language, setLanguage: handleChangeLanguage }),
    [handleChangeLanguage, i18n.language]
  );
};
