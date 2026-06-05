/* eslint-disable import/no-unresolved */
/* eslint-disable @next/next/no-img-element */
import Image from 'next/image';
import Link from 'next/link';
import React from 'react';
import { MdAddShoppingCart } from 'react-icons/md';
import { useDispatch } from 'react-redux';
import { addProduct } from 'src/store/cartSlice';
import { getURLFile } from 'utils/utilsBase';

const NewArrivals = ({ data, t, lngVI }) => {
  const dispatch = useDispatch();
  const [dataDisplay, setDataDisplay] = React.useState(data?.slice(0, 8));

  const handleAddProduct = (product) => {
    const request = { ...product, quantity: 1 };
    dispatch(addProduct(request));
  };
  return (
    <div className="w-screen h-auto">
      <div className="container md:py-12 py-8">
        <h2 className="uppercase text-2xl font-semibold text-center text-[#333333]">
          {t('common.NewArrivals')}
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
          {dataDisplay?.map((product) => {
            const image = product?.files?.find((item) => item.type === 'MAIN').fileDetails?.find((detail) => detail.compressLevel === 'MEDIUM');

            return (<div key={product?.id} className="flex flex-col gap-2 items-center justify-center">
              <div className="relative w-full bg-transparent rounded-lg flex items-center justify-center overflow-hidden group transition-all  duration-300">
                <Link href={`/shop/${product?.id}`} passHref>
                  <div className="group relative block w-full overflow-hidden cursor-pointer aspect-[3/4]">
                    <Image
                      src={getURLFile(image.viewUrl)}
                      layout="fill"
                      className="object-cover object-center transition-transform duration-300 xl:group-hover:scale-[1.15]"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                </Link>

                <div className="absolute bottom-0 left-0 w-full translate-y-full transition-all bg-white group-hover:translate-y-0">
                  <button
                    /*onClick={() => handleAddProduct(product)}*/
                    className="bg-white text-active text-xs w-full text-center py-3 transition-all flex items-center justify-center gap-2 hover:bg-active hover:text-white"
                  >
                    {/*<MdAddShoppingCart />
                    {t('common.addToCart')}*/}
                    Liên hệ tư vấn
                  </button>
                </div>
              </div>

              <p className="text-[#ccc] hover:text-[#666] font-normal text-center cursor-pointer text-xs mt-4">
                {lngVI ? product?.category?.nameVI : product?.category?.nameEN}
              </p>

              <Link href={`/shop/${product?.id}`} passHref>
                <p className="text-[#333333] hover:text-active font-normal text-center cursor-pointer text-sm">
                  {lngVI ? product?.nameVI : product?.nameEN}
                </p>
              </Link>

              <p className="text-[#333] hover:text-active font-normal text-center cursor-pointer text-xs">
                ${product?.price}
              </p>
            </div>)
          })}
        </div>
        {data?.length > 8 && data?.length !== dataDisplay?.length && (
          <div className="w-full flex justify-center mt-14">
            <button
              onClick={() => setDataDisplay(data)}
              className="text-[#333333] px-7 py-3 uppercase text-sm mt-2 border-b-2 border-[#333333] hover:bg-[#333333] hover:text-white"
            >
              {t('common.showMore')}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default NewArrivals;
