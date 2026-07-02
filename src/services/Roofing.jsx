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
import Roofing1 from "../assets/roofing.png";
import Hero from "../assets/brickRoofing.png";
import Roofing3 from "../assets/brickRoofing2.png";
import Roofing4 from "../assets/roofing4.png";
import Roofing2 from "../assets/roofRenovation.png";
import Roofing5 from "../assets/gutter.png";

function Roofing() {
  const images = [Roofing3, Roofing1, Roofing2, Roofing4, Roofing5];
  const [selectedImage, setSelectedImage] = useState(images[0]);
  const onNav = useNavigate();
  const work = [
    "Roof Installation",
    "Roof Repairs & Maintenance",
    "Roof Inspection",
    "Roof Renovation",
    "Gutter Installation & Repair",
    "Chimney Work",
    "Skylight Installation",
    "Roof Waterproofing",
    "Roof Ventilation",
  ];

  return (
    <>
      {/*Hero section */}
      <div className="relative h-48 overflow-hidden ">
        <img
          src={Hero}
          alt="Hero"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div
          style={{ backgroundColor: "rgba(10, 10, 32, 0.8)" }}
          className="absolute inset-0"
        ></div>
        <div className="relative max-w-7xl mx-auto h-full flex flex-col px-6 justify-center">
          <h1 className="text-3xl font-bold text-white">Roofing Services</h1>
          <div className="mt-4 flex items-center gap-2 text-gray-300">
            <span className="hover:text-yellow-700 cursor-pointer duration-300">
              Home
            </span>
            <span>/</span>
            <span className="hover:text-yellow-700 cursor-pointer duration-300">
              Services
            </span>
            <span>/</span>
            <span className="text-yellow-700">Roofing Services</span>
          </div>
        </div>
      </div>

      {/*Galery section */}
      <div className="max-w-7xl mx-auto p-8">
        <div className="grid lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2">
            <div className="overflow-hidden">
              <img
                src={selectedImage}
                alt="roofing"
                className="w-full h-80 object-cover transition duration-500"
              />
            </div>
            <div className="grid grid-cols-5 gap-3  mt-4">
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
                    alt="roofing"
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
              Professional roofing services for new builds, extensions, and
              structural upgrades. From pitched roofs to flat systems, we
              deliver durable, weather‑resistant installations and repairs.
              Every project is completed with precision, safety, and attention
              to detail, ensuring long‑lasting protection and a polished finish.
            </p>
            <div className="space-y-3">
              <div className="flex items-center gap-4">
                <Building2 className="text-orange-500" />

                <div>
                  <span className="font-semibold">Category:</span>

                  <span className="ml-2 text-gray-600">Roofing</span>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <Calendar className="text-orange-500" />

                <div>
                  <span className="font-semibold">Completion Date:</span>

                  <span className="ml-2 text-gray-600">Aug,Sep 2024</span>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <Clock3 className="text-orange-500" />

                <div>
                  <span className="font-semibold">Duration:</span>

                  <span className="ml-2 text-gray-600">14 Weeks</span>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <Maximize className="text-orange-500" />

                <div>
                  <span className="font-semibold">Project Size:</span>

                  <span className="ml-2 text-gray-600">90m²</span>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <DollarSign className="text-orange-500" />

                <div>
                  <span className="font-semibold">Budget:</span>

                  <span className="ml-2 text-gray-600">$150 - $2500</span>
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
              This project involved the installation of a modern pitched roof
              system using premium‑quality clay tiles, reinforced timber
              trusses, and galvanized steel fittings. Designed with durability
              and weather resistance in mind, the roof features decorative ridge
              caps, proper drainage channels, and structural detailing to ensure
              long‑lasting protection and a refined architectural finish.
            </p>
            <p className="text-gray-600 leading-8 mb-3 text-sm">
              Every roof section was carefully aligned, secured, and reinforced
              to deliver excellent structural strength while complementing the
              property’s architectural design.
            </p>
            <p className="text-gray-600 leading-8 text-sm">
              Our experienced roofers completed the installation efficiently
              while maintaining clean workmanship, durability, and long‑lasting
              finishes.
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

export default function RoofingPage() {
  const [page, setPage] = useState("");

  return (
    <div>
      <link
        href="https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600;700;800;900&display=swap"
        rel="stylesheet"
      />
      <style>{`* { font-family: 'Outfit', sans-serif; } body { margin: 0; }`}</style>
      <Header activePage={page} setPage={setPage} />
      <Roofing />
      <Footer />
    </div>
  );
}
