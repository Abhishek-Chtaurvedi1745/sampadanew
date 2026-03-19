import React from "react";
import Nav from "../Components/Nav";
import M from "../Components/M";
import { Check, Phone } from "lucide-react";
import Testimonials from "../Components/Testimonials";
import BlogSection from "../Components/Blogpost";
import FAQSection from "../Components/Faq";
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

const data = [
    {
      img: "/assets/ff1.svg",
      title: "Ethical pharmaceutical formulations",
    },
    {
      img: "/assets/ff2.svg",
      title: "Preventive and curative healthcare solutions",
    },
    {
      img: "/assets/ff3.svg",
      title: "Patient-centric wellness products",
    },
    {
      img: "/assets/ff4.svg",
      title: "Continuous innovation for better health outcomes",
    }
  ];

function Sampadahealthcare() {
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
                <img src="/assets/logo.svg" alt="Logo" className="h-[88px]" />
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


       <section className="w-full py-20 bg-white">
      <div className=" mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">

      <div className="relative w-full flex justify-center">

  {/* Base Image */}
  <img
    src="/assets/ff7.svg"
    alt="About Main"
    className="relative w-[50%] rounded-2xl shadow-lg"
  />

  {/* Overlay Image */}
  <img
    src="/assets/ff8.svg"
    alt="About Overlay"
    className="
      absolute
      w-[45%]
      rounded-2xl
      shadow-lg

      left-[15%]
      bottom-[-24%]
    "
  />
</div>



         
          <div className="text-left">
         
            <button type="button"  onClick={() => setShowPopup(true)} className="mb-4 inline-block px-5 py-2 text-sm font-semibold text-[#1D2453] border border-2 border-black rounded-full">
              ABOUT US
            </button>

            
            <h2 className="text-[32px] text-[#1D2453]  font-bold mb-4">
              Trusted Care Backed by Science &
Ethics
            </h2>

            <p className="text-[20px] text-[#0E2A46] mb-4">
              Swasth Sampada Healthcare Cure Division is the flagship
and core business arm of the Swasth Sampada Group,
dedicated to delivering high-quality pharmaceutical and
wellness-driven healthcare solutions that improve patient
outcomes every day.
            </p>

            <p className="text-[20px] text-[#0E2A46]">
              Built on strong ethical values and scientific excellence, we
focus on developing safe, effective, and accessible medical
products. By working closely with healthcare professionals,
we ensure every solution meets the highest standards of
quality, compliance, and patient trust.
            </p>
            <section className="w-full py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">

          {/* LEFT: Content */}
          <div className="text-left">
            <h2 className="text-[25px] font-bold text-[#1D2453] mb-6">
              Why Choose Our Healthcare Services
            </h2>

           <ul className="space-y-4">
  <li className="flex items-start gap-3">
    <Check className="mt-1 text-[#1D2453]" size={20} />
    <span className="text-[#1D2453] text-[18px]">
      Experienced and certified medical professionals
    </span>
  </li>

  <li className="flex items-start gap-3">
    <Check className="mt-1 text-[#1D2453]" size={20} />
    <span className="text-[#1D2453] text-[18px]">
      Advanced medical equipment and facilities
    </span>
  </li>

  <li className="flex items-start gap-3">
    <Check className="mt-1 text-[#1D2453]" size={20} />
    <span className="text-[#1D2453] text-[18px]">
      Patient-centered approach and personalized care
    </span>
  </li>

  <li className="flex items-start gap-3">
    <Check className="mt-1 text-[#1D2453]" size={20} />
    <span className="text-[#1D2453] text-[18px]">
      24/7 support and emergency services
    </span>
  </li>
</ul>
</div>

          <div className="flex justify-center lg:justify-end">
            <img
              src="/assets/ff9.svg"
              alt="Healthcare Services"
              className="w-full max-w-md rounded-2xl shadow-lg"
            />
          </div>

        </div>
      </div>
      <div className="bg-[#1D2453] p-5 rounded-xl flex items-center justify-between text-[#FFFFFF] mt-4">
    <div>
  <a
    href="tel:+917347437347"
    className="inline-flex items-center gap-3 bg-[#1D2453] text-white px-5 py-3 rounded-full hover:bg-[#0E2A46] transition"
  >
    <span className="bg-[#51C5D0] p-3 rounded-xl">
      <Phone size={18} />
    </span>
    <span className="font-medium">93483473434</span>
  </a>
</div>

    <div>
        <button onClick={() => setShowPopup(true)} className="bg-[#51C5D0] rounded-full p-3 hover:bg-[#3bb3bf] transition">
  Connect with Us
</button>
    </div>
</div>
    </section>
          </div>

        </div>
      </div>
    </section>
      <M/>
       <section className="w-full py-10">
        <h2 className="text-center text-[32px] font-semibold text-[#000000]">Our Key Focus Areas</h2>
      <div className="max-w-7xl mx-auto px-6 mt-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 ">
          
          {data.map((item, index) => (
            <div
              key={index}
              className="bg-white p-6 rounded-xl shadow-xl hover:shadow-2xl transition"
            >
              {/* Image */}
              <img
                src={item.img}
                alt={item.title}
                className="w-[160px] h-[130px] mb-4"
              />

              {/* Text */}
              <h3 className="text-[20px] font-bold text-[#1D2453] mb-2 text-left">
                {item.title}
              </h3>
            </div>
          ))}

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
        <div className="text-center mb-10">

         <h3 className="text-[32px] font-semibold">Simpson Healthcare</h3>
        <p className="text-[20px]">Operates as a specialized vertical under Swasth Sampada Healthcare with expertise in</p>
        </div>

        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center mt-[50px]">
          
          <div>
            <img
              src="/assets/ff5.svg"
              alt="Healthcare"
              className="w-full rounded-xl"
            />
          </div>

         
          <div className="text-left">
            <h2 className="text-[32px] font-bold">
              Gynecology (GYN)
            </h2>
            <p className="font-medium text-[20px]">Simpson Healthcare Specialized Sub-Division</p>
            <p className="text-[25px] mb-4">
             Simpson Healthcare operates as a specialized
vertical under Swasth Sampada Healthcare,
with a dedicated focus on gynecological care.
Our gynecology portfolio is designed to
address women’s health needs across all life
stages, including reproductive health, hormonal
balance, maternal care, and preventive wellness.
            </p>
            <p className="text-[25px]">We are committed to delivering compassionate,
safe, and targeted solutions that support women’s
well-being with care, precision, and clinical reliability</p>


          </div>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          <div className="text-left">
            <h2 className="text-[32px] font-bold">
              Child Health & Pediatrics
            </h2>
            <p className="font-medium text-[20px]">Simpson Healthcare Specialized Sub-Division</p>
            <p className="text-[25px] mb-4">
             As a focused sub-division under Swasth Sampada
Healthcare, Simpson Healthcare specializes in
pediatric healthcare solutions that promote
healthy growth, strong immunity, and key
developmental milestones.
            </p>
            <p className="text-[25px]">Our pediatric offerings are developed with a gentle,
patient-first approach, ensuring safe, effective,
and reliable support for child development, guided
by compassion, precision, and trust.</p>
          </div>

          {/* Image */}
          <div>
            <img
              src="/assets/ff6.svg"
              alt="Patient Care"
              className="w-full rounded-xl"
            />
          </div>
        </div>

      </div>
    </section>
    <Testimonials/>
    <BlogSection/>
    <FAQSection/>
    <Contact/>
    <Footer logo="/assets/logo.svg"/>

{showPopup && <PopupForm onClose={() => setShowPopup(false)} />}
    </>
  );
}

export default Sampadahealthcare;
