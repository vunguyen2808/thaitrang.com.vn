/* eslint-disable @next/next/no-img-element */
import "react-toastify/dist/ReactToastify.css";

import React from "react";
import {useTranslation} from "react-i18next";

function Footer() {
    const {i18n} = useTranslation();
    const language = i18n.language === "vi";

    return (
        <footer className="bg-[#222] text-[#777] pt-10">
            <h3 className="text-lg font-bold mb-4 text-white text-center">{language ? "LIÊN HỆ VỚI CHÚNG TÔI" : "CONTACT US"}</h3>
            <div
                className="container text-center lg:text-left mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 border-b-[1px] border-[#333] pb-4 md:pb-8">
                {/*<div>
                    <h3 className="text-base font-bold mb-4 text-white">
                        {isLngVi ? "GIỚI THIỆU" : "ABOUT"}
                    </h3>
                    <p className="text-sm mb-4 text-[#777]">
                        {isLngVi
                            ? "Với sứ mệnh chung và sự cố gắng không ngừng nghỉ của cả một tập thể để có thể đáp ứng được nhu cầu của khách hàng, đem đến cho khách hàng những sản phẩm tốt nhất"
                            : "With a common mission and the tireless efforts of the entire team to meet customer needs, providing customers with the best products"}
                    </p>
                    <div className="flex space-x-8 ml-4">
                        <FaFacebookF/>
                        <FaTwitter/>
                        <FaInstagram/>
                        <FaYoutube/>
                    </div>
                </div>

                <div>
                    <h3 className="text-base font-bold mb-4 text-white">
                        {" "}
                        {isLngVi ? "LIÊN KẾT" : "USEFUL LINKS"}
                    </h3>
                    <ul className="text-sm space-y-2">
                        <li>
                            <a href="#" className="hover:underline">
                                {isLngVi ? "Giới thiệu" : "About"}
                            </a>
                        </li>
                        <li>
                            <a href="#" className="hover:underline">
                                {isLngVi ? "Cách mua sắm" : "How to shop"}
                            </a>
                        </li>
                        <li>
                            <a href="#" className="hover:underline">
                                FAQ
                            </a>
                        </li>
                        <li>
                            <a href="#" className="hover:underline">
                                {isLngVi ? "Liên hệ với chúng tôi" : "Contact us"}
                            </a>
                        </li>
                        <li>
                            <a href="#" className="hover:underline">
                                {isLngVi ? "Đăng nhập" : "Login"}
                            </a>
                        </li>
                    </ul>
                </div>

                <div>
                    <h3 className="text-base font-bold mb-4 text-white">
                        {isLngVi ? "DỊCH VỤ KHÁCH HÀNG" : "CUSTOMER SERVICE"}
                    </h3>
                    <ul className="text-sm space-y-2">
                        <li>
                            <a href="#" className="hover:underline">
                                {isLngVi ? "Phương thức thanh toán" : "Payment Methods"}
                            </a>
                        </li>
                        <li>
                            <a href="#" className="hover:underline">
                                {isLngVi ? "Đảm bảo hoàn lại tiền!" : "Money-back guarantee!"}
                            </a>
                        </li>
                        <li>
                            <a href="#" className="hover:underline">
                                {isLngVi ? "Trả lại" : "Returns"}
                            </a>
                        </li>
                        <li>
                            <a href="#" className="hover:underline">
                                {isLngVi ? "Vận chuyển" : "Shipping"}
                            </a>
                        </li>
                        <li>
                            <a href="#" className="hover:underline">
                                {isLngVi ? "Điều khoản và điều kiện" : "Terms and conditions"}
                            </a>
                        </li>
                        <li>
                            <a href="#" className="hover:underline">
                                {isLngVi ? "Chính sách & bảo mật" : " Privacy Policy"}
                            </a>
                        </li>
                    </ul>
                </div>

                <div>
                    <h3 className="text-base font-bold mb-4 text-white">
                        {isLngVi ? "TÀI KHOẢN CỦA TÔI" : "MY ACCOUNT"}
                    </h3>
                    <ul className="text-sm space-y-2">
                        <li>
                            <a href="#" className="hover:underline">
                                {isLngVi ? "Đăng nhập" : "Sign In"}
                            </a>
                        </li>
                        <li>
                            <a href="#" className="hover:underline">
                                {isLngVi ? "Xem giỏ hàng" : "View Cart"}
                            </a>
                        </li>
                        <li>
                            <a href="#" className="hover:underline">
                                {isLngVi ? "Danh sách yêu thích" : "My Wishlist"}
                            </a>
                        </li>
                        <li>
                            <a href="#" className="hover:underline">
                                {isLngVi ? "Theo dõi đơn hàng" : "Track My Order"}
                            </a>
                        </li>
                        <li>
                            <a href="#" className="hover:underline">
                                {isLngVi ? "Hỗ trợ" : "Help"}
                            </a>
                        </li>
                    </ul>
                </div>*/}

                <div className="flex flex-col items-center">
                    <h3 className="mb-4 text-white">
                        {language ? "Địa chỉ" : "Address"}
                    </h3>
                    <ul className="text-center font-bold space-y-2">
                        <li>
                            <p>
                                {language ? "705 Xô Viết Nghệ Tĩnh, P. Bình Thạnh, TP.HCM" : "705 Xo Viet Nghe Tinh, Binh Thanh Ward, HCMC"}
                            </p>
                        </li>
                    </ul>
                </div>

                <div className="flex flex-col items-center">
                    <h3 className="mb-4 text-white">
                        {language ? "Điện Thoại" : "Phone"}
                    </h3>
                    <ul className="font-bold space-y-2">
                        <li>
                            <p>
                                0901234567
                            </p>
                        </li>
                    </ul>
                </div>

                <div className="flex flex-col items-center">
                    <h3 className="mb-4 text-white">
                        Email
                    </h3>
                    <ul className="font-bold space-y-2">
                        <li>
                            <p className="hover:underline">
                                thaitrang@gmail.com
                            </p>
                        </li>
                    </ul>
                </div>
            </div>
        </footer>
    );
}

export default Footer;
