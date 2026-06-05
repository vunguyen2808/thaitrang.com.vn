/* eslint-disable no-console */
/* eslint-disable import/no-unresolved */
/* eslint-disable @next/next/no-img-element */
import LayoutClient from 'modules/layout/LayoutClient';
import dynamic from 'next/dynamic';
import { ArticleJsonLd, NextSeo } from 'next-seo';
import { useTranslation } from 'react-i18next';

import Blog from './Blog';
import Collection from './Collection';
import NewArrivals from './NewArrivals';
import Trending from './Trending';

const title = 'Thái Trang – Thời trang & Phong cách';
const description = 'Thái Trang: cập nhật xu hướng, bộ sưu tập mới, ưu đãi và cảm hứng phối đồ mỗi ngày.';
const canonical = 'https://www.thaitrang.com.vn/';
const ogImage = 'https://www.thaitrang.com.vn/logo.png';
const publishedAt = new Date('2025-10-01T08:00:00+07:00').toISOString();
const modifiedAt = new Date().toISOString();

const Banner = dynamic(() => import('modules/landing/Banner'), {
  ssr: false,
  loading: () => <div className="h-[360px] md:h-[600px] animate-pulse bg-gray-200/70" />,
});

function Landing({ banner, collections, trending, newArrivals, blog }) {
  const { t, i18n } = useTranslation();

  const isLngVi = i18n.language === 'vi';

  //console.log('Banner: ', banner);
  //console.log('Collections: ', collections);
  //console.log('Trending: ', trending);
  //console.log('New Arrivals: ', newArrivals);
  //console.log('Blog: ', blog);

  return (
    <>
      <NextSeo
        title={title}
        description={description}
        canonical={canonical}
        openGraph={{
          type: 'article', // nếu là trang thường -> 'website'
          url: canonical,
          title,
          description,
          site_name: 'Thái Trang',
          locale: 'vi_VN',
          images: [
            {
              url: ogImage,
              width: 1200,
              height: 630,
              alt: 'Thái Trang – Thời trang & Phong cách',
              type: 'image/jpeg',
            },
            {
              url: 'https://www.thaitrang.com.vn/logo.png',
              width: 660,
              height: 330,
              alt: 'Thái Trang – Ảnh chia sẻ',
              type: 'image/jpeg',
            },
          ],
          article: {
            publishedTime: publishedAt,
            modifiedTime: modifiedAt,
            authors: ['https://www.thaitrang.com.vn/tac-gia/vunguyen'],
            tags: ['thoi trang', 'bo suu tap', 'phong cach'],
          },
        }}
        twitter={{
          cardType: 'summary_large_image',
          site: '@thaitrang',
          handle: '@thaitrang',
        }}
        robotsProps={{
          maxSnippet: -1,
          maxImagePreview: 'large',
          maxVideoPreview: -1,
        }}
      />
      <ArticleJsonLd
        type="Article"
        url={canonical}
        title={title}
        images={[ogImage]}
        datePublished={publishedAt}
        dateModified={modifiedAt}
        authorName={[{ name: 'vunguyen', url: 'https://www.thaitrang.com.vn/tac-gia/vunguyen' }]}
        publisherName="Thái Trang"
        publisherLogo="https://www.thaitrang.com.vn/logo.png"
        description={description}
        isAccessibleForFree
        inLanguage="vi-VN"
      />
      <LayoutClient>
        <Banner data={banner} t={t} lngVI={isLngVi} />
        <Collection data={collections} t={t} lngVI={isLngVi} />
        <Trending data={trending} collection={collections} t={t} lngVI={isLngVi} />
        {newArrivals?.length > 0 && (
          <NewArrivals data={newArrivals} t={t} lngVI={isLngVi} />
        )}

        {blog?.length > 0 && (
          <Blog data={blog} t={t} lngVI={isLngVi} />
        )}
      </LayoutClient>
    </>
  );
}

export default Landing;
