import React from "react";
import { FaInstagram, FaWhatsapp } from "react-icons/fa";
import logo from "../assets/logo4.png";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <div>
      <hr className="border-t-2 border-yellow-400 m-0" />

      {/* Footer Main */}
      <footer className="bg-black text-white px-[8vw] py-12">
        <div className="flex flex-col md:flex-row justify-between gap-10">
          {/* Logo + About */}
          <div className="max-w-sm">
            <img src={logo} alt="Ajay Body Makers" className="w-52 mb-4" />
            <p className="text-gray-400">
              We specialize in truck body manufacturing, repair, and fabrication
              services. Delivering strength, durability, and reliability for
              your transport needs.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <p className="font-bold text-yellow-400 mb-3">QUICK LINKS</p>
            <div className="flex flex-col gap-2">
              <Link to="/" className="hover:text-yellow-400">
                Home
              </Link>
              <Link to="/about" className="hover:text-yellow-400">
                About Us
              </Link>
              <Link to="/team" className="hover:text-yellow-400">
                Team
              </Link>
              <Link to="/contactus" className="hover:text-yellow-400">
                Contact
              </Link>
            </div>
          </div>

          {/* Services */}
          <div>
            <p className="font-bold text-yellow-400 mb-3">OUR SERVICES</p>
            <div className="flex flex-col gap-2 text-gray-300">
              <p>Truck Body Manufacturing</p>
              <p>Bulk Mover Body</p>
              <p>Truck Repair</p>
              <p>Fabrication Work</p>
              <p>Maintenance Services</p>
            </div>
          </div>

          {/* Contact Info */}
          <div>
            <p className="font-bold text-yellow-400 mb-3">CONTACT</p>

            <p className="text-gray-300 mb-2">
              📍 Ajay Body Makers, Transport Nagar Satna, Madhya Pradesh, India
            </p>

            <p className="mb-2">
              📞{" "}
              <a href="tel:+9827368138" className="hover:text-yellow-400">
                +91 9770122064
              </a>
            </p>

            <p className="mb-2">
              💬{" "}
              <a
                href="https://wa.me/9827368138"
                className="hover:text-yellow-400"
                target="_blank"
                rel="noopener noreferrer"
              >
                WhatsApp Chat
              </a>
            </p>

            <p>
              ✉️{" "}
              <a
                href="mailto:Ajaybodymakers0073@gmail.com"
                className="hover:text-yellow-400"
              >
                Ajaybodymakers0073@gmail.com
              </a>
            </p>
          </div>
        </div>

        {/* Social */}
        <div className="flex items-center gap-4 mt-10">
          <span className="text-gray-400">Follow Us:</span>

          <a
            href="https://www.instagram.com/ajaybodymakers?igsh=MWF5dTNqYWlicDUxZg=="
            className="text-yellow-400 text-2xl hover:scale-110 transition"
          >
            <FaInstagram />
          </a>

          <a
            href="https://wa.me/9827368138"
            className="text-green-500 text-2xl hover:scale-110 transition"
          >
            <FaWhatsapp />
          </a>
        </div>
      </footer>

      {/* Bottom */}
      <div className="bg-neutral-900 text-center py-4 border-t border-yellow-400">
        <p className="text-gray-400 text-sm">
          © 2026 Ajay Body Makers. All Rights Reserved.
        </p>

        {/* Developer Credit */}
        <div className="flex justify-center items-center gap-2 mt-2">
          <a
            href="https://vaibhavsuryavanshi.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 hover:opacity-80 transition"
          >
            <img
              src="https://avatars.githubusercontent.com/u/128031884?v=4&size=64"
              className="h-6 w-6 md:h-8 md:w-8 rounded-full"
              alt="Vaibhav"
            />
            <span className="text-sm md:text-base text-white font-medium">
              Vaibhav Suryavanshi
            </span>
            <span className="text-gray-400 text-sm">Developed</span>
          </a>
        </div>
      </div>
    </div>
  );
};

export default Footer;
