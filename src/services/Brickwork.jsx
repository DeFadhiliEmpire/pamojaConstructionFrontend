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
import Hero from "../assets/woodWork.png";
import Brick1 from "../assets/brickWork.png";
import Brick2 from "../assets/brickPlaster.png";
import Brick3 from "../assets/AboutBack.png";
import Brick4 from "../assets/brickRoofing2.png";

function Brick() {
  const images = [Brick1, Brick2, Brick3, Brick4, Hero];
  const [selectedImage, setSelectedImage] = useState(images[0]);
  const onNav = useNavigate();
  const work = [
    "Boundary Wall Construction",
    "Brick Pillars & Coping",
    "Decorative Brickwork",
    "Foundation & Concrete Work",
    "Retaining Walls",
    "Brick Extensions",
    "Wall Plastering & Pointing",
    "Site Cleanup & Finishing",
  ];
  return (
    <>
      {/*Hero section */}
      <div className="relative h-48 overflow-hidden">
        <img
          src={Hero}
          alt="Brickwork Hero"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div
          className="absolute inset-0 "
          style={{ backgroundColor: "rgba(10, 10, 32, 0.8)" }}
        ></div>
        <div className="relative max-w-7xl mx-auto h-full flex flex-col px-6 justify-center">
          <h1 className="text-3xl font-bold text-white">
            Brickwork Construction
          </h1>
          <div className="mt-4 flex items-center gap-2 text-gray-300">
            <span className="hover:text-yellow-700 cursor-pointer duration-300">
              Home
            </span>
            <span>/</span>
            <span className="hover:text-yellow-700 cursor-pointer duration-300">
              Services
            </span>
            <span>/</span>
            <span className="text-yellow-700">Brickwork Construction</span>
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
                alt="Brickwork"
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
              Professional brickwork for new builds, extensions, retaining
              walls, boundary walls and structural features. Built with
              precision, durability and attention to detail.
            </p>

            <div className="space-y-3">
              <div className="flex items-center gap-4">
                <Building2 className="text-yellow-700" />

                <div>
                  <span className="font-semibold">Category:</span>

                  <span className="ml-2 text-gray-600">Brickwork</span>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <Calendar className="text-yellow-700" />

                <div>
                  <span className="font-semibold">Completion Date:</span>

                  <span className="ml-2 text-gray-600">April 2024</span>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <Clock3 className="text-yellow-700" />

                <div>
                  <span className="font-semibold">Duration:</span>

                  <span className="ml-2 text-gray-600">3 Weeks</span>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <Maximize className="text-yellow-700" />

                <div>
                  <span className="font-semibold">Project Size:</span>

                  <span className="ml-2 text-gray-600">85m²</span>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <DollarSign className="text-yellow-700" />

                <div>
                  <span className="font-semibold">Budget:</span>

                  <span className="ml-2 text-gray-600">$450 - $2000</span>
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
              This project involved the construction of a modern perimeter wall
              and front boundary fence using premium-quality clay bricks with
              decorative pillars, coping stones and steel privacy panels.
            </p>

            <p className="text-gray-600 leading-8 mb-3 text-sm">
              Every section was carefully aligned and reinforced to provide
              excellent structural strength while complementing the property's
              architectural design.
            </p>

            <p className="text-gray-600 leading-8 text-sm">
              Our experienced bricklayers completed the work efficiently while
              maintaining clean workmanship, durability and long-lasting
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

export default function Brickwork() {
  const [page, setPage] = useState("");

  return (
    <div>
      <link
        href="https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600;700;800;900&display=swap"
        rel="stylesheet"
      />
      <style>{`* { font-family: 'Outfit', sans-serif; } body { margin: 0; }`}</style>
      <Header activePage={page} setPage={setPage} />
      <Brick />
      <Footer />
    </div>
  );
}
