import React, {useState} from "react";
import {useTranslation} from "react-i18next";
import {HiOutlineArrowNarrowLeft, HiOutlineArrowNarrowRight} from "react-icons/hi";

const Pagination = ({totalPages, onPageChange}) => {
  const {t} = useTranslation();
  const [currentPage, setCurrentPage] = useState(1);

  const handlePageClick = (page) => {
    setCurrentPage(page);
    onPageChange(page);
  };

  const handlePrevious = () => {
    if (currentPage > 1) {
      handlePageClick(currentPage - 1);
    }
  };

  const handleNext = () => {
    if (currentPage < totalPages) {
      handlePageClick(currentPage + 1);
    }
  };

  return (
    <div className="flex items-center justify-center space-x-2 mt-6">
      {/* Previous Button */}
      <button
        onClick={handlePrevious}
        disabled={currentPage === 1}
        className={`flex items-center gap-x-2 px-3 py-1 hover:border-[#ccc] border-transparent border-1 ${currentPage === 1
          ? "text-gray-300 cursor-not-allowed"
          : "text-[#333333]"
          }`}
      >
        <HiOutlineArrowNarrowLeft />{t('common.previous')}
      </button>

      {/* Page Numbers */}
      {Array.from({length: totalPages}, (_, index) => (
        <button
          key={index + 1}
          onClick={() => handlePageClick(index + 1)}
          className={`px-3 py-1 hover:border-[#ccc] border-transparent border-1 ${currentPage === index + 1
            ? " text-active"
            : "text-[#333333]"
            }`}
        >
          {index + 1}
        </button>
      ))}

      {/* Next Button */}
      <button
        onClick={handleNext}
        disabled={currentPage === totalPages}
        className={`flex items-center gap-x-2 px-3 py-1 hover:text-active hover:border-[#ccc] border-transparent border-1 ${currentPage === totalPages
          ? "text-gray-300 cursor-not-allowed"
          : "text-[#333333]"
          }`}
      >
        {t('common.next')} <HiOutlineArrowNarrowRight />
      </button>
    </div>
  );
};

export default Pagination;
