/* eslint-disable import/no-unresolved */

/* eslint-disable @next/next/no-img-element */
import { t } from 'i18next';
import Pagination from 'modules/component/Pagination';
import LayoutClient from 'modules/layout/LayoutClient';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/router';
import React, { useCallback, useEffect, useState } from 'react';
import { Trans, useTranslation } from 'react-i18next';
import { FaThList } from 'react-icons/fa';
import { MdAddShoppingCart, MdKeyboardArrowDown } from 'react-icons/md';
import { TfiLayoutGrid3Alt } from 'react-icons/tfi';
import { useDispatch } from 'react-redux';
import ReactSlider from 'react-slider';
import { getListProducts } from 'src/api/global.api';
import { addProduct } from 'src/store/cartSlice';
import { getURLFile } from 'utils/utilsBase';

const Shop = ({ onFilterChange, products, collections, subCategories }) => {
  const dispatch = useDispatch();
  const router = useRouter();

  const { t, i18n } = useTranslation();
  const lngVI = i18n.language === 'vi';
  const [open, setOpen] = useState({
    category: true,
    collection: true,
    priceChange: true,
  });
  const [layout, setLayout] = useState('grid');
  const [currentPage, setCurrentPage] = useState(1);
  const defaultPriceRange = [0, 750];
  const [priceRange, setPriceRange] = useState([0, 750]);
  const [data, setData] = useState(products || []);
  const [dataDisplay, setDataDisplay] = useState([]);
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [selectedCollection, setSelectedCollections] = useState([]);

  useEffect(() => {
    if (router?.query?.collectionId) {
      setSelectedCollections([router?.query?.collectionId]);
    }
  }, []);

  const fetch = useCallback((collectionId, categoryId) => {
    getListProducts(collectionId, categoryId).then((res) => {
      if (res?.response) {
        setData(res?.response);
        setDataDisplay(res?.response);
      }
    });
  }, []);

  useEffect(() => {
    if (selectedCategories?.length > 0 || selectedCollection?.length > 0) {
      const filteredData = data?.filter((item) => {
        const matchesCategory = selectedCategories?.includes(item?.category?.id);
        const matchesCollection = selectedCollection?.includes(item?.collection?.id);
        return matchesCategory || matchesCollection;
      });

      setDataDisplay(filteredData);
    } else {
      setDataDisplay(data);
    }
  }, [selectedCategories, selectedCollection, data]);

  const handleOpenCategory = () => {
    setOpen({ ...open, category: !open.category });
  };
  const handleOpenCollection = () => {
    setOpen({ ...open, collection: !open.collection });
  };
  const handleOpenPriceChange = () => {
    setOpen({ ...open, priceChange: !open.priceChange });
  };

  const handleSetLayout = (layout) => {
    setLayout(layout);
  };

  const handlePriceChange = (values) => {
    setPriceRange(values);
    if (onFilterChange) {
      onFilterChange(values);
    }

    const newData = data?.filter((e) => e.price >= values[0] && e.price <= values[1]);
    setDataDisplay(newData);
  };

  const handleAddProduct = (product) => {
    const request = { ...product, quantity: 1 };
    dispatch(addProduct(request));
  };

  const handleCheckboxCategoryChange = (id) => {
    setSelectedCategories((prev) =>
      prev.includes(id) ? prev.filter((categoryId) => categoryId !== id) : [...prev, id],
    );
  };

  const handleCheckboxCollectionChange = (id) => {
    setSelectedCollections((prev) =>
      prev.includes(id) ? prev.filter((collectionId) => collectionId !== id) : [...prev, id],
    );
  };

  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  const handleCleanAll = () => {
    setSelectedCategories([]);
    setSelectedCollections([]);
    setPriceRange(defaultPriceRange);
    setCurrentPage(1);
    fetch();
  };

  return (
    <LayoutClient>
      <div className="w-full pb-14">
        <div className="bg-[url('/images/page-header-bg.jpg')] py-4 text-center">
          <h1 className="text-[44px] font-normal text-[#333333] py-10">{t('menu.shop')}</h1>
        </div>
        <div className="container flex flex-col lg:flex-row mt-8 gap-4">
          <aside className="hidden lg:flex w-1/4 flex-col">
            <div className="w-full flex items-center justify-between pb-8">
              <p className="font-medium text-sm">{t('common.filters')}:</p>
              <p
                onClick={() => handleCleanAll()}
                className="font-medium text-xs text-active cursor-pointer"
              >
                {t('common.cleanAll')}
              </p>
            </div>

            <div>
              <div
                onClick={handleOpenCollection}
                className="flex items-center justify-between border-t border-[#ebebeb] py-2 cursor-pointer"
              >
                <h2 className="text-[#333333] text-lg">{t('common.collection')}</h2>
                <MdKeyboardArrowDown
                  size={24}
                  className={`transition-transform duration-300 ${
                    open.collection ? 'rotate-180' : ''
                  }`}
                />
              </div>
              {open?.collection && (
                <div className="my-4 text-sm text-[#555555]">
                  <ul className="space-y-2">
                    {collections?.map((collection) => (
                      <li key={collection?.id} className="flex justify-between items-center">
                        <label className="flex items-center space-x-2">
                          <input
                            type="checkbox"
                            className="form-checkbox h-4 w-4 text-[#333333] border-gray-300 focus:[#333333] accent-[#333333]"
                            checked={selectedCollection?.includes(collection?.id)}
                            onChange={() => handleCheckboxCollectionChange(collection?.id)}
                          />
                          <span className="text-[#555555]">
                            {lngVI ? collection?.nameVI : collection?.nameEN}
                          </span>
                        </label>
                        <span
                          className={`text-sm ${
                            collection?.count > 0 ? 'text-[#333333]' : 'text-gray-400'
                          }`}
                        >
                          {collection?.count}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            <div>
              <div
                onClick={handleOpenCategory}
                className="flex items-center justify-between border-t border-[#ebebeb] py-2 cursor-pointer"
              >
                <h2 className="text-[#333333] text-lg">{t('common.categories')}</h2>
                <MdKeyboardArrowDown
                  size={24}
                  className={`transition-transform duration-300 ${
                    open.category ? 'rotate-180' : ''
                  }`}
                />
              </div>
              {open?.category && (
                <div className="my-4 text-sm text-[#555555]">
                  <ul className="space-y-2">
                    {subCategories?.map((category) => (
                      <li key={category?.id} className="flex justify-between items-center">
                        <label className="flex items-center space-x-2">
                          <input
                            type="checkbox"
                            className="form-checkbox h-4 w-4 text-[#333333] border-gray-300 focus:[#333333] accent-[#333333]"
                            checked={selectedCategories?.includes(category?.id)}
                            onChange={() => handleCheckboxCategoryChange(category?.id)}
                          />
                          <span className="text-[#555555]">
                            {lngVI ? category?.nameVI : category?.nameEN}
                          </span>
                        </label>
                        <span
                          className={`text-sm ${
                            category?.count > 0 ? 'text-[#333333]' : 'text-gray-400'
                          }`}
                        >
                          {category?.count}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            <div>
              <div
                onClick={handleOpenPriceChange}
                className="flex items-center justify-between border-t border-[#ebebeb] py-2 cursor-pointer"
              >
                <h2 className="text-[#333333] text-lg">{t('common.priceRange')}</h2>
                <MdKeyboardArrowDown
                  size={24}
                  className={`transition-transform duration-300 ${
                    open.priceChange ? 'rotate-180' : ''
                  }`}
                />
              </div>
              {open.priceChange && (
                <div className="price-filter mt-4">
                  <p className="mb-4 text-sm font-normal">
                    {t('common.priceRange')}:{' '}
                    <span className="text-active">
                      ${priceRange[0]} - ${priceRange[1]}
                    </span>
                  </p>
                  <ReactSlider
                    className="horizontal-slider h-1 bg-[#ebebeb] mt-4"
                    thumbClassName="thumb w-4 h-4 bg-white rounded-full cursor-pointer"
                    trackClassName="track"
                    defaultValue={defaultPriceRange}
                    min={0}
                    max={750}
                    step={10}
                    minDistance={20}
                    onChange={handlePriceChange}
                    value={priceRange}
                    renderTrack={(props, state) => {
                      const { index } = state;
                      let color = '#ebebeb';
                      if (index === 1) color = '#333333';
                      return (
                        <div
                          {...props}
                          style={{
                            ...props.style,
                            backgroundColor: color,
                          }}
                        />
                      );
                    }}
                  />
                  <div className="flex justify-between text-sm mt-2">
                    <span>${defaultPriceRange[0]}</span>
                    <span>${defaultPriceRange[1]}</span>
                  </div>
                </div>
              )}
            </div>
          </aside>
          <div className="w-full lg:w-3/4">
            <div className="w-full flex items-center justify-between pb-8">
              <p className="font-normal text-sm text-[#ccc]">
                <Trans
                  i18nKey="common.shopLength"
                  values={{
                    length: dataDisplay?.length >= 12 ? 12 : dataDisplay?.length,
                    total: dataDisplay?.length || 0,
                  }}
                  components={{
                    css: <span className="text-[#333333]" />,
                  }}
                />
              </p>
              <div className="flex items-center gap-4">
                <FaThList
                  onClick={() => handleSetLayout('list')}
                  className={`hover:text-active cursor-pointer ${
                    layout === 'list' ? 'text-[#333333]' : 'text-[#ccc]'
                  }`}
                />
                <TfiLayoutGrid3Alt
                  onClick={() => handleSetLayout('grid')}
                  className={`hover:text-active cursor-pointer ${
                    layout === 'grid' ? 'text-[#333333]' : 'text-[#ccc]'
                  }`}
                />
              </div>
            </div>
            <div
              className={`grid ${
                layout === 'grid' ? 'grid-cols-2 md:grid-cols-3 lg:grid-cols-4' : 'grid-cols-1'
              } gap-4`}
            >
              {dataDisplay
                ?.slice((currentPage - 1) * 12, currentPage * 12)
                ?.map((item, index) =>
                  layout === 'grid' ? (
                    <ProductGrid
                      key={index}
                      item={item}
                      lngVI={lngVI}
                      onClick={() => handleAddProduct(item)}
                    />
                  ) : (
                    <ProductList
                      key={index}
                      item={item}
                      lngVI={lngVI}
                      onClick={() => handleAddProduct(item)}
                    />
                  ),
                )}
            </div>
            <Pagination
              totalPages={Math.ceil((dataDisplay?.length || 0) / 12)}
              onPageChange={handlePageChange}
            />
          </div>
          <aside className="lg:hidden flex w-full lg:w-1/4 flex-col">
            <div className="w-full flex items-center justify-between pb-8">
              <p className="font-medium text-sm">{t('common.filters')}:</p>
              <p onClick={() => handleCleanAll()} className="font-medium text-xs text-active">
                {t('common.cleanAll')}
              </p>
            </div>

            <div>
              <div
                onClick={handleOpenCollection}
                className="flex items-center justify-between border-t border-[#ebebeb] py-2 cursor-pointer"
              >
                <h2 className="text-[#333333] text-lg">{t('common.collection')}</h2>
                <MdKeyboardArrowDown
                  size={24}
                  className={`transition-transform duration-300 ${
                    open.collection ? 'rotate-180' : ''
                  }`}
                />
              </div>
              {open.collection && (
                <div className="my-4 text-sm text-[#555555]">
                  <ul className="space-y-2">
                    {collections?.map((collection) => (
                      <li key={collection?.id} className="flex justify-between items-center">
                        <label className="flex items-center space-x-2">
                          <input
                            type="checkbox"
                            className="form-checkbox h-4 w-4 text-[#333333] border-gray-300 focus:[#333333] accent-[#333333]"
                            checked={selectedCollection.includes(collection?.id)}
                            onChange={() => handleCheckboxCollectionChange(collection?.id)}
                          />
                          <span className="text-[#555555]">
                            {lngVI ? collection?.nameVI : collection?.nameEN}
                          </span>
                        </label>
                        <span
                          className={`text-sm ${
                            collection?.count > 0 ? 'text-[#333333]' : 'text-gray-400'
                          }`}
                        >
                          {collection?.count}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            <div>
              <div
                onClick={handleOpenCategory}
                className="flex items-center justify-between border-t border-[#ebebeb] py-2 cursor-pointer"
              >
                <h2 className="text-[#333333] text-lg">{t('common.categories')}</h2>
                <MdKeyboardArrowDown
                  size={24}
                  className={`transition-transform duration-300 ${
                    open.category ? 'rotate-180' : ''
                  }`}
                />
              </div>
              {open.category && (
                <div className="my-4 text-sm text-[#555555]">
                  <ul className="space-y-2">
                    {subCategories?.map((category) => (
                      <li key={category?.id} className="flex justify-between items-center">
                        <label className="flex items-center space-x-2">
                          <input
                            type="checkbox"
                            className="form-checkbox h-4 w-4 text-[#333333] border-gray-300 focus:[#333333] accent-[#333333]"
                            checked={selectedCategories.includes(category?.id)}
                            onChange={() => handleCheckboxCategoryChange(category?.id)}
                          />
                          <span className="text-[#555555]">
                            {lngVI ? category?.nameVI : category?.nameEN}
                          </span>
                        </label>
                        <span
                          className={`text-sm ${
                            category?.count > 0 ? 'text-[#333333]' : 'text-gray-400'
                          }`}
                        >
                          {category?.count}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            <div>
              <div
                onClick={handleOpenPriceChange}
                className="flex items-center justify-between border-t border-[#ebebeb] py-2 cursor-pointer"
              >
                <h2 className="text-[#333333] text-lg">{t('common.priceRange')}</h2>
                <MdKeyboardArrowDown
                  size={24}
                  className={`transition-transform duration-300 ${
                    open.priceChange ? 'rotate-180' : ''
                  }`}
                />
              </div>
              {open.priceChange && (
                <div className="price-filter mt-4">
                  <p className="mb-4 text-sm font-normal">
                    Price Range:{' '}
                    <span className="text-active">
                      ${priceRange[0]} - ${priceRange[1]}
                    </span>
                  </p>
                  <ReactSlider
                    className="horizontal-slider h-1 bg-[#ebebeb] mt-4"
                    thumbClassName="thumb w-4 h-4 bg-[#333333] rounded-full cursor-pointer"
                    trackClassName="track"
                    defaultValue={defaultPriceRange}
                    min={0}
                    max={750}
                    step={10}
                    minDistance={20}
                    onChange={handlePriceChange}
                    value={priceRange}
                    renderTrack={(props, state) => {
                      const { index } = state;
                      let color = '#ebebeb';
                      if (index === 1) color = '#333333';
                      return (
                        <div
                          {...props}
                          style={{
                            ...props.style,
                            backgroundColor: color,
                          }}
                        />
                      );
                    }}
                  />
                  <div className="flex justify-between text-sm mt-2">
                    <span>${defaultPriceRange[0]}</span>
                    <span>${defaultPriceRange[1]}</span>
                  </div>
                </div>
              )}
            </div>
          </aside>
        </div>
      </div>
    </LayoutClient>
  );
};

function ProductGrid({ item, lngVI, onClick }) {
  const mainFile = item?.files?.find((f) => f.type === 'MAIN').fileDetails?.find((detail) => detail.compressLevel === 'HARD');
  const imageSrc = mainFile?.viewUrl ? getURLFile(mainFile.viewUrl) : '/placeholder.png';

  return (
    <div className="flex flex-col items-center w-full">
      <div className="group relative w-full h-auto overflow-hidden rounded-lg">
        <Link href={`/shop/${item.id}`} passHref>
          <Image
            src={imageSrc}
            width={320}
            height={480}
            sizes="(min-width:1280px) 16vw, (min-width:1024px) 20vw, (min-width:640px) 33vw, 50vw"
            className="cursor-pointer object-cover object-center"
            loading="lazy"
            decoding="async"
            placeholder="empty"
          />
        </Link>

        {(item?.trending || item?.newArrival) && (
          <div className="absolute left-2 top-2 flex gap-1">
            {item?.trending && (
              <span className="bg-[#7dd2ea] px-2 py-1 text-xs text-white">
                {t('common.trending')}
              </span>
            )}

            {item?.newArrival && (
              <span className="bg-[#a6c76c] px-2 py-1 text-xs text-white">
                {t('common.new')}
              </span>
            )}
          </div>
        )}

        {/*<div className="absolute bottom-0 left-0 w-full translate-y-full bg-white transition-transform duration-300 group-hover:translate-y-0">
          <button
            onClick={onClick}
            className="flex w-full items-center justify-center gap-2 py-3 text-center text-xs text-active transition-colors hover:bg-active hover:text-white"
          >
            <MdAddShoppingCart />
            {t('common.addToCart')}
          </button>
        </div>*/}
      </div>

      <div className="flex flex-col items-center p-4 text-center">
        <p className="cursor-pointer text-xs text-[#777]">
          {lngVI ? item?.collection?.nameVI : item?.collection?.nameEN}
        </p>

        <Link href={`/shop/${item.id}`} passHref>
          <h3 className="line-clamp-3 cursor-pointer text-base text-[#333] transition-colors hover:text-active">
            {lngVI ? item?.nameVI : item.nameEN}
          </h3>
        </Link>

        <p className="text-base text-active">${item?.price}</p>
      </div>
    </div>
  );
}

function ProductList({ item, lngVI, onClick }) {
  const mainFile = item?.files?.find((f) => f.type === 'MAIN').fileDetails?.find((detail) => detail.compressLevel === 'MEDIUM');
  const imageSrc = mainFile?.viewUrl ? getURLFile(mainFile.viewUrl) : '/placeholder.png';

  return (
    <div className="flex w-full items-start gap-4">
      <div className="group relative w-[320px] h-auto overflow-hidden rounded-lg">
        <Link href={`/shop/${item.id}`} passHref>
          <Image
            src={imageSrc}
            width={320}
            height={480}
            sizes="(min-width:1280px) 10vw, (min-width:1024px) 25vw, (min-width:640px) 33vw, 50vw"
            className="object-cover object-center"
            loading="lazy"
            decoding="async"
            placeholder="empty"
          />
        </Link>

        {(item?.trending || item?.newArrival) && (
          <div className="absolute left-2 top-2 flex gap-1">
            {item?.trending && (
              <span className="bg-[#7dd2ea] px-2 py-1 text-xs text-white">
                {t('common.trending')}
              </span>
            )}

            {item?.newArrival && (
              <span className="bg-[#a6c76c] px-2 py-1 text-xs text-white">
                {t('common.new')}
              </span>
            )}
          </div>
        )}
        </div>

        <div className="flex flex-1 flex-col justify-between pt-2">
          <div className="flex flex-col">
            <p className="cursor-pointer text-xs text-[#777]">
              {lngVI ? item?.collection?.nameVI : item?.collection?.nameEN}
            </p>

            <Link href={`/shop/${item.id}`} passHref>
              <h3 className="line-clamp-1 cursor-pointer text-base text-[#333] transition-colors hover:text-active">
                {lngVI ? item?.nameVI : item?.nameEN}
              </h3>
            </Link>

            <p className="text-base text-active">${item?.price}</p>

            <p className="mt-2 line-clamp-2 text-sm text-[#777]">{lngVI ? item?.descriptionVI : item?.descriptionEN}</p>
          </div>

          {/*<button
              onClick={onClick}
              className="mt-4 flex w-full items-center justify-center gap-2 border border-active py-2 text-sm text-active transition-colors hover:bg-active hover:text-white"
          >
            <MdAddShoppingCart size={22} />
            {t('common.addToCart')}
          </button>*/}
        </div>
      </div>
  );
}

export default Shop;
