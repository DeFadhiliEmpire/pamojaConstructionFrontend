import Header from "./assets/Header.jsx";
import Footer from "./assets/Footer.jsx";
import {
  Building2,
  Hammer,
  ShieldCheck,
  Award,
  CheckCircle,
} from "lucide-react";
import { useState } from "react";
import company from "./assets/company.png";

function MainPage() {
  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Hero */}
      <section
        style={{ backgroundColor: "rgba(10, 10, 32, 1.0)" }}
        className="text-white  h-48 "
      >
        <div className="max-w-7xl mx-auto  px-6 pt-3 ">
          <h1 className="text-3xl font-bold  ">About Pamoja Construction</h1>

          <p className="mt-3 text-sm max-w-3xl text-white ">
            Building quality spaces with craftsmanship, integrity and attention
            to detail. We provide reliable construction services across the UK,
            helping homeowners and businesses transform their properties with
            confidence.
          </p>
        </div>
      </section>

      {/* Company Story */}
      <section className="max-w-7xl mx-auto px-6 py-20 grid lg:grid-cols-2 gap-16 items-center">
        <div>
          <img
            src={company}
            alt="Construction Team"
            className=" shadow-xl h-30 object-cover w-full"
          />
        </div>

        <div>
          <span className="text-yellow-700 font-semibold uppercase tracking-widest">
            Our Story
          </span>

          <h2 className="text-3xl font-bold text-gray-900 mt-3 mb-6 font-sans">
            Building Trust Through Quality Workmanship
          </h2>

          <p className="text-gray-600 leading-8 mb-5 text-sm font-sans">
            At <strong>Pamoja Construction</strong>, we believe every project
            deserves the highest level of professionalism and attention to
            detail. Whether we're constructing a new roof, renovating a home,
            completing bespoke carpentry, or delivering quality brickwork, our
            goal remains the same — exceeding our clients' expectations.
          </p>

          <p className="text-gray-600 leading-8 text-sm font-sans">
            We combine skilled craftsmanship, premium materials and honest
            communication to ensure every project is completed safely, on time
            and within budget. Our commitment to quality has earned us the trust
            of homeowners, landlords and commercial clients alike.
          </p>
        </div>
      </section>

      {/* Mission */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-14">
            <h2 className="text-3xl font-bold font-sans">Our Mission</h2>

            <p className="text-gray-600 mt-5 max-w-3xl mx-auto text-sm font-sans">
              To provide dependable construction services that combine quality,
              safety and customer satisfaction while building lasting
              relationships with every client we serve.
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            <div className="bg-gray-50 p-8  text-center shadow">
              <Building2 className="mx-auto text-yellow-700" size={50} />

              <h3 className="font-bold text-xl mt-5">Quality Construction</h3>

              <p className="text-gray-600 mt-3 text-sm font-sans">
                Delivering exceptional workmanship on every project.
              </p>
            </div>

            <div className="bg-gray-50 p-8  text-center shadow">
              <ShieldCheck className="mx-auto text-yellow-700" size={50} />

              <h3 className="font-bold text-xl mt-5">Safety First</h3>

              <p className="text-gray-600 mt-3 text-sm font-sans">
                Every project follows strict health and safety standards.
              </p>
            </div>

            <div className="bg-gray-50 p-8  text-center shadow">
              <Hammer className="mx-auto text-yellow-700" size={50} />

              <h3 className="font-bold text-xl mt-5">Skilled Craftsmanship</h3>

              <p className="text-gray-600 mt-3 text-sm font-sans">
                Experienced professionals delivering lasting results.
              </p>
            </div>

            <div className="bg-gray-50 p-8  text-center shadow">
              <Award className="mx-auto text-yellow-700" size={50} />

              <h3 className="font-bold text-xl mt-5">Customer Satisfaction</h3>

              <p className="text-gray-600 mt-3 text-sm font-sans">
                We don't consider a project complete until you're satisfied.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section className="py-20 bg-gray-100">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold font-sans">
              Meet Our Leadership
            </h2>

            <p className="text-gray-600 mt-4 text-sm font-sans">
              Experienced professionals committed to delivering excellence.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-10">
            <div className="bg-white shadow-lg p-8">
              <div className="flex items-center gap-6">
                <div className="w-20 h-20 rounded-full bg-yellow-700 flex items-center justify-center text-white text-4xl font-bold">
                  JK
                </div>

                <div>
                  <h3 className="text-1xl font-bold">Juma Kinando</h3>

                  <p className="text-yellow-700 font-semibold">
                    Head of Operations
                  </p>
                </div>
              </div>

              <p className="mt-8 text-gray-600 leading-8 text-sm font-sans">
                Juma oversees the day-to-day operations of Pamoja Construction,
                ensuring every project is delivered efficiently, safely and to
                the highest standard. His focus on organisation, quality control
                and customer satisfaction ensures smooth project execution from
                start to finish.
              </p>
            </div>

            <div className="bg-white  shadow-lg p-8">
              <div className="flex items-center gap-6">
                <div className="w-20 h-20 rounded-full bg-yellow-700 flex items-center justify-center text-white text-4xl font-bold">
                  SM
                </div>

                <div>
                  <h3 className="text-1xl font-bold">Shaun McDonald</h3>

                  <p className="text-yellow-700 font-semibold">
                    Managing Director
                  </p>
                </div>
              </div>

              <p className="mt-8 text-gray-600 leading-8 text-sm font-sans">
                Shaun provides strategic leadership and oversees the company's
                long-term vision. With a strong commitment to quality,
                professionalism and innovation, he ensures that every client
                receives exceptional service and outstanding construction
                solutions.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold">
              Why Choose Pamoja Construction?
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              "Experienced Construction Professionals",
              "Reliable & Honest Communication",
              "Quality Materials",
              "Competitive Pricing",
              "Projects Delivered On Time",
              "Customer-Focused Service",
            ].map((item) => (
              <div
                key={item}
                className="bg-gray-50 p-6  shadow flex items-center gap-4"
              >
                <CheckCircle className="text-yellow-700" />
                <span className="font-medium font-sans">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-yellow-700 py-20 text-center text-white">
        <h2 className="text-3xl font-bold font-sans">
          Let's Build Something Great Together
        </h2>

        <p className="mt-5 max-w-3xl mx-auto text-white text-sm">
          Whether you're planning a renovation, roofing project, brickwork,
          carpentry or a complete property transformation, our team is ready to
          help bring your vision to life.
        </p>
      </section>
    </div>
  );
}

export default function AboutPage() {
  const [page, setPage] = useState("");
  return (
    <div className="min-h-screen bg-white font-sans">
      <link
        href="https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600;700;800;900&display=swap"
        rel="stylesheet"
      />
      <style>{`* { font-family: 'Outfit', sans-serif; } body { margin: 0; }`}</style>
      <Header activePage={page} setPage={setPage} />
      <MainPage />
      <Footer />
    </div>
  );
}
