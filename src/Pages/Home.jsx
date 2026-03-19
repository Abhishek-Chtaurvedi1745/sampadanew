import React from 'react'
import  { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";
import { Link } from "react-router-dom";
import WhoWeAre from '../Components/WhoweAre';
import Whychoose from '../Components/Whychoose';
import Testimonials from '../Components/Testimonials';
import BlogSection from '../Components/Blogpost';
import FAQSection from '../Components/Faq';
import Footer from '../Components/Footer';
import Mi from '../Components/Mi';
import Contact from '../Components/Contact';
import M from '../Components/M';
import Product from '../Components/Product';
// import { IoIosArrowDown } from "react-icons/io";
import PopupForm from "./Popupform";
import { IoIosArrowDown, IoIosArrowForward } from "react-icons/io";


  const divisions = [
  {
    leftImg: "/assets/he.svg",
    title: "Healthcare Our Foundation",
    desc1: "Swasth Sampada Healthcare delivers ethical pharmaceutical solutions. Simpson Healthcare specializes in Gynecology and Child Health.",
    desc2: "Comfort-focused designs.",
    bg: "bg-[#A0F7FF]"
  },
  {
    leftImg: "/assets/barn.svg",
    title: "Swasth Sampada Farms",
    desc1: "We promote sustainable, health-oriented farming practices that support food quality, environmental balance, and rural empowerment.",
    desc2: "Built for growth.",
    bg: "bg-[#8BC1E9]"
  },
  {
    leftImg: "/assets/cabin.svg",
    title: "Swasth Sampada Cottage",
    desc1: "Our cottage division nurtures traditional, small-scale initiatives — preserving heritage, creating livelihoods, and strengthening communities.",
    desc2: "Elegant & functional.",
    bg: "bg-[#B4CEFF]"
  },
  {
    leftImg: "/assets/poer.svg",
    title: "Wind Energy & Renewable Solutions",
    desc1: "We are investing in clean energy with a strong focus on wind power for EV charging infrastructure, building a greener, future-ready ecosystem.",
    desc2: "Seamless transformation.",
    bg: "bg-[#A9E3FF]"
  }
];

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

function Home() {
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
                <img src="/assets/newlogobg.png" alt="Logo" className="h-[88px]" />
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
    <section className="py-20 bg-white">
     
      <div className="max-w-[1050px] mx-auto px-6 md:px-[30px]">
        <div className="flex flex-col lg:flex-row justify-center items-center gap-[20px] lg:gap-20">
          
          {/* LEFT SIDE: CONTENT (Takes 1/2 width on desktop) */}
          <div className="lg:w-1/2 space-y-6">
            <h2 className="text-[32px] text-[#51C5D0] font-semibold text-[#1D2453]">
              Strengthening Health, Nourishing
Communities & Powering a Sustainable
Future.
            </h2>
            
            <p className="text-gray-600 text-[20px]  text-[#1D2453]">
             Sampada Group is a diversified organization driven by
a single purpose to improve quality of life through healthcare
excellence, sustainable agriculture, community-based
enterprises, and renewable energy innovation.
            </p>
            <div className='flex flex-col md:flex-row gap-[10px]'>
       <button
  type="button"
  onClick={() => setShowPopup(true)}
  className="bg-[#51C5D0] text-white px-6 py-3 rounded-lg"
>
  Explore Our World
</button>

<button
  type="button"
  onClick={() => setShowPopup(true)}
  className="bg-[#51C5D0] text-white px-6 py-3 rounded-lg"
>
  Book An Appointment
</button>
            </div>
          </div>

     
          <div className="lg:w-1/2 w-full">
            <div className="relative">
              <img 
                src="assets/doctor.svg" 
                alt="Interior Blind Design" 
                className="w-full h-[392px] "
              />
              
        
            </div>
          </div>

        </div>
      </div>
    </section>
   {/* <section className="py-14 bg-[#1D2453]">
      <div className="max-w-7xl mx-auto px-6 text-center">

        <div className="flex flex-wrap lg:flex-nowrap justify-between gap-6">
          {services.map((service, index) => (
            <div
              key={index}
              className={`${service.bg} flex  justify-between transition-shadow text-white`}
            >
              <div className="h-[70px] w-[70px] px-3 flex justify-center items-center shadow-xl rounded">
  <img
    src={service.icon}
    alt="service icon"
    className="h-full w-full object-contain"
  />
</div>

              <h3 className="text-[20px] font-semibold mt-5 lg:mt-0">{service.title}</h3>
            </div>
          ))}
        </div>
      </div>
    </section> */}
    <M/>
    <WhoWeAre/>
     <section className="py-20 bg-[#F0FAFF]">
  <div className="max-w-7xl mx-auto px-6">

    <h2 className="text-[32px] font-semibold text-center mb-14">
      Our Core Division
    </h2>

    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
      {divisions.map((item, index) => (
        <div
          key={index}
          className={`${item.bg} rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-shadow duration-300 flex flex-col`}
        >
          <div className="flex items-center justify-center gap-5 mb-4">
            <img
              src={item.leftImg}
              alt=""
              className="w-10 h-10 object-contain"
            />
            <h3 className="text-[#1D2453] text-[22px] font-semibold">
              {item.title}
            </h3>
          </div>

          <p className="text-[#1D2453] text-[16px] leading-relaxed mb-2 ">
            {item.desc1}
          </p>

          
        </div>
      ))}
    </div>

  </div>
</section>
<Whychoose/>
<Product/>
<Mi/>
<Testimonials/>
<BlogSection/>
<FAQSection/>
<Contact/>
<Footer logo="/assets/newlogobg.png" />

{showPopup && <PopupForm onClose={() => setShowPopup(false)} />}
</>
 
  )
}

export default Home