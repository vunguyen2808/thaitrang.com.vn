/* eslint-disable @next/next/no-img-element */
/* eslint-disable import/no-unresolved */
import LayoutClient from 'modules/layout/LayoutClient';
import Image from 'next/image';
import Link from 'next/link';
import React, { useCallback, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { getListPost } from 'src/api/global.api';
import { getURLFile } from 'utils/utilsBase';

function Blog({ blog, blogCategory }) {
  const { t, i18n } = useTranslation();
  const lngVI = i18n.language === 'vi';
  const [activeTab, setActiveTab] = useState('all');
  const [data, setData] = useState(blog);

  const fetch = useCallback((categoryId) => {
    getListPost(categoryId).then((res) => {
      if (res?.response) {
        setData(res?.response);
      }
    });
  }, []);

  const handleTabs = (item) => {
    setActiveTab(item?.id);
    if (item === 'all') {
      fetch(null);
    } else {
      fetch(item?.id);
    }
  };

  return (
    <LayoutClient>
      <div className="mx-auto pb-14">
        <div className="bg-[url('/images/page-header-bg.jpg')] py-4 text-center">
          <h1 className="text-[44px] font-normal text-[#333333] py-10">{t('menu.blog')}</h1>
        </div>
        <div className="mx-auto flex justify-center gap-4 mt-8">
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
          {blogCategory?.map((item, index) => (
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
        {data?.length === 0 ? (
          <div className="flex flex-col items-center justify-center gap-4 py-8">
            <p className="w-full text-center">{t('common.noBlog')}</p>
            <Link href="/" passHref>
              <button className="text-[#333333] hover:text-active w-auto text-center p-3 transition-all flex items-center justify-center gap-2 border-1 uppercase border-[#ebebeb] text-sm">
                {t('menu.home')}
              </button>
            </Link>
          </div>
        ) : (
          <div className="container grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 md:pt-14 pt-8 gap-4">
            {data?.map((item, index) => (
              <BlogItem key={index} item={item} t={t} lngVI={lngVI} />
            ))}
          </div>
        )}
      </div>
    </LayoutClient>
  );
}

function BlogItem({ item, t, lngVI }) {
  return (
    <div className="flex flex-col items-center justify-center gap-4">
      <Link href={`/blog/${item.id}`} passHref>
        <div className="relative w-full aspect-[16/9] overflow-hidden cursor-pointer">
          {item?.file?.contentType?.startsWith('video/') ?
              <video
                  src={getURLFile(item?.file?.viewUrl)}
                  preload="auto" className="w-full h-full object-cover object-center rounded-md"
              />
            :
            <Image
              src={getURLFile(item?.file?.viewUrl)}
              layout="fill"
              className="object-cover object-center"
              loading="lazy"
              decoding="async"
            />
          }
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
        <p className="text-[#777] text-xs hover:text-black-2">
          {lngVI ? item.descriptionVI : item.descriptionEN}
        </p>
        <Link href={`/blog/${item.id}`} passHref>
          <p className="text-[#777] uppercase font-normal text-sm hover:text-active cursor-pointer">
            {t('common.readMore')}
          </p>
        </Link>
      </div>
    </div>
  );
}

export default Blog;
