import React from "react";
import { useNavigate } from "react-router-dom";
import {
  FaTruck,
  FaTools,
  FaCogs,
  FaIndustry,
  FaShippingFast,
  FaWrench,
  FaArrowRight,
} from "react-icons/fa";

const servicesData = [
  {
    slug: "truck-body-manufacturing",
    icon: <FaIndustry />,
    title: "Truck Body Manufacturing",
    description:
      "We design and manufacture high-quality truck bodies tailored for different industries and transport needs.",
    features: ["Custom Designs", "Heavy-Duty Materials", "All Vehicle Types"],
  },
  {
    slug: "bulk-mover-truck-body",
    icon: <FaTruck />,
    title: "Bulk Mover Truck Body",
    description:
      "Specialized bulk mover truck bodies designed for efficient transportation of large quantities of goods.",
    features: ["High Capacity", "Strong Structure", "Optimized Loading"],
  },
  {
    slug: "truck-repair-services",
    icon: <FaTools />,
    title: "Truck Body Repair",
    description:
      "Professional repair and maintenance services to restore strength, safety, and performance of your truck bodies.",
    features: ["Accident Repair", "Body Reinforcement", "Welding Work"],
  },
  {
    slug: "custom-fabrication",
    icon: <FaCogs />,
    title: "Custom Fabrication",
    description:
      "Tailor-made fabrication solutions based on your specific business and transport requirements.",
    features: ["Steel Fabrication", "Design Flexibility", "Precision Work"],
  },
  {
    slug: "transport-logistics",
    icon: <FaShippingFast />,
    title: "Transport & Logistics",
    description:
      "Reliable logistics and transportation services ensuring safe and timely delivery of goods.",
    features: ["Fleet Management", "On-Time Delivery", "Pan-India Service"],
  },
  {
    slug: "maintenance-support",
    icon: <FaWrench />,
    title: "Maintenance & Support",
    description:
      "Regular maintenance and support services to keep your trucks in top working condition.",
    features: ["Routine Checkups", "Quick Service", "Long-Term Reliability"],
  },
];

export const OurServices = () => {
  const navigate = useNavigate();

  const handleServiceClick = (slug) => {
    navigate(`/services/${slug}`);
  };

  return (
    <section className="relative bg-gradient-to-b from-gray-50 to-white py-16 md:py-24 overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-10 right-20 w-96 h-96 bg-amber-400 rounded-full blur-3xl"></div>
        <div className="absolute bottom-10 left-20 w-96 h-96 bg-yellow-300 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Our <span className="text-amber-500">Services</span>
          </h2>

          <p className="text-lg text-gray-600">
            We provide high-quality truck body manufacturing, repair, and
            logistics solutions designed to keep your business moving
            efficiently and safely.
          </p>

          <p className="text-sm text-gray-500 mt-2">
            Trusted by transport businesses for durable and reliable truck
            solutions
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {servicesData.map((service, index) => (
            <div
              key={index}
              onClick={() => handleServiceClick(service.slug)}
              className="group relative bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer transform hover:-translate-y-2"
            >
              {/* Icon */}
              <div className="flex items-center justify-center w-16 h-16 mb-6 rounded-xl bg-gradient-to-br from-amber-400 to-yellow-500 text-white text-3xl group-hover:scale-110 transition-transform duration-300">
                {service.icon}
              </div>

              {/* Title */}
              <h3 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-amber-500 transition-colors duration-300">
                {service.title}
              </h3>

              {/* Description */}
              <p className="text-gray-600 mb-6 leading-relaxed">
                {service.description}
              </p>

              {/* Features */}
              <ul className="space-y-2 mb-6">
                {service.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start text-gray-700">
                    <span className="text-amber-500 mr-2 mt-1">✓</span>
                    <span className="text-sm">{feature}</span>
                  </li>
                ))}
              </ul>

              {/* Button */}
              <div className="flex items-center text-amber-500 font-semibold group-hover:text-amber-600 transition-colors duration-300">
                <span className="mr-2">Learn More</span>
                <FaArrowRight className="group-hover:translate-x-2 transition-transform duration-300" />
              </div>

              {/* Decoration */}
              <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-amber-400/10 to-yellow-500/10 rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-16">
          <p className="text-lg text-gray-600 mb-6">
            Need a custom truck body or repair service?
          </p>

          <button
            onClick={() => navigate("/contactus")}
            className="inline-flex items-center px-8 py-3 bg-gradient-to-r from-amber-400 to-yellow-500 text-white font-semibold rounded-full hover:from-amber-500 hover:to-yellow-600 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105"
          >
            Get a Quote
            <FaArrowRight className="ml-2" />
          </button>
        </div>
      </div>
    </section>
  );
};
