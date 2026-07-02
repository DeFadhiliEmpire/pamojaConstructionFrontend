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
import WoodWork1 from "../assets/woodWork.png";
import Extension1 from "../assets/interiorDesign.png";
import Stairs from "../assets/woodStairs2.png";
import Woodwork4 from "../assets/beaming.png";
import Backyardwork from "../assets/backyard.png";

function WoodWork() {
  const images = [Extension1, Stairs, Woodwork4, Backyardwork, WoodWork1];

  const [selectedImage, setSelectedImage] = useState(images[0]);
  const onNav = useNavigate();
  const work = [
    "Custom Furniture Design & Build",
    "Cabinetry & Shelving Installation",
    "Wooden Flooring & Repairs",
    "Wall Paneling & Wooden Cladding",
    "Ceiling Beams & Wooden Accents",
    "Structural Timber Framing",
    "Door & Window Fabrication",
    "Finishing, Polishing & Site Cleanup",
  ];

  return (
    <>
      {/*Hero section */}
      <div className="relative h-48 overflow-hidden">
        <img
          src={WoodWork1}
          alt="Wood Work Hero"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div
          className="absolute inset-0 "
          style={{ backgroundColor: "rgba(10, 10, 32, 0.8)" }}
        ></div>
        <div className="relative max-w-7xl mx-auto h-full flex flex-col px-6 justify-center">
          <h1 className="text-3xl font-bold text-white">Wood Work Services</h1>
          <div className="mt-4 flex items-center gap-2 text-gray-300">
            <span className="hover:text-yellow-700 cursor-pointer duration-300">
              Home
            </span>
            <span>/</span>
            <span className="hover:text-yellow-700 cursor-pointer duration-300">
              Services
            </span>
            <span>/</span>
            <span className="text-yellow-700">Wood Work Services</span>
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
                alt="Wood Work"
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
              Woodworking services for both indoor and outdoor projects. Our
              expert craftsmen deliver reliable builds with precision joinery,
              durable finishes, and a focus on enhancing both functionality and
              visual appeal. Every piece is created with care and a commitment
              to exceeding client expectations.
            </p>

            <div className="space-y-3">
              <div className="flex items-center gap-4">
                <Building2 className="text-yellow-700" />

                <div>
                  <span className="font-semibold">Category:</span>

                  <span className="ml-2 text-gray-600">Wood Work</span>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <Calendar className="text-yellow-700" />

                <div>
                  <span className="font-semibold">Completion Date:</span>

                  <span className="ml-2 text-gray-600">March 2026</span>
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

                  <span className="ml-2 text-gray-600">$150 - $3000</span>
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
              This project featured a complete upgrade of the perimeter wall and
              boundary fence using premium timber elements and refined joinery.
              High‑quality wood and polished finishes were applied to strengthen
              durability and enrich visual appeal. Through careful preparation,
              precise craftsmanship, and the integration of decorative wooden
              details, the work delivered a renewed look that harmonizes with
              the property’s overall design.
            </p>

            <p className="text-gray-600 leading-8 mb-3 text-sm">
              Each wooden element was carefully restored and finished to achieve
              a seamless result, combining strength, protection, and refined
              aesthetics that enhance the property’s overall design.
            </p>

            <p className="text-gray-600 leading-8 text-sm">
              Our skilled woodworking team completed the project with
              efficiency, delivering precise joinery, sturdy enhancements, and
              finishes crafted to endure while enriching the overall design.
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

export default function WoodWorking() {
  const [page, setPage] = useState("");

  return (
    <div>
      <link
        href="https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600;700;800;900&display=swap"
        rel="stylesheet"
      />
      <style>{`* { font-family: 'Outfit', sans-serif; } body { margin: 0; }`}</style>
      <Header activePage={page} setPage={setPage} />
      <WoodWork />
      <Footer />
    </div>
  );
}
