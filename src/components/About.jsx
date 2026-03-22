import React, { useEffect } from "react";
import {
  FaTruck,
  FaTools,
  FaAward,
  FaCheckCircle,
  FaUsers,
} from "react-icons/fa";
import { Link } from "react-router-dom";

const About = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      {/* Hero Section */}
      <section className="bg-black py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left */}
          <div>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
              About <span className="text-yellow-400">Our Company</span>
            </h1>

            <p className="text-lg text-gray-300 mb-6 leading-relaxed">
              We are a trusted truck body manufacturing and repair company,
              delivering strong, reliable, and customized solutions for all
              types of commercial vehicles.
            </p>

            <p className="text-gray-400 mb-8">
              With years of experience in fabrication and transport support, we
              help businesses keep their trucks durable, efficient, and ready
              for the road.
            </p>

            <div className="flex gap-4 flex-wrap">
              <Link
                to="/our-services"
                className="bg-yellow-400 text-black font-bold px-6 py-3 rounded-lg hover:bg-yellow-500 transition"
              >
                Our Services
              </Link>

              <Link
                to="/contactus"
                className="border-2 border-white text-white px-6 py-3 rounded-lg hover:bg-white hover:text-black transition"
              >
                Contact Us
              </Link>
            </div>
          </div>

          {/* Right Stats */}
          <div className="bg-yellow-400 rounded-2xl p-8 text-center">
            <div className="grid grid-cols-2 gap-6">
              <div>
                <div className="text-3xl font-bold text-black">15+</div>
                <p className="text-sm text-gray-800">Years Experience</p>
              </div>
              <div>
                <div className="text-3xl font-bold text-black">600+</div>
                <p className="text-sm text-gray-800">Truck Bodies Built</p>
              </div>
              <div>
                <div className="text-3xl font-bold text-black">550+</div>
                <p className="text-sm text-gray-800">Happy Clients</p>
              </div>
              <div>
                <div className="text-3xl font-bold text-black">24/7</div>
                <p className="text-sm text-gray-800">Support</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="bg-white py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Our Mission</h2>

          <p className="text-gray-600 text-lg leading-relaxed">
            Our mission is to provide high-quality truck body manufacturing and
            repair services that ensure strength, safety, and long-lasting
            performance. We aim to support transport businesses with reliable
            solutions that keep their vehicles running efficiently.
          </p>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="bg-black py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left */}
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Why Choose <span className="text-yellow-400">Us?</span>
            </h2>

            <p className="text-gray-300 mb-8">
              We focus on quality workmanship, timely delivery, and customer
              satisfaction to ensure the best results for your business.
            </p>

            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <FaCheckCircle className="text-yellow-400" />
                <span className="text-white">
                  Strong and durable truck bodies
                </span>
              </div>

              <div className="flex items-center gap-3">
                <FaCheckCircle className="text-yellow-400" />
                <span className="text-white">Experienced fabrication team</span>
              </div>

              <div className="flex items-center gap-3">
                <FaCheckCircle className="text-yellow-400" />
                <span className="text-white">Fast and reliable service</span>
              </div>

              <div className="flex items-center gap-3">
                <FaCheckCircle className="text-yellow-400" />
                <span className="text-white">Affordable pricing</span>
              </div>
            </div>
          </div>

          {/* Right Cards */}
          <div className="grid grid-cols-2 gap-6">
            <div className="bg-white p-6 rounded-xl text-center">
              <FaTruck className="text-3xl text-yellow-500 mx-auto mb-2" />
              <p className="font-semibold">Heavy Duty Work</p>
            </div>

            <div className="bg-yellow-400 p-6 rounded-xl text-center">
              <FaTools className="text-3xl text-black mx-auto mb-2" />
              <p className="font-semibold">Expert Repair</p>
            </div>

            <div className="bg-yellow-400 p-6 rounded-xl text-center">
              <FaUsers className="text-3xl text-black mx-auto mb-2" />
              <p className="font-semibold">Trusted Clients</p>
            </div>

            <div className="bg-white p-6 rounded-xl text-center">
              <FaAward className="text-3xl text-yellow-500 mx-auto mb-2" />
              <p className="font-semibold">Quality Work</p>
            </div>
          </div>
        </div>
      </section>
      {/* Location Section */}
      <section className="bg-white py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Heading */}
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Location
            </h2>
            <p className="text-gray-600">
              Visit our workshop for truck body manufacturing and repair
              services
            </p>
          </div>

          {/* Map */}
          <div className="rounded-2xl overflow-hidden shadow-lg">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3628.5019532601054!2d80.8755846!3d24.5718674!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39847f77897f624b%3A0x7332ab54b488832f!2sAJAY%20BODY%20MAKERS!5e0!3m2!1sen!2sin!4v1774161482830!5m2!1sen!2sin"
              className="w-full h-[300px] md:h-[450px] border-0"
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Truck Body Workshop Location"
            ></iframe>
          </div>
        </div>
      </section>
    </>
  );
};

export default About;
