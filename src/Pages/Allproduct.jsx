import React from "react";
import { FaArrowRight } from "react-icons/fa";
import { FiArrowRight } from "react-icons/fi";
import { FaBars, FaTimes } from "react-icons/fa";

// import { IoIosArrowForward } from "react-icons/io";
// import { MdArrowForwardIos } from "react-icons/md";
import { Link } from "react-router-dom";
import Footer from "../Components/Footer";
import { IoIosArrowDown, IoIosArrowForward } from "react-icons/io";
import  { useState } from "react";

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


const ProductHero = () => {


  const blogs = [
  {
    id: 1,
    slug: "entrarich-10",
    image: "assets/mdc.jpeg",
    title: "Entrarich 10",
    desc: "We Are First To Give In This Combination. The Contains"
  },
  {
    id: 2,
    slug: "entrarich-kid",
    image: "assets/ent.jpeg",
    title: "Entrarich Kid",
    desc: "We Are First To Give In This Combination."
  },
  {
    id: 3,
    slug: "baby-c-drop",
    image: "assets/babyc.jpeg",
    title: "BABY-C DROP",
    desc: "Linezolid is used to treat infections, including pneumonia and infections of the skin."
  },
  {
    id: 4,
    slug: "baby-d3-nano-shot",
    image: "assets/babyd.jpeg",
    title: "BABY D3 NANO SHOT",
    desc: "Linezolid is used to treat infections, including pneumonia and infections of the skin."
  },
  {
    id: 5,
    slug: "baby-d3-drop",
    image: "assets/baby3.jpeg",
    title: "BABY D3 DROP",
    desc: "Linezolid is used to treat infections, including pneumonia and infections of the skin."
  },
  {
    id: 6,
    slug: "addzoled",
    image: "assets/addz.jpeg",
    title: "ADDZOLED",
    desc: "Linezolid is used to treat infections, including pneumonia and infections of the skin."
  },
  {
    id: 7,
    slug: "womoset-cr-10",
    image: "assets/7.jpeg",
    title: "WOMOSET CR 10",
    desc: "Regulating the growth and shedding of the womb lining."
  },
  {
    id: 8,
    slug: "chirofit-f",
    image: "assets/8.jpeg",
    title: "CHIROFIT-F",
    desc: "Supports hormonal balance and overall reproductive health."
  },
  {
    id: 9,
    slug: "ss-zyne",
    image: "assets/9.jpeg",
    title: "SS-ZYNE",
    desc: "Brush border enzyme which hydrolyses starches and disaccharides."
  },
  {
    id: 10,
    slug: "doxifrist",
    image: "assets/10.jpeg",
    title: "DOXIFRIST",
    desc: "Help Baby’s Brain, Skull And Spinal Cord Develop Properly In Pregnancy"
  },
  {
    id: 11,
    slug: "metmayo-p",
    image: "assets/11.jpeg",
    title: "METMAYO P",
    desc: "May aid in reducing symptoms related to Polycystic Ovary Syndrome."
  },
  {
    id: 12,
    slug: "woomcal-xt",
    image: "assets/12.jpeg",
    title: "WOOMCAL-XT",
    desc: "Calcium Citrate Malate is a water-soluble calcium supplement."
  }
];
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
    <section className="relative w-full h-[400px]">
      <img
        src="assets/hhimg.png" 
        alt="Our Product"
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-black/10"></div>
      <div className="relative z-10 flex items-center justify-center h-full">
        <h1 className="text-white -pt-2 text-4xl md:text-6xl font-bold">
          Our Product
        </h1>
      </div>
    </section>
    <section className="w-full py-16 px-6 bg-[#F1F1F1]">
      <div className="max-w-7xl mx-auto">

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
         {blogs.map((blog) => (
  <Link to={`/product/${blog.slug}`} key={blog.id}>
    <div className="bg-[#F1F1F1] rounded-2xl shadow-[0_0_8px_rgba(0,0,0,0.5)] transition overflow-hidden cursor-pointer">
      
      <img
        src={blog.image}
        alt={blog.title}
        className="w-full h-[220px] object-cover"
      />

      <div className="p-9 flex items-center justify-between">
        <div className="pr-4">
          <h3 className="text-[25px] font-semibold mb-2">
            {blog.title}
          </h3>
          <p className="text-[18px] line-clamp-2">
            {blog.desc}
          </p>
        </div>

        <div className="cursor-pointer p-4 h-14 flex items-center justify-center rounded-full border border-black text-black">
          <IoIosArrowForward className="text-4xl" />
        </div>
      </div>

    </div>
  </Link>
))}
        </div>

      </div>
      <div className="flex justify-center mt-10">
  {/* <Link to="/Allproduct">
    <button className="bg-[#1D2453] text-white px-8 py-3 font-medium rounded-xl hover:bg-[#141a3a] transition">
      Product
    </button>
  </Link> */}
</div>
    </section>
    <Footer logo="/assets/newlogobg.png" />
    </>
  );
};

export default ProductHero;