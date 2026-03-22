import React from "react";
import { FaWhatsapp, FaStar } from "react-icons/fa";
import herobanner from "../assets/banner2.mp4";
import { Link } from "react-router-dom";
const Hero = () => {
  return (
    <div className="relative bg-linear-to-br from-[#000000] via-[#000000] to-[#000000] min-h-screen flex items-center overflow-hidden">
      {/* Background Pattern */}

      <div className="container px-4 py-12 md:-py-20">
        <div className="grid lg:grid-cols-2 gap-8 md:gap-12 items-center">
          {/* Left Content */}
          <div className="text-white space-y-4 md:space-y-6 z-10 relative order-2 lg:order-1 text-center lg:text-left">
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight">
              Premium Truck Body Manufacturing by{" "}
              <span className="text-yellow-400">Ajay Body Makers</span>
            </h1>

            <p className="text-base md:text-lg lg:text-xl text-blue-100 leading-relaxed">
              Built Tough, Built by ABM
            </p>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 md:gap-4 pt-4 md:pt-6 justify-center lg:justify-start">
              <button
                className="bg-yellow-500 hover:bg-yellow-600 text-white px-6 md:px-8 py-3 md:py-4 rounded-lg font-semibold text-base md:text-lg transition-all duration-300 transform hover:scale-105 shadow-lg"
                onClick={() =>
                  window.scrollTo({
                    top: 2200,
                    behavior: "smooth",
                  })
                }
              >
                Our Services
              </button>
              <Link
                to="/contactus"
                className="border-2 border-white text-white hover:bg-white hover:text-blue-800 px-6 md:px-8 py-3 md:py-4 rounded-lg font-semibold text-base md:text-lg transition-all duration-300"
              >
                Contact Us
              </Link>
            </div>
          </div>

          {/* Right Content - Image */}
          <div className="relative z-10 order-1 lg:order-2">
            <div className="relative max-w-md md:max-w-xl lg:max-w-2xl mx-auto">
              <video
                src={herobanner}
                alt="Ajay Body Makers"
                className="w-full h-auto drop-shadow-2xl"
                autoPlay
                loop
              />
            </div>
          </div>
        </div>
      </div>

      <div className="fixed bottom-6 right-6 z-50">
        <div className="relative">
          <a href="https://wa.me/9827368138">
            <button className="bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-lg transition-all duration-300 transform hover:scale-110">
              <FaWhatsapp className="text-2xl" />
            </button>
          </a>
        </div>
      </div>

      {/* Decorative Elements */}
    </div>
  );
};

export default Hero;
