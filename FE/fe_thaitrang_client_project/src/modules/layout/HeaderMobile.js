/* eslint-disable @next/next/no-img-element */
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/router';
import React, { useState } from 'react';
import { AiOutlineClose } from 'react-icons/ai';
import { FaFacebookF, FaInstagram, FaTwitter, FaYoutube } from 'react-icons/fa';
import { MdOutlineMenu, MdOutlineShoppingCart } from 'react-icons/md';
import { VscSearch } from 'react-icons/vsc';
import { useSelector } from 'react-redux';

function HeaderMobile({ dataMenu, setLanguage }) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const carts = useSelector((state) => state?.cartState?.carts);

  return (
    <div className="block lg:hidden relative top-0 left-0 w-screen z-[100]">
      <div className="bg-white h-[52px] flex items-center justify-between px-2 md:px-8">
        <span onClick={() => setOpen(true)} className="flex items-center gap-x-2">
          <MdOutlineMenu color="black" size={32} />
        </span>

        {/*<Link href="/cart" passHref>
          <div className="relative">
            <MdOutlineShoppingCart className="lg:text-xl text-3xl text-black group-hover:text-active" />
            <span className="absolute -top-1 -right-2 bg-active text-white text-xs w-4 h-4 flex items-center justify-center rounded-full mr-2">
              {carts?.length}
            </span>
          </div>
        </Link>*/}
      </div>

      <div
        className={`fixed top-0 left-0 right-0 bottom-0 w-2/3 h-screen bg-[#333] md:w-1/3 z-[200] transition-all duration-300 py-14 ${
          open ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <span onClick={() => setOpen(false)} className="absolute top-4 right-4">
          <AiOutlineClose color="white" size={18} />
        </span>

        {/*<div className="flex justify-start w-full ease-in-out duration-200 mb-8 px-4">
          <div className="flex items-center w-full">
            <input
              type="text"
              placeholder="Tìm kiếm"
              className="px-4 text-xs text-[#fff] border-[#ffffff1a] border-[1px] py-[9px] outline-none bg-transparent w-full focus:border-active"
            />

            <div className="h-9 w-9 min-w-[36px] bg-active text-white flex items-center justify-center">
              <VscSearch className="text-xs" />
            </div>
          </div>
        </div>*/}

        {dataMenu?.map((item, index) => (
          <Link key={index} href={item.link} passHref>
            <div
              onClick={() => setOpen(false)}
              className="flex items-start flex-col gap-y-1 hover:cursor-pointer transition-all mb-3 group px-4 border-b-[1px] border-[#ffffff1a] py-2"
            >
              <p className={`text-xs uppercase group-hover:text-active font-medium ${router.pathname === item.link ? 'text-active' : 'text-[#fff]'}`}>
                {item.text}
              </p>

              <span
                className={`w-0 h-[3px] bg-active rounded-xl group-hover:w-8 duration-300 ${
                  router.pathname === item.link ? 'w-8' : 'w-0'
                }`}
              />
            </div>
          </Link>
        ))}

        <div className="flex items-center justify-center mt-8 w-2/3 mx-auto gap-1">
          <span className="text-[#ffffff73] text-xs uppercase font-medium w-[30px] h-[30px] flex items-center justify-center bg-transparent rounded-full border-[1px] border-[#e1e2e6] mr-2">
            <FaFacebookF size={14} />
          </span>

          <span className="text-[#ffffff73] text-xs uppercase font-medium w-[30px] h-[30px] flex items-center justify-center bg-transparent rounded-full border-[1px] border-[#e1e2e6] mr-2">
            <FaTwitter size={14} />
          </span>

          <span className="text-[#ffffff73] text-xs uppercase font-medium w-[30px] h-[30px] flex items-center justify-center bg-transparent rounded-full border-[1px] border-[#e1e2e6] mr-2">
            <FaInstagram size={14} />
          </span>

          <span className="text-[#ffffff73] text-xs uppercase font-medium w-[30px] h-[30px] flex items-center justify-center bg-transparent rounded-full border-[1px] border-[#e1e2e6] mr-2">
            <FaYoutube size={14} />
          </span>
        </div>

        <div className="flex items-center justify-center gap-4 mt-8 rounded-full group">
          <Image
            className="cursor-pointer"
            src="/flag/vn.png"
            onClick={(ev) => {
              ev.preventDefault();
              setLanguage('vi');
            }}
            width={30}
            height={20}
            alt="flag"
          />

          <Image
            className="cursor-pointer"
            src="/flag/usa.png"
            onClick={(ev) => {
              ev.preventDefault();
              setLanguage('en');
            }}
            width={30}
            height={20}
            alt="flag"
          />
        </div>
      </div>
    </div>
  );
}
export default HeaderMobile;
