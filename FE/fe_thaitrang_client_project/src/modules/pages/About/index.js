/* eslint-disable @next/next/no-img-element */
/* eslint-disable import/no-unresolved */
import { CheckCircleFilled } from '@ant-design/icons';
import LayoutClient from 'modules/layout/LayoutClient';
import HeroSlider from 'modules/pages/About/HeroSlider';
import Image from 'next/image';
import React from 'react';
import { useTranslation } from 'react-i18next';
import Fade from 'react-reveal/Fade';

const svgIcon = (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
    strokeWidth={1.5}
    stroke="currentColor"
    className="w-10 h-10 mb-2 text-[#7CC0AA]"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M15.59 14.37a2.4 2.4 0 00.09-.62V6.75a2.25 2.25 0 00-2.25-2.25h-3.87a2.25 2.25 0 00-2.25 2.25v7a2.4 2.4 0 00.09.62L12 17.25l3.59-2.88z"
    />
  </svg>
);

function About() {
  const {i18n} = useTranslation();
  const language = i18n.language === "vi";
  const { t } = useTranslation();

  const services = [
    {
      titleVI: 'Tìm nguồn cung ứng vải',
      titleEN: 'Fabric Sourcing',
      descVI: 'Chúng tôi giúp bạn tìm được loại vải chất lượng cao, đáp ứng cả nhu cầu thẩm mỹ và công năng. Mạng lưới nhà cung cấp đáng tin cậy của chúng tôi đảm bảo tính bền vững và hiệu quả về chi phí.',
      descEN: 'We help you find high-quality fabrics that meet both aesthetic and functional needs. Our trusted supplier network ensures sustainability and cost efficiency.',
    },
    {
      titleVI: 'Sản xuất hàng may mặc theo yêu cầu',
      titleEN: 'Custom Garment Manufacturing',
      descVI: 'Từ thiết kế đến giao hàng, chúng tôi cung cấp dịch vụ sản xuất hàng may mặc trọn gói. Dù bạn cần số lượng ít hay số lượng lớn, chúng tôi đều có thể điều chỉnh sản xuất theo đúng yêu cầu của bạn.',
      descEN: 'From design to delivery, we provide a full-package garment production service. Whether you need small or large quantities, we can adjust production to your exact requirements.',
    },
    {
      titleVI: 'Kiểm tra Chất lượng',
      titleEN: 'Quality Inspection',
      descVI: 'Chúng tôi thực hiện kiểm tra chất lượng nghiêm ngặt trong suốt chu trình sản xuất. Điều này giúp giảm thiểu lỗi, đảm bảo tuân thủ các tiêu chuẩn và xây dựng niềm tin của khách hàng.',
      descEN: 'We conduct strict quality checks throughout the entire production process. This minimizes defects, ensures compliance with standards, and builds customer trust.',
    },
    {
      titleVI: 'Phát triển Sản phẩm',
      titleEN: 'Product Development',
      descVI: 'Chúng tôi biến ý tưởng của bạn thành sản phẩm sẵn sàng đưa ra thị trường. Quy trình phát triển của chúng tôi bao gồm tạo mẫu, tạo mẫu và thử nghiệm vật liệu.',
      descEN: 'We turn your ideas into market-ready products. Our development process includes prototyping, sampling, and material testing.',
    },
    {
      titleVI: 'Thêu tay truyền thống',
      titleEN: 'Traditional Hand Embroidery',
      descVI: 'Thêu tay truyền thống – tinh hoa thủ công Việt, nơi mỗi đường kim mũi chỉ được thực hiện bằng sự khéo léo và tâm huyết, mang đến nét riêng cho từng sản phẩm của bạn.',
      descEN: 'Traditional hand embroidery – the essence of Vietnamese craftsmanship, where every stitch is made with skill and dedication, bringing a unique touch to each of your products.',
    },
  ];

  return (
    <LayoutClient>
      <div className="mx-auto">
        <div className="">
          <h1 className="bg-[url('/images/page-header-bg.jpg')] text-3xl lg:text-5xl font-normal text-center text-[#333333] py-14">
            {t('menu.about')}
          </h1>

          <HeroSlider />

          <div className="container flex py-6 lg:py-12">
            <div className="grid grid-cols-1 lg:grid-cols-2 w-full items-center justify-center gap-6 lg:gap-12">
              <Image
                src="/images/4.jpg"
                alt="Hình minh họa 4"
                width={600}
                height={600}
                className="mb-10 lg:mb-0 h-full w-full object-contain object-center"
                loading="lazy"
                decoding="async"
              />

              <div className="flex flex-col text-center lg:text-left justify-between h-full">
                <div>
                  <p className="text-xl lg:text-3xl font-semibold text-[#4BA892] tracking-wide mb-5">
                      {language ? "TẦM NHÌN" : "VISION"}
                  </p>

                  <p className="text-lg mb-5">
                      {language ?
                          "Trở thành đơn vị may mặc uy tín, tiên phong trong sản xuất và xuất khẩu quần áo trẻ em, góp phần nâng tầm chuẩn mực ngành may mặc Việt Nam."
                          :
                          "To become a trusted and pioneering garment manufacturer in producing and exporting children's clothing, contributing to elevating the standards of Vietnam's garment industry."
                      }
                  </p>
                </div>

                <div className="mb-5 lg:mb-0">
                  <p className="text-xl lg:text-3xl font-semibold text-[#4BA892] tracking-wide mb-5">
                      {language ? "SỨ MỆNH" : "MISSION"}
                  </p>

                  <p className="text-lg  mb-5">
                      {language ?
                          "To deliver safe, high-quality, and meticulously crafted products in every stitch; accompanying our customers on the journey of creating lasting value"
                          :
                          "Mang đến những sản phẩm an toàn, chất lượng và chỉn chu trong từng đường kim, mũi chỉ; đồng hành cùng khách hàng trong hành trình kiến tạo giá trị bền vững."
                      }
                  </p>
                </div>

                <div className="flex flex-col md:flex-row gap-4 lg:gap-6 items-center">
                  <div className="bg-[#1F2B3D] text-white px-7 py-4 h-[180px] rounded-xl flex flex-col items-center justify-center shadow-lg">
                    {svgIcon}
                    <p className="text-5xl font-bold mb-1">16+</p>
                    <p className="text-sm font-bold uppercase tracking-wide">{language ? "Năm Kinh Nghiệm" : "Years of Experience"}</p>
                  </div>
                  <ul className="flex flex-col justify-between h-full text-left py-3">
                    <li className="text-lg flex items-center space-x-2">
                      <CheckCircleFilled className="text-[#7CC0AA] w-5 h-5" />
                      <span>{language ? "Chất lượng đạt chuẩn cao" : "Standard Quality"}</span>
                    </li>

                    <li className="text-lg flex items-center space-x-2">
                      <CheckCircleFilled className="text-[#7CC0AA] w-5 h-5" />
                      <span>{language ? "Cam kết sự hài lòng 100%" : "100% Satisfaction Commitment"}</span>
                    </li>

                    <li className="text-lg flex items-center space-x-2">
                      <CheckCircleFilled className="text-[#7CC0AA] w-5 h-5" />
                      <span>{language ? "Hệ thống kiểm soát chất lượng" : "Quality Control System"}</span>
                    </li>

                    <li className="text-lg flex items-center space-x-2">
                      <CheckCircleFilled className="text-[#7CC0AA] w-5 h-5" />
                      <span>{language ? "Đội ngũ chuyên nghiệp, tận tâm" : "Professional and Dedicated Team"}</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          <div className="container flex flex-col gap-4 my-6 lg:my-12">
            <p className="text-center text-2xl lg:text-3xl font-bold mb-5 lg:mb-10 text-[#7CC0AA]">
                {language ? "DỊCH VỤ CỦA CHÚNG TÔI" : "OUR SERVICES"}
            </p>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 items-center h-auto">
              {services.slice(0, 3).map((service, index) => (
                <VisionMission key={index} service={service} index={index} language={language} />
              ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-6 gap-4">
              {services.slice(3, 5).map((service, index) => (
                <div
                  key={index}
                  className={[
                    'lg:col-span-2',
                    services.slice(3, 5).length === 2 && index === 0 ? 'lg:col-start-2' : '',
                  ].join(' ')}
                >
                  <VisionMission service={service} index={index + 3} language={language} />
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col items-center mb-6 mt-12">
            <p className="text-2xl lg:text-3xl font-bold text-[#7CC0AA] text-center">
                {language ? "TRIẾT LÝ VÀ PHƯƠNG CHÂM" : "Philosophy & Motto"}
            </p>
            {language ?
              <p className="text-center text-lg mb-10 mt-4">
                Chất lượng làm gốc, Uy tín làm nền, <br/>
                Hiệu quả làm động lực, Bền vững làm tầm nhìn.
              </p>
              :
              <p className="text-center text-lg mb-10 mt-4">
                Quality as the Foundation, Reputation as the Base, <br/>
                Efficiency as the Drive, Sustainability as the Vision.
              </p>
            }

            <div className="flex flex-col gap-4">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 ">
                {['/images/5.jpg', '/images/6.jpg', '/images/7.jpg'].map((src, index) => (
                  <SlideContent key={index} index={index} src={src} width={800} height={800} />
                ))}
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
                {['/images/8.jpg', '/images/9.jpg', '/images/10.jpg', '/images/11.jpg'].map(
                  (src, index) => (
                    <SlideContent key={index} index={index} src={src} width={600} height={600} />
                  ),
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </LayoutClient>
  );
}

function SlideContent({ index, src, width, height }) {
  return (
    <Fade index={index} bottom duration={1000} delay={index * 200}>
      <div className="group overflow-hidden w-full h-full">
        <Image
          width={width}
          height={height}
          loading="lazy"
          src={src}
          alt={src}
          className="!w-full !h-full scale-105 object-contain object-center cursor-pointer transform transition-transform duration-300 xl:group-hover:scale-110"
        />
      </div>
    </Fade>
  );
}

function VisionMission({ service, index, language }) {
  return (
    <Fade key={index} bottom duration={1000} delay={index * 200}>
      <div className="hover:scale-105 transition-transform duration-300 w-full h-full">
        <div className="flex flex-col h-full w-full gap-4 items-start justify-between border rounded-xl py-8 px-8 shadow-lg">
          <div>
            {svgIcon}
            <p className="text-2xl font-bold mb-4">{language ? service.titleVI : service.titleEN}</p>
            <p className="text-lg text-start">{language ? service.descVI : service.descEN}</p>
          </div>
          {/*<p className="text-sm font-bold cursor-pointer hover:text-[#7CC0AA]">
            Xem thêm <CaretRightFilled />
          </p>*/}
        </div>
      </div>
    </Fade>
  );
}

export default About;
