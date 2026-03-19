import React from 'react'
import M from '../Components/M'
import  { useState } from "react";
import { Link } from "react-router-dom";
import { FaBars, FaTimes } from "react-icons/fa";

import { FaCheckCircle } from "react-icons/fa";
import { FaArrowRight } from "react-icons/fa";
import Testimonials from '../Components/Testimonials'
import BlogSection from '../Components/Blogpost'
import FAQSection from '../Components/Faq'
import Contact from '../Components/Contact'
import Footer from '../Components/Footer'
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


const services = [
    {
      icon: "assets/h.svg",
      title: "Integrated Wellness Ecosystem",
      description: "Build modern and responsive websites with latest technologies.",
    },
    {
      icon: "assets/i.svg",
      title: "Purpose-Driven Innovation",
      description: "Design user-friendly interfaces and engaging experiences.",
    },
    {
      icon: "assets/Glyph.svg",
      title: "Ethical Quality Leadership",
      description: "Boost your website traffic and improve search engine rankings.",
    },
    {
      icon: "assets/Vector.svg",
      title: "Scalable & Future-Ready Model",
      description: "24/7 customer support to help you with all queries.",
    },
  ];


  const cards = [
    {
      img: "/assets/lpr.svg",
      title: "Renewable Energy",
      desc: "Clean power solutions integrating wind and green technologies.",
    },
    {
      img: "/assets/lps.svg",
      title: "Solar & Wind Maintenance",
      desc: "Preventive servicing to ensure maximum energy output.",
    },
    {
      img: "/assets/lpc.svg",
      title: "Energy Saving Devices",
      desc: "Smart systems that optimize power usage efficiently.",
    },
    {
      img: "/assets/lpe.svg",
      title: "Wind Eco-Power",
      desc: "Wind-based generation supporting EV charging networks.",
    },
  ];



function Windandrenewable() {
  const [open, setOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const [showPopup, setShowPopup] = useState(false); 
  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  // ✅ VALIDATION FUNCTION
  const validate = () => {
    let newErrors = {};

    if (!name.trim()) {
      newErrors.name = "Name is required";
    }

    if (!/^[6-9]\d{9}$/.test(mobile)) {
      newErrors.mobile = "Enter valid 10-digit mobile number";
    }

    if (!/^\S+@\S+\.\S+$/.test(email)) {
      newErrors.email = "Enter valid email";
    }

    if (message.trim().length < 5) {
      newErrors.message = "Message must be at least 5 characters";
    }

    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // ✅ Run validation
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setLoading(true);

    // ✅ FIXED DATA (match backend)
    const dataToSend = {
      name,
      phone: mobile, // 🔥 important fix
      email,
      message,
      date: new Date().toISOString().split("T")[0], // auto date
    };

    try {
      const response = await axios.post(
        "https://sampadabackend.onrender.com/contact", // 🔥 correct port
        dataToSend
      );

      alert("Success: " + response.data.message);

      // Clear form
      setName("");
      setMobile("");
      setEmail("");
      setMessage("");
      setErrors({});
    } catch (error) {
      const errorMsg =
        error.response?.data?.message || "Cannot connect to server!";
      alert(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  return (
    
    <>
    
     <div className='flex flex-col md:flex-row justify-around bg-[rgb(21,150,75)] text-[#ffffff] py-2'>
       
        <h3 className='pl-[20px] text-[18px]'>Welcome to the Swasth Sampada Group</h3>
        <div className='flex items-center'>
            <div className='mr-[20px] flex items-center gap-[10px]'>
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
              <a href="tel:+917317773607" className='text-[#ffffff] no-underline hover:opacity-80 transition-opacity'>
                7317773607
              </a>
            </div>

          
            <div className='flex items-center gap-[10px]'>
      
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"></rect><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path></svg>
              <a href="mailto:admin@swasthsampada.in" className='-pt-2 text-[#ffffff] no-underline hover:opacity-80 transition-opacity'>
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
                <img src="/assets/windlogo.jpeg" alt="Logo" className="h-[88px]" />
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
   <section className="relative w-full h-[13vh] sm:h-[20vh] md:h-[20vh] lg:h-[65vh] flex items-center justify-center shadow-inner">
  <img
    src="/assets/wd1.svg"
    alt="Banner"
    className="w-full h-full object-cover object-center block"
  />

  {/* Overlay (Title/Button etc.) */}
  <div className="absolute inset-0 flex items-center justify-center">
    {/* content here */}
  </div>
</section>

    {/* <M/> */}

    <div>
      <section className="py-14 bg-[rgb(21,150,75)]">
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

              <h3 className="text-[20px] font-semibold text-left mt-5 lg:mt-0">{service.title}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
    </div>
    <section className="w-full py-14 mt-10">
  <div className="max-w-7xl mx-auto px-4">
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
      

      <div className="relative">
        
        <button onClick={() => setShowPopup(true)} className="absolute -top-16 left-4 bg-white text-[#51C5D0] px-5 py-2 rounded-full border border-1 border-[#51C5D0]  text-sm font-semibold">
          About Us
        </button>

        <img
          src="/assets/lp1.svg"
          alt="About"
          className="w-full h-[380px] md:h-[450px] object-cover rounded-2xl"
        />
      </div>

      {/* Right Content */}
      <div>
        <h2 className="text-[32px] font-semibold text-[#1D2453]">
          Wind Energy & Renewable Energy Division
        </h2>

        <p className="text-[20px] text-[#0E2A46] leading-relaxed">
          Sampada Group’s Wind & Renewable Energy Division is committed to
building a greener future through advanced wind power generation and
EV charging infrastructure. By integrating smart renewable
technologies, we help businesses and communities reduce carbon
emissions while achieving long-term energy independence.
        </p>

        {/* 2 row / 2 column list */}
<div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
  {[
    "24/7 Customer Support",
    "Expert Engineering Team",
    "Lower Energy Costs",
    "Energy Independence",
  ].map((item, index) => (
    <div
      key={index}
      className="flex items-start gap-3 bg-[#EFF2FB] rounded-xl px-4 py-4"
    >
      <FaCheckCircle className="mt-1 text-[#51C5D0] text-lg shrink-0" />
      <p className="text-gray-700">{item}</p>
    </div>
  ))}
</div>

<div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
  <div className="flex items-center gap-4 bg-white rounded-2xl p-4 shadow-sm">
    <img
      src="/assets/lp2.svg"
      alt="Team"
      className="w-16 h-16 rounded-xl object-cover"
    />
    <div>
      <h4 className="text-[32px] font-semibold text-[#0E2A46]">456K+</h4>
      <p className="text-[#0E2A46]  text-[18px]">
        Renewable energy
generated through
optimized wind.
      </p>
    </div>
  </div>

  <div className="flex items-center gap-4 bg-white rounded-2xl p-4 shadow-sm">
    <img
      src="/assets/lp3.svg"
      alt="Support"
      className="w-16 h-16 rounded-xl object-cover"
    />
    <div>
      <h4 className="text-[32px] font-semibold text-[#0E2A46]">97%</h4>
      <p className="text-[#0E2A46]  text-[18px]">
        Customer satisfaction
through reliable
renewable delivery.
      </p>
    </div>
  </div>
</div>
      </div>
    </div>
  </div>
</section>
<section className="w-full py-16">
      <div className="max-w-7xl mx-auto">
        {/* Wrapper must be relative for absolute cards */}
        <div className="pl-9 relative grid grid-cols-1 xl:grid-cols-2 gap-10 xl:gap-60 items-center bg-[#F0FAFF] rounded-2xl">
          
          {/* Left Content */}
          <div className="lg:pr-16">
            <button onClick={() => setShowPopup(true)} className="text-[#51C5D0] px-5 py-2 rounded-full border border-[#51C5D0] font-semibold">
              Our Focus
            </button>

            <h2 className="mt-5 text-[32px]  font-bold text-[#1D2453] leading-tight">
             Complete renewable
energy solutions with
smart maintenance
            </h2>

            <button onClick={() => setShowPopup(true)} className="mt-7 inline-flex items-center gap-2 bg-[#51C5D0] text-white px-7 py-3 rounded-full font-semibold shadow-md">
              Connect With us <FaArrowRight />
            </button>
          </div>

          {/* Right Image */}
          <div className="lg:pl-16">
            <img
              src="/assets/lp4.svg"
              alt="Solar"
              className="w-full h-[420px] md:h-[600px] object-cover rounded-2xl"
            />
          </div>

         
        {/* Cards: normal flow on small screens, absolute in middle on xl */}
<div className="mt-8 xl:mt-0 xl:absolute xl:right-[10%] xl:top-1/2 xl:-translate-x-1/2 xl:-translate-y-1/2 w-full xl:max-w-md">
  <div className="space-y-4 px-0 xl:px-3">
    {cards.map((c, i) => (
      <div
        key={i}
        className="bg-white rounded-2xl shadow-lg border p-4 flex items-start gap-4"
      >
        <img src={c.img} alt={c.title} className="w-12 h-12 object-contain" />
        <div>
          <h4 className="text-[25px] font-semibold text-[#1D2453]">{c.title}</h4>
          <p className="mt-1 text-[20px] text-[#1D2453] leading-relaxed ">{c.desc}</p>
        </div>
      </div>
    ))}
  </div>
</div>


        </div>
      </div>
    </section>
    <Testimonials/>
<BlogSection/>
 <section className="py-20 bg-[rgb(21,150,75)] text-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex flex-col lg:flex-row items-center gap-16">

            {/* LEFT CONTENT */}
            <div className="lg:w-1/2">
              <h2 className="text-[32px] font-semibold tracking-tight">
                Join Our Journey:
              </h2>
              <p className="text-[22px] text-[#FFFFFF] mb-10">
                We’re always looking for bright minds and purpose
                driven collaborators. Explore career opportunities
                and grow with a company committed to real impact.
              </p>

              <h2 className="text-[32px] font-semibold tracking-tight">
                Connect With Us:
              </h2>
              <p className="text-[22px] text-[#FFFFFF] mb-10">
                Reach out to learn more about our services,
                partnerships, and initiatives.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <button onClick={() => setShowPopup(true)} className="px-8 py-1 bg-[#FFFFFF] text-green-600 rounded-xl">
                  Explore Our World
                </button>

                <button onClick={() => setShowPopup(true)} className="px-8 py-1 bg-[#FFFFFF] text-green-600 rounded-xl shadow-xl">
                  Book An Appointment
                </button>
              </div>
            </div>

            {/* RIGHT FORM */}
            <div className="lg:w-1/2 w-full">
              <div className="bg-white p-8 rounded-3xl shadow-2xl">
                <h3 className="text-2xl font-bold text-center text-[#1D2453] mb-6">
                  Enquire Now
                </h3>

                <form onSubmit={handleSubmit} className="space-y-4">

                  {/* NAME */}
                  <input
                    type="text"
                    placeholder="Enter Your Name*"
                    value={name}
                    className="w-full px-4 py-3 rounded-xl bg-gray-100 text-gray-800 focus:outline-[#51C5D0]"
                    onChange={(e) => setName(e.target.value)}
                  />
                  {errors.name && (
                    <p className="text-red-500 text-sm">{errors.name}</p>
                  )}

                  {/* MOBILE */}
                  <input
                    type="tel"
                    placeholder="Enter Your Mobile No*"
                    value={mobile}
                    className="w-full px-4 py-3 rounded-xl bg-gray-100 text-gray-800 focus:outline-[#51C5D0]"
                    onChange={(e) => setMobile(e.target.value)}
                  />
                  {errors.mobile && (
                    <p className="text-red-500 text-sm">{errors.mobile}</p>
                  )}

                  {/* EMAIL */}
                  <input
                    type="email"
                    placeholder="Email*"
                    value={email}
                    className="w-full px-4 py-3 rounded-xl bg-gray-100 text-gray-800 focus:outline-[#51C5D0]"
                    onChange={(e) => setEmail(e.target.value)}
                  />
                  {errors.email && (
                    <p className="text-red-500 text-sm">{errors.email}</p>
                  )}

                  <textarea
                    placeholder="Message*"
                    rows="4"
                    value={message}
                    className="w-full px-4 py-3 rounded-xl bg-gray-100 text-gray-800 focus:outline-[#51C5D0]"
                    onChange={(e) => setMessage(e.target.value)}
                  />
                  {errors.message && (
                    <p className="text-red-500 text-sm">{errors.message}</p>
                  )}

                  <button
                    type="submit"
                    disabled={loading}
                    className={`w-full font-bold py-4 rounded-xl uppercase tracking-widest transition-all ${
                      loading
                        ? "bg-[rgb(21,150,75)] cursor-not-allowed"
                        : "bg-[rgb(21,150,75)] bg-[rgb(15, 112, 56)] text-white"
                    }`}
                  >
                    {loading ? "Sending..." : "Submit"}
                  </button>

                </form>
              </div>
            </div>

          </div>
        </div>
      </section>
<FAQSection/>
{/* <Contact/> */}

{/* <Footer/> */}
<footer className="bg-[rgb(21,150,75)] text-white pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">

      
          <div className="lg:col-span-1">
            <img
              src="/assets/windlogo.jpeg"
              alt="Sampada Group"
              className="mb-4 rounded-xl bg-white h-[100px] "
            />
            <p className="text-sm text-[#FFFFFF] leading-relaxed">
              Sampada Group is committed to delivering premium interior
              and lifestyle solutions with quality craftsmanship and
              customer-first approach.
            </p>
          </div>

          {/* COLUMN 2 */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Company</h4>
            <ul className="space-y-2 text-[#FFFFFF] text-sm">
              <li><a href="#" className="hover:text-white">About Us</a></li>
              <li><a href="#" className="hover:text-white">Our Team</a></li>
              <li><a href="#" className="hover:text-white">Careers</a></li>
              <li><a href="#" className="hover:text-white">Blog</a></li>
            </ul>
          </div>

          {/* COLUMN 3 */}
           <div>
            <h4 className="text-lg font-semibold mb-4">Services</h4>
            <ul className="space-y-2 text-[#FFFFFF] text-sm">
              
              <li>
                <Link to="/windandrenewable" className="hover:text-white">
                  Wind and Renewable
                </Link>
              </li>
          
              <li>
                <Link to="/cottagedivision" className="hover:text-white">
                  Cottage Division
                </Link>
              </li>
          
              <li>
                <Link to="/sampadafarm" className="hover:text-white">
                  Sampadafarm
                </Link>
              </li>
          
              <li>
                <Link to="/sampadahealthcare" className="hover:text-white">
                  Sampada Healthcare
                </Link>
              </li>
          
              <li>
                <Link to="/simpsonhealthcare" className="hover:text-white">
                  Simpson Healthcare
                </Link>
              </li>
          
            </ul>
          </div>
          {/* COLUMN 4 */}
    

          {/* COLUMN 5 */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Contact</h4>
             <ul className="space-y-3 text-[#FFFFFF] text-sm">
                {/* <li>📍 Gurugram, Haryana</li> */}
                <li>
                  📞{" "}
                  <a href="tel:+917317773607" className="hover:text-white">
                    7317773607
                  </a>
                </li>
                <li>
                  ✉️{" "}
                  <a href="mailto:admin@swasthsampada.in" className="hover:text-white">
                    admin@swasthsampada.in
                  </a>
                </li>
              </ul>
          </div>

        </div>

        {/* Divider */}
        <div className="border-t border-white/20 mt-12 pt-6 text-center text-sm text-[#FFFFFF]">
          © {new Date().getFullYear()} Sampada Group. All rights reserved.
        </div>

      </div>
    </footer>
    {showPopup && <PopupForm onClose={() => setShowPopup(false)} />}
    </>
  )
}

export default Windandrenewable
