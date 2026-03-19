import React from 'react'
import M from '../Components/M'
import { Check } from 'lucide-react'
import Testimonials from '../Components/Testimonials'
import BlogSection from '../Components/Blogpost'
import FAQSection from '../Components/Faq'
import Contact from '../Components/Contact'
import { Link } from "react-router-dom";
import Footer from '../Components/Footer'
import { FaBars, FaTimes } from "react-icons/fa";
import  { useState } from "react";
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

function Simpsonhealthcare() {
   const [open, setOpen] = useState(false);
    const [showPopup, setShowPopup] = useState(false); 
     const [openDropdown, setOpenDropdown] = useState(null);

  return (
    <div>
      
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
                <img src="/assets/logoh.jpeg" alt="Logo" className="h-[88px]" />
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
    <section className="relative w-full h-[10vh] md:h-[20vh] lg:h-[50vh] overflow-hidden">
  <img
    src="/assets/sheath.svg"
    alt="Banner"
    className="absolute inset-0 w-full h-full object-cover"
  />

  {/* Overlay (text/button etc.) */}
  <div className="absolute inset-0 flex items-center justify-center">
    {/* content here */}
  </div>
</section>


<M/>
<section className="w-full py-16 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

          {/* Left Image */}
          <div>
            <img
              src="/assets/simh1.svg"
              alt="About"
              className="w-full rounded-xl object-cover"
            />
          </div>

          {/* Right Content */}
          <div>
            <button className='border border 1 border-[#51C5D0] text-[#51C5D0] rounded-full p-2 px-4 hover:bg-[#51C5D0] hover:text-[#FFFFFF]'>QUALITY CARE</button>
        

            <h2 className="text-[32px] font-bold text-[#1D2453] mb-2">
              Focused Healthcare for Women & Children
            </h2>
            <div className='flex justify-between mb-2'>
                <button className='bg-[#51C5D0] border-none rounded-full p-2 px-4 text-[#FFFFFF]'>Our Objective</button>
                <button className='bg-[#51C5D0] border-none rounded-full p-2 px-4 text-[#FFFFFF]'>Our Goal</button>
                <button className='bg-[#51C5D0] border-none rounded-full p-2 px-4 text-[#FFFFFF]'>Our Heritage</button>

            </div>

            <p className="text-[#0E2A46] text-[20px] mb-6">
              Simpson Healthcare is a specialized healthcare vertical
operating under the umbrella of Swasth Sampada
Healthcare, the core business division of Swasth Sampada
Group
            </p>
            <p className="text-[#0E2A46] text-[20px]">
                Established with a mission to address the unique healthcare
needs of women and children, Simpson Healthcare brings
together scientific expertise, ethical pharmaceutical
practices, and compassionate care. Our division is
committed to supporting healthcare professionals with
high-quality, targeted medical solutions that enhance
maternal wellbeing and child development
            </p>

            <section className="w-full py-5 bg-white">
      <div className="">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 items-center">

          {/* Left Image */}
          <div>
            <img
              src="/assets/simh3.svg"
              alt="Feature"
              className="w-full rounded-xl object-cover"
            />
          </div>

          {/* Right Content */}
          <div>
            <h2 className="text-[25px] font-semibold text-[#1D2453] mb-3">
              Key Focus Areas
            </h2>

            <ul className="space-y-1 text-[#1D2453] text-[18px]">
              <li className="flex items-start gap-4">
  <span className="flex-shrink-0 w-6 h-6 flex items-center justify-center rounded-full bg-[#51C5D0]">
    <Check size={16} className="text-white" />
  </span>
  <span className="text-gray-700">
    Maternal & women’s healthcare solutions
  </span>
</li>


             <li className="flex items-start gap-4">
  <span className="flex-shrink-0 w-6 h-6 flex items-center justify-center rounded-full bg-[#51C5D0]">
    <Check size={16} className="text-white" />
  </span>
  <span className="text-gray-700">
    Pediatric health and nutrition support
  </span>
</li>


              <li className="flex items-start gap-4">
  <span className="flex-shrink-0 w-6 h-6 flex items-center justify-center rounded-full bg-[#51C5D0]">
    <Check size={16} className="text-white" />
  </span>
  <span className="text-gray-700">
    Evidence-based pharmaceutical formulations
  </span>
</li>

<li className="flex items-start gap-4">
  <span className="flex-shrink-0 w-6 h-6 flex items-center justify-center rounded-full bg-[#51C5D0]">
    <Check size={16} className="text-white" />
  </span>
  <span className="text-gray-700">
    Ethical, patient-first medical practices
  </span>
</li>

            </ul>
          </div>

        </div>
      </div>
    </section>
            
          </div>

        </div>
      </div>
    </section>
     <section className="w-full py-16 bg-[#1D2453] text-[#FFFFFF]">
      <div className=" mx-auto">

        {/* Top Heading */}
        <h2 className="text-[32px] font-bold text-center">
          Before Care, After Confidence
        </h2>

        {/* Buttons */}
        <div className="flex justify-center gap-4 mt-6">
          <button className="px-6 py-2 bg-[#51C5D0] text-white rounded-full font-medium hover:opacity-90 transition">
            Our Mission
          </button>
          <button className="px-6 py-2 border border-[#51C5D0] text-[#51C5D0] rounded-full font-medium hover:bg-[#51C5D0] hover:text-white transition">
            Our Vision
          </button>
        </div>

        {/* Horizontal Line */}
        <div className="flex justify-center mt-8">
          <span className="w-full h-[1px] bg-[#FFFFFF] rounded-full"></span>
        </div>

        {/* Content */}
        <div className="max-w-7xl mx-auto px-6">
  <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mt-14">

    {/* Left Image */}
    <div>
      <img
        src="/assets/simh4.svg"
        alt="Approach"
        className="w-full rounded-xl object-cover"
      />
    </div>

    {/* Right Content */}
    <div>
      <h3 className="text-[32px] font-semibold mb-4">
        Our Areas of Expertise
      </h3>
      <h5 className='text-[25px]'>Child Health & Pediatrics</h5>
      <p className="text-[18px] mb-6">
        Our pediatric portfolio is designed to support safe growth,
immunity, and developmental milestones, ensuring that every
child receives the best start in life.
      </p>

      <h3 className="text-[32px] font-semibold ">
        Gynecology (GYN)
      </h3>
      <p className="text-[18px]">
        We focus on providing reliable and patient-centric solutions for
women’s health across all life stages, including reproductive care,
hormonal health, and preventive wellness
      </p>
    </div>

  </div>
</div>

      </div>
    </section>
     <section className="relative w-full py-16 text-[#1D2453]">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: "url('/assets/ff5.svg')" }}
      />

      <div className="absolute inset-0 bg-gradient-to-r from-[#F4FEFF]/90 to-[#FFFFFF]/90" />
     
     
      <div className="relative max-w-7xl mx-auto px-6 space-y-0">        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center mt-[50px]">
          
          <div>
            <img
              src="/assets/simh5.svg"
              alt="Healthcare"
              className="w-full rounded-xl"
            />
          </div>

         
          <div className="text-left">
            <h2 className="text-[32px] font-bold">
             Our Commitment
            </h2>
            <p className="text-[25px] mb-4">
            At Simpson Healthcare, we believe that women
and children deserve specialized attention and
tailored solutions. Every product and initiative is
guided by compassion, responsibility, and a
deep understanding of healthcare challenges
faced by families today.
            </p>
          </div>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          <div className="text-left">
            <h2 className="text-[32px] font-bold">
              Our Parent Division
            </h2>
            <p className="text-[25px] mb-4">
             Simpson Healthcare is a proud sub-division of
Swasth Sampada Healthcare, the flagship
healthcare arm of Swasth Sampada Group
committed to delivering ethical pharmaceutical
solutions and wellness-driven outcomes across
India.
            </p>
            <p className="text-[25px]">Together, we strive to strengthen the healthcare
ecosystem with integrity, innovation, and care.</p>
          </div>

          {/* Image */}
          <div>
            <img
              src="/assets/simh6.svg"
              alt="Patient Care"
              className="w-full rounded-xl"
            />
          </div>
        </div>

      </div>
    </section>
    <section className="w-full bg-[#1D2453] py-9  text-[#FFFFFF]">
  <div className="max-w-7xl mx-auto px-6">
    
    <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
      
      {/* Left Content */}
      <div className="md:w-2/3">
        <h2 className="text-3xl md:text-4xl  font-bold mb-4">
          Nurturing Health from the Very Beginning
        </h2>
        <p className="text-lg leading-relaxed">
          Simpson Healthcare is dedicated to advancing women and child care—where every solution delivered today builds a healthier tomorrow.
        </p>
      </div>

      {/* Right Button */}
      <div className="md:w-1/3 flex md:justify-end">
        <button onClick={() => setShowPopup(true)} className="rounded-full bg-[#51C5D0] text-white px-8 py-4 text-lg font-medium transition">
          Connect with Us
        </button>
      </div>

    </div>

  </div>
</section>
<Testimonials/>
<BlogSection/>
<FAQSection/>
<Contact/>
<Footer logo="/assets/logoh.jpeg"/>
{showPopup && <PopupForm onClose={() => setShowPopup(false)} />}


    </div>
  )
}

export default Simpsonhealthcare
