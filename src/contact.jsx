import { useState, useEffect } from "react";
import { API } from "./config";
import Header from "./assets/Header.jsx";
import Footer from "./assets/Footer.jsx";
import {
  BadgeCheck,
  MessageCircle,
  ArrowRight,
  PhoneCall,
  Mail,
  MapPin,
  Clock,
} from "lucide-react";

function Contact() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    projectType: "",
    message: "",
  });

  const [status, setStatus] = useState("pending");
  useEffect(() => {
    if (status === "success") {
      const timer = setTimeout(() => {
        setStatus("pending");
      }, 10000);
      return () => clearTimeout(timer);
    }
  }, [status]);

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("loading");
    try {
      const res = await fetch(`${API}/contact/submit`, {
        method: "POST",
        headers: {
          "content-type": "application/json",
        },
        body: JSON.stringify({ ...formData, status }),
      });
      if (!res.ok) throw new Error("Failed to submit contact form");
      setStatus("success");
      setFormData({
        fullName: "",
        email: "",
        phone: "",
        projectType: "",
        message: "",
      });
    } catch (error) {
      console.error(error);
      setStatus("error");
    }
  };

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Hero Section */}

      <section
        style={{ backgroundColor: "rgba(10, 10, 35, 1.0)" }}
        className="relative h-48 overflow-hidden"
      >
        <div className="absolute inset-0 bg-black/40"></div>

        {/* Background Image */}

        <div
          className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1504307651254-35680f356dfd')",
          }}
        />

        <div className="relative max-w-7xl mx-auto h-full flex flex-col justify-center px-6">
          <h1 className="text-white text-3xl font-bold">Contact Us</h1>

          <p className="text-gray-300 mt-2 text-sm">
            We'd love to hear from you. Get in touch today!
          </p>
        </div>
      </section>

      {/* Main Section */}

      <section className="max-w-7xl mx-auto px-6 py-14">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left  contactform */}

          <div className="lg:col-span-2">
            <div className="bg-white border border-gray-200 shadow-lg p-8">
              {/* Heading */}

              <h2 className="text-2xl font-semibold text-gray-800 mb-1">
                Send Us a Message
              </h2>

              <p className="text-gray-500 mb-8 text-sm">
                Fill out the form below and we'll contact you shortly.
              </p>

              {status === "success" && (
                <div className="mb-6 rounded-xl border-l-4 border-green-600 bg-green-50 p-5 shadow-sm">
                  <h3 className="text-lg font-bold text-green-700">
                    Contact information Submitted Successfully
                  </h3>

                  <p className="mt-2 text-gray-700">
                    Thank you for contacting{" "}
                    <strong>Pamoja Construction</strong>. Your request has been
                    received successfully.
                  </p>

                  <p className="mt-2 text-gray-700">
                    A member of our team will contact you within{" "}
                    <strong>24–48 hours</strong>
                  </p>
                </div>
              )}

              {status === "error" && (
                <div className="mb-6 rounded-lg border border-yellow-700 bg-yellow-500 p-4 text-red-700">
                  ❌ Something went wrong. Please try again.
                </div>
              )}

              <form className="space-y-3" onSubmit={handleSubmit}>
                {/* Full Name */}

                <div>
                  <label className="block text-sm font-semibold mb-2">
                    Full Name <span className="text-yellow-700">*</span>
                  </label>

                  <input
                    type="text"
                    name="fullName"
                    required
                    value={formData.fullName}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:ring-2 focus:ring-orange-500"
                  />
                </div>

                {/* Email */}

                <div>
                  <label className="block text-sm font-semibold mb-2">
                    Email Address <span className="text-yellow-700">*</span>
                  </label>

                  <input
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Enter your email"
                    className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:ring-2 focus:ring-orange-500"
                  />
                </div>

                {/* Phone */}

                <div>
                  <label className="block text-sm font-semibold mb-2">
                    Phone Number <span className="text-yellow-700">*</span>
                  </label>

                  <input
                    type="tel"
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="Enter your phone number"
                    className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:ring-2 focus:ring-orange-500"
                  />
                </div>

                {/* Project Type */}

                <div>
                  <label className="block text-sm font-semibold mb-2">
                    Project Type <span className="text-yellow-700">*</span>
                  </label>

                  <select
                    name="projectType"
                    value={formData.projectType}
                    onChange={handleChange}
                    className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:ring-2 focus:ring-orange-500"
                  >
                    <option>Select a service</option>
                    <option>Residential Construction</option>
                    <option>Commercial Construction</option>
                    <option>Renovation</option>
                    <option>Interior Design</option>
                    <option>Architecture</option>
                  </select>
                </div>

                {/* Message */}

                <div>
                  <label className="block text-sm font-semibold mb-2">
                    Message <span className="text-yellow-700">*</span>
                  </label>

                  <textarea
                    rows={6}
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    placeholder="Tell us about your project..."
                    className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none resize-none focus:ring-2 focus:ring-orange-500"
                  />
                </div>

                {/* Button */}

                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="w-full bg-yellow-700 hover:bg-orange-600 text-white font-semibold py-4  transition duration-300"
                >
                  {status === "loading" ? "Submitting..." : "SEND MESSAGE"}
                </button>
              </form>
            </div>
          </div>

          {/* Right contact info */}

          <div className="space-y-6">
            <div className="bg-white shadow-sm border border-gray-200 p-7">
              <h2 className="text-2xl font-bold text-gray-800 mb-6">
                Contact Information
              </h2>

              <div className="space-y-6">
                {/* Phone */}

                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-full bg-orange-100 flex items-center justify-center">
                    <PhoneCall className="text-yellow-700" size={20} />
                  </div>

                  <div>
                    <p className="font-semibold text-gray-800">Phone</p>

                    <p className="text-gray-500 text-sm">+447 950 604 299</p>
                  </div>
                </div>

                {/* Email */}

                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-full bg-orange-100 flex items-center justify-center">
                    <Mail className="text-yellow-700" size={20} />
                  </div>

                  <div>
                    <p className="font-semibold text-gray-800">Email</p>

                    <p className="text-gray-500 text-sm">info@pamoja.com</p>
                  </div>
                </div>

                {/* Address */}

                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-full bg-orange-100 flex items-center justify-center">
                    <MapPin className="text-yellow-700" size={20} />
                  </div>

                  <div>
                    <p className="font-semibold text-gray-800">Location</p>

                    <p className="text-gray-500 text-sm">
                      Central Drive Blackpool
                    </p>
                  </div>
                </div>

                {/* Hours */}

                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-full bg-yellow-100 flex items-center justify-center">
                    <Clock className="text-yellow-700" size={20} />
                  </div>

                  <div>
                    <p className="font-semibold text-gray-800">Working Hours</p>

                    <p className="text-gray-500 text-sm">
                      Mon - Sat : 8:00 AM - 6:00 PM
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div
              style={{ backgroundColor: "rgba(10, 10, 32, 1.0)" }}
              className=" p-7 text-white overflow-hidden relative"
            >
              <div className="absolute -right-12 -top-12 w-40 h-40 bg-green-500/10 rounded-full"></div>

              <div className="relative">
                <div className="flex items-center gap-4 mb-5">
                  <div className="w-14 h-14 rounded-full bg-green-500 flex items-center justify-center">
                    <MessageCircle size={30} />
                  </div>

                  <div>
                    <h3 className="text-xl font-bold">Chat on WhatsApp</h3>

                    <p className="text-gray-300 text-sm">
                      Need a quick response?
                    </p>
                  </div>
                </div>

                <p className="text-gray-300 leading-7">
                  Our team is available throughout working hours to answer all
                  your construction questions instantly.
                </p>

                <button
                  onClick={() =>
                    window.open("https://wa.me/447950604299", "_blank")
                  }
                  className="mt-6 flex items-center gap-2 text-orange-400 font-semibold hover:text-orange-500 transition"
                >
                  CHAT NOW
                  <ArrowRight size={18} />
                </button>
              </div>
            </div>
            <div className="bg-white shadow-sm border border-gray-200 p-7">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-orange-100 flex items-center justify-center">
                  <BadgeCheck className="text-yellow-700" size={22} />
                </div>

                <div>
                  <h3 className="font-bold text-xl mb-2 text-gray-800">
                    We Respond Fast!
                  </h3>

                  <p className="text-gray-500 leading-7 text-sm">
                    We aim to reply to every inquiry within one business day.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default function ContactPage() {
  const [page, setPage] = useState("");

  return (
    <div className="min-h-screen bg-white font-sans">
      <link
        href="https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600;700;800;900&display=swap"
        rel="stylesheet"
      />
      <style>{`* { font-family: 'Outfit', sans-serif; } body { margin: 0; }`}</style>
      <Header activePage={page} setPage={setPage} />
      <Contact />
      <Footer />
    </div>
  );
}
