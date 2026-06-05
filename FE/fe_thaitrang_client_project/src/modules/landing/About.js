/* eslint-disable @next/next/no-img-element */
import React from "react";

function About({ images }) {
  return (
    <div
      id="about"
      style={{
        backgroundImage: `url(${process.env.NEXT_PUBLIC_API_URL_FILE}${images[0]?.file?.viewUrl})`,
      }}
      className="py-14 md:py-[340px] bg-cover bg-center bg-no-repeat h-auto w-screen "
    ></div>
  );
}
export default About;
