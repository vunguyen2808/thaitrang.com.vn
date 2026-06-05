/* eslint-disable import/no-unresolved */
/* eslint-disable @next/next/no-img-element */
import Image from 'next/image';
import Link from 'next/link';
import React from 'react';
import {getURLFile} from 'utils/utilsBase';

const Collection = ({ t, lngVI, data }) => {
  return (
    <div className="container grid grid-cols-1 md:grid-cols-2 mx-auto gap-6 py-6">
      {data?.map((item, index) => (
        <div key={index}>
          <div className="w-full h-auto relative overflow-hidden rounded-lg">
            <Image
              src={getURLFile(item?.file?.viewUrl)}
              width={640}
              height={960}
              sizes="(min-width:1024px) 33vw, 100vw"
              className="w-full h-auto object-cover object-center"
              loading="lazy"
              decoding="async"
              placeholder="empty"
            />

            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center flex items-center flex-col gap-y-3">
              {/*<p className="text-sm font-bold uppercase">{t('common.collection')}</p>
              <p className="text-2xl font-semibold uppercase">
                {lngVI ? item.nameVI : item?.nameEN}
              </p>*/}
              <Link href={`/shop?collectionId=${item?.id}`} passHref>
                <button className="text-white text-base font-bold px-7 py-3 uppercase mt-2 rounded-lg backdrop-blur-sm hover:backdrop-blur-lg">
                  {t('common.shopNow')}
                </button>
              </Link>
            </div>

            <div className="absolute bottom-0 text-center w-full text-amber-100 backdrop-blur-lg py-2">
              <p className="text-sm font-bold uppercase">{t('common.collection')}</p>
              <p className="text-2xl font-semibold uppercase">
                {lngVI ? item.nameVI : item?.nameEN}
              </p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Collection;
