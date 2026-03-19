import React, { useState } from "react";
import PopupForm from "./Popupform";
import { Link } from "react-router-dom";

function Footer({ logo }) {
  const [showPopup, setShowPopup] = useState(false);

  return (
    <>
      <footer className="bg-[#1D2453] text-white pt-20 pb-10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">

            <div className="lg:col-span-1">
              <img
  src={logo}
  alt="Sampada Group"
  className="mb-4 rounded-xl bg-white h-[100px]"
/>

              <p className="text-sm text-gray-300 leading-relaxed">
                Sampada Group is committed to delivering premium interior
                and lifestyle solutions with quality craftsmanship and
                customer-first approach.
              </p>
            </div>

            {/* COLUMN 2 */}
            <div>
              <h4 className="text-lg font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-gray-300 text-sm">
                <li><a href="#" className="hover:text-white">About Us</a></li>
                <li><a href="#" className="hover:text-white">Our Team</a></li>
                <li><a href="#" className="hover:text-white">Careers</a></li>
                <li><a href="#" className="hover:text-white">Blog</a></li>
              </ul>
            </div>

            {/* COLUMN 3 */}
          <div>
  <h4 className="text-lg font-semibold mb-4">Services</h4>
  <ul className="space-y-2 text-gray-300 text-sm">
    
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
            <div>
              <h4 className="text-lg font-semibold mb-4">Contact</h4>
              <ul className="space-y-3 text-gray-300 text-sm">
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

              {/* Button Example */}
              <button
                onClick={() => setShowPopup(true)}
                className="mt-4 bg-[#51C5D0] px-4 py-2 rounded-full text-white hover:bg-[#3bb3bf] transition"
              >
                Connect with Us
              </button>
            </div>

          </div>

          {/* Bottom */}
          <div className="border-t border-white/20 mt-12 pt-6 text-center text-sm text-gray-400">
            © {new Date().getFullYear()} Sampada Group. All rights reserved.
          </div>
        </div>
      </footer>

      {/* Popup */}
      {showPopup && <PopupForm onClose={() => setShowPopup(false)} />}
    </>
  );
}

export default Footer;