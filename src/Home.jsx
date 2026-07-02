import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Header from "./assets/Header.jsx";
import Footer from "./assets/Footer.jsx";
//import QuotePage from "./quote";
//import HomeIMG from "./assets/meintenance.png";
import HomeImage from "./assets/HomeImage.png";
import Brick from "./assets/brickWork.png";
import Wood from "./assets/woodWork.png";
import Renovation from "./assets/renovation2.png";
import Painting from "./assets/painting3.png";
import Roofing from "./assets/roofing.png";
import BackYard from "./assets/backyard.png";
import LaundryIMG from "./assets/wooding.png";
import Flooring from "./assets/flooring.png";
import Ppainting from "./assets/ppainting.png";
import Roofing2 from "./assets/roofing2.png";
import Stairs from "./assets/woodStairs2.png";
import HomeRenov from "./assets/brickRenovation.png";
//import AboutBack from "./assets/AboutBack.png";

import "./index.css";

function HomePage() {
  const onNav = useNavigate();
  return (
    <div>
      {/* Hero Section */}
      <div className="relative mx-0 h-screen overflow-hidden ">
        <img
          src={HomeImage}
          alt="Landing"
          className="absolute inset-0 w-full h-screen object-cover z-0"
        />
        <div className="relative  px-8 max-w-3xl flex flex-col items-start mt-0 pt-16">
          <h1 className="text-3xl md:text-5xl leading-tight mb-5 ">
            <span className="text-white font-semibold font-sans">
              Building,Renovating&
              <br />
              Transforming Homes <br />
              Across <span className="text-yellow-700">the UK</span>
            </span>
          </h1>
          <p className="text-white text-base sm:text-lg  leading-relaxed font sans mb-10">
            Experts in brickwork, woodwork, roofing, painting, renovations, and
            backyard buildings, while also offering complete construction
            services from foundations and plumbing to landscaping, fencing, and
            interior finishing. Our team delivers reliable craftsmanship to
            transform houses into lasting homes.
          </p>
          <div className="flex gap-2 md:gap-5  ">
            <button
              onClick={() => onNav("/quotePage")}
              className="px-5 py-3 bg-yellow-700 text-white border-0 hover:bg-opacity-70 transition-opacity whitespace-nowrap text-base sm:text-sm"
            >
              GET A FREE QUOTE
            </button>
            <button
              onClick={() => {
                onNav("/projects");
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className="text-white px-2 py-3 border-2 border-white hover:bg-yellow-700 transition-opacity whitespace-nowrap text-base sm:text-sm"
            >
              VIEW OUR PROJECTS
            </button>
          </div>
        </div>
        <div
          style={{ backgroundColor: "rgba(10, 10, 35, 0.90)" }}
          className="absolute bottom-0  w-full flex justify-around items-center text-white z-10 py-10 "
        >
          <div className="flex flex-col items-center border-r-2 pr-1 border-yellow-600">
            <i class="material-icons text-yellow-700 text-4xl">
              workspace_premium
            </i>
            <p className="mt-2 text-sm">10+ Years Experience</p>
          </div>
          <div className="flex flex-col items-center border-r-2 pr-1 border-yellow-600">
            <i class="material-icons text-yellow-700 text-4xl">
              assignment_turned_in
            </i>
            <p className="mt-2 text-sm">250+ Projects Completed</p>
          </div>
          <div className="flex flex-col items-center border-r-2 pr-1 border-yellow-600">
            <i class="material-icons text-yellow-700 text-4xl">verified</i>
            <p className="mt-2 text-sm">Fully Insured & Certified</p>
          </div>
          <div className="flex flex-col items-center">
            <i class="material-icons text-yellow-700 text-4xl">star_rate</i>
            <p className="mt-2 text-sm">5+ Rated by Clients</p>
          </div>
        </div>
      </div>

      {/*services*/}
      <div className="flex flex-col mx-auto gap-4 bg-white p-8">
        <h2 className="text-yellow-600 font-sans">WHAT WE DO</h2>
        <h1 className="text-black font-semibold font-sans text-2xl md:text-3xl">
          Our Construction Services
        </h1>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 mb-16 mt-8">
          {[
            {
              icon: <img src={Brick} alt="Brick work" />,
              title: "Brick Work",
              desc: "High quality brickWork for new builds, wall ,extensions and more.",
              path: "/services/brickwork",
            },

            {
              icon: <img src={Roofing} alt="Roofing" />,
              title: "Roofing",
              desc: "Roof installations, repair and maintenance built to last.",
              path: "/services/roofing",
            },
            {
              icon: <img src={Painting} alt="painting" />,
              title: "painting",
              desc: "interior and exterior painting for a perfect finish.",
              path: "/services/painting",
            },
            {
              icon: <img src={Renovation} alt="Renovation" />,
              title: "Renovation",
              desc: "Full home renovations that bring new life to your spacee.",
              path: "/services/renovation",
            },
            {
              icon: <img src={BackYard} alt="BackYard" />,
              title: "BackYard Buildings",
              desc: "Garden,rooms,offices,sheds and custom outdoor buildings",
              path: "/services/backyard",
            },
            {
              icon: <img src={Wood} alt="Wood Work" />,
              title: "Wood Work",
              desc: "Bespoke capentry and joinery solutions for your home and outdoors.",
              path: "/services/woodwork",
            },
          ].map((f, i) => (
            <div
              key={i}
              className="flex flex-col  bg-white cursor-pointer shadow-lg hover:shadow-xl"
            >
              <div className="w-auto h-auto md:h-56 overflow-hidden mb-4">
                {f.icon}
              </div>

              <h3 className=" font-semibold text-black  text-base mb-2 font-sans px-4 py-2">
                {f.title}
              </h3>

              <p className="text-black text-sm leading-relaxed font-sans mb-5 px-4 py-2 ">
                {f.desc}
              </p>
              <button
                onClick={() => {
                  onNav(f.path);
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                className="text-yellow-600 text-sm flex items-center px-4 py-2 font-semibold"
              >
                LEARN MORE{" "}
                <i class="material-icons text-orange-500 text-sm">
                  arrow_forward
                </i>
              </button>
            </div>
          ))}
        </div>
      </div>

      {/*Recent Projects */}
      <div className="border-t border-shadow-sm bg-white flex flex-col mx-auto gap-4 bg-white p-8">
        <h2 className="text-yellow-600 font-sans">OUR WORK</h2>
        <div className="flex justify-between">
          <h1 className="text-black font-semibold font-sans text-2xl md:text-3xl">
            Recent Projects
          </h1>
          <button
            onClick={() =>{ onNav("/projects"); window.scrollTo({top:0,behavior:"smooth"});}}
            className="text-yellow-600 text-sm flex items-center font-semibold"
          >
            VIEW ALL PROJECTS{" "}
            <i class="material-icons text-orange-500 text-sm">arrow_forward</i>
          </button>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 mb-16 mt-8">
          {[
            {
              icon: <img src={Roofing2} />,
              title: "New Roof Installation",
              buttonText: "Roofing",
            },

            {
              icon: <img src={Ppainting} />,
              title: "Interior Painting",
              buttonText: "Painting",
            },
            {
              icon: <img src={Stairs} />,
              title: "Bespoke Staircase",
              buttonText: "Wood Work",
            },
            {
              icon: <img src={Flooring} />,
              title: "Flooring & Foundation",
              buttonText: "Floor Work",
            },
            {
              icon: <img src={HomeRenov} />,
              title: "Full Home Renovation",
              buttonText: "Renovation",
            },
            {
              icon: <img src={LaundryIMG} />,
              title: "Laundry Area Construction",
              buttonText: "Design",
            },
          ].map((f, i) => (
            <div
              key={i}
              className="flex flex-col  bg-white  shadow-lg hover:shadow-xl"
            >
              <div className="relative w-auto h-40 md:h-40 overflow-hidden mb-2">
                {f.icon}
                <button className="absolute bottom-2 left-2 px-3 py-1 bg-yellow-600 text-white text-xs  hover:bg-orange-700 transition">
                  {f.buttonText}
                </button>
              </div>

              <h3 className=" font-semibold text-black  text-sm mb-2 font-sans px-4 ">
                {f.title}
              </h3>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function About() {
  return (
    <div className="relative w-full">
      <img
        src={LaundryIMG}
        className="absolute inset-0 w-full h-auto md:h-56 object-cover z-0"
      />
      <div
        style={{ backgroundColor: "rgba(10, 10, 35, 0.90)" }}
        className="absolute inset-0 w-full h-auto md:h-56 z-10"
      ></div>
      <div className="relative grid grid-cols-2 gap-4 md:grid-cols-4 p-8 text-white z-20">
        <div className="flex flex-col ">
          <h2 className="text-yellow-600 text-sm">WHY CHOOSE US</h2>
          <h3 className="text-white font-semibold text-2xl">
            Trusted. Reliable. Built To Last
          </h3>
          <p className="text-white text-sm">
            We take pride in delivering high-quality construction services with
            honesty,integrity and exeptional craftmanship.
          </p>
        </div>
        <div className="flex flex-col gap-3 items-center justify-center text-center">
          <i class="material-icons text-yellow-600 text-6xl">
            workspace_premium
          </i>
          <h3 className="text-white font-semibold text-2xl">
            Quality craftmanship
          </h3>
          <p className="text-white text-sm">
            We use premium materials and skilled workmanship for outstanding
            results.
          </p>
        </div>
        <div className="flex flex-col gap-3 items-center justify-center text-center">
          <i class="material-icons text-yellow-600 text-6xl">schedule</i>
          <h3 className="text-white font-semibold text-2xl">
            On Time & On Budget
          </h3>
          <p className="text-white text-sm">
            We respect your time and ensure prjects are completed as promised.
          </p>
        </div>
        <div className="flex flex-col gap-3 items-center justify-center text-center">
          <i class="material-icons text-yellow-600 text-6xl">
            sentiment_satisfied
          </i>
          <h3 className="text-white font-semibold text-2xl">
            Customer Satisfaction
          </h3>
          <p className="text-white text-sm">
            Our clients trust us for our reliability, communication and results.
          </p>
        </div>
      </div>
    </div>
  );
}

function Process() {
  const steps = [
    {
      number: 1,
      icon: "record_voice_over",
      title: "Free Consultation",
      description: "We listen to your ideas and understand your requirements.",
    },
    {
      number: 2,
      icon: "home_work",
      title: "Site Visit",
      description: "We visit your property and assess the area in detail.",
    },
    {
      number: 3,
      icon: "request_quote",
      title: "Detailed Quotation",
      description: "We provide a clear, transparent and competitive quote.",
    },
    {
      number: 4,
      icon: "event_note",
      title: "Project Planning",
      description: "We plan every detail and schedule the project.",
    },
    {
      number: 5,
      icon: "construction",
      title: "Construction",
      description: "Our skilled team brings your project to life.",
    },
    {
      number: 6,
      icon: "check_circle",
      title: "Final Handover",
      description: "We ensure everything is perfect before handover.",
    },
  ];

  return (
    <div className="bg-gray-100 py-12 px-8">
      <h2 className="text-yellow-600 font-sans">OUR PROCESS</h2>
      <h1 className="text-black font-semibold font-sans text-2xl md:text-3xl">
        From Concept to Completion
      </h1>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 justify-center items-center gap-6 px-2 mt-16">
        {steps.map((step, i) => (
          <div key={i} className="flex items-center">
            {/* Step card */}
            <div className="flex flex-col items-center bg-white shadow-md rounded-full p-3 w-60 h-60 relative">
              {/* Step number badge */}
              <div className="absolute -top-1 -left-1 bg-yellow-600 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold">
                {step.number}
              </div>

              {/* Icon */}
              <i className="material-icons text-orange-500 text-4xl mb-4">
                {step.icon}
              </i>

              {/* Title */}
              <h3 className="font-semibold text-lg mb-2 text-center">
                {step.title}
              </h3>

              {/* Description */}
              <p className="text-sm text-gray-600 text-center">
                {step.description}
              </p>
            </div>

            {/* Arrow between steps */}
            {i < steps.length - 1 && (
              <i className="material-icons text-gray-500 text-3xl mx-2">
                arrow_forward
              </i>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function PamojaCons() {
  const [page, setPage] = useState("Home");
  const pages = {
    Home: <HomePage onNav={setPage} />,
  };

  return (
    <div>
      <link
        href="https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600;700;800;900&display=swap"
        rel="stylesheet"
      />
      <style>{`* { font-family: 'Outfit', sans-serif; } body { margin: 0; }`}</style>
      <Header activePage={page} setPage={setPage} />
      <main className="max-w-7xl mx-auto ">{pages[page] ?? pages["Home"]}</main>
      <About />
      <Process />
      <Footer />
    </div>
  );
}
