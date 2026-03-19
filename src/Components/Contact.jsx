import React, { useState } from "react";
import axios from "axios";
import PopupForm from "./Popupform";

function Contact() {
  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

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
  
   const [open, setOpen] = useState(false);
    const [showPopup, setShowPopup] = useState(false); 

  return (
    
    <div>
      <section id="contact-section" className="py-20 bg-[#51C5D0] text-white">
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
                <button onClick={() => setShowPopup(true)}  className="px-8 py-1 bg-[#FFFFFF] text-[#51C5D0] rounded-xl">
                  Explore Our World »
                </button>

                <button onClick={() => setShowPopup(true)} className="px-8 py-1 bg-[#51c5D0] text-white rounded-xl shadow-xl">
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

                  {/* MESSAGE */}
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

                  {/* BUTTON */}
                  <button
                    type="submit"
                    disabled={loading}
                    className={`w-full font-bold py-4 rounded-xl uppercase tracking-widest transition-all ${
                      loading
                        ? "bg-gray-400 cursor-not-allowed"
                        : "bg-[#51C5D0] hover:bg-[#3eaab5] text-white"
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
          {showPopup && <PopupForm onClose={() => setShowPopup(false)} />}
    </div>
  );
}

export default Contact;