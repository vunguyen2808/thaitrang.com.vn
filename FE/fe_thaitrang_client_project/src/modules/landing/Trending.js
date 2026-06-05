/* eslint-disable no-undef */
/* eslint-disable import/no-unresolved */
/* eslint-disable @next/next/no-img-element */
import Image from 'next/image';
import Link from 'next/link';
import React, { useCallback, useState } from 'react';
import { MdAddShoppingCart, MdKeyboardArrowRight } from 'react-icons/md';
import { useDispatch } from 'react-redux';
import Slider from 'react-slick';
import { getListProductsTrending } from 'src/api/global.api';
import { addProduct } from 'src/store/cartSlice';
import { getURLFile } from 'utils/utilsBase';
import {tr} from "date-fns/locale";

const Trending = ({ data, collection, t, lngVI }) => {
  const dispatch = useDispatch();
  const [dataDisplay, setDataDisplay] = useState(data || []);
  const [activeTab, setActiveTab] = useState('all');

  const fetch = useCallback((collectionId) => {
    getListProductsTrending(collectionId).then((res) => {
      if (res?.response) {
        setDataDisplay(res?.response);
      }
    });
  }, []);

  const settings = {
    dots: false,
    infinite: dataDisplay?.length > 4,
    speed: 500,
    slidesToShow: 4,
    slidesToScroll: 1,
    autoplay: false,
    autoplaySpeed: 4000,
    pauseOnHover: true,
    swipeToSlide: true,
    arrows: true,
    nextArrow: <NextArrow />,
    prevArrow: <PrevArrow />,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 4
        }
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 3
        }
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 2
        }
      }
    ]
  };

  const handleTabs = (item) => {
    setActiveTab(item?.id);
    if (item === 'all') {
      fetch(null);
    } else {
      fetch(item?.id);
    }
  };

  const handleAddProduct = (product) => {
    const request = { ...product, quantity: 1 };
    dispatch(addProduct(request));
  };

  return (
    <div className="bg-[#f0efed] w-screen h-auto">
      <div className="container md:py-12 py-8">
        <h2 className="uppercase text-2xl font-semibold text-center text-[#333333]">
          {t('common.trending')}
        </h2>

        <div className="mx-auto flex justify-center gap-4 mt-4 mb-4">
          <button
            onClick={() => handleTabs('all')}
            className={`text-sm uppercase outline-none px-3 pb-2 font-normal transition-all text-[#333333] focus:outline-none border-b-[2px] ${
              activeTab === 'all'
                ? 'text-[#333333] border-[#333333]'
                : 'border-transparent hover:border-[#333333]'
            }`}
          >
            {t('common.all')}
          </button>

          {collection?.map((item, index) => (
            <button
              key={index}
              onClick={() => handleTabs(item)}
              className={`text-sm uppercase outline-none px-3 pb-2 font-normal transition-all text-[#333333] focus:outline-none border-b-[2px] ${
                activeTab === item
                  ? 'text-[#333333] border-[#333333]'
                  : 'border-transparent hover:border-[#333333]'
              }`}
            >
              {lngVI ? item?.nameVI : item?.nameEN}
            </button>
          ))}
        </div>

        <Slider {...settings} className="-mx-1">
          {dataDisplay?.map((product) => {
            const image = product?.files?.find((item) => item.type === 'MAIN').fileDetails?.find((detail) => detail.compressLevel === 'MEDIUM');

            return (
              <div key={product?.id} className="px-2">
                <div className="flex flex-col items-center gap-1">
                  <div className="group relative w-full overflow-hidden rounded-lg bg-transparent">
                    <Link href={`/shop/${product?.id}`} passHref>
                      <div className="group relative block w-full overflow-hidden cursor-pointer aspect-[3/4]">
                        <Image
                          src={getURLFile(image?.viewUrl)}
                          layout="fill"
                          className="object-cover object-center transition-transform duration-500 ease-out xl:group-hover:scale-[1.08] cursor-pointer"
                          loading="lazy"
                          decoding="async"
                          placeholder="empty"
                        />
                      </div>
                    </Link>

                    <div className="absolute bottom-0 left-0 w-full translate-y-full bg-white transition-transform duration-300 ease-out group-hover:translate-y-0">
                      <button
                        /*onClick={() => handleAddProduct(product)}*/
                        className="flex w-full items-center justify-center gap-2 bg-white py-3 text-xs text-active transition-colors duration-200 hover:bg-active hover:text-white"
                      >
                        {/*<MdAddShoppingCart />
                        {t('common.addToCart')}*/}
                        Liên hệ tư vấn
                      </button>
                    </div>
                  </div>

                  <p className="mt-3 cursor-pointer text-center text-xs text-[#999] transition-colors hover:text-[#666]">
                    {lngVI ? product?.category?.nameVI : product?.category?.nameEN}
                  </p>

                  <Link href={`/shop/${product?.id}`} passHref>
                    <p className="line-clamp-2 cursor-pointer text-center text-sm text-[#333] transition-colors hover:text-active">
                      {lngVI ? product?.nameVI : product?.nameEN}
                    </p>
                  </Link>

                  <p className="cursor-pointer text-center text-xs text-[#333] transition-colors hover:text-active">
                    ${product?.price}
                  </p>
                </div>
              </div>
            );
          })}
        </Slider>
      </div>
    </div>
  );
};

function NextArrow(props) {
  const { onClick } = props;
  return (
    <div
      className={`hidden md:flex custom-arrow custom-next text-gray-400 hover:text-active -right-[60px]  items-center justify-center h-10 w-10 cursor-pointer`}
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
      className={`hidden md:flex custom-arrow custom-prev text-gray-400 hover:text-active hover:bg-white -left-[60px] items-center justify-center h-10 w-10 cursor-pointer`}
      onClick={onClick}
    >
      <MdKeyboardArrowRight className="rotate-180" size={32} />
    </div>
  );
}

export default Trending;
