/* eslint-disable @next/next/no-img-element */
/* eslint-disable no-use-before-define */
/* eslint-disable import/no-unresolved */
import { OEmbed } from 'lib/OEmbed';
import LayoutClient from 'modules/layout/LayoutClient';
import { NextSeo } from 'next-seo';
import React from 'react';
import { useTranslation } from 'react-i18next';
import { getURLFile } from 'utils/utilsBase';
import Image from "next/image";

function BlogDetail({ post }) {
  const { i18n } = useTranslation();
  const lngVI = i18n.language === 'vi';

  return (
    <LayoutClient>
      <NextSeo
        openGraph={{
          type: 'article',
          url: `https://thaitrang.com/shop/${post?.id}`,
          title: lngVI ? post?.nameVI : post?.nameEN,
          description: lngVI ? post?.descriptionVI : post?.descriptionEN,
          article: {
            publishedTime: new Date().toISOString(),
            modifiedTime: new Date().toISOString(),
            authors: ['thaitrang'],
          },
          images: [
            {
              url: getURLFile(post?.files?.find((f) => f.type === 'MAIN')?.viewUrl),
              width: 660,
              height: 330,
              alt: post?.nameVI || 'Product image',
            },
          ],
        }}
      />

      <div className="flex flex-col items-center justify-center">
        <div className="bg-[url('/images/page-header-bg.jpg')] py-4 text-center w-full">
          <h1 className="text-[44px] font-normal text-[#333333] py-10">
            {lngVI ? post?.titleVI : post?.titleEN}
          </h1>
        </div>

          <div className="container my-4">
            <div className="relative mx-auto w-[35vw] aspect-[16/9] overflow-hidden rounded-lg">
              {post?.file?.contentType?.startsWith('video/') ?
                <video
                  src={getURLFile(post?.file?.viewUrl)} controls
                  preload="auto" className="w-full h-full object-cover object-center rounded-md"
                />
                :
                <Image
                    src={getURLFile(post?.file?.viewUrl)}
                    alt={lngVI ? post?.titleVI : post?.titleEN}
                    layout="fill"
                    className="object-cover object-center"
                    loading="lazy"
                    decoding="async"
                />
              }
            </div>
          </div>

        <div className="container mb-4">
          {post?.contentVI && lngVI && (
            <OEmbed
              className="w-full mx-auto text-[#777] font-poppins leading-6"
              html={post?.contentVI}
            />
          )}
          {post?.contentEN && !lngVI && (
            <OEmbed
              className="w-full mx-auto text-[#777] font-poppins leading-6"
              html={post?.contentEN}
            />
          )}
        </div>
      </div>
    </LayoutClient>
  );
}
export default BlogDetail;
