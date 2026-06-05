/* eslint-disable import/no-unresolved */
/* eslint-disable @next/next/no-img-element */
import LayoutClient from 'modules/layout/LayoutClient';
import Image from 'next/image';
import Link from 'next/link';
import React from 'react';
import { useTranslation } from 'react-i18next';
import { MdOutlineClose } from 'react-icons/md';
import { TfiReload } from 'react-icons/tfi';
import { useDispatch, useSelector } from 'react-redux';
import { removeProduct, updateQuantity } from 'src/store/cartSlice';
import { getURLFile } from 'utils/utilsBase';

const Cart = () => {
  const dispatch = useDispatch();
  const carts = useSelector((state) => state?.cartState?.carts);
  const { t, i18n } = useTranslation();
  const lngVI = i18n.language === 'vi';

  const handleIncrease = (id, quantity) => {
    dispatch(updateQuantity({ productId: id, quantity: quantity + 1 }));
  };

  const handleDecrease = (id, quantity) => {
    if (quantity > 1) {
      dispatch(updateQuantity({ productId: id, quantity: quantity - 1 }));
    }
  };

  const handleRemoveItemCart = (id) => {
    dispatch(removeProduct(id));
  };

  const total = carts?.reduce((acc, product) => acc + product?.price * product?.quantity, 0);

  return (
    <LayoutClient>
      <div className="mx-auto">
        <div className="bg-[url('/images/page-header-bg.jpg')] py-4 text-center">
          <h1 className="text-[44px] font-normal text-[#333333] py-10">{t('menu.cart')}</h1>
        </div>
        {carts.length === 0 ? (
          <div className="flex flex-col items-center justify-center gap-4 py-8">
            <p className="w-full text-center">{t('common.noCart')}</p>
            <Link href="/shop" passHref>
              <button className="text-[#333333] hover:text-active w-auto text-center p-3 transition-all flex items-center justify-center gap-2 border-1 uppercase border-[#ebebeb] text-sm">
                {t('common.continueShopping')} <TfiReload />
              </button>
            </Link>
          </div>
        ) : (
          <div className="flex flex-col lg:flex-row container md:pt-14 pt-8">
            <div className="lg:w-3/4 w-full p-2">
              <ul className="hidden lg:block">
                <li className="flex items-center justify-center mb-4 gap-4">
                  <p className="w-1/2">{t('common.product')}</p>
                  <div className="flex items-center justify-between flex-1 gap-4">
                    <p className="w-1/3">{t('common.price')}</p>
                    <p className="w-1/3">{t('common.quantity')}</p>
                    <p className="w-1/3">{t('common.total')}</p>
                  </div>
                </li>
              </ul>
              <ul>
                {carts?.map((product) => {
                  const image = product?.files?.find((item) => item.type === 'MAIN').fileDetails?.find((detail) => detail.compressLevel === 'MEDIUM');

                  return (
                    <li
                      key={product?.id}
                      className="relative flex flex-col lg:flex-row items-center justify-center mb-4 gap-4 w-full py-4 border-1 lg:border-0 border-[#e5e7eb]"
                    >
                      <div className="flex items-center justify-start w-auto lg:w-1/2">
                        <Image
                          src={getURLFile(image.viewUrl)}
                          width={80}
                          height={80}
                          alt={product?.name}
                          className="w-20 h-20 object-cover mr-4"
                        />
                        <h3 className="text-base text-[#333333] hover:text-active">
                          {lngVI ? product?.nameVI : product?.nameEN}
                        </h3>
                      </div>

                      <div className="flex flex-col lg:flex-row items-center justify-between flex-1 gap-4">
                        <p className="w-auto lg:w-1/3">${product?.price}</p>

                        <div className="flex items-center border border-[#dadada] rounded  w-full lg:w-1/3 text-[#777]">
                          <button
                            className={`flex-1 text-center px-2 py-1 hover:bg-gray-300 ${
                                product?.quantity === 1 ? 'cursor-not-allowed' : ''
                            }`}
                            onClick={() => handleDecrease(product?.id, product?.quantity)}
                          >
                            -
                          </button>
                          <span className="flex-1 text-center px-3">{product?.quantity}</span>
                          <button
                            className="flex-1 text-center px-2 py-2 hover:bg-gray-300"
                            onClick={() => handleIncrease(product?.id, product?.quantity)}
                          >
                            +
                          </button>
                        </div>
                        <p className="w-auto lg:w-1/3 text-active">
                          ${product?.price * product?.quantity}
                        </p>
                      </div>
                      <button
                        className="absolute lg:top-1/2 top-[10%] -translate-y-1/2 right-2 flex-1 text-center px-2 py-2 text-black-2 hover:text-active"
                        onClick={() => handleRemoveItemCart(product?.id)}
                      >
                        <MdOutlineClose />
                      </button>
                    </li>)
                })}
              </ul>
            </div>
            <div className="lg:w-1/4 w-full p-2">
              <div className="border-1 border-[#d7d7d7] border-dashed p-4 rounded bg-[#f9f9f9]">
                <h2 className="text-lg font-normal mb-4">{t('common.cartTotal')}</h2>
                <div className="w-full flex justify-between items-center text-active py-4 border-y-1 border-[#dadada]">
                  <p className="">{t('common.total')}:</p>
                  <p className="">${total}</p>
                </div>
                <Link href="/checkout" passHref>
                  <button className="bg-white text-active text-sm w-full text-center py-3 transition-all flex items-center justify-center gap-2 hover:bg-active hover:text-white border-1 border-active uppercase mt-4">
                    {t('common.procesdToCheckout')}
                  </button>
                </Link>
              </div>
              <Link href="/shop" passHref>
                <button className="text-[#333333] hover:text-active w-full text-center py-3 transition-all flex items-center justify-center gap-2 border-1 uppercase mt-4 border-[#ebebeb] text-sm">
                  {t('common.continueShopping')} <TfiReload />
                </button>
              </Link>
            </div>
          </div>
        )}
      </div>
    </LayoutClient>
  );
};

export default Cart;
