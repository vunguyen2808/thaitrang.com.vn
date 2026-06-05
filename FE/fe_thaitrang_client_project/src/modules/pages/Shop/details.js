/* eslint-disable import/no-unresolved */
/* eslint-disable no-use-before-define */
/* eslint-disable @next/next/no-img-element */
import 'react-photo-view/dist/react-photo-view.css';

import { OEmbed } from 'lib/OEmbed';
import LayoutClient from 'modules/layout/LayoutClient';
import Image from 'next/image';
import Link from 'next/link';
import { NextSeo } from 'next-seo';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { MdAddShoppingCart, MdKeyboardArrowRight } from 'react-icons/md';
import { PhotoProvider, PhotoView } from 'react-photo-view';
import { useDispatch } from 'react-redux';
import Slider from 'react-slick';
import { addProduct } from 'src/store/cartSlice';
import { getURLFile } from 'utils/utilsBase';

function ProductDetail({ product, relatedProducts }) {
  const dispatch = useDispatch();
  const { t, i18n } = useTranslation();
  const lngVI = i18n.language === 'vi';
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(
    getURLFile(product?.files?.find((i) => i.type === 'MAIN').fileDetails?.find((detail) => detail.compressLevel === 'SOFT').viewUrl),
  );

  const handleIncrease = () => setQuantity(quantity + 1);
  const handleDecrease = () => quantity > 1 && setQuantity(quantity - 1);

  const handleAddProduct = (product, quantity) => {
    const request = { ...product, quantity };
    dispatch(addProduct(request));
  };

  const settings = {
    dots: false,
    infinite: true,
    speed: 2000,
    slidesToShow: relatedProducts?.length > 4 ? 4 : relatedProducts?.length,
    slidesToScroll: 1,
    arrows: true,
    nextArrow: <NextArrow />,
    prevArrow: <PrevArrow />,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: relatedProducts?.length > 4 ? 4 : relatedProducts?.length,
        },
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: relatedProducts?.length > 3 ? 3 : relatedProducts?.length,
        },
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: relatedProducts?.length > 1 ? 1 : relatedProducts?.length,
        },
      },
    ],
  };

  return (
    <LayoutClient>
      <NextSeo
        openGraph={{
          type: 'article',
          url: `https://thaitrang.com/shop/${product?.id}`,
          title: lngVI ? product?.nameVI : product?.nameEN,
          description: lngVI ? product?.descriptionVI : product?.descriptionEN,
          article: {
            publishedTime: new Date().toISOString(),
            modifiedTime: new Date().toISOString(),
            authors: ['thaitrang'],
          },
          images: [
            {
              url: getURLFile(product?.files?.find((f) => f.type === 'MAIN')?.viewUrl),
              width: 660,
              height: 330,
              alt: product?.nameVI || 'Product image',
            },
          ],
        }}
      />

      <div className="container md:py-10 py-5 px-2 md:px-0">
        <div className="rounded-lg">
          {product ? (
            <ProductsItem
              t={t}
              lngVI={lngVI}
              data={product}
              selectedImage={selectedImage}
              setSelectedImage={setSelectedImage}
              quantity={quantity}
              handleIncrease={handleIncrease}
              handleDecrease={handleDecrease}
              onClick={() => handleAddProduct(product, quantity)}
            />
          ) : (
            <p className="text-black font-bold text-xl text-center">{t('common.noProduct')}!</p>
          )}
        </div>

        {/*{relatedProducts?.length > 0 && (
          <div className="mt-10">
            <Slider {...settings}>
              {relatedProducts?.map((item) => (
                <ProductGrid
                  key={item.id}
                  item={item}
                  t={t}
                  lngVI={lngVI}
                  onClick={() => handleAddProduct(item, 1)}
                />
              ))}
            </Slider>
          </div>
        )}*/}
      </div>
    </LayoutClient>
  );
}

function ProductsItem({t, lngVI, data, setSelectedImage, selectedImage, quantity, handleIncrease, handleDecrease, onClick}) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 rounded-lg cursor-pointer">
      <div className="w-full flex md:flex-row flex-col gap-2 md:gap-4 mb-4">
        {/* thumbnails (desktop) */}
        <div className="md:flex flex-col gap-2 md:gap-4 hidden">
          {data?.files?.map((img, idx) => {
            const image = img.fileDetails?.find((detail) => detail.compressLevel === 'SOFT');
            const src = getURLFile(image.viewUrl);

            return (
              <div
                key={idx}
                className={`relative w-20 h-full rounded-lg border-2 ${selectedImage === src ? 'border-yellow-500' : 'border-transparent'} cursor-pointer hover:opacity-80`}
                onClick={() => setSelectedImage(src)}
              >
                <Image
                  src={getURLFile(img.fileDetails?.find((detail) => detail.compressLevel === 'HARD').viewUrl)}
                  layout="fill"
                  className="object-cover object-center rounded"
                  loading="lazy"
                  decoding="async"
                  placeholder="empty"
                />
              </div>
            );
          })}
        </div>

        {/* main image */}
        <PhotoProvider>
          <PhotoView src={selectedImage}>
            <div className="relative w-full h-auto">
              <Image
                src={selectedImage}
                width={480}
                height={720}
                className="object-cover object-center rounded"
                sizes="(min-width:768px) 50vw, 100vw"
                priority
                unoptimized={false}
              />
            </div>
          </PhotoView>
        </PhotoProvider>

        {/* thumbnails (mobile) */}
        <div className="flex items-center gap-2 h-20 md:gap-4 md:hidden">
          {data?.files?.map((img, idx) => {
            const image = img.fileDetails?.find((detail) => detail.compressLevel === 'SOFT');
            const src = getURLFile(image.viewUrl);

            return (
              <div
                key={idx}
                className={`relative h-full w-full rounded-lg border-2 ${selectedImage === src ? 'border-yellow-500' : 'border-transparent'} cursor-pointer hover:opacity-80`}
                onClick={() => setSelectedImage(src)}
              >
                <Image
                  src={getURLFile(img.fileDetails?.find((detail) => detail.compressLevel === 'HARD').viewUrl)}
                  layout="fill"
                  className="object-cover object-center rounded"
                  loading="lazy"
                  decoding="async"
                  placeholder="empty"
                />
              </div>
            );
          })}
        </div>
      </div>

      {/* product info */}
      <div className="w-full h-full flex flex-col gap-4 justify-between">
        <div className="flex flex-col items-start gap-2">
          <p className="text-left text-[#333] text-3xl">{lngVI ? data?.nameVI : data?.nameEN}</p>

          <p className="font-normal text-active mt-4 text-2xl">${data?.price?.toLocaleString()}</p>

          <p className="text-left text-[#777] capitalize text-sm">
            {t('common.categories')}: {lngVI ? data?.category?.nameVI : data?.category?.nameEN}
          </p>

          <p className="text-left text-[#777] capitalize text-sm">
            {t('common.collection')}: {lngVI ? data?.collection?.nameVI : data?.collection?.nameEN}
          </p>
        </div>

        {/*<div className="flex gap-4 items-center">
          <span className="text-[#666]">{t('common.quantity')}: </span>
          <div className="flex items-center border border-gray-300 rounded w-28">
            <button
              onClick={handleDecrease}
              className="flex-1 text-center px-2 py-2 hover:bg-gray-300"
            >
              -
            </button>
            <span className="flex-1 text-center px-3">{quantity}</span>
            <button
              onClick={handleIncrease}
              className="flex-1 text-center px-2 py-2 hover:bg-gray-300"
            >
              +
            </button>
          </div>
        </div>*/}

        {/*<button
          onClick={onClick}
          className="bg-white text-active text-base w-full text-center py-3 transition-all flex items-center justify-center gap-2 hover:bg-active hover:text-white border border-active uppercase"
        >
          <MdAddShoppingCart size={20} />
          {t('common.addToCart')}
        </button>*/}
      </div>

      <div>
        {data?.introduceVI || (data?.introduceEN && (
          <p className="w-full mx-auto text-[#777] leading-6">{lngVI ? data?.introduceVI : data?.introduceEN}</p>
        ))}

        {(data?.descriptionVI || data?.descriptionEN) && (
          <OEmbed className="pt-4 w-full mx-auto text-[#777] leading-6" html={lngVI ? data?.descriptionVI : data?.descriptionEN}/>
        )}
      </div>
    </div>
  );
}

function ProductGrid({ t, item, lngVI, onClick }) {
  return (
    <div className="[display:flex!important] items-center justify-start flex-col">
      <div className="relative group w-fit h-auto overflow-hidden">
        <Link href={`/shop/${item.id}`} passHref>
          <Image
            src={getURLFile(item?.files?.find((f) => f.type === 'MAIN').fileDetails?.find((detail) => detail.compressLevel === 'HARD').viewUrl)}
            width={192}
            height={288}
            className="object-cover object-center rounded"
            loading="lazy"
            decoding="async"
            placeholder="empty"
          />
        </Link>

        <div className="absolute top-2 left-2 flex justify-between gap-1">
          {item.trending && (
            <p className="bg-[#7dd2ea] text-white px-2 py-1 text-xs">{t('common.trending')}</p>
          )}
          {item.newArrival && (
            <p className="bg-[#a6c76c] text-white px-2 py-1 text-xs">{t('common.new')}</p>
          )}
        </div>

        {/*<div className="absolute bottom-0 left-0 w-full translate-y-full transition-all bg-white group-hover:translate-y-0">
          <button
            onClick={onClick}
            className="bg-white text-active text-xs w-full text-center py-3 transition-all flex items-center justify-center gap-2 hover:bg-active hover:text-white"
          >
            <MdAddShoppingCart />
            {t('common.addToCart')}
          </button>
        </div>*/}
      </div>

      <div className="flex flex-col items-center justify-center p-4">
        <p className="text-[#777] text-xs cursor-pointer">
          {lngVI ? item?.collection?.nameVI : item?.collection?.nameEN}
        </p>
        <Link href={`/shop/${item.id}`} passHref>
          <h3 className="text-[#333] text-base hover:text-active transition-all cursor-pointer">
            {lngVI ? item?.nameVI : item.nameEN}
          </h3>
        </Link>
        <p className="text-active text-base">${item.price}</p>
      </div>
    </div>
  );
}

function NextArrow({ onClick }) {
  return (
    <div
      className="hidden md:flex text-gray-400 hover:text-active -right-[60px] items-center justify-center h-10 w-10 cursor-pointer"
      onClick={onClick}
    >
      <MdKeyboardArrowRight size={32} />
    </div>
  );
}

function PrevArrow({ onClick }) {
  return (
    <div
      className="hidden md:flex text-gray-400 hover:text-active -left-[60px] items-center justify-center h-10 w-10 cursor-pointer"
      onClick={onClick}
    >
      <MdKeyboardArrowRight className="rotate-180" size={32} />
    </div>
  );
}

export default ProductDetail;
