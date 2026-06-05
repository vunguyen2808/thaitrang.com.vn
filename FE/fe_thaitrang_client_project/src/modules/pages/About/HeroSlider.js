/* eslint-disable @next/next/no-img-element */
/* eslint-disable import/no-unresolved */
import Image from 'next/image';
import { useEffect, useState } from 'react';
import {useTranslation} from "react-i18next";
import Fade from 'react-reveal/Fade';

const HeroSlider = () => {
  const {i18n} = useTranslation();
  const language = i18n.language === "vi";
  const images = ['/images/1.jpg', '/images/2.jpg', '/images/3.jpg'];
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [images.length]);

  return (
    <div className="relative w-full h-[650px] flex items-center overflow-hidden mb-12">
      {images.map((img, i) => (
        <Image
          key={i}
          src={img}
          alt={`${img}-${i}`}
          layout="fill"
          sizes="100vw"
          priority={i === 0}
          loading={i === 0 ? 'eager' : 'eager'}
          className={[
            'absolute inset-0 object-cover object-center',
            'brightness-50 transition-opacity duration-1000 ease-in-out',
            'transition-transform',
            i === index ? 'opacity-100 active-zoom' : 'scale-110 opacity-0',
          ].join(' ')}
        />
      ))}

      <div className="absolute w-full text-white flex items-start flex-col z-[2]">
        <div className="container flex items-start justify-between">
          <div className="w-full md:w-2/3">
            <Fade bottom={true} duration={1000}>
              <p className="text-lg md:text-base font-light mb-4 border-l-4 border-green-400 pl-3">
                  {language ? "Từ 2009" : "Since 2009"}
              </p>

              <h1 className="flex flex-col gap-2 font-bold leading-tight mb-6">
                <span className="text-4xl text-active md:text-7xl">
                  {language ? "THÁI TRANG" : "THAI TRANG"}
                </span>
                <span className="text-3xl md:text-5xl text-green-400">
                  {language ? "GIỮ MÃI TUỔI THẦN TIÊN" : "KEEP THE AGE OF THE FAIRIES FOREVER"}
                </span>
              </h1>

              <p className="text-lg md:text-xl font-light leading-relaxed text-gray-200 mb-8">
                  {language ?
                      "Công ty TNHH MTV TM-DV Thái Trang được thành lập năm 2009, khởi nguồn từ một xưởng may gia đình nhỏ với tình yêu nghề, sự tận tâm và khát vọng phát triển. Trải qua hơn 15 năm, chúng tôi đã trở thành doanh nghiệp may mặc chuyên nghiệp với hơn 180 nhân sự, quy trình chuẩn hóa và trang thiết bị hiện đại."
                      :
                      "Thai Trang Trading and Service Co., Ltd. was founded in 2009, originating from a small family sewing workshop driven by passion, dedication, and the desire to grow. Over more than 15 years, we have evolved into a professional garment manufacturing company with over 180 employees, standardized processes, and modern equipment."}
              </p>

              <a
                href="https://www.youtube.com/watch?v=8d-5QO4GcLE"
                target="_blank"
                rel="noopener noreferrer"
              >
                <button className="flex items-center space-x-3 group">
                  <div className="relative flex items-center justify-center w-12 h-12">
                    <span className="absolute inline-flex h-full w-full rounded-full bg-[#7CC0AA]/30 animate-ping" />
                    <div className="relative flex items-center justify-center w-12 h-12 rounded-full bg-[#7CC0AA] group-hover:bg-[#6FB39C] transition-all duration-300">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="w-5 h-5 text-white translate-x-[1px]"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path d="M6.5 5.5v9l8-4.5-8-4.5z" />
                      </svg>
                    </div>
                  </div>
                  <p className="text-white text-base font-medium group-hover:text-[#7CC0AA] transition-colors duration-300">
                      {language ? "Xem video" : "Watch video"}
                  </p>
                </button>
              </a>
            </Fade>
          </div>
        </div>
      </div>

      <style>{`
                @keyframes zoomInSlow {
                  0% {
                    transform: scale(1);
                  }
                  100% {
                    transform: scale(1.1);
                  }
                }
        
                .active-zoom {
                  animation: zoomInSlow 6s ease-in-out forwards;
                }
            `}</style>
    </div>
  );
};

export default HeroSlider;
