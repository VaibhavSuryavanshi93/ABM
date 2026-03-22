import React from "react";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import WhyChooseUs from "../components/WhyChooseUs";
import StatsSection from "../components/StatsSection";
import Services from "../components/Services";
import Footer from "../components/Footer";
import ContactUs from "../components/ContactUs";
import About from "../components/About";
import Team from "../components/Team_Member/Team";

export const Routes = [
  // Public Routes
  {
    path: "/",
    element: (
      <>
        <Navbar />
        <Hero />
        <StatsSection />
        <WhyChooseUs />
        <Services />
        <Footer />
      </>
    ),
  },
  {
    path: "/contactus",
    element: (
      <>
        <Navbar />
        <ContactUs />
        <Footer />
      </>
    ),
  },

  {
    path: "/about",
    element: (
      <>
        <Navbar />
        <About />
        <Footer />
      </>
    ),
  },

  {
    path: "/team",
    element: (
      <>
        <Navbar />
        <Team />
        <Footer />
      </>
    ),
  },

  {
    path: "about/our-services",
    element: (
      <>
        <Navbar />
        <Footer />
      </>
    ),
  },
];
