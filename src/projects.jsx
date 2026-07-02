import Header from "./assets/Header.jsx";
import Footer from "./assets/Footer.jsx";
import { useState, useMemo } from "react";
import { AnimatePresence, motion } from "framer-motion";
import brickrenov from "./assets/brickRenovation.png";
import HomeRenov from "./assets/brickRenovation.png";
import Roofing1 from "./assets/roofing.png";
import Roofing2 from "./assets/roofing2.png";
import Roofing3 from "./assets/brickRoofing.png";
import Roofing4 from "./assets/brickRoofing2.png";
import Roofing5 from "./assets/gutter.png";
import Roofing6 from "./assets/roof.png";
import Roofing7 from "./assets/roofing3.png";
import Roofing8 from "./assets/roofing4.png";
import Roofing9 from "./assets/roofRenovation.png";
import Flooring from "./assets/flooring.png";
import Flooring2 from "./assets/flooring2.png";
import Stairs from "./assets/woodStairs2.png";
import Brick from "./assets/brickWork.png";
import Brick3 from "./assets/brickPlaster.png";
import LaundryIMG from "./assets/wooding.png";
import Brick2 from "./assets/AboutBack.png";
import BackYard1 from "./assets/backyard.png";
import BackYard2 from "./assets/beaming.png";
import BackYard3 from "./assets/flooringProcess.png";
import Painting1 from "./assets/painting3.png";
import Painting2 from "./assets/ppainting.png";
import Painting3 from "./assets/painting.png";
import Painting4 from "./assets/painting2.png";
import Painting5 from "./assets/painting4.png";
import Painting6 from "./assets/renovation.png";
import Renovation1 from "./assets/renovation2.png";
import Renovation2 from "./assets/demolition.png";
import Renovation3 from "./assets/floorMeaintenane.png";
import Renovation4 from "./assets/meintenance.png";
import Renovation5 from "./assets/renovation3.png";
import Renovation6 from "./assets/renovation4.png";
import Renovation7 from "./assets/renovation5.png";
import Renovation8 from "./assets/renovation6.png";
import Renovation9 from "./assets/wallRenovation.png";
import WoodWork1 from "./assets/woodWork.png";
import Plumbing1 from "./assets/AboutBack.png";
import Plumbing2 from "./assets/plumbing.png";
import Plumbing3 from "./assets/plumbing2.png";
import Plumbing4 from "./assets/washRoom.png";
import Extension1 from "./assets/interiorDesign.png";

const projects = [
  {
    id: 1,
    title: "Luxury Family Renovation",
    location: "Nairobi, Kenya",
    category: "Renovations",
    image: HomeRenov,
    description: "Complete home renovation with modern finishes.",
  },
  {
    id: 2,
    title: "Modern Roof Installation",
    location: "Kiambu, Kenya",
    category: "Roofing",
    image: Roofing2,
    description: "Premium stone-coated roofing installation.",
  },
  {
    id: 3,
    title: "Garden Wall Construction",
    location: "Karen, Nairobi",
    category: "Brickwork",
    image: Brick,
    description: "Perimeter wall with decorative brick finish.",
  },
  {
    id: 4,
    title: "Flooring",
    location: "Ruiru",
    category: "Flooring",
    image: Flooring,
    description: "Luxury hardwood flooring installation.",
  },
  {
    id: 5,
    title: "Garden Room Office",
    location: "Naivasha",
    category: "Garden Rooms",
    image: LaundryIMG,
    description: "Detached office with modern finishes.",
  },
  {
    id: 6,
    title: "Staircase",
    location: "Mombasa",
    category: "Carpentry & Woodwork",
    image: Stairs,
    description: "Oak staircase with glass balustrades.",
  },
  {
    id: 7,
    category: "Brickwork",
    image: Brick2,
  },
  {
    id: 8,
    category: "Backyard Building",
    image: BackYard1,
  },
  {
    id: 9,
    category: "Painting",
    image: Painting1,
  },
  {
    id: 10,
    category: "Painting",
    image: Painting2,
  },
  {
    id: 11,
    category: "Renovations",
    image: Renovation1,
  },
  {
    id: 12,
    category: "Roofing",
    image: Roofing1,
  },
  {
    id: 13,
    category: "Carpentry & Woodwork",
    image: WoodWork1,
  },
  {
    id: 14,
    category: "Plumbing",
    image: Plumbing1,
  },

  {
    id: 15,
    category: "Backyard Building",
    image: BackYard2,
  },
  {
    id: 16,
    category: "Brickwork",
    image: Brick3,
  },
  {
    id: 17,
    category: "Roofing",
    image: Roofing3,
  },
  {
    id: 18,
    category: "Roofing",
    image: Roofing4,
  },
  {
    id: 19,
    category: "Renovations",
    image: Renovation2,
  },
  {
    id: 20,
    category: "Flooring",
    image: Flooring2,
  },
  {
    id: 21,
    category: "Backyard Building",
    image: BackYard3,
  },
  {
    id: 22,
    category: "Renovations",
    image: Renovation3,
  },
  {
    id: 23,
    category: "Roofing",
    image: Roofing5,
  },
  {
    id: 24,
    category: "Extensions",
    image: Extension1,
  },
  {
    id: 45,
    category: "Carpentry & Woodwork",
    image: Extension1,
  },
  {
    id: 25,
    category: "Renovations",
    image: Renovation4,
  },
  {
    id: 26,
    category: "Painting",
    image: Painting3,
  },
  {
    id: 27,
    category: "Painting",
    image: Painting4,
  },
  {
    id: 28,
    category: "Painting",
    image: Painting5,
  },
  {
    id: 29,
    category: "Painting",
    image: Painting6,
  },
  {
    id: 30,
    category: "Plumbing",
    image: Plumbing2,
  },
  {
    id: 31,
    category: "Plumbing",
    image: Plumbing3,
  },
  {
    id: 32,
    category: "Painting",
    image: Painting6,
  },
  {
    id: 33,
    category: "Renovations",
    image: Renovation5,
  },
  {
    id: 34,
    category: "Renovations",
    image: Renovation6,
  },
  {
    id: 35,
    category: "Renovations",
    image: Renovation7,
  },
  {
    id: 36,
    category: "Renovations",
    image: Renovation8,
  },
  {
    id: 37,
    category: "Extensions",
    image: Renovation8,
  },
  {
    id: 38,
    category: "Renovations",
    image: Renovation9,
  },
  {
    id: 39,
    category: "Roofing",
    image: Roofing6,
  },
  {
    id: 40,
    category: "Roofing",
    image: Roofing7,
  },
  {
    id: 41,
    category: "Roofing",
    image: Roofing8,
  },
  {
    id: 42,
    category: "Roofing",
    image: Roofing9,
  },
  {
    id: 43,
    category: "Renovations",
    image: Roofing9,
  },
  {
    id: 44,
    category: "Plumbing",
    image: Plumbing4,
  },
];

function Projects() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [visible, setVisible] = useState(8);
  const categories = [
    "All",
    "Brickwork",
    "Roofing",
    "Painting",
    "Renovations",
    "Carpentry & Woodwork",
    "Garden Rooms",
    "Extensions",
    "Backyard Building",
    "Flooring",
    "Plumbing",
  ];

  const filtered = useMemo(() => {
    if (activeCategory === "All") return projects;
    return projects.filter((project) => project.category === activeCategory);
  }, [activeCategory]);

  const handleCategoryChange = (category) => {
    setActiveCategory(category);
    setVisible(8);

    window.scrollTo({
      top: 250,
      behavior: "smooth",
    });
  };

  return (
    <>
      <section className="relative h-48 overflow-hidden">
        <img
          src={brickrenov}
          alt="PjojectIMG"
          className="absolute inset-0 h-full w-full object-cover"
        />
        {/*Dark overlay */}
        <div
          style={{ backgroundColor: "rgba(10, 10, 32, 0.8)" }}
          className="absolute inset-0"
        />
        <div className="relative max-w-7xl mx-auto h-full px-6 flex flex-col justify-center">
          <h1 className="text-3xl font-bold text-white">Our Projects</h1>
          <div className="mt-3 flex items-center gap-2 text-gray-300">
            <span className="hover:text-yellow-700 cursor-pointer">Home</span>
            <span>/</span>
            <span className="text-yellow-700">Projects</span>
          </div>
        </div>
      </section>

      {/*Categories Section */}
      <div className="flex flex-wrap justify-center gap-4 py-10">
        {categories.map((category) => (
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            key={category}
            onClick={() => handleCategoryChange(category)}
            className={`relative overflow-hidden  px-6 py-3 text-sm font-semibold  duration-300 ${
              activeCategory === category
                ? "bg-yellow-700 text-white shadow-lg"
                : "bg-white border hover:bg-yellow-700 hover:text-white"
            }`}
          >
            {category}
          </motion.button>
        ))}
      </div>

      {/*project card */}
      <motion.div
        layout
        className="grid grid-cols-2 gap-8 md:grid-cols-3 lg:grid-cols-4 m-8"
      >
        <AnimatePresence mode="popLayout">
          {filtered.slice(0, visible).map((project) => (
            <motion.div
              key={project.id}
              layout
              initial={{ opacity: 0, y: 40, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -40, scale: 0.95 }}
              transition={{ duration: 0.4 }}
            >
              <motion.div
                whileHover={{
                  y: -8,
                }}
                key={project.id}
                project={project}
                className="group overflow-hidden  bg-white border border-gray-200 shadow-sm hover:shadow-2xl duration-500"
              >
                <div className="group relative overflow-hidden h-56">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="h-full w-full object-cover transition-transform duration-1000 group-hover:scale-125"
                  />
                  {/* Overlay */}
                  <div
                    style={{
                      background:
                        "linear-gradient(to top, rgba(6, 21, 38, 0.9), rgba(6, 21, 38, 0.2), transparent)",
                    }}
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-500"
                  />
                  <span className="absolute top-4 left-4 bg-yellow-700 text-white text-xs font-semibold px-4 py-2 shadow-lg">
                    {project.category}
                  </span>
                  {/* Hover Button */}
                </div>
                {/* Content */}
              </motion.div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Load More */}

      {visible < filtered.length && (
        <div className="flex justify-center mt-14 mb-14">
          <button
            onClick={() => setVisible((prev) => prev + 4)}
            className="border-2 border-yellow-700 px-5 py-3  font-semibold text-yellow-700 hover:bg-yellow-700 hover:text-white duration-300"
          >
            LOAD MORE PROJECTS
          </button>
        </div>
      )}
    </>
  );
}

export default function ProjectsPage() {
  const [page, setPage] = useState("");
  return (
    <div className="min-h-screen bg-white font-sans">
      <link
        href="https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600;700;800;900&display=swap"
        rel="stylesheet"
      />
      <style>{`* { font-family: 'Outfit', sans-serif; } body { margin: 0; }`}</style>
      <Header activePage={page} setPage={setPage} />
      <Projects />
      <Footer />
    </div>
  );
}
