/* eslint-disable import/no-unresolved */
/* eslint-disable @next/next/no-img-element */
import InputForm from 'modules/component/InputForm';
import TextaraForm from 'modules/component/TextaraForm';
import LayoutClient from 'modules/layout/LayoutClient';
import { useRouter } from 'next/router';
import React, { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux';
import { createPurchase } from 'src/api/global.api';
import { removeAllCart } from 'src/store/cartSlice';

const Checkout = () => {
  const dispatch = useDispatch();
  const router = useRouter();
  const carts = useSelector((state) => state?.cartState?.carts);
  const { t, i18n } = useTranslation();
  const lngVI = i18n.language === 'vi';
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState();
  const [errors, setErrors] = useState({});

  const { reset, register } = useForm();

  useEffect(() => {
    reset(formData);
  }, [formData]);

  const clearForm = () => {
    reset({
      customerName: '',
      customerEmail: '',
      customerPhone: '',
      customerAddress: '',
      note: '',
    });
    setFormData({});
  };

  const handleCheckout = () => {
    if (isLoading) return;
    if (!formData?.customerName || formData?.customerName?.trim() === '') {
      return setErrors({ customerName: t('common.requireInput') });
    }

    if (!formData?.customerPhone || formData?.customerPhone?.trim() === '') {
      return setErrors({
        customerPhone: t('common.requireInput'),
      });
    }

    if (!formData?.customerAddress || formData?.customerAddress?.trim() === '') {
      return setErrors({
        customerAddress: t('common.requireInput'),
      });
    }
    setIsLoading(true);

    const request = {
      customerName: formData?.customerName,
      customerEmail: formData?.customerEmail,
      customerPhone: formData?.customerPhone,
      customerAddress: formData?.customerAddress,
      products: carts.map((product) => ({
        productId: product?.id,
        quantity: product?.quantity,
      })),
    };

    createPurchase(request)
      .then((res) => {
        if (res?.response) {
          dispatch(removeAllCart());
          clearForm();
          setTimeout(() => {
            router.push('/cart');
          }, 1000);
        }
      })
      .finally(() => {
        setIsLoading(false);
      });
  };

  const total = carts?.reduce((acc, product) => acc + product?.price * product?.quantity, 0);

  return (
    <LayoutClient>
      <div className="mx-auto">
        <div className="bg-[url('/images/page-header-bg.jpg')] py-4 text-center">
          <h1 className="text-[44px] font-normal text-[#333333] py-10">{t('menu.checkout')}</h1>
        </div>
        <div className="flex flex-col lg:flex-row gap-4 container md:pt-14 pt-8">
          <div className="lg:w-3/4 w-full">
            <p className="text-[#333333] font-medium text-lg mb-4">{t('common.billingDetails')}</p>
            <form className="w-full">
              <div className="mb-5 flex flex-col items-start md:flex-row w-full">
                <InputForm
                  label={`${t('common.nameCustomer')}*`}
                  name="customerName"
                  type="text"
                  register={register}
                  formData={formData}
                  setFormData={setFormData}
                  error={errors?.customerName}
                  required={true}
                />
              </div>

              <div className="mb-5 flex flex-col items-start md:flex-row w-full">
                <InputForm
                  label={`${t('common.customerEmail')}`}
                  name="customerEmail"
                  type="text"
                  register={register}
                  formData={formData}
                  setFormData={setFormData}
                  error={errors.customerEmail}
                  required={false}
                />
              </div>

              <div className="mb-5 flex flex-col items-start md:flex-row w-full">
                <InputForm
                  label={`${t('common.customerPhone')}*`}
                  name="customerPhone"
                  type="text"
                  register={register}
                  formData={formData}
                  setFormData={setFormData}
                  error={errors?.customerPhone}
                  required={true}
                />
              </div>

              <div className="mb-5 flex flex-col items-start md:flex-row w-full">
                <TextaraForm
                  label={`${t('common.customerAddress')}*`}
                  name="customerAddress"
                  type="text"
                  row={2}
                  register={register}
                  formData={formData}
                  setFormData={setFormData}
                  error={errors?.customerAddress}
                  required={true}
                />
              </div>

              <div className="mb-5 flex flex-col items-start md:flex-row w-full">
                <TextaraForm
                  label={`${t('common.note')}`}
                  name="note"
                  type="text"
                  row={2}
                  register={register}
                  formData={formData}
                  setFormData={setFormData}
                  error={errors.note}
                  required={true}
                />
              </div>
            </form>
          </div>
          <div className="lg:w-1/3 w-full">
            <div className="border-1 border-[#d7d7d7] border-dashed p-4 rounded bg-[#f9f9f9]">
              <h2 className="text-lg font-normal mb-4">{t('common.yourOrder')}</h2>
              <div className="w-full flex justify-between items-center text-[#333333] py-4 border-t-1 border-[#dadada]">
                <p className="">{t('common.product')}</p>
                <p className="">{t('common.total')}</p>
              </div>
              {carts?.map((product, index) => (
                <div
                  key={index}
                  className="w-full flex justify-between items-center text-[#666666] font-light py-4 border-t-1 border-[#dadada] text-sm"
                >
                  <p className="hover:text-active">{lngVI ? product?.nameVI : product?.nameEN}</p>
                  <p className="">{product?.price * product?.quantity}</p>
                </div>
              ))}

              <div className="w-full flex justify-between items-center text-active py-4 border-y-1 border-[#dadada]">
                <p className="">{t('common.total')}:</p>
                <p className="">${total}</p>
              </div>

              <button
                onClick={handleCheckout}
                className="bg-white text-active text-sm w-full text-center py-3 transition-all flex items-center justify-center gap-2 hover:bg-active hover:text-white border-1 border-active uppercase mt-4 group"
              >
                {isLoading ? (
                  t('common.loading')
                ) : (
                  <>
                    {' '}
                    <span className="group-hover:hidden block transition-all">
                      {t('common.placeOrder')}
                    </span>
                    <span className="group-hover:block hidden transition-all">
                      {t('common.proceedToCheckout')}
                    </span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </LayoutClient>
  );
};

export default Checkout;
