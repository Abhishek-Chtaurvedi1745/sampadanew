import React from "react";
import { useParams } from "react-router-dom";
import { Link } from "react-router-dom";
import { FaBars, FaTimes } from "react-icons/fa"
import Footer from "../Components/Footer";
import  { useState } from "react";
import { IoIosArrowDown, IoIosArrowForward } from "react-icons/io";


const ProductDetail = () => {
  const { slug } = useParams();

  const products = [
    {
    slug: "entrarich-10",
    title: "Entrarich 10",
    heroText: "Entrarich 10",
    fullImage: "/assets/mdc.jpeg",

    heading: "About Entrarich 10",
    description:
      "LACTOBACILLUS ACIDOPHILUS – 0.75BILLION LACTOBACILLUS RAHAMNOSUS – 0.75BILLION BIFIDOBACTERIUM BIFIDUM – 0.75BILLION BIFIDOBACTERIUM LOGUNM – 0.75BILLION STREPTOCOCCUS THERMOPHILLUS -0.50BILLION SACCHAROMYCES BOULARDII -0.50BILLION FUNGAL AMYLASE – 50MG FRUCTO-OLIGOSACCHARIDES -100MG",

    sideImage: "/assets/1img.png",
    // sideTitle: "Key Benefits",
    sideDesc:
      "Helps to restore the balance of gut organisms and flora. It is commonly used for the diagnosis or treatment of bacterial infections, and bacterial vaginosis.  Improved absorption of calcium Help to recover from Lucoriaa.",
      sideImage1: "/assets/1img2.png",
    // sideTitle1: "Key Benefits",
    sideDesc1:
      "We Are First To Give In This Combination. The Contains Fungal Amylase. Fungal amylase: Breaks down oligosaccharides, prevents fermentation by bacteria, hence no gas formation. Help as effective digestive aid. Usage: A Pro biotic that helps to maintain and restore the natural flora in the large and small intestine.",

    gallery: ["/assets/mdc.jpeg"]
  },

  {
    slug: "entrarich-kid",
    title: "Entrarich Kid",
    heroText: "Entrarich Kid",
    fullImage: "/assets/ent.jpeg",

    heading: "Entrarich Kid",
    description:
      "LACTOBACILLUS ACIDOPHILUS – 0.75BILLION LACTOBACILLUS RAHAMNOSUS – 0.75BILLION BIFIDOBACTERIUM BIFIDUM – 0.75BILLION BIFIDOBACTERIUM LOGUNM – 0.75BILLION STREPTOCOCCUS THERMOPHILLUS -0.50BILLION SACCHAROMYCES BOULARDII -0.50BILLION FUNGAL AMYLASE – 50MG FRUCTO-OLIGOSACCHARIDES -100MG",

    sideImage: "/assets/2img.png",
    sideTitle: "Key Benefits",
    sideDesc:
      "Helps to restore the balance of gut organisms and flora. It is commonly used for the diagnosis or treatment of bacterial infections, and bacterial vaginosis.  Improved absorption of calcium Help to recover from Lucoriaa.",
       sideImage1: "/assets/2img2.png",
    sideDesc1:
      "We Are First To Give In This Combination. The Contains Fungal Amylase. Fungal amylase: Breaks down oligosaccharides, prevents fermentation by bacteria, hence no gas formation. Help as effective digestive aid. Usage: A Pro biotic that helps to maintain and restore the natural flora in the large and small intestine.",


    gallery: ["/assets/ent.jpeg"]
  },

  {
    slug: "baby-c-drop",
    title: "BABY-C DROP",
    heroText: "Baby-C Drop",
    fullImage: "/assets/babyc.jpeg",

    heading: "BABY-C DROP",
    description:
      "1.ASCORBIC ACID 100MG -Used For The Growth And Repair Of Tissues In All Parts Of Body -Helps The Body Make Collagen, An Important Protein Used To Make Skin, Cartilage, Ligaments And Blood Vessels -For Healing Wounds And For Repairing And Maintaining Bones And Teeth.",

    sideImage: "/assets/3img1.png",
    sideTitle: "Key Benefits",
    // sideDesc:
    //   "Boosts immunity, supports skin health, and helps fight infections.",

    // gallery: ["/assets/babyc.jpeg"]
  },

  {
    slug: "baby-d3-nano-shot",
    title: "BABY D3 NANO SHOT",
    heroText: "Baby D3 Nano Shot",
    fullImage: "/assets/babyd.jpeg",

    heading: "BABY D3 NANO SHOT",
    description:
      "1.CHOLECALCIFEROL       60000 IU  –     Use To Treat And Prevent Bone Disorders Such As Rickets, Ostomalacia.",

    sideImage: "/assets/4img1.png",
    // sideTitle: "Key Benefits",
    // sideDesc:
    //   "Supports bone strength, improves calcium absorption, and boosts immunity.",

    // gallery: ["/assets/babyd.jpeg"]
  },

  {
    slug: "baby-d3-drop",
    title: "BABY D3 DROP",
    heroText: "Baby D3 Drop",
    fullImage: "/assets/baby3.jpeg",

    heading: "BABY D3 DROP",
    description:
      "1.CHOLECALCIFEROL      800 IU -For Building And Keeping Strong Bones. -Strong Musculoskeletal System",

    sideImage: "/assets/5img1.png",
    // sideTitle: "Key Benefits",
    // sideDesc:
    //   "Promotes strong bones and teeth, supports immune system.",

    // gallery: ["/assets/baby3.jpeg"]
  },

  {
    slug: "addzoled",
    title: "ADDZOLED",
    heroText: "Addzoled",
    fullImage: "/assets/addz.jpeg",

    heading: "ADDZOLED",
    description:
      "Linezolid is used to treat infections, including pneumonia, and infections of the skin . Linezolid is in a class of anti bacterials called oxazolidinones. It works by stopping the growth of bacteria. Antibiotics such as linezolid will not work for colds, flu, and other viral infections.",

    sideImage: "/assets/6img1.png",
    sideTitle: "Key Benefits",
    sideDesc:
      "Linezolid Is An Antibiotic For Post Surgical Bacterial Infections. Its Helps To Recover Fast Wound Heeling And Linezolid Also Helps To Prevent To Kind Of Infections On Suturing Point Upper Skin Infections. Also Use In Vaginal Bacterial InfectionS",

    gallery: ["/assets/addz.jpeg"]
  },

  {
    slug: "womoset-cr-10",
    title: "WOMOSET CR 10",
    heroText: "Womoset CR 10",
    fullImage: "/assets/7.jpeg",

    heading: "WOMOSET CR 10",
    description:
      "1.NORETHISTERONE ACETATE  10MG -Northisterone ( Synthetic Progestin) Works By Mimicking The Effects Of Natural Progesterone( Female Hormone) -Regulating The Growth And Shedding Of The Womb Lining There By Treating Menstrual Irregularities -Regulates Menstrual Cycles And Treat A Wide Range Of Menstrual Disorders Such As Heavy, Painful Periods And Endometriosis",

    sideImage: "/assets/7img1.png",
    sideTitle: "Key Benefits",
    // sideDesc:
    //   "Supports reproductive health and improves hormonal balance.",

    gallery: ["/assets/9.jpeg", "/assets/10.jpeg", "/assets/11.jpeg"]
  },

  {
    slug: "chirofit-f",
    title: "CHIROFIT-F",
    heroText: "Chirofit-F",
    fullImage: "/assets/8.jpeg",

    heading: "CHIROFIT-F",
    description:
      "-Supports Hormonal Balance And Overall Reproductive Health In Women -Promotes Overall Well Being And Energy Levels -May Aid In Reducing Symptoms Related To Polycystic Ovary Syndrome -L- Methyl Foliate Used In Women With Depressive Disorders Related With Foliate Deficiency. -For Health Bones, Muscles, Nerves And To Support The Immune System -To Treat Chromium Deficiency, To Lower Cholesterol, And As A Weight Loss Supplement.",

    sideImage: "/assets/8img1.png",
    sideTitle: "Key Benefits",
    // sideDesc:
    //   "Improves fertility health and hormonal regulation.",

    gallery: ["/assets/8.jpeg"]
  },

  {
    slug: "ss-zyne",
    title: "SS-ZYNE",
    heroText: "SS-ZYNE",
    fullImage: "/assets/9.jpeg",

    heading: "SS-ZYNE",
    description:
      "1. PANCREATIN 170MG. – Pancreatic Enzymes (Lipase, Amylase & Proteases) Supplement Mixes Through With Food And Helps In Digestion. 2. ACTIVATED DIMETHICONE 80MG.– Anti-foaming Medicine – It Disintegrates Gas Bubbles And Allows Easy Passage Of Gas. 3. AMYLASE 15MG 4. PROTEASE 10MG. – Enzymes That Break Down Different Types Of   Macromolecules Into Smaller Building Blocks 5. ALPHA GLOCOSIDASE –  Brush Border Enzyme Which Hydrolyses Starches And Disaccharides To Glucose For Absorption From The Intestine  – It Lowers The Rate Of Glucose Absorption Through Delayed Carbohydrate Digestion And Extended Digestion Time. – Synergistically  Involved  With  Anti-diabetic Drug. – Diagnosis  Of A zoo Spermia To Be Aided By Measurement Of Alpha Glycosides Activity In Seminal Plasma. – Anti Viral Agent To Cure For H.I.V. And Hepatitis-b Infection.",

    sideImage: "/assets/9img1.png",
    sideTitle: "Key Benefits",
    sideDesc:
      "",

    gallery: ["/assets/9.jpeg"]
  },

  {
    slug: "doxifrist",
    title: "DOXIFRIST",
    heroText: "Doxifrist",
    fullImage: "/assets/10.jpeg",

    heading: "DOXIFRIST",
    description:
      "1. DOXYLAMINE SUCCINATE 10MG. – An Anti Histamine That Reduces The Effects Of Histamine, A Natural Chemical In The Body. 2. PYRIDOXIN HYDROCHLORIDE 10MG. -A Form Of Vitamin B6 That Increases The Level Of Vitamin B6. 3.FOLIC ACID  2.5MG.-   Treat Are Prevent Foliate Deficiency Anemia -Help Baby’s Brain, Skull And Spinal Cord Develop Properly In Pregnancy, To Avoid Development Problems ( CALLED NEURAL TUBE DEFFECTS SUCH AS SPINA BIFIDA)  ",

    sideImage: "/assets/10img.png",
    sideTitle: "Key Benefits",
    sideDesc:
      "",

    gallery: ["/assets/10.jpeg"]
  },

  {
    slug: "metmayo-p",
    title: "METMAYO P",
    heroText: "Metmayo P",
    fullImage: "/assets/11.jpeg",

    heading: "METMAYO P",
    description:
      "1.MYO-INOSITOL      550MG 2.D- CHIRO-INOSITOL  13.8MG 3.METFORMIN HYDROCHLORIDE  500MG 4.L-METHYLFOLATE CALCIUM  0.5 MG 5.METHYLCOBALAMIN    750MCG  – Supports Hormonal Balance And Overall Reproductive Health In Women . -Promotes Overall Well Being And Energy Levels. -May Aid In Reducing Symptoms Related To Polycystic Ovary Syndrome. -L- Methyl Foliate Used In Women With Depressive Disorders Related With Foliate Deficiency. -For Health Bones, Muscles, Nerves And To Support The Immune System -To Treat Chromium Deficiency, To Lower Cholesterol, And As A Weight Loss Supplement. -Prevents  Vitamin B12 Deficiency There By Helping In Treating Certain Anemia’s  ANR  Nerve Problems. -Metformin Is Associated With Increased Menstrual Cyclist, Improved Ovulation And A Reduction In  Circulating Androgen Levels. -Metabolic Benefits Are Enhanced  In The Presence Of Weight Loss And Weight Loss It Self May Be Enhanced In The Presence Of Met forming.",

    sideImage: "/assets/11img.png",
    sideTitle: "Key Benefits",
    sideDesc:
      "",

    gallery: ["/assets/11.jpeg"]
  },

  {
    slug: "woomcal-xt",
    title: "WOOMCAL-XT",
    heroText: "Woomcal-XT",
    fullImage: "/assets/12.jpeg",

    heading: "WOOMCAL-XT",
    description:
      "1.CALCIUM CITRATE MALATE   USP 2.EQ. TO ELEMENTAL CALCIUM    500MG 3.VITAMIN D3           2000IU   -Calcium Citrate Malate Is A Water Soluble Calcium Supplement -Its Bioavailability Stains From Its Water Solubility And Its Method Of Dissolution -Slightly More Bio available Than Other Form Of Calcium Supplements. – Vitamin D3 Increases Intestinal Absorption Of Calcium – Works By Helping The Body To Use More Of The Calcium Found In Foods Or Supplements.",

    sideImage: "/assets/12img.jpeg",
    sideTitle: "Key Benefits",
    sideDesc:
      "",

    gallery: ["/assets/12.jpeg"]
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


  const product = products.find((item) => item.slug === slug);

  if (!product) {
    return <h2 className="text-center mt-10">Product Not Found</h2>;
  }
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
          src="/assets/hhimg.png" 
          alt="Header"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/10"></div>

        <div className="absolute inset-0 flex items-center justify-center">
          <h1 className="text-white text-4xl md:text-6xl font-bold">
            {product.heroText}
          </h1>
        </div>
      </section>

      <section className="w-full h-screen">
        <img
          src={product.fullImage}
          alt="lkjhgfddpa"
          className="w-full rounded-xl p-9 h-full object-cover"
        />
      </section>

      <section className="py-16 px-6 text-center max-w-7xl mx-auto">
        <h2 className="text-3xl font-bold mb-4">
          {product.heading}
        </h2>
        <p className="text-gray-600 text-lg">
          {product.description}
        </p>
      </section>

      <section className="py-16 px-6 max-w-7xl mx-auto grid md:grid-cols-2 gap-10 items-center">
        
        <img
          src={product.sideImage}
          alt=""
          className="w-full h-[400px] object-cover rounded-xl"
        />

        <div>
          {/* <h2 className="text-3xl font-bold mb-4">
            {product.sideTitle}
          </h2> */}
          <p className="text-gray-600 text-lg">
            {product.sideDesc}
          </p>
        </div>
      </section>

      <section className="py-16 px-6 max-w-7xl mx-auto grid md:grid-cols-2 gap-10 items-center">
        
         {/* <div>
          <h2 className="text-3xl font-bold mb-4">
            {product.sideTitle1}
          </h2>
          <p className="text-gray-600 text-lg">
            {product.sideDesc1}
          </p>
        </div>

        <img
          src={product.sideImage1}
          alt=""
          className="w-full h-[400px] object-cover rounded-xl"
        /> */}

      </section>

      <section className="py-16 px-6 max-w-7xl mx-auto">
  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 justify-items-center">
    
    <div className="flex justify-center">
      <img src="/assets/corr.png" alt="" className="mx-auto" />
    </div>

    <div className="flex justify-center">
      <img src="/assets/hrt.png" alt="" className="mx-auto" />
    </div>

    <div className="flex justify-center">
      <img src="/assets/ppr.png" alt="" className="mx-auto" />
    </div>

  </div>
</section>
      <Footer logo="/assets/newlogobg.png" />
    </>
  );
};

export default ProductDetail;