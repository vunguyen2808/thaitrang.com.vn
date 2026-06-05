/* eslint-disable @next/next/no-img-element */
/* eslint-disable import/no-unresolved */
import LayoutClient from "modules/layout/LayoutClient";
import React from "react";
import { useTranslation } from "react-i18next";
import { FaFacebookF, FaInstagram, FaTwitter, FaYoutube } from "react-icons/fa";

function Contact() {
  const { t, i18n } = useTranslation();
  const lngVI = i18n.language === "vi";

  return (
    <LayoutClient>
      <iframe
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3919.003938177629!2d106.7134465748186!3d10.811009658555331!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31752898e348ac73%3A0xce1df746f1730d8c!2zQ8O0bmcgVHkgVGjDoWkgVHJhbmc!5e0!3m2!1svi!2s!4v1735552013155!5m2!1svi!2s"
        width="100%"
        height="450"
        allowfullscreen=""
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      ></iframe>
      <div className="container grid grid-cols-1 md:grid-cols-3 gap-4 my-8 md:my-14">
        <div className="flex flex-col items-center justify-start">
          <p className="text-base text-[#272727] font-semibold">
            {t("common.address")}
          </p>
          <span className="text-sm text-[#333333] text-center mt-4 flex flex-col items-center justify-center gap-y-1">
            <span>Trụ sở: {t("common.addressDetail")}</span>
            <span>CN: {t("common.addressDetail2")}</span>
          </span>
        </div>
        <div className="flex flex-col items-center justify-start">
          <p className="text-base text-[#272727] font-semibold">
            {t("menu.contact")}
          </p>
          <span className="text-sm text-[#333333] text-center mt-4">
            (028) 35 110 139 - 35 111 008
          </span>
          <span className="text-sm text-[#333333] text-center mt-1">
            congtymaythaitrang@gmail.com
          </span>
        </div>
        <div className="flex flex-col items-center justify-start">
          <p className="text-base text-[#272727] font-semibold">
            {t("common.social")}
          </p>
          <div className="flex space-x-8 mt-4">
            <FaFacebookF className="text-blue-500" />
            <FaTwitter className="text-cyan-400" />
            <FaInstagram className="text-orange-600" />
            <FaYoutube className="text-red-500" />
          </div>
        </div>
      </div>
    </LayoutClient>
  );
}
export default Contact;
