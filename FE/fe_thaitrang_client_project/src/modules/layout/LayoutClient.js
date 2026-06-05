/* eslint-disable import/no-unresolved */
/* eslint-disable no-unused-vars */
import React from "react";
import { useTranslation } from "react-i18next";
import { useLanguage } from "src/hooks/useLanguage";

import Copyright from "./Copyright";
import Footer from "./Footer";
import Header from "./Header";
import HeaderMobile from "./HeaderMobile";

function LayoutClient({ children }) {
  const { t } = useTranslation();
  const { language, setLanguage } = useLanguage();

  const dataMenu = [
    {
      text: t("menu.home"),
      link: "/",
      dropdown: false,
    },
    {
      text: t("menu.about"),
      link: "/about",
      dropdown: false,
    },
    {
      text: t("menu.shop"),
      link: "/shop",
      dropdown: false,
    },
    {
      text: t("menu.blog"),
      link: "/blog",
      dropdown: false,
    },
    {
      text: t("menu.contact"),
      link: "/contact",
      dropdown: false,
    }
  ];

  return (
      <div className="min-h-screen flex flex-col">
        <Header dataMenu={dataMenu} setLanguage={setLanguage} />
        <HeaderMobile dataMenu={dataMenu} setLanguage={setLanguage} />

        <main className="flex-1 pt-[0px] lg:pt-[84px]">
          {children}
        </main>

        <Footer />
        <Copyright />
      </div>
  );
}

export default LayoutClient;
