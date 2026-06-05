/* eslint-disable import/no-unresolved */
/* eslint-disable @next/next/no-img-element */
//import Link from 'next/link';
import Image from 'next/image';
import React from 'react';
import { MdKeyboardArrowRight } from 'react-icons/md';
import Slider from 'react-slick/lib/slider';
import { getURLFile } from 'utils/utilsBase';

function Banner({ data }) {
  const settings = {
    dots: false,
    infinite: true,
    speed: 2000,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: false,
    autoplaySpeed: 5000,
    pauseOnHover: true,
    swipeToSlide: false,
    arrows: true,
    nextArrow: <NextArrow />,
    prevArrow: <PrevArrow />,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ],
  };

  return (
    <div className="relative w-screen">
      <Slider {...settings} dotsClass="dots-banner">
        {data?.map((item, index) => (
          <div key={index}>
            <div className="relative md:h-[600px] h-[360px]">
              <Image
                src={getURLFile(item?.file?.viewUrl)}
                alt={item?.titleVI || item?.titleEN || 'Banner'}
                height={600}
                layout="fill"
                objectFit="cover"
                priority={index === 0}
                fetchPriority={index === 0 ? 'high' : undefined}
                sizes="100vw"
                className="object-cover object-center"
              />
            </div>
          </div>
        ))}
      </Slider>
    </div>
  );
}

function NextArrow(props) {
  const { onClick } = props;
  return (
    <div
      className={`hidden md:flex custom-arrow custom-next border-1 border-active rounded-full text-active hover:text-white hover:bg-active right-[100px]  items-center justify-center h-10 w-10 cursor-pointer`}
      onClick={onClick}
    >
      <MdKeyboardArrowRight size={32} />
    </div>
  );
}

function PrevArrow(props) {
  const { onClick } = props;
  return (
    <div
      className={`hidden md:flex custom-arrow custom-prev border-1 border-active rounded-full text-active hover:text-white hover:bg-active left-[100px] items-center justify-center h-10 w-10 cursor-pointer`}
      onClick={onClick}
    >
      <MdKeyboardArrowRight className="rotate-180" size={32} />
    </div>
  );
}

export default Banner;
