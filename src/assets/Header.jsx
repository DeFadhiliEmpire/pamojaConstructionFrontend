import Logo from "./consLogo.png";
import Logo2 from "./consLogo2.png";
import { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { Menu, X, ChevronDown } from "lucide-react";

function Header({ activePage, setPage }) {
  const onNav = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const timeoutRef = useRef(null);

  const handleMouseEnter = () => {
    clearTimeout(timeoutRef.current);
    setServicesOpen(true);
  };

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => {
      setServicesOpen(false);
    }, 500);
  };

  const tabs = [
    { label: "HOME", path: "/" },
    { label: "ABOUT US", path: "/about" },
    { label: "SERVICES" },
    { label: "PROJECTS", path: "/projects" },
    { label: "FAQs", path: "/FAQs" },
    { label: "CONTACT", path: "/contact" },
  ];
  const services = [
    { label: "Brickwork", path: "../services/brickwork" },
    { label: "Roofing", path: "../services/roofing" },
    { label: "Painting", path: "../services/painting" },
    { label: "Renovations", path: "../services/renovation" },
    { label: "Carpentry & Woodwork", path: "../services/woodwork" },
    { label: "Garden Rooms", path: "../services/backyard" },
    { label: "Extensions" },
    { label: "General Building" },
  ];

  return (
    <>
      <header className="bg-white border-b border-gray-700 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center ">
          <div className="flex items-center">
            <img
              src={Logo}
              alt="pamoja Logo"
              onClick={() => setPage("/")}
              className="cursor-pointer h-10 md:h-12 w-auto"
            />
            <div className="flex flex-col ml-2">
              <span className="text-xl font-sans text-yellow-600 font-bold">
                PAMOJA
              </span>
              <span className="text-1xl font-sans text-black font-semibold">
                CONSTRUCTION
              </span>
            </div>
          </div>

          {/*Desktop Navigation */}
          <nav className="hidden md:flex gap-4 mx-auto md:gap-2 lg:gap-4">
            {tabs.map((tab) => {
              if (tab.label === "SERVICES") {
                return (
                  <div
                    key={tab.label}
                    className="relative"
                    onMouseEnter={handleMouseEnter}
                    onMouseLeave={handleMouseLeave}
                  >
                    <button className="flex items-center gap-1 text-sm font-semibold text-black border-none">
                      SERVICES
                      <ChevronDown
                        size={18}
                        className={`transform transition-transform duration-300 group-hover:rotate-180 ${
                          servicesOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>

                    {servicesOpen && (
                      <div
                        onMouseEnter={handleMouseEnter}
                        onMouseLeave={handleMouseLeave}
                        className="absolute top-full left-0 mt-2  w-64 bg-white backdrop-blur-md  shadow-xl  z-50"
                      >
                        {services.map((service, idx) => (
                          <button
                            key={idx}
                            onClick={() => {
                              setServicesOpen(false);
                              onNav(service.path);
                              window.scrollTo({ top: 0, behavior: "smooth" });
                            }}
                            className="block w-full text-sm text-left px-5 py-3  hover:bg-yellow-600 hover:text-white transition"
                          >
                            {service.label}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                );
              }

              const active = activePage === tab.label;
              return (
                <button
                  key={tab.label}
                  onClick={() => {
                    setPage(tab.label);
                    onNav(tab.path);
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                  className={
                    active
                      ? "text-sm font-semibold text-yellow-600 border-none"
                      : "text-sm font-semibold text-black border-none"
                  }
                >
                  {tab.label}
                </button>
              );
            })}
          </nav>
          {/* Desktop Actions */}
          <button
            onClick={() => {
              onNav("/quotePage");
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="hidden md:flex px-3 py-1 text-black text-sm font-semibold border-0 cursor-pointer bg-yellow-600 hover:bg-opacity-85 transition-opacity "
          >
            GET A FREE QUOTE
          </button>

          {/* Mobile Hamburger */}
          <button
            className="ml-auto md:hidden"
            onClick={() => {
              setMenuOpen(true);
              console.log("clicked");
              console.log("menuOpen =", menuOpen);
            }}
          >
            <Menu size={30} className="text-yellow-500" />
          </button>
        </div>
      </header>

      {/* Overlay */}
      <div
        className={`fixed inset-0 z-40 bg-opacity-10 transition-opacity duration-300 md:hidden ${
          menuOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
        onClick={() => setMenuOpen(false)}
      />

      {/* Sidebar */}
      <div
        className={`fixed left-0 top-0 z-50 h-screen w-80 bg-yellow-700 transform transition-transform duration-300 ease-in-out  ${
          menuOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Sidebar Header */}
        <div className="flex items-center justify-between border-b border-red-300 p-5">
          <div className="flex items-center">
            <img
              src={Logo2}
              alt="pamoja Logo"
              onClick={() => setPage("Home")}
              className="cursor-pointer h-10 w-auto rounded-full"
            />
            <div className="flex flex-col ml-2">
              <span className="text-xl font-sans text-black font-bold">
                PAMOJA
              </span>
              <span className="text-1xl font-sans text-black font-semibold">
                CONSTRUCTION
              </span>
            </div>
          </div>
          <button
            onClick={() => {
              console.log("clicked");
              console.log("menuOpen =", menuOpen);
              setMenuOpen(false);
            }}
          >
            <X size={32} className="text-black " />
          </button>
        </div>
        {/* Navigation Links */}
        <nav className="flex flex-col gap-3 p-5">
          {tabs.map((tab) => {
            if (tab.label === "SERVICES") {
              return (
                <div key={tab.label}>
                  <button
                    onClick={() => setServicesOpen(!servicesOpen)}
                    className="flex w-full items-center justify-between py-2 font-semibold text-left text-black"
                  >
                    <span>SERVICES</span>

                    <ChevronDown
                      size={20}
                      className={` transform transition-transform duration-300 ${
                        servicesOpen ? "rotate-180" : "rotate-0"
                      }`}
                    />
                  </button>

                  {servicesOpen && (
                    <div className="ml-5 mt-2 flex flex-col border-l-2 border-yellow-500">
                      {services.map((service, idx) => (
                        <button
                          key={idx}
                          onClick={() => {
                            setServicesOpen(false);
                            setMenuOpen(false);
                            setPage(service.label);
                            onNav(service.path);
                            window.scrollTo({ top: 0, behavior: "smooth" });
                            // onNav(`/services/${service.toLowerCase().replace(/\s+/g, "-")}`);
                          }}
                          className="py-2 pl-4 text-left text-black hover:text-white"
                        >
                          {service.label}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              );
            }
            const active = activePage === tab.label;

            return (
              <button
                key={tab.label}
                onClick={() => {
                  setMenuOpen(false);
                  onNav(tab.path);
                  setPage(tab.label);
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                className={
                  active
                    ? "font-semibold text-white text-left"
                    : "font-semibold text-black text-left"
                }
              >
                {tab.label}
              </button>
            );
          })}
        </nav>
      </div>
    </>
  );
}

export default Header;
