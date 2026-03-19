import React, { useState } from "react";
import axios from "axios";

const PopupForm = ({ onClose }) => {
  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");

  const validate = () => {
    let newErrors = {};

    if (!name.trim()) {
      newErrors.name = "Name is required";
    } else if (name.trim().length < 3) {
      newErrors.name = "Minimum 3 characters required";
    } else if (!/^[A-Za-z\s]+$/.test(name)) {
      newErrors.name = "Name should not contain numbers";
    }

    if (!mobile) {
      newErrors.mobile = "Mobile number is required";
    } else if (!/^\d+$/.test(mobile)) {
      newErrors.mobile = "Only numbers allowed";
    } else if (!/^[6-9]\d{9}$/.test(mobile)) {
      newErrors.mobile = "Enter valid 10-digit mobile number";
    }

    if (!email) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
      newErrors.email = "Enter valid email";
    }

    if (!message.trim()) {
      newErrors.message = "Message is required";
    } else if (message.trim().length < 5) {
      newErrors.message = "Minimum 5 characters required";
    }

    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setLoading(true);
    setSuccess("");

    const dataToSend = {
      name: name.trim(),
      phone: mobile.trim(),
      email: email.trim(),
      message: message.trim(),
      date: new Date().toISOString().split("T")[0],
    };

    try {
      const res = await axios.post(
        "https://sampadabackend.onrender.com/contact",
        dataToSend,
        { timeout: 10000 }
      );

      setSuccess(res.data.message);

      setName("");
      setMobile("");
      setEmail("");
      setMessage("");
      setErrors({});
    } catch (error) {
      alert(error.response?.data?.message || "Server error!");
    } finally {
      setLoading(false);
    }
  };

  const inputClass = (field) =>
    `border p-2 rounded w-full outline-none transition-all
     ${
       errors[field]
         ? "border-red-500 focus:border-red-500"
         : "border-gray-300 focus:border-[#51C5D0]"
     }`;

  return (
    <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-[999] backdrop-blur-sm">
      <div className="bg-white p-6 rounded-lg w-[90%] max-w-md relative shadow-2xl animate-fadeIn">

        <button
          onClick={onClose}
          className="absolute top-2 right-3 text-xl hover:text-red-500 transition"
        >
          ✕
        </button>

        <h2 className="text-xl font-bold mb-4 text-center">
          Book Appointment
        </h2>

        {success && (
          <p className="text-green-600 text-sm text-center mb-3">
            {success}
          </p>
        )}

        <form onSubmit={handleSubmit} className="flex flex-col gap-3">

          <div>
            <input
              type="text"
              placeholder="Full Name"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                setErrors((prev) => ({ ...prev, name: "" }));
              }}
              className={inputClass("name")}
            />
            {errors.name && (
              <p className="text-red-500 text-xs mt-1">{errors.name}</p>
            )}
          </div>

          <div>
            <input
              type="tel"
              placeholder="Mobile Number"
              value={mobile}
              onChange={(e) => {
                setMobile(e.target.value);
                setErrors((prev) => ({ ...prev, mobile: "" }));
              }}
              className={inputClass("mobile")}
            />
            {errors.mobile && (
              <p className="text-red-500 text-xs mt-1">{errors.mobile}</p>
            )}
          </div>

          <div>
            <input
              type="email"
              placeholder="Email Address"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setErrors((prev) => ({ ...prev, email: "" }));
              }}
              className={inputClass("email")}
            />
            {errors.email && (
              <p className="text-red-500 text-xs mt-1">{errors.email}</p>
            )}
          </div>

          <div>
            <textarea
              placeholder="Your Message"
              rows="4"
              value={message}
              onChange={(e) => {
                setMessage(e.target.value);
                setErrors((prev) => ({ ...prev, message: "" }));
              }}
              className={inputClass("message")}
            ></textarea>
            {errors.message && (
              <p className="text-red-500 text-xs mt-1">{errors.message}</p>
            )}
          </div>

          <button
            type="submit"
            disabled={loading}
            className={`py-2 rounded transition text-white font-semibold ${
              loading
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-[#51C5D0] hover:bg-[#3fb3bd]"
            }`}
          >
            {loading ? (
              <span className="flex justify-center items-center gap-2">
                <span className="h-4 w-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                Sending...
              </span>
            ) : (
              "Submit"
            )}
          </button>

        </form>
      </div>
    </div>
  );
};

export default PopupForm;