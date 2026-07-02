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
import BackYard1 from "../assets/backyard.png";
import BackYard2 from "../assets/beaming.png";
import BackYard3 from "../assets/flooringProcess.png";
import BackYard4 from "../assets/wooding.png";

function BackYard() {
  const images = [BackYard1, BackYard2, BackYard3, BackYard4];
  const [selectedImage, setSelectedImage] = useState(images[0]);
  const onNav = useNavigate();
  const work = [
    "Patio & Deck Construction",
    "Outdoor Kitchen & BBQ Setup",
    "Garden Landscaping & Design",
    "Perimeter Fencing & Gates",
    "Walkways & Paving Installation",
    "Pergolas & Shade Structures",
    "Water Features & Drainage Systems",
    "Site Cleanup & Final Touches",
  ];

  return (
    <>
      {/*Hero section */}
      <div className="relative h-48 overflow-hidden">
        <img
          src={BackYard4}
          alt="Backyard Hero"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div
          className="absolute inset-0 "
          style={{ backgroundColor: "rgba(10, 10, 32, 0.8)" }}
        ></div>
        <div className="relative max-w-7xl mx-auto h-full flex flex-col px-6 justify-center">
          <h1 className="text-3xl font-bold text-white">Backyard Services</h1>
          <div className="mt-4 flex items-center gap-2 text-gray-300">
            <span className="hover:text-yellow-700 cursor-pointer duration-300">
              Home
            </span>
            <span>/</span>
            <span className="hover:text-yellow-700 cursor-pointer duration-300">
              Services
            </span>
            <span>/</span>
            <span className="text-yellow-700">Backyard Services</span>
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
                alt="Backyard"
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
              Comprehensive backyard building services designed to transform
              outdoor spaces. Our dedicated team delivers reliable structures
              and upgrades with skilled craftsmanship, durable finishes, and a
              focus on blending functionality with aesthetic appeal. Every
              project is executed with care, ensuring a welcoming and
              long‑lasting environment for our clients.
            </p>

            <div className="space-y-3">
              <div className="flex items-center gap-4">
                <Building2 className="text-yellow-700" />

                <div>
                  <span className="font-semibold">Category:</span>

                  <span className="ml-2 text-gray-600">Backyard</span>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <Calendar className="text-yellow-700" />

                <div>
                  <span className="font-semibold">Completion Date:</span>

                  <span className="ml-2 text-gray-600">July 2025</span>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <Clock3 className="text-yellow-700" />

                <div>
                  <span className="font-semibold">Duration:</span>

                  <span className="ml-2 text-gray-600">
                    Minimum of 2Days depending on the project size and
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
              This project centered on transforming the backyard perimeter wall
              and boundary fence. Durable materials and contemporary finishes
              were incorporated to strengthen the structure and elevate its
              outdoor appeal. Through careful preparation, skilled
              craftsmanship, and the addition of decorative features, the
              upgrade delivered a refreshed backyard environment that blends
              seamlessly with the property’s overall design.
            </p>

            <p className="text-gray-600 leading-8 mb-3 text-sm">
              Each section of the backyard was carefully rebuilt and finished to
              deliver a seamless outcome, combining strength, weather
              protection, and aesthetic charm that enhances the outdoor living
              space.
            </p>

            <p className="text-gray-600 leading-8 text-sm">
              Our experienced backyard builders executed the project with
              efficiency, delivering precise workmanship, sturdy enhancements,
              and finishes crafted to withstand the elements while elevating the
              outdoor space.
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

export default function Backyardwork() {
  const [page, setPage] = useState("");

  return (
    <div>
      <link
        href="https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600;700;800;900&display=swap"
        rel="stylesheet"
      />
      <style>{`* { font-family: 'Outfit', sans-serif; } body { margin: 0; }`}</style>
      <Header activePage={page} setPage={setPage} />
      <BackYard />
      <Footer />
    </div>
  );
}
