import React from "react";
import { FaArrowRight } from "react-icons/fa";
import { FiArrowRight } from "react-icons/fi";
import { IoIosArrowForward } from "react-icons/io";
// import { MdArrowForwardIos } from "react-icons/md";
import { Link } from "react-router-dom";

const OurProduct = () => {
  
  const blogs = [
  {
    id: 1,
    slug: "entrarich-10",
    image: "/assets/mdc.jpeg",
    title: "Entrarich 10",
    desc: "We Are First To Give In This Combination. The Contains"
  },
  {
    id: 2,
    slug: "entrarich-kid",
    image: "/assets/ent.jpeg",
    title: "Entrarich Kid",
    desc: "We Are First To Give In This Combination."
  },
  {
    id: 3,
    slug: "baby-c-drop",
    image: "/assets/babyc.jpeg",
    title: "BABY-C DROP",
    desc: "Linezolid is used to treat infections..."
  },
  {
    id: 4,
    slug: "baby-d3-nano-shot",
    image: "/assets/babyd.jpeg",
    title: "BABY D3 NANO SHOT",
    desc: "Linezolid is used to treat infections..."
  },
  {
    id: 5,
    slug: "baby-d3-drop",
    image: "/assets/baby3.jpeg",
    title: "BABY D3 DROP",
    desc: "Linezolid is used to treat infections..."
  },
  {
    id: 6,
    slug: "addzoled",
    image: "/assets/addz.jpeg",
    title: "ADDZOLED",
    desc: "Linezolid is used to treat infections..."
  }
];

  return (
    <section className="w-full py-16 px-6 bg-[#F1F1F1]">
      <div className="max-w-7xl mx-auto">

        <h2 className="text-[32px] font-bold text-center mb-12">
          Our Product
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {blogs.map((blog) => (
  <Link to={`/product/${blog.slug}`} key={blog.id}>
    <div className="bg-[#F1F1F1] rounded-2xl shadow-[0_0_8px_rgba(0,0,0,0.5)] overflow-hidden cursor-pointer">
      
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
  <Link to="/Allproduct">
    <button className="bg-[#1D2453] text-white px-8 py-3 font-medium rounded-xl hover:bg-[#141a3a] transition">
      Product
    </button>
  </Link>
</div>
    </section>
  );
};

export default OurProduct;