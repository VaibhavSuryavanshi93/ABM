import React from "react";
import { FaRocket, FaUsers, FaAward, FaStar } from "react-icons/fa";

const stats = [
  {
    id: 1,
    number: "600+",
    title: "Body Manufactured",
    icon: FaRocket,
  },
  {
    id: 2,
    number: "15+",
    title: "Years of Excellence",
    icon: FaAward,
  },
  {
    id: 3,
    number: "550+",
    title: "Happy Clients",
    icon: FaUsers,
  },
  {
    id: 4,
    number: "98%",
    title: "Client Satisfaction",
    icon: FaStar,
  },
];

const StatsSection = () => {
  return (
    <section className="relative w-full">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1523240795612-9a054b0db644')",
        }}
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/70" />

      {/* Content */}
      <div className="relative max-w-7xl mx-auto px-4 py-10">
        {/* Always 4 Columns */}
        <div className="grid grid-cols-4 gap-4 text-white text-center">
          {stats.map((item) => (
            <div key={item.id} className="flex flex-col items-center justify-center space-y-2">
              
              {/* Icon */}
              <item.icon className="w-5 h-5 sm:w-10 sm:h-10" />

              {/* Number */}
              <h2 className="text-lg sm:text-3xl font-bold tracking-wide">
                {item.number}
              </h2>

              {/* Title */}
              <p className="text-[9px] sm:text-sm uppercase tracking-wider">
                {item.title}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsSection;
