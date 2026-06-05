/* eslint-disable import/no-unresolved */
/* eslint-disable @next/next/no-img-element */
// import Link from 'next/link'
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/router';
import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { IoIosArrowRoundForward } from 'react-icons/io';
import { MdKeyboardArrowDown, MdOutlineClose, MdOutlineShoppingCart } from 'react-icons/md';
import { useDispatch, useSelector } from 'react-redux';
import { removeProduct } from 'src/store/cartSlice';
import { getURLFile } from 'utils/utilsBase';

function Header({ dataMenu, setLanguage }) {
  const dispatch = useDispatch();
  const router = useRouter();
  const carts = useSelector((state) => state?.cartState?.carts);
  const { t, i18n } = useTranslation();
  const lngVI = i18n.language === 'vi';
  const [showHeader, setShowHeader] = useState(true);

  useEffect(() => {
    let lastScrollY = window.scrollY;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      if (currentScrollY < 100) {
        setShowHeader(true);
      } else if (currentScrollY > lastScrollY) {
        setShowHeader(false);
      } else {
        setShowHeader(true);
      }
      lastScrollY = currentScrollY;
    };

    window.addEventListener('scroll', handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  /*const [stickyDown, setStickyDown] = useState(true);
  const [pageoffset, setPageoffset] = useState(0);

  useEffect(() => {
    let prevScrolls = window.pageYOffset;

    const handleScroll = () => {
      let currentScrolls = window.pageYOffset;
      if (currentScrolls < 200) {
        setStickyDown(true);
      } else {
        setStickyDown(false);
      }

      prevScrolls = currentScrolls;
      setPageoffset(prevScrolls);
    };

    window.addEventListener('scroll', handleScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [pageoffset]);*/

  const total = carts?.reduce((acc, product) => acc + product?.price * product?.quantity, 0);

  const handleRemoveCart = (id) => {
    dispatch(removeProduct(id));
  };

  return (
    <div className="relative w-screen">
      <div className={`fixed top-0 left-0 z-50 hidden lg:block w-screen h-[84px] bg-white shadow-xl transition-transform duration-300 ease-out ${showHeader ? 'translate-y-0' : '-translate-y-full'}`}>
        <div className="container flex items-center justify-between h-full">
          <div className="flex items-center gap-8 justify-start h-full">
            <div className="hidden lg:block">
              <Link href="/" passHref>
                <Image
                  src="/logo.png"
                  alt="logo"
                  className="w-14 h-14 object-cover object-center cursor-pointer"
                  height={56}
                  width={56}
                />
              </Link>
            </div>

            <div className="lg:hidden block">
              <Link href="/" passHref>
                <Image
                  src="/logo-ngang.png"
                  alt="logo"
                  className="w-auto h-16 object-cover object-center  cursor-pointer"
                  height={64}
                  width={160}
                />
              </Link>
            </div>

            {dataMenu?.map((item, index) => (
              <Link key={index} href={item.link} passHref>
                <p
                  className={`font-medium text-sm uppercase cursor-pointer ${
                    router.pathname === item.link ? 'text-active' : 'text-black'
                  }`}
                >
                  {item.text}
                </p>
              </Link>
            ))}
          </div>
          <div className="flex items-center justify-end gap-3 w-auto lg:w-1/3 lg:bg-transparent p-2 rounded-full h-full">
            {/*<div className="hidden lg:flex items-center gap-2 p-2 rounded-full group relative transition-all duration-300">
              <div
                // onClick={handleOpenDropdownChangeLanguage}
                className="flex items-center justify-between cursor-pointer"
              >
                <p className="text-[#333333] text-sm">{lngVI ? 'Tiếng Việt' : 'English'}</p>
                <MdKeyboardArrowDown
                  size={20}
                  className={`transition-transform duration-300 group-hover:rotate-180`}
                />
              </div>
              <div className="absolute top-9 right-4 w-[120px] h-auto bg-white z-9999 border-gray-200 border-1 transition-all duration-300 hidden group-hover:block">
                <div className="hidden lg:flex flex-col items-start gap-4 p-2 rounded-full">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="language"
                      value="vi"
                      checked={lngVI}
                      onChange={() => setLanguage('vi')}
                      className="accent-active "
                    />
                    <span className="text-[#333333] text-sm">Tiếng Việt</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="language"
                      value="en"
                      checked={!lngVI}
                      onChange={() => setLanguage('en')}
                      className="accent-active"
                    />
                    <span className="text-[#333333] text-sm">English</span>
                  </label>
                </div>
              </div>
            </div>*/}

            {/*<div className="flex items-center gap-2 p-2 rounded-full group cursor-pointer relative h-full">
              <Link href="/cart" passHref>
                <div className="relative">
                  <MdOutlineShoppingCart className="lg:text-xl text-3xl text-black group-hover:text-active" />
                  <span className="absolute -top-2 -right-2 bg-active text-white text-xs w-4 h-4 flex items-center justify-center rounded-full">
                    {carts?.length}
                  </span>
                </div>
              </Link>
              <p className="text-black hidden lg:block group-hover:text-active">${total}</p>

              <div className="hidden lg:block">
                <div className="w-[300px] h-auto bg-white absolute top-14 right-0 z-9999 hidden group-hover:block p-4 shadow-xl">
                  <ul>
                    {carts?.map((product) => (
                      <li
                        key={product?.id}
                        className="relative flex items-center justify-between mb-4 gap-4 w-full border-b-1 border-[#f1f1f1] pb-2"
                      >
                        <div className="flex flex-col items-start justify-between w-auto h-full">
                          <h3 className="text-sm text-[#666] hover:text-active">
                            {lngVI ? product?.nameVI : product?.nameEN}
                          </h3>
                          <p className="w-auto text-[#999999] text-xs mt-1">
                            {product?.quantity} x ${product?.price}
                          </p>
                        </div>
                        <div className="flex items-center justify-between gap-2">
                          <Image
                            src={getURLFile(
                              product?.files?.find((item) => item.type === 'MAIN')?.viewUrl,
                            )}
                            alt={product?.name}
                            height={60}
                            width={60}
                            className="w-15 h-15 object-cover object-center"
                          />
                          <button
                            onClick={() => handleRemoveCart(product?.id)}
                            className="px-2 py-2 text-black-2 hover:text-active"
                          >
                            <MdOutlineClose />
                          </button>
                        </div>
                      </li>
                    ))}
                    <li className="flex items-center justify-between my-4 gap-4 w-full">
                      <span className="text-[#666] text-sm uppercase">{t('common.total')}:</span>
                      <span className="text-[#666] text-sm">${total}</span>
                    </li>
                    <li className="flex items-center justify-between mt-8 mb-4 gap-4 w-full">
                      <Link href="/cart" passHref>
                        <button className="bg-active text-white text-sm w-full text-center py-2 transition-all flex items-center justify-center gap-2 hover:bg-[#000] hover:text-white border-1 border-active">
                          {t('common.viewCart')}
                        </button>
                      </Link>
                      <Link href="/checkout" passHref>
                        <button className="bg-white text-active text-sm w-full text-center py-2 transition-all flex items-center justify-center gap-2 hover:bg-active hover:text-white border-1 border-active">
                          {t('common.checkout')}
                          <IoIosArrowRoundForward size={20} />
                        </button>
                      </Link>
                    </li>
                  </ul>
                </div>
              </div>
            </div>*/}
          </div>
        </div>
      </div>
    </div>
  );
}
export default Header;
