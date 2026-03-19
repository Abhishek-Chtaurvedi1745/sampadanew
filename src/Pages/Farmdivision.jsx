import React from 'react'
import  { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";
import { Link } from "react-router-dom";
import M from '../Components/M'
import { FaCheckCircle } from "react-icons/fa";
import Testimonials from '../Components/Testimonials';
import BlogSection from '../Components/Blogpost';
import FAQSection from '../Components/Faq';
import Contact from '../Components/Contact';
import Footer from '../Components/Footer';
import PopupForm from "./Popupform";
import { IoIosArrowDown, IoIosArrowForward } from "react-icons/io";
 

const menu = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },

  {
    name: "Healthcare",
    children: [
      { name: "Sampada Healthcare", path: "/sampadahealthcare" },
      { name: "Simpson Healthcare", path: "/simpsonhealthcare" },
    ],
  },

  { name: "Sampadafarm", path: "/sampadafarm" },
  { name: "Cottage Division", path: "/cottagedivision" },
  { name: "Wind & Renewable", path: "/windandrenewable" },
];

function Farmdivision() {
  const [open, setOpen] = useState(false);
  const [showPopup, setShowPopup] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  return (
    <>
    
    <div className='flex flex-col md:flex-row justify-around bg-[#1D2453] text-[#ffffff] py-2'>
       
        <h3 className='pl-[20px] text-[18px]'>Welcome to the Swasth Sampada Group</h3>
        <div className='flex items-center'>
            <div className='mr-[20px] flex items-center gap-[20px]'>
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
              <a href="tel:+917317773607" className='text-[#ffffff] no-underline hover:opacity-80 transition-opacity'>
                7317773607
              </a>
            </div>

          
            <div className='flex items-center gap-[20px]'>
      
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"></rect><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path></svg>
              <a href="mailto:admin@swasthsampada.in" className='text-[#ffffff] no-underline hover:opacity-80 transition-opacity'>
                admin@swasthsampada.in
              </a>
            </div>
        </div>
    </div>
    <nav className="w-full bg-white relative z-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-between">

            <div className="flex items-center">
              <Link to="/">
                <img src="/assets/formlo.png" alt="Logo" className="h-[88px]" />
              </Link>
            </div>

            <ul className="hidden lg:flex items-center gap-[45px] font-medium">
              <li>
                <Link to="/" className="hover:text-[#1D2453] text-[18px]">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-[#1D2453] text-[18px]">
                  About
                </Link>
              </li>
              {/* <li>
                <Link to="/sampadahealthcare" className="hover:text-[#1D2453] text-[18px]">
                  Sampada Healthcare
                </Link>
              </li>
              <li>
                <Link to="/simpsonhealthcare" className="hover:text-[#1D2453] text-[18px]">
                  Simpson Healthcare
                </Link>
              </li> */}
              <li className="relative group">
  
  {/* Parent Menu */}
  <span className="flex items-center gap-1 cursor-pointer text-[18px] hover:text-[#1D2453]">
    Healthcare
    <IoIosArrowDown className="text-sm mt-[2px]" />
  </span>

  {/* Dropdown */}
  <ul className="absolute left-0 top-full mt-2 w-[240px] bg-white shadow-lg rounded-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-50">

    <li>
      <Link
        to="/sampadahealthcare"
        className="flex items-center justify-between px-4 py-3 hover:bg-[#f5f5f5]"
      >
        Sampada Healthcare
        <IoIosArrowForward className="text-sm" />
      </Link>
    </li>

    <li>
      <Link
        to="/simpsonhealthcare"
        className="flex items-center justify-between px-4 py-3 hover:bg-[#f5f5f5]"
      >
        Simpson Healthcare
        <IoIosArrowForward className="text-sm" />
      </Link>
    </li>

  </ul>
</li>
              <li>
                <Link to="/sampadafarm" className="hover:text-[#1D2453] text-[18px]">
                  Sampadafarm
                </Link>
              </li>
              <li>
                <Link to="/cottagedivision" className="hover:text-[#1D2453] text-[18px]">
                  cottage division
                </Link>
              </li>
              <li>
                <Link to="/windandrenewable" className="hover:text-[#1D2453] text-[18px]">
                  Wind and Renewable
                </Link>
              </li>
              {/* <li>
                <Link to="/contact" className="hover:text-[#1D2453] text-[18px]">
                  Contact
                </Link>
              </li> */}
            </ul>

            {/* Toggle Button */}
            <button
              onClick={() => setOpen(true)}
              className="lg:hidden text-2xl focus:outline-none focus:ring-0"
            >
              <FaBars />
            </button>

          </div>
        </div>
      </nav>

      <div
        className={`fixed inset-0 bg-black/50 transition-opacity duration-300 ${
          open ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
        onClick={() => setOpen(false)}
      />

      <div
        className={`fixed top-0 left-0 h-full w-[280px] bg-white shadow-lg transform transition-transform duration-300 z-50
        ${open ? "translate-x-0" : "-translate-x-full"}`}
      >
        {/* Close */}
        <div className="flex justify-between items-center p-4 border-b">
          <Link to="/" onClick={() => setOpen(false)}>
            <img src="/assets/logo.svg" alt="Logo" />
          </Link>
          <button
            onClick={() => setOpen(false)}
            className="text-xl focus:outline-none focus:ring-0"
          >
            <FaTimes />
          </button>
        </div>

         <ul className="flex flex-col gap-5 p-6 text-[18px] font-medium">
  {menu.map((item, i) => (
    <li key={i}>
      
      {/* If item has children (Dropdown) */}
      {item.children ? (
        <>
          <div
            onClick={() =>
              setOpenDropdown(openDropdown === i ? null : i)
            }
            className="flex items-center justify-between py-2 cursor-pointer"
          >
            <span>{item.name}</span>
            <IoIosArrowDown
              className={`transition-transform duration-300 ${
                openDropdown === i ? "rotate-180" : ""
              }`}
            />
          </div>

          {/* Dropdown */}
          {openDropdown === i && (
            <ul className="pl-4 mt-2 space-y-2">
              {item.children.map((child, idx) => (
                <li key={idx}>
                  <Link
                    to={child.path}
                    onClick={() => setOpen(false)}
                    className="block py-1"
                  >
                    {child.name}
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </>
      ) : (
        /* Normal Menu Item */
        <Link
          to={item.path}
          onClick={() => setOpen(false)}
          className="block py-2"
        >
          {item.name}
        </Link>
      )}
    </li>
  ))}
</ul>
      </div>

      {/* MOBILE OVERLAY */}
      <div
        className={`fixed inset-0 bg-black/50 transition-opacity duration-300 ${
          open ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
        onClick={() => setOpen(false)}
      />

      {/* MOBILE DRAWER */}
      <div
        className={`fixed top-0 left-0 h-full w-[280px] bg-white shadow-lg transform transition-transform duration-300 z-50
        ${open ? "translate-x-0" : "-translate-x-full"}`}
      >
        {/* Close */}
        <div className="flex justify-between items-center p-4 border-b">
          <Link to="/" onClick={() => setOpen(false)}>
            <img src="/assets/logo.svg" alt="Logo" />
          </Link>
          <button
            onClick={() => setOpen(false)}
            className="text-xl focus:outline-none focus:ring-0"
          >
            <FaTimes />
          </button>
        </div>

        {/* Mobile Menu */}
         <ul className="flex flex-col gap-5 p-6 text-[18px] font-medium">
          {[
            { name: "Home", path: "/" },
            { name: "About", path: "/about" },
            { name: "Services", path: "/sampadahealthcare" },
            { name: "Healthcare", path: "/simpsonhealthcare" },
            { name: "Sampadafarm", path: "/sampadafarm" },
            { name: "Cottage Division", path: "/cottagedivision" },
            { name: "Wind & Renewable", path: "/windandrenewable" },
          ].map((item, i) => (
            <li key={i}>
              <Link
                to={item.path}
                onClick={() => setOpen(false)}
                className="block py-2"
              >
                {item.name}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    <section className="relative w-full">
  <img
    src="/assets/farm1.svg"
    alt="Banner"
    className="w-full aspect-video md:h-[60vh] object-fill block"
  />

  {/* Overlay (text/button etc.) */}
  <div className="absolute inset-0 flex items-center">
    {/* content here */}
  </div>
</section>

    <M/>
    <section className="w-full py-16 bg-[#f7f9fc]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">

          {/* LEFT SIDE */}
          <div>
            <h5 className='text-[25px] text-[#1D2453] mb-2'>We have years of sustainable farming expertise</h5>
            <h2 className="text-[32px] font-bold text-[#1D2453] mb-2">
              Providing Pure, Natural & Traceable Farm
Solutions
            </h2>

            <p className="text-[#0E2A46] text-[20px] mb-6">
              Sampada Farms Division is the agricultural backbone of the Sampada
Group, dedicated to producing high-quality, naturally cultivated
ingredients that support our pharmaceutical, wellness, and nutraceutical
verticals.
            </p>
            
            <p className='text-[#0E2A46] text-[20px] mb-5'>We blend traditional farming wisdom with modern sustainable practices
to ensure purity, traceability, and consistent quality from soil to solution.
Our farms are not just growing spaces; they are living ecosystems built
on respect for nature, farmers, and future generations.</p>

            <button onClick={() => setShowPopup(true)} className="bg-[#51C5D0] border-none rounded-full p-2 px-4 text-[#FFFFFF]">
              Learn More
            </button>

            {/* Image below button */}
            <div className="mt-8">
              <img
                src="/assets/farm2.svg"
                alt="Farm"
                className="w-full rounded-2xl object-cover"
              />
            </div>
          </div>

    
<div className="flex flex-col gap-6 h-full text-[#FFFFFF]">

  
  <div className="bg-[#05AF79] p-14 rounded-2xl flex flex-col text-[20px]   flex-[1] shadow-xl">
    <p className=" font-bold mb-2">
      Trust by Partners
    </p>
    <span className='text-[32px] font-semibold'>12,980+</span>
    <p>Healthcare and wellness brands rely on
Sampada Farms for premium agricultural
sourcing.</p>
  </div>


  <div className="bg-[#51C5D0] p-14 rounded-2xl flex flex-col flex-[2] shadow-xl text-white">

  {/* LIST WITH CHECK ICON */}
  <ul className="mb-6 space-y-3 text-[20px]">
    <li className="flex items-start gap-3">
      <span className="mt-1 h-5 w-5 flex items-center justify-center rounded-full bg-white text-[#51C5D0] text-sm font-bold">
        ✓
      </span>
      <span>
        Sustainable & chemical-responsible cultivation
      </span>
    </li>

    <li className="flex items-start gap-3">
      <span className="mt-1 h-5 w-5 flex items-center justify-center rounded-full bg-white text-[#51C5D0] text-sm font-bold">
        ✓
      </span>
      <span>
        Advanced irrigation and soil health management
      </span>
    </li>

    <li className="flex items-start gap-3">
      <span className="mt-1 h-5 w-5 flex items-center justify-center rounded-full bg-white text-[#51C5D0] text-sm font-bold">
        ✓
      </span>
      <span>
        Farm-to-formulation quality monitoring
      </span>
    </li>
  </ul>

  {/* ITEM 1 */}
  <div className="flex items-start gap-4 mb-4">
    <div className="h-14 w-14 rounded-full bg-[#29A3AE] flex items-center justify-center flex-shrink-0">
      <img src="/assets/farm3.svg" alt="" className="h-8 w-8" />
    </div>

    <div>
      <h2 className="text-[20px] font-semibold">
        AGRICULTURE-DRIVEN FARM INITIATIVES
      </h2>
      <p className="text-[18px]">
        Dedicated to advancing farm-based innovation and rural development.
      </p>
    </div>
  </div>

  {/* ITEM 2 */}
  <div className="flex items-start gap-4 mb-6">
    <div className="h-14 w-14 rounded-full bg-[#29A3AE] flex items-center justify-center flex-shrink-0">
      <img src="/assets/farm4.svg" alt="" className="h-8 w-8" />
    </div>

    <div>
      <h2 className="text-[20px] font-semibold">
        QUALITY, SUSTAINABILITY &
HEALTH FOCUS
      </h2>
      <p className="text-[18px]">
        Committed to eco-friendly, high-purity,
and wellness-oriented farming practices.
      </p>
    </div>
  </div>

  {/* BUTTON */}
  <div>
    <button   onClick={() => setShowPopup(true)} className="bg-white text-[#51C5D0] px-6 py-2 rounded-full font-semibold hover:bg-gray-100 transition">
      Read More
    </button>
  </div>

</div>


</div>

        </div>
      </div>
    </section>
    <section className="w-full py-20 bg-[#1D2453]">
  <div className="max-w-7xl mx-auto px-6">
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

      {/* LEFT IMAGE */}
      <div>
        <img
          src="/assets/farm5.svg"
          alt="Farm"
          className="w-full rounded-3xl object-cover"
        />
      </div>

      {/* RIGHT CONTENT */}
      <div className="flex flex-col gap-8">

        {/* BLOCK 1 */}
        <div>
          <button   onClick={() => setShowPopup(true)} className="border border-white border-1 text-white px-6 py-2 rounded-full mb-4 font-medium">
            Our Vision
          </button>

          <div className="bg-white p-6 rounded-2xl shadow-md">
            <p className="text-[#1D2453] text-[18px]">
              To build self-reliant communities by promoting cottage-based
industries that preserve traditional craftsmanship, foster
sustainable livelihoods, and create long-term socio-economic
impact.
            </p>
          </div>
        </div>

        {/* BLOCK 2 */}
        <div>
          <button   onClick={() => setShowPopup(true)} className="border border-white border-1 text-white px-6 py-2 rounded-full mb-4 font-medium">
            Our Mission
          </button>

          <div className="bg-white p-6 rounded-2xl shadow-md">
            <p className="text-[#1D2453] text-[18px]">
              To empower artisans and local entrepreneurs by providing
access to skill development, ethical production practices, and
sustainable market opportunities enabling them to achieve
financial independence while preserving cultural heritage.
            </p>
          </div>
        </div>

      </div>

    </div>
  </div>
</section>
<section className="w-full py-20">
  <div className="max-w-7xl mx-auto px-6">
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

      {/* LEFT IMAGE */}
      <div>
        <img
          src="/assets/farm6.svg"
          alt="Farm Growth"
          className="w-full rounded-3xl object-cover"
        />
      </div>

      {/* RIGHT CONTENT */}
      <div>
        <h2 className="text-[32px] text-[#1D2453] font-bold \ mb-4">
          What We Grow
        </h2>

        <p className="text-[25px] text-[#0E2A46] mb-6">
          We focus on cultivating crops that align with
healthcare and wellness applications, including
        </p>

        {/* LIST CARD */}
       <ul className="space-y-4 text-white text-[18px]">

  <li className="flex items-start gap-3 bg-[#51C5D0] rounded-full p-4">
    <span className="h-6 w-6 flex items-center justify-center rounded-full bg-white text-[#51C5D0] font-bold flex-shrink-0">
      ✓
    </span>
    <span>Medicinal herbs and botanicals</span>
  </li>

  <li className="flex items-start gap-3 bg-[#51C5D0] rounded-full p-4">
    <span className="h-6 w-6 flex items-center justify-center rounded-full bg-white text-[#51C5D0] font-bold flex-shrink-0">
      ✓
    </span>
    <span>Nutraceutical-grade agricultural produce</span>
  </li>

  <li className="flex items-start gap-3 bg-[#51C5D0] rounded-full p-4">
    <span className="h-6 w-6 flex items-center justify-center rounded-full bg-white text-[#51C5D0] font-bold flex-shrink-0">
      ✓
    </span>
    <span>Natural raw materials for pharmaceutical formulations</span>
  </li>
  <li className="flex items-start gap-3 bg-[#51C5D0] rounded-full p-4">
    <span className="h-6 w-6 flex items-center justify-center rounded-full bg-white text-[#51C5D0] font-bold flex-shrink-0">
      ✓
    </span>
    <span>Wellness-oriented crops with high nutritional value</span>
  </li>

</ul>
      </div>

    </div>
  </div>
</section>
<section className="w-full py-20">
  <div className="max-w-9xl mx-auto px-6">

  
    <h2 className="text-[32px] font-bold text-[#000000] text-center mb-12">
     Our Farming Philosophy
    </h2>

   
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">

  
      <div className=" p-6 rounded-2xl shadow-2xl ">
        <img
          src="/assets/farm9.svg"
          alt=""
          className="h-40 w-30 object-cover mb-4"
        />
        <h3 className="text-[20px] font-semibold text-[#1D2453] mb-2">
          Sustainable Agriculture
        </h3>
        <p className="text-[18px] text-[#0E2A46]">
          Soil conservation, organic inputs, and
water-efficient irrigation systems.
        </p>
      </div>

     
      <div className="bg-[#51C5D0] p-6 rounded-2xl shadow-2xl ">
        <img
          src="/assets/farm8.svg"
          alt=""
          className="h-40 w-30 object-cover mb-4"
        />
        <h3 className="text-[20px] font-semibold text-[#1D2453] mb-2">
          Quality & Traceability
        </h3>
        <p className="text-[18px] text-[#0E2A46]">
          Complete farm-to-formulation
monitoring to ensure purity and
compliance.
        </p>
      </div>

      
      <div className="p-6 rounded-2xl shadow-2xl ">
        <img
          src="/assets/farm10.svg"
          alt=""
          className=" h-40 w-30 object-cover mb-4"
        />
        <h3 className="text-[20px] font-semibold text-[#1D2453] mb-2">
          Farmer Empowerment
        </h3>
        <p className="text-[16px] text-[#0E2A46]">
        Skill development, fair compensation,
and technology-driven productivity.
        </p>
      </div>

      
      <div className="bg-[#51C5D0] p-6 rounded-2xl shadow-2xl ">
        <img
          src="/assets/farm7.svg"
          alt=""
          className="h-40 w-30 object-cover mb-4"
        />
        <h3 className="text-[20px] font-semibold text-[#1D2453] mb-2">
          Eco-Friendly Infrastructure
        </h3>
        <p className="text-[16px] text-[#0E2A46]">
          Renewable-powered operations and
waste-minimization practices.
        </p>
      </div>

    </div>
  </div>
</section>
<section
  className="relative w-full bg-cover bg-center py-20"
  style={{ backgroundImage: "url('/assets/farm5.svg')" }}
>
  {/* Overlay */}
  <div className="absolute inset-0 bg-[#1D2453]/80"></div>

  {/* Content */}
  <div className="relative max-w-7xl mx-auto px-6">
    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

      {/* LEFT CONTENT */}
      <div className="text-white">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">
         Our Impact
        </h2>

        <p className="text-lg text-gray-200 mb-6">
          Through Sampada Farms Division, we aim to
        </p>

        <button   onClick={() => setShowPopup(true)} className="bg-[#51C5D0] border-none rounded-full p-2 px-4 text-[#FFFFFF]">
          Connect With Us
        </button>
      </div>

      {/* RIGHT LIST */}
      <div className="space-y-4">
  {[
    "Promote clean and chemical-responsible cultivation",
    "Strengthen rural livelihoods and farming communities",
    "Reduce environmental impact through green farming models",
    "Support Sampada Group’s commitment to holistic healthcare solutions"
  ].map((item, index) => (
    <div
      key={index}
      className="bg-white rounded-xl px-6 py-4 shadow-md flex items-center gap-4"
    >
      <FaCheckCircle className="text-green-500 text-xl flex-shrink-0" />

      <p className="text-[#1D2453] font-medium">
        {item}
      </p>
    </div>
  ))}
</div>


    </div>
  </div>
</section>
<section className="w-full bg-[#1D2453] py-16">
  <div className="max-w-7xl mx-auto px-6">
    <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">

      {/* LEFT CONTENT */}
      <div className="max-w-2xl">
        <h2 className="text-3xl md:text-4xl font-bold text-[#FFFFFF] mb-4">
          Let’s Build Something Great Together
        </h2>

        <p className="text-lg text-[#FFFFFF]">
          We help businesses grow by delivering innovative, scalable, and
          high-performance digital solutions tailored to your needs.
        </p>
      </div>

      {/* RIGHT BUTTON */}
      <div>
        <button   onClick={() => setShowPopup(true)} className="bg-[#51C5D0] border-none rounded-full p-2 px-4 text-[#FFFFFF]">
          Contact Us
        </button>
      </div>

    </div>
  </div>
</section>
<Testimonials/>
<BlogSection/>
<FAQSection/>
<Contact/>
<Footer logo="/assets/formlo.png"/>
{showPopup && <PopupForm onClose={() => setShowPopup(false)} />}
    </>
  )
}

export default Farmdivision
