/* eslint-disable import/no-unresolved */
/* eslint-disable @next/next/no-img-element */
import Image from 'next/image';
import Link from 'next/link';
import React from 'react';
import { MdKeyboardArrowRight } from 'react-icons/md';
import Slider from 'react-slick/lib/slider';
import { getURLFile } from 'utils/utilsBase';

const Blog = ({ t, lngVI, data }) => {
  const settings = {
    dots: false,
    infinite: data?.length > 3,
    speed: 2000,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: false,
    autoplaySpeed: 4000,
    pauseOnHover: true,
    swipeToSlide: false,
    arrows: true,
    nextArrow: <NextArrow />,
    prevArrow: <PrevArrow />,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 3
        }
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 2
        }
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1
        }
      }
    ]
  };

  return (
    <div className="w-screen h-auto">
      <div className="container md:py-12 py-8">
        <h2 className="mb-8 md:mb-16 uppercase text-2xl font-semibold text-center text-[#333333]">
          Blog
        </h2>

        <Slider {...settings}>
          {data?.map((item, index) => (
            <div key={index} className="flex flex-col items-center justify-center gap-4 lg:px-2">
              <Link href={`/blog/${item.id}`} passHref>
                <div className="group relative w-full overflow-hidden cursor-pointer aspect-video">
                  {item?.file?.contentType?.startsWith('video/') ?
                    <video
                      src={getURLFile(item?.file?.viewUrl)} autoPlay muted loop playsInline
                      preload="auto" className="w-full h-full object-cover object-center rounded-md"
                    />
                    :
                    <Image
                      src={getURLFile(item?.file?.viewUrl)}
                      layout="fill"
                      className="object-cover object-center transition-transform duration-300 xl:group-hover:scale-125 md:px-1 lg:px-0"
                      loading="lazy"
                      decoding="async"
                      placeholder="empty"
                  />}
                </div>
              </Link>

              <div className="flex flex-col items-center justify-center gap-2">
                <p className="text-grayC text-xs hover:text-black-2 cursor-pointer">
                  {new Date(item.createdDate).toLocaleDateString('en-GB')}
                </p>

                <Link href={`/blog/${item.id}`} passHref>
                  <h3 className="text-[#333333] uppercase font-semibold text-base hover:text-active cursor-pointer">
                    {lngVI ? item.titleVI : item.titleEN}
                  </h3>
                </Link>

                <Link href={`/blog/${item.id}`} passHref>
                  <p className="text-[#777] uppercase font-normal text-sm hover:text-active cursor-pointer">
                    {t('common.readMore')}
                  </p>
                </Link>
              </div>
            </div>
          ))}
        </Slider>
      </div>
    </div>
  );
};

function NextArrow(props) {
  const { onClick } = props;
  return (
    <div
      className={`hidden md:flex custom-arrow custom-next border-1 border-white rounded-full text-red-700 hover:text-active hover:bg-white right-[100px]  items-center justify-center h-10 w-10 cursor-pointer`}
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
      className={`hidden md:flex custom-arrow custom-prev border-1 border-white rounded-full text-red-700 hover:text-active hover:bg-white left-[100px] items-center justify-center h-10 w-10 cursor-pointer`}
      onClick={onClick}
    >
      <MdKeyboardArrowRight className="rotate-180" size={32} />
    </div>
  );
}

export default Blog;
