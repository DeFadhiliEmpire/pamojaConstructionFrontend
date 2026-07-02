import Logo from "./consLogo.png";
import { useNavigate } from "react-router-dom";

function Footer() {
  const onNav = useNavigate();
  return (
    <div className="flex flex-col">
      <div className="flex justify-between items-center justify-center bg-yellow-700 py-3 md:px-12 px-2 ">
        <div className="flex md:mx-3 items-center gap-3">
          <i class="material-icons text-white  text-9xl">description</i>
          <span className="flex flex-col">
            <h3 className="text-white font-semibold font-sans md:text-1xl text:sm">
              Ready to start your project?
            </h3>
            <p className="font-sans text-sm">
              Get a free, no obligation quote today.
            </p>
          </span>
        </div>
        <button
          onClick={() => {
            onNav("/quotePage");
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
          style={{ backgroundColor: "rgba(10, 10, 32, 0.9)" }}
          className="text-white text-sm hover:opacity-80 px-3 py-1"
        >
          GET YOUR FREE QUOTE
        </button>
      </div>
      <div style={{ backgroundColor: "rgba(10, 10, 32, 1.0)" }} className="p-8">
        <div className="grid  grid-cols-2 md:grid-cols-4 ">
          <div className="flex flex-col gap-3 border-r border-1 border-white">
            <div className="flex items-center">
              <img
                src={Logo}
                alt="pamoja Logo"
                className="cursor-pointer h-10 md:h-12 w-auto rounded-full"
              />
              <div className="flex flex-col ml-2">
                <span className="text-xl font-sans text-yellow-700 font-bold">
                  PAMOJA
                </span>
                <span className="text-1xl font-sans text-white font-semibold">
                  CONSTRUCTION
                </span>
              </div>
            </div>
            <p className="text-white text-sm font-sans">
              Profesional construction services across the UK. We bring your
              ideas to life with quality and care.
            </p>
            <div className="flex gap-4">
              <i class="fab fa-facebook text-white text-2xl"></i>

              <i class="fab fa-instagram text-white text-2xl"></i>

              <i class="fab fa-whatsapp text-white text-2xl"></i>
              <i class="fab fa-linkedin text-white text-2xl"></i>
            </div>
          </div>
          <div className="flex justify-between gap-2 ml-2 ">
            <div className="flex flex-col ">
              <h2 className="text-sm text-1xl  font-semibold font-sans   text-yellow-700">
                QUICK LINKS
              </h2>
              <ul className="space-y-2 font-sans text-sm text-white">
                <li className="font-sans text-sm">Home </li>
                <li className="font-sans text-sm">About Us</li>
                <li className="font-sans text-sm">Services</li>
                <li className="font-sans text-sm">Projects</li>
                <li className="font-sans text-sm">Reviews</li>
                <li className="font-sans text-sm">Contact</li>
              </ul>
            </div>
            <div className="flex flex-col ">
              <h2 className="text-sm text-1xl  font-semibold font-sans   text-yellow-700">
                OUR SERVICES
              </h2>
              <ul className="space-y-1 font-sans text-sm text-white">
                <li className="font-sans text-sm">Brick Work</li>
                <li className="font-sans text-sm">Wood Work/Capentry</li>
                <li className="font-sans text-sm">Roofing</li>
                <li className="font-sans text-sm">Painting</li>
                <li className="font-sans text-sm">Renovations</li>
                <li className="font-sans text-sm">Backyard buildings</li>
                <li className="font-sans text-sm">Flooring & Foundations</li>
              </ul>
            </div>
          </div>
          <div className="flex flex-col border-r border-1 border-white md:ml-14">
            <h2 className="text-sm text-1xl  font-semibold font-sans   text-yellow-700">
              CONTACT US
            </h2>

            <div className="flex flex-col gap-4">
              <span className="flex gap-2">
                <i class="material-icons text-yellow-700 text-4xl">
                  location_on
                </i>
                <p className="font-sans text-sm text-white">
                  Central Drive Blackpool
                </p>
              </span>
              <span className="flex gap-2">
                <i class="material-icons text-yellow-700 text-4xl">phone</i>
                <p className="font-sans text-sm text-white">+447 950 604 299</p>
              </span>
              <span className="flex gap-2">
                <i class="material-icons text-yellow-700 text-4xl">email</i>
                <p className="font-sans text-sm text-white">info@pamoja.com</p>
              </span>
              <span className="flex gap-2">
                <i class="material-icons text-yellow-700 text-4xl">
                  calendar_today
                </i>
                <p className="font-sans text-sm text-white">
                  Mon-Sat 8:00AM-6:00PM
                </p>
              </span>
            </div>
          </div>
          <div className="flex flex-col gap-3 p-6">
            <h2 className="text-sm text-1xl  font-semibold font-sans   text-white">
              GET A FREE QUOTE
            </h2>
            <p className="text-white text-sm font-sans">
              Fill out the form and we will get back to you shortly.
            </p>
            <button
              onClick={() => {
                onNav("/quotePage");
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className="px-2 py-2 bg-yellow-700 hover:opacity-80 text-white"
            >
              GET A FREE QUOTE
            </button>
          </div>
        </div>
        <div className="border-b border-white b0rder-2  p-6"></div>
        <div className="flex justify-between font-sans text-xs p-4 text-white">
          <span> © 2026 Pamoja Construction. All Rights Reserved.</span>
          <span>Privacy Policy Terms & Conditions</span>
        </div>
      </div>
    </div>
  );
}

export default Footer;
