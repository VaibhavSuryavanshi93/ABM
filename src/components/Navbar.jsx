import { useState } from "react";
import React from "react";
import { FaPhoneAlt, FaEnvelope, FaBars, FaTimes } from "react-icons/fa";
import logo from "../assets/logo4.png";
import { Link, NavLink } from "react-router-dom";
const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  const navLinkClass = ({ isActive }) =>
    `cursor-pointer hover:text-yellow-700 transition ${
      isActive ? "text-yellow-700 font-semibold" : "text-white"
    }`;

  const MobileNavlink = ({ isActive }) =>
    `cursor-pointer hover:text-yellow-700 transition ${
      isActive ? "text-yellow-700 font-semibold" : "text-black"
    }`;

  return (
    <>
      <div className="bg-yellow-500 text-white text-sm px-4 py-2 flex flex-col md:flex-row justify-between items-center gap-2">
        <div className="flex items-center gap-2">
          <FaEnvelope />
          <span>Ajaybodymakers0073@gmail.com</span>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <FaPhoneAlt />
            <span>9827368138</span>
          </div>
        </div>
      </div>
      <div className="sticky top-0 z-50">
        {/* TOP BAR */}

        {/* MAIN NAVBAR */}
        <nav className="bg-black text-whiteshadow-md px-4 py-1 ">
          <div className="flex justify-between items-center">
            {/* LOGO */}
            <Link to="/" className="flex items-center gap-2">
              <div>
                <img src={logo} alt="Company Logo" className="w-60 -ml-10  " />
              </div>
            </Link>

            {/* DESKTOP MENU */}
            <ul className="hidden md:flex items-center gap-8 font-medium">
              <li>
                <NavLink to="/" className={navLinkClass}>
                  Home
                </NavLink>
              </li>
              <li>
                <NavLink to="/about" className={navLinkClass}>
                  About
                </NavLink>
              </li>
              <li>
                <NavLink to="/team" className={navLinkClass}>
                  Team
                </NavLink>
              </li>

              {/* Better CTA button */}
              <li>
                <NavLink
                  to="/contactus"
                  className={({ isActive }) =>
                    isActive
                      ? "bg-blue-700 px-2 py-2 rounded-lg text-white"
                      : "bg-amber-400 text-white px-2 py-2 rounded-lg"
                  }
                >
                  Contact Us
                </NavLink>
              </li>
            </ul>

            {/* MOBILE MENU BUTTON */}
            <button
              className="md:hidden text-2xl text-white"
              onClick={() => setMenuOpen(true)}
            >
              <FaBars />
            </button>
          </div>

          {/* Overlay */}
          <div
            className={`fixed inset-0 z-50 transition-all duration-300 ${
              menuOpen ? "visible" : "invisible"
            }`}
          >
            {/* background overlay */}
            <div
              className={`absolute inset-0 bg-black/50 transition-opacity duration-300 ${
                menuOpen ? "opacity-100" : "opacity-0"
              }`}
              onClick={closeMenu}
            />

            {/* Drawer */}
            <div
              className={`absolute left-0 top-0 h-full w-[75%] max-w-[320px] bg-white shadow-xl transition-transform duration-300 ${
                menuOpen ? "translate-x-0" : "-translate-x-full"
              }`}
            >
              {/* Drawer Header */}
              <div className="flex justify-between items-center px-2 py-5 border-b bg-black">
                <div className="flex items-center gap-2">
                  <span>
                    <img src={logo} alt="logo" className=" h-16" />
                  </span>
                  <span className="font-bold text-white">Ajay Body Makers</span>
                </div>

                <button onClick={closeMenu} className="text-2xl text-gray-700">
                  <FaTimes color="white" />
                </button>
              </div>

              {/* Drawer Links */}
              <ul className="flex flex-col gap-4 p-5 font-medium">
                <li>
                  <NavLink to="/" onClick={closeMenu} className={MobileNavlink}>
                    Home
                  </NavLink>
                </li>
                <li>
                  <NavLink
                    to="/about"
                    className={MobileNavlink}
                    onClick={closeMenu}
                  >
                    About
                  </NavLink>
                </li>
                <li>
                  <NavLink
                    to="/team"
                    className={MobileNavlink}
                    onClick={closeMenu}
                  >
                    Team
                  </NavLink>
                </li>

                {/* CTA Buttons */}
                <li className="pt-2">
                  <Link
                    to="/contactus"
                    onClick={closeMenu}
                    className="block w-full bg-yellow-500 text-white py-2 rounded hover:bg-yellow-600 transition text-center"
                  >
                    Contact Us
                  </Link>
                </li>

                <li></li>
              </ul>
            </div>
          </div>
        </nav>
      </div>
    </>
  );
};

export default Navbar;
