import Header from "../assets/Header.jsx";
import Footer from "../assets/Footer.jsx";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Calendar,
  Clock3,
  DollarSign,
  Building2,
  Maximize,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";
import Renovation1 from "../assets/meintenance.png";
import Renovation2 from "../assets/renovation3.png";
import Renovation3 from "../assets/renovation4.png";
import Renovation4 from "../assets/renovation5.png";
import Renovation5 from "../assets/renovation6.png";
import Renovation6 from "../assets/wallRenovation.png";

function Renovation() {
  const images = [
    Renovation1,
    Renovation2,
    Renovation3,
    Renovation4,
    Renovation5,
  ];
  const [selectedImage, setSelectedImage] = useState(images[0]);
  const onNav = useNavigate();
  const work = [
    "Interior Remodeling & Redesign",
    "Kitchen & Bathroom Upgrades",
    "Flooring Installation & Repairs",
    "Wall Plastering & Painting",
    "Ceiling Renovation & Lighting",
    "Structural Alterations & Extensions",
    "Window & Door Replacement",
    "Site Cleanup & Final Touches",
  ];

  return (
    <>
      {/*Hero section */}
      <div className="relative h-48 overflow-hidden">
        <img
          src={Renovation6}
          alt="Renovation Hero"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div
          className="absolute inset-0 "
          style={{ backgroundColor: "rgba(10, 10, 32, 0.8)" }}
        ></div>
        <div className="relative max-w-7xl mx-auto h-full flex flex-col px-6 justify-center">
          <h1 className="text-3xl font-bold text-white">Renovation Services</h1>
          <div className="mt-4 flex items-center gap-2 text-gray-300">
            <span className="hover:text-yellow-700 cursor-pointer duration-300">
              Home
            </span>
            <span>/</span>
            <span className="hover:text-yellow-700 cursor-pointer duration-300">
              Services
            </span>
            <span>/</span>
            <span className="text-yellow-700">Renovation Services</span>
          </div>
        </div>
      </div>

      {/*Galery section */}
      <div className="max-w-7xl mx-auto p-8">
        <div className="grid lg:grid-cols-3 gap-12  ">
          <div className="lg:col-span-2">
            <div className="overflow-hidden">
              <img
                src={selectedImage}
                alt="Renovation"
                className="w-full h-80 object-cover transition duration-500 "
              />
            </div>
            <div className="grid grid-cols-5 gap-3 mt-4">
              {images.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(image)}
                  className={`overflow-hidden border-2 transition ${
                    selectedImage === image
                      ? "border-yellow-700"
                      : "border-transparent"
                  }`}
                >
                  <img
                    src={image}
                    alt=""
                    className="w-full h-24 object-cover hover:scale-110 duration-500"
                  />
                </button>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-semibold text-gray-900 mb-2">
              Project Overview
            </h2>

            <p className="text-gray-600 leading-8 mb-5 text-sm">
              Comprehensive renovation services covering both interior and
              exterior spaces. Our expert team delivers reliable upgrades with
              precision craftsmanship, durable finishes, and a focus on
              enhancing both functionality and aesthetic appeal. Every project
              is carried out with care and a commitment to exceeding client
              expectations.
            </p>

            <div className="space-y-3">
              <div className="flex items-center gap-4">
                <Building2 className="text-yellow-700" />

                <div>
                  <span className="font-semibold">Category:</span>

                  <span className="ml-2 text-gray-600">Renovation</span>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <Calendar className="text-yellow-700" />

                <div>
                  <span className="font-semibold">Completion Date:</span>

                  <span className="ml-2 text-gray-600">Feb 2026</span>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <Clock3 className="text-yellow-700" />

                <div>
                  <span className="font-semibold">Duration:</span>

                  <span className="ml-2 text-gray-600">
                    Minimun of 2Days depending on the project size and
                    complexity.
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <Maximize className="text-yellow-700" />

                <div>
                  <span className="font-semibold">Project Size:</span>

                  <span className="ml-2 text-gray-600">Up to 100m or more</span>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <DollarSign className="text-yellow-700" />

                <div>
                  <span className="font-semibold">Budget:</span>

                  <span className="ml-2 text-gray-600">$250 - $3000</span>
                </div>
              </div>
            </div>

            <button
              onClick={() => {
                onNav("/quotePage");
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className="mt-12 w-full bg-yellow-700 hover:bg-orange-600 duration-300 text-white py-3  font-semibold flex justify-center items-center gap-3"
            >
              GET A FREE QUOTE
              <ArrowRight />
            </button>
          </div>
        </div>
        {/* Description */}
        <div className="grid lg:grid-cols-2 gap-12 mt-9">
          <div>
            <h2 className="text-2xl font-semibold text-gray-900 mb-3">
              Project Description
            </h2>

            <p className="text-gray-600 leading-8 mb-2 text-sm">
              This project involved a comprehensive renovation of the perimeter
              wall and boundary fence. High‑quality materials and modern
              finishes were applied to restore durability and enhance visual
              appeal. Through careful preparation, precise workmanship, and the
              integration of decorative elements, the renovation delivered a
              refreshed look that complements the property’s overall design.
            </p>

            <p className="text-gray-600 leading-8 mb-3 text-sm">
              Each area was thoroughly refurbished and finished to achieve a
              seamless result, combining durability, protection, and aesthetic
              refinement that elevates the property’s overall design.
            </p>

            <p className="text-gray-600 leading-8 text-sm">
              Our skilled renovation team carried out the project efficiently,
              ensuring precise workmanship, durable improvements, and finishes
              designed to stand the test of time.
            </p>
          </div>
          <div>
            <h2 className="text-2xl font-semibold text-gray-900 mb-3">
              What We Did
            </h2>

            <div className="space-y-2">
              {work.map((item) => (
                <div key={item} className="flex items-center gap-4">
                  <CheckCircle2
                    size={22}
                    className="text-yellow-700 flex-shrink-0"
                  />

                  <span className="text-semibold text-gray-700">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default function Renovationwork() {
  const [page, setPage] = useState("");

  return (
    <div>
      <link
        href="https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600;700;800;900&display=swap"
        rel="stylesheet"
      />
      <style>{`* { font-family: 'Outfit', sans-serif; } body { margin: 0; }`}</style>
      <Header activePage={page} setPage={setPage} />
      <Renovation />
      <Footer />
    </div>
  );
}
