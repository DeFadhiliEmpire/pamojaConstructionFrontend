import { useState, useEffect } from "react";
import { API } from "./config";
import Header from "./assets/Header.jsx";
import Footer from "./assets/Footer.jsx";

function QPage() {
  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    email: "",
    projectType: "",
    address: "",
    budget: "",
    timeline: "",
    contactMethod: "",
    description: "",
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
      const res = await fetch(`${API}/Quote/submit`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ ...formData, status }),
      });

      if (!res.ok) throw new Error("Failed to submit");
      const data = await res.json();

      console.log("Response:", data);
      setStatus("success");
      setFormData({
        fullName: "",
        phone: "",
        email: "",
        projectType: "",
        address: "",
        budget: "",
        timeline: "",
        contactMethod: "",
        description: "",
      });
    } catch (err) {
      console.error("❌ Error:", err);
      setStatus("error");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero */}
      <section
        style={{ backgroundColor: "rgba(10, 10, 32, 1.0)" }}
        className=" text-white h-48"
      >
        <div className="max-w-7xl mx-auto px-6 pt-3">
          <h1 className="text-3xl font-bold mb-3">
            Get Your Free Construction Quote
          </h1>

          <p className="text-sm max-w-3xl  text-white font-sans">
            Tell us about your project and our team will provide a detailed,
            no-obligation quotation tailored to your needs.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid lg:grid-cols-3 gap-10">
          {/* Form */}
          <div className="lg:col-span-2 bg-white  shadow-lg p-8">
            <h2 className="text-3xl font-bold mb-8 text-gray-800">
              Project Information
            </h2>

            {status === "success" && (
              <div className="mb-6 rounded-xl border-l-4 border-green-600 bg-green-50 p-5 shadow-sm">
                <h3 className="text-lg font-bold text-green-700">
                  Quote Request Submitted Successfully
                </h3>

                <p className="mt-2 text-gray-700">
                  Thank you for contacting <strong>Pamoja Construction</strong>.
                  Your request has been received successfully.
                </p>

                <p className="mt-2 text-gray-700">
                  A member of our team will review your project details and
                  contact you within <strong>24–48 hours</strong> via your
                  preferred contact method.
                </p>
              </div>
            )}

            {status === "error" && (
              <div className="mb-6 rounded-lg border border-yellow-700 bg-yellow-500 p-4 text-red-700">
                ❌ Something went wrong. Please try again.
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Personal Info */}
              <div className="grid md:grid-cols-2 gap-6">
                <input
                  type="text"
                  name="fullName"
                  value={formData.fullName}
                  placeholder="Full Name *"
                  required
                  onChange={handleChange}
                  className="border rounded-lg px-4 py-3 w-full focus:outline-none focus:ring-2 focus:ring-yellow-700"
                />

                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  placeholder="Phone Number *"
                  required
                  onChange={handleChange}
                  className="border rounded-lg px-4 py-3 w-full focus:outline-none focus:ring-2 focus:ring-yellow-700"
                />
              </div>

              <input
                type="email"
                name="email"
                value={formData.email}
                placeholder="Email Address *"
                required
                onChange={handleChange}
                className="border rounded-lg px-4 py-3 w-full focus:outline-none focus:ring-2 focus:ring-yellow-700"
              />

              {/* Project Type */}
              <select
                name="projectType"
                value={formData.projectType}
                onChange={handleChange}
                className="border rounded-lg px-4 py-3 w-full focus:outline-none focus:ring-2 focus:ring-yellow-700"
              >
                <option value="">Select Project Type</option>
                <option>Roofing</option>
                <option>Brickwork</option>
                <option>Painting</option>
                <option>Renovation</option>
                <option>Extension</option>
                <option>Garden Room</option>
                <option>Carpentry & Woodwork</option>
                <option>Other</option>
              </select>

              {/* Address */}
              <input
                type="text"
                name="address"
                value={formData.address}
                placeholder="Project Address"
                onChange={handleChange}
                className="border rounded-lg px-4 py-3 w-full focus:outline-none focus:ring-2 focus:ring-yellow-700"
              />

              {/* Budget & Timeline */}
              <div className="grid md:grid-cols-2 gap-6">
                <select
                  name="budget"
                  value={formData.budget}
                  onChange={handleChange}
                  className="border rounded-lg px-4 py-3 w-full focus:outline-none focus:ring-2 focus:ring-yellow-700"
                >
                  <option value="">Estimated Budget</option>
                  <option>£100 - £200</option>
                  <option>£200 - £500</option>
                  <option>£500 - £1000</option>
                  <option>£1000 - £5000</option>
                  <option>Above £5000+</option>
                  <option>Other</option>
                </select>

                <select
                  name="timeline"
                  value={formData.timeline}
                  onChange={handleChange}
                  className="border rounded-lg px-4 py-3 w-full focus:outline-none focus:ring-2 focus:ring-yellow-700"
                >
                  <option value="">Preferred Start Time</option>
                  <option>Immediately</option>
                  <option>Within 1 Month</option>
                  <option>Within 3 Months</option>
                  <option>Just Researching</option>
                </select>
              </div>

              {/* Contact Preference */}
              <select
                name="contactMethod"
                value={formData.contactMethod}
                onChange={handleChange}
                className="border rounded-lg px-4 py-3 w-full focus:outline-none focus:ring-2 focus:ring-yellow-700"
              >
                <option value="">Preferred Contact Method</option>
                <option>Phone</option>
                <option>Email</option>
                <option>WhatsApp</option>
              </select>

              {/* Description */}
              <textarea
                rows="6"
                name="description"
                value={formData.description}
                placeholder="Tell us about your project..."
                onChange={handleChange}
                className="border rounded-lg px-4 py-3 w-full focus:outline-none focus:ring-2 focus:ring-yellow-700"
              />

              {/* Submit */}
              <button
                type="submit"
                disabled={status === "loading"}
                className="w-full bg-yellow-700 hover:bg-yellow-800 text-white font-semibold py-4 transition"
              >
                {status === "loading" ? "Submitting..." : "GET MY FREE QUOTE"}
              </button>
            </form>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <div className="bg-yellow-700 text-white  p-8 shadow-lg">
              <h3 className="text-2xl font-bold mb-6">Why Choose Us?</h3>

              <ul className="space-y-4">
                <li>✓ Free Estimates</li>
                <li>✓ Fully Insured</li>
                <li>✓ Experienced Tradesmen</li>
                <li>✓ High Quality Workmanship</li>
                <li>✓ Transparent Pricing</li>
                <li>✓ Fast Response Time</li>
              </ul>
            </div>

            <div className="bg-white  p-8 shadow-lg">
              <h3 className="text-2xl font-bold text-gray-800 mb-4">
                Need Immediate Help?
              </h3>

              <p className="text-gray-600 mb-6">
                Speak directly with our team on WhatsApp.
              </p>

              <button
                onClick={() =>
                  window.open("https://wa.me/254704889806", "_blank")
                }
                className="w-full bg-green-600 hover:bg-green-700 text-white py-3  font-semibold"
              >
                Chat on WhatsApp
              </button>
            </div>

            <div className="bg-white  p-8 shadow-lg">
              <h3 className="text-2xl font-bold text-gray-800 mb-4">
                Response Time
              </h3>

              <p className="text-gray-600">
                We typically respond to all quote requests within 48 hours.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default function QuotePage() {
  const [page, setPage] = useState("");

  return (
    <div className="min-h-screen bg-white font-sans">
      <link
        href="https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600;700;800;900&display=swap"
        rel="stylesheet"
      />
      <style>{`* { font-family: 'Outfit', sans-serif; } body { margin: 0; }`}</style>
      <Header activePage={page} setPage={setPage} />
      <QPage />
      <Footer />
    </div>
  );
}
