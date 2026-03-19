import React from "react";
import { FaCheckCircle } from "react-icons/fa";
import Testimonials from "../Components/Testimonials";
import BlogSection from "../Components/Blogpost";
import Contact from "../Components/Contact";
import Footer from "../Components/Footer";
import { FaBars, FaTimes } from "react-icons/fa";
import { Link } from "react-router-dom";
import PopupForm from "./Popupform";
import  { useState } from "react";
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

function Cottagedivision() {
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
   <section className="relative w-full">
  <img 
    src="/assets/cd1.svg" 
    alt="Banner" 
    className="w-full h-auto block" 
  />
  
  {/* If you need text on top of the image, use this div: */}
  <div className="absolute inset-0 flex items-center justify-center">
  </div>
</section>
    <section className="w-full py-20 bg-gray-50">
  <div className="max-w-7xl mx-auto px-6">

    <div className="grid grid-cols-1 md:grid-cols-3 gap-12 items-center">

      
    <div className="space-y-6">
  {[
    {
      title: "24/7 Community Support",
      text: "Continuous guidance for artisans and cottage entrepreneurs.",
      icon: "/assets/cd6.svg",
    },
    {
      title: "Skill Development Programs",
      text: "Training and empowerment for traditional craftsmen.",
      icon: "/assets/cd4.svg",
    },
    {
      title: "Sustainable Livelihoods",
      text: "Eco-friendly practices that ensure long-term growth",
      icon: "/assets/cd3.svg",
    },
    
  ].map((item, index) => (
    <div key={index} className="flex gap-4">
      {/* ICON */}
      <img
        src={item.icon}
        alt="icon"
        className="w-10 h-10 flex-shrink-0"
      />

      {/* TEXT CONTENT */}
      <div>
        <h4 className="text-lg font-semibold text-[#1D2453]">
          {item.title}
        </h4>
        <p className="text-gray-600">
          {item.text}
        </p>
      </div>
    </div>
  ))}
</div>

    <div className="">
  <img
    src="/assets/cd2.svg"
    alt="Center"
    className=" object-cover rounded-2xl shadow-lg"
  />
</div>




      <div>
        <h2 className="text-3xl font-bold text-[#1D2453] mb-4">
          Preserving Tradition
Empowering Communities
        </h2>
        <p className="text-[#0E2A46] text-[20px] mb-3">
          Our Cottage Division is built on the belief that true
growth begins at the grassroots. Through small-scale
and cottage-based initiatives, Swasth Sampada
nurtures traditional craftsmanship, sustainable
production, and community-driven enterprises that
create meaningful livelihood opportunities while
safeguarding cultural heritage.
        </p>
        <p className="text-[#0E2A46] text-[20px]">
These thoughtfully developed cottage spaces reflect
simplicity, dignity, and self-reliance — where people,
skills, and sustainability come together.</p>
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
          src="/assets/cd7.svg"
          alt="Farm"
          className="w-full rounded-3xl object-cover"
        />
      </div>

      {/* RIGHT CONTENT */}
      <div className="flex flex-col gap-8">

        {/* BLOCK 1 */}
        <div>
          <button onClick={() => setShowPopup(true)} className="border border-white border-1 text-white px-6 py-2 rounded-full mb-4 font-medium">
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
          <button onClick={() => setShowPopup(true)} className="border border-white border-1 text-white px-6 py-2 rounded-full mb-4 font-medium">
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
<section className="w-full py-20 bg-white">
  <div className="max-w-7xl mx-auto px-6">

    {/* SECTION HEADING */}
    <div className="text-center max-w-3xl mx-auto mb-14">
      <h2 className="text-4xl font-bold text-[#1D2453] mb-4">
        What We Do
      </h2>
      <p className="text-[#1D2453]  text-[20px]">
        We work hand-in-hand with local artisans and community groups to strengthen cottage enterprises through
      </p>
    </div>

    {/* IMAGE GRID */}
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

      {/* IMAGE CARD */}
      {[
        {
          title: "Skill Development",
          text: "Training artisans to enhance traditional skills and modern techniques.",
          img: "/assets/cd8.svg",
        },
        {
          title: "Community Empowerment",
          text: "Creating opportunities for local communities to thrive.",
          img: "/assets/cd9.svg",
        },
        {
          title: "Sustainable Production",
          text: "Promoting eco-friendly practices for long-term impact.",
          img: "/assets/cd10.svg",
        },
        {
          title: "Cultural Preservation",
          text: "Safeguarding heritage through cottage-based initiatives.",
          img: "/assets/cd11.svg",
        },
      ].map((item, index) => (
        <div
          key={index}
          className="relativ rounded-2xl overflow-hidden group"
        >
          {/* IMAGE */}
          <img
            src={item.img}
            alt={item.title}
            className="w-full object-cover group-hover:scale-105 transition duration-500"
          />

          {/* BOTTOM GRADIENT OVERLAY */}
         
        </div>
      ))}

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

        <button onClick={() => setShowPopup(true)} className="bg-[#51C5D0] border-none rounded-full p-2 px-4 text-[#FFFFFF]">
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
<Testimonials/>
<BlogSection/>
<Contact/>
<Footer logo="/assets/formlo.png"/>
{showPopup && <PopupForm onClose={() => setShowPopup(false)} />}
    </>
  );
}

export default Cottagedivision;
