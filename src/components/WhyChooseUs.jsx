import React, { useState } from "react";
import CustomSlider from "./custom.slilder";
import images from "../DATA/images";
import {
  FaTools,
  FaTruck,
  FaShieldAlt,
  FaUsers,
  FaClock,
  FaAward,
} from "react-icons/fa";

const reasons = [
  {
    icon: <FaTools />,
    number: "01",
    title: "Custom Truck Body Building",
    desc: "We design and build truck bodies tailored to your business needs, ensuring durability and efficiency.",
    highlight: "Custom designs",
  },
  {
    icon: <FaTruck />,
    number: "02",
    title: "Heavy-Duty Fabrication",
    desc: "High-quality materials and expert craftsmanship for strong and long-lasting truck bodies.",
    highlight: "Built to last",
  },
  {
    icon: <FaShieldAlt />,
    number: "03",
    title: "Safe & Reliable Repairs",
    desc: "Professional repair services to keep your trucks roadworthy and safe under all conditions.",
    highlight: "Safety first",
  },
  {
    icon: <FaUsers />,
    number: "04",
    title: "Experienced Team",
    desc: "Skilled technicians with years of experience in truck body manufacturing and repairs.",
    highlight: "Expert hands",
  },
  {
    icon: <FaClock />,
    number: "05",
    title: "Quick Turnaround",
    desc: "Fast service and timely delivery so your vehicles are back on the road without delays.",
    highlight: "On-time service",
  },
  {
    icon: <FaAward />,
    number: "06",
    title: "Trusted by Clients",
    desc: "Proven track record of satisfied customers and reliable service across the transport industry.",
    highlight: "Customer trust",
  },
];

const WhyChooseUs = () => {
  const [activeCard, setActiveCard] = useState(null);

  return (
    <section className="relative bg-linear-to-br from-amber-50 via-white to-yellow-50 py-12 md:py-24 overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-10 w-64 h-64 bg-amber-500 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-80 h-80 bg-yellow-400 rounded-full blur-3xl"></div>
      </div>
      <div className="mt-4  px-12 pb-6">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-3 md:mb-4 px-2 text-center bg-linear-to-r from-amber-600 via-yellow-500 to-amber-600 bg-clip-text text-transparent">
          Explore ABM Gallery
        </h2>
        <div className="">
          <CustomSlider>
            {images.map((image, index) => {
              return (
                <div
                  key={index}
                  className="h-[180px] sm:h-[220px] md:h-[560px] lg:h-[900px] overflow-hidden rounded-lg"
                >
                  <img
                    src={image.imgURL}
                    alt={image.imgAlt}
                    className="w-full h-full object-cover"
                  />
                </div>
              );
            })}
          </CustomSlider>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 relative z-10">
        {/* HEADING */}
        <div className="text-center max-w-3xl mx-auto mb-8 md:mb-16">
          <div className="inline-block">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-3 md:mb-4 px-2">
              Why Choose{" "}
              <span className="bg-linear-to-r from-amber-600 via-yellow-500 to-amber-600 bg-clip-text text-transparent">
                AJAY BODY MAKERS?
              </span>
            </h2>
          </div>
          <div className="w-24 md:w-32 h-1 md:h-1.5 bg-linear-to-r from-transparent via-amber-500 to-transparent mx-auto mb-4 md:mb-6 rounded-full"></div>
          <p className="text-gray-600 text-sm md:text-lg leading-relaxed px-4">
            Building Stronger Trucks with Quality Craftsmanship and Reliable
            Service.
          </p>
        </div>

        {/* Feature Cards — editorial grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-0 border-t border-gray-200/80">
          {reasons.map((item, index) => {
            const isActive = activeCard === index;
            return (
              <div
                key={index}
                className={`group relative border-b border-r border-gray-200/80 
                  ${index % 3 === 0 ? "lg:border-l-0" : ""} 
                  ${index < 3 ? "lg:border-t-0" : ""}
                  transition-all duration-500 cursor-pointer
                  ${isActive ? "bg-white" : "bg-gray-900"}`}
                onMouseEnter={() => setActiveCard(index)}
                onMouseLeave={() => setActiveCard(null)}
              >
                <div className="p-6 md:p-10 h-full flex flex-col min-h-[240px] md:min-h-[300px]">
                  {/* Top row: number + icon */}
                  <div className="flex items-start justify-between mb-8 md:mb-12">
                    <span
                      className={`font-mono text-[11px] md:text-xs tracking-wider transition-colors duration-500
                      ${isActive ? "text-amber-400" : "text-gray-300"}`}
                    >
                      {item.number}
                    </span>
                    <div
                      className={`text-lg md:text-xl transition-all duration-500
                      ${
                        isActive
                          ? "text-amber-500 scale-110 rotate-6"
                          : "text-amber-300"
                      }`}
                    >
                      {item.icon}
                    </div>
                  </div>

                  {/* Spacer pushes content to bottom — editorial style */}
                  <div className="mt-auto">
                    {/* Highlight tag */}
                    <span
                      className={`inline-block text-[10px] md:text-[11px] font-semibold tracking-[0.2em] uppercase mb-3 
                      transition-colors duration-500
                      ${isActive ? "text-amber-500/80" : "text-amber-200"}`}
                    >
                      {item.highlight}
                    </span>

                    {/* Title */}
                    <h3
                      className={`text-lg md:text-xl font-bold mb-3 leading-tight transition-colors duration-500
                      ${isActive ? "text-gray-900" : "text-white"}`}
                    >
                      {item.title}
                    </h3>

                    {/* Description */}
                    <p
                      className={`text-xs md:text-sm leading-relaxed transition-all duration-500
                      ${isActive ? "text-gray-600" : "text-gray-300"}`}
                    >
                      {item.desc}
                    </p>
                  </div>

                  {/* Bottom accent line — grows on hover */}
                  <div
                    className={`absolute bottom-0 left-0 h-[2px] bg-gradient-to-r from-amber-500 to-yellow-400 
                    transition-all duration-700 ease-out
                    ${isActive ? "w-full" : "w-0 group-hover:w-1/3"}`}
                  ></div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
