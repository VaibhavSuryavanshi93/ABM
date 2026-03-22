import React from "react";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

import {
  FaTruck,
  FaTools,
  FaCogs,
  FaIndustry,
  FaShippingFast,
  FaWrench,
  FaChevronLeft,
  FaChevronRight,
} from "react-icons/fa";

export const servicesData = [
  {
    slug: "truck-body-manufacturing",
    icon: <FaIndustry />,
    title: "Truck Body Manufacturing",
    description:
      "We design and manufacture durable truck bodies tailored to your transport and business requirements.",
    features: ["Custom Designs", "Heavy-Duty Materials", "All Truck Types"],
  },
  {
    slug: "bulk-mover-truck-body",
    icon: <FaTruck />,
    title: "Bulk Mover Truck Body",
    description:
      "Specialized truck bodies built for efficient transportation of bulk materials with maximum load capacity.",
    features: ["High Load Capacity", "Strong Structure", "Efficient Loading"],
  },
  {
    slug: "truck-repair",
    icon: <FaTools />,
    title: "Truck Body Repair",
    description:
      "Professional repair services to restore strength, safety, and performance of damaged truck bodies.",
    features: ["Accident Repair", "Welding Work", "Body Reinforcement"],
  },
  {
    slug: "custom-fabrication",
    icon: <FaCogs />,
    title: "Custom Fabrication",
    description:
      "Tailor-made fabrication solutions designed according to your specific vehicle and business needs.",
    features: ["Steel Fabrication", "Precision Work", "Flexible Design"],
  },
  {
    slug: "transport-logistics",
    icon: <FaShippingFast />,
    title: "Transport & Logistics",
    description:
      "Reliable logistics solutions ensuring safe and timely delivery of goods across regions.",
    features: ["Fleet Management", "On-Time Delivery", "Pan-India Service"],
  },
  {
    slug: "maintenance-support",
    icon: <FaWrench />,
    title: "Maintenance & Support",
    description:
      "Regular maintenance services to keep your trucks in top condition and reduce downtime.",
    features: ["Routine Checkups", "Quick Service", "Long-Term Reliability"],
  },
];

const Services = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  const navigate = useNavigate();

  // Auto-play functionality for mobile
  useEffect(() => {
    if (!isAutoPlaying) return;

    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % servicesData.length);
    }, 4000); // Change slide every 4 seconds

    return () => clearInterval(interval);
  }, [isAutoPlaying]);

  const nextSlide = () => {
    setIsAutoPlaying(false);
    setCurrentSlide((prev) => (prev + 1) % servicesData.length);
  };

  const prevSlide = () => {
    setIsAutoPlaying(false);
    setCurrentSlide(
      (prev) => (prev - 1 + servicesData.length) % servicesData.length,
    );
  };

  return (
    <section className="relative bg-white py-16 md:py-24 overflow-hidden">
      {/* Decorative Background */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-10 right-20 w-96 h-96 bg-amber-400 rounded-full blur-3xl"></div>
        <div className="absolute bottom-10 left-20 w-96 h-96 bg-yellow-300 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-4xl font-bold text-gray-900 mb-4">
            Our{" "}
            <span className="bg-linear-to-r from-amber-600 via-yellow-500 to-amber-600 bg-clip-text text-transparent">
              Services
            </span>
          </h2>

          <div className="w-32 h-1.5 bg-linear-to-r from-transparent via-amber-500 to-transparent mx-auto mb-6 rounded-full"></div>
          <p className="text-gray-600 text-base md:text-lg leading-relaxed">
            We provide high-quality truck body manufacturing, repair, and
            logistics services to keep your vehicles strong, reliable, and
            road-ready.
          </p>
          <p className="text-sm text-gray-500 mt-2">
            Trusted by transport businesses for durable and efficient truck
            solutions
          </p>
        </div>

        {/* Services Grid - Desktop */}
        <div className="hidden md:grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {servicesData.map((service, index) => (
            <div
              key={index}
              onClick={() => navigate(`/services/${service.slug}`)}
              className="group relative bg-white rounded-2xl p-6 md:p-8 shadow-lg border border-gray-100
                         hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 cursor-pointer
                         hover:border-amber-200 overflow-hidden"
            >
              {/* Gradient Background on Hover */}
              <div
                className="absolute inset-0 bg-linear-to-br from-amber-50 via-yellow-50 to-white opacity-0 
                              group-hover:opacity-100 transition-opacity duration-500"
              ></div>

              {/* Content */}
              <div className="relative z-10">
                {/* Icon */}
                <div
                  className="w-16 h-16 md:w-20 md:h-20 flex items-center justify-center 
                                rounded-2xl bg-linear-to-br from-amber-100 to-yellow-100 
                                group-hover:from-amber-500 group-hover:to-yellow-500
                                text-amber-600 group-hover:text-white text-3xl md:text-4xl mb-5
                                transition-all duration-500 transform group-hover:scale-110 group-hover:rotate-3
                                shadow-md group-hover:shadow-xl"
                >
                  {service.icon}
                </div>

                {/* Title */}
                <h3
                  className="text-xl md:text-2xl font-bold text-gray-900 mb-3 
                               group-hover:text-amber-700 transition-colors duration-300"
                >
                  {service.title}
                </h3>

                {/* Description */}
                <p
                  className="text-sm md:text-base text-gray-600 leading-relaxed mb-4
                              group-hover:text-gray-700 transition-colors duration-300"
                >
                  {service.description}
                </p>

                {/* Features List */}
                <ul className="space-y-2">
                  {service.features.map((feature, idx) => (
                    <li
                      key={idx}
                      className="flex items-center text-sm text-gray-600 group-hover:text-gray-700"
                    >
                      <span
                        className="w-1.5 h-1.5 bg-amber-500 rounded-full mr-2 
                                     group-hover:scale-125 transition-transform duration-300"
                      ></span>
                      {feature}
                    </li>
                  ))}
                </ul>

               
              </div>

              {/* Decorative Corner Element */}
              <div
                className="absolute -top-10 -right-10 w-32 h-32 bg-amber-200 rounded-full 
                              opacity-0 group-hover:opacity-20 blur-2xl transition-opacity duration-500"
              ></div>
            </div>
          ))}
        </div>

        {/* Mobile Carousel */}
        <div className="md:hidden relative">
          {/* Navigation Buttons */}
          <button
            onClick={prevSlide}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 z-20
                       w-12 h-12 bg-amber-500 hover:bg-amber-600 text-white rounded-full
                       shadow-lg flex items-center justify-center transition-all duration-300
                       hover:scale-110"
            aria-label="Previous service"
          >
            <FaChevronLeft className="text-xl" />
          </button>

          <button
            onClick={nextSlide}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 z-20
                       w-12 h-12 bg-amber-500 hover:bg-amber-600 text-white rounded-full
                       shadow-lg flex items-center justify-center transition-all duration-300
                       hover:scale-110"
            aria-label="Next service"
          >
            <FaChevronRight className="text-xl" />
          </button>

          {/* Carousel Container */}
          <div className="overflow-hidden px-2">
            <div
              className="flex transition-transform duration-500 ease-out"
              style={{ transform: `translateX(-${currentSlide * 100}%)` }}
            >
              {servicesData.map((service, index) => (
                <div
                  key={index}
                  onClick={() => navigate(`/services/${service.slug}`)}
                  className="w-full shrink-0 px-2"
                >
                  <div className="bg-white rounded-2xl p-6 shadow-lg border border-amber-100">
                    {/* Icon */}
                    <div
                      className="w-20 h-20 mx-auto flex items-center justify-center 
                                    rounded-2xl bg-linear-to-br from-amber-100 to-yellow-100 
                                    text-amber-600 text-4xl mb-5 shadow-md"
                    >
                      {service.icon}
                    </div>

                    {/* Title */}
                    <h3 className="text-xl font-bold text-gray-900 mb-3 text-center">
                      {service.title}
                    </h3>

                    {/* Description */}
                    <p className="text-sm text-gray-600 leading-relaxed mb-4 text-center">
                      {service.description}
                    </p>

                    {/* Features List */}
                    <ul className="space-y-2 mb-6">
                      {service.features.map((feature, idx) => (
                        <li
                          key={idx}
                          className="flex items-center text-sm text-gray-600 justify-center"
                        >
                          <span className="w-1.5 h-1.5 bg-amber-500 rounded-full mr-2"></span>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Dots Indicator */}
          <div className="flex justify-center gap-2 mt-6">
            {servicesData.map((_, index) => (
              <button
                key={index}
                onClick={() => {
                  setIsAutoPlaying(false);
                  setCurrentSlide(index);
                }}
                className={`h-2 rounded-full transition-all duration-300 ${
                  index === currentSlide
                    ? "w-8 bg-amber-500"
                    : "w-2 bg-gray-300 hover:bg-amber-300"
                }`}
                aria-label={`Go to service ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
