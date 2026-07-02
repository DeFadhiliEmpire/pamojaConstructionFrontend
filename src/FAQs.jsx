import Hero from "./assets/brickRenovation.png";
import Header from "./assets/Header.jsx";
import Footer from "./assets/Footer.jsx";
import { ChevronDown, ArrowRight } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function FAQ() {
  const [open, setOpen] = useState(0);
  const onNav = useNavigate();
  const [page, setPage] = useState("");
  const faqs = [
    {
      question: "What services does Pamoja Construction offer?",
      answer:
        "We specialize in brickwork, roofing, renovations, painting, flooring, plumbing, carpentry, extensions, backyard buildings and general construction.",
    },
    {
      question: "Do you provide free quotations?",
      answer: "Yes. Every quotation is completely free with no obligation.",
    },
    {
      question: "How long does a project take?",
      answer:
        "Timelines depend on the size and complexity of the project. We provide a schedule before work begins.",
    },
    {
      question: "Which areas do you serve?",
      answer: "We undertake projects across the UK.",
    },
    {
      question: "Do you use quality materials?",
      answer: "Absolutely. We source quality materials from trusted suppliers.",
    },
    {
      question: "Can I hire you for renovations only?",
      answer:
        "Yes. Whether it's one room or an entire house, we're happy to help.",
    },
    {
      question: "Do you offer commercial construction?",
      answer: "Yes. We work on both residential and commercial projects.",
    },
    {
      question: "How can I request a quote?",
      answer: "Call us, email us or complete the quote form on our website.",
    },
  ];
  return (
    <>
      <Header activePage={page} setPage={setPage} />
      <section className="relative h-48 overflow-hidden">
        <img
          src={Hero}
          alt="Hero"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div
          style={{ backgroundColor: "rgba(10, 10, 32, 0.8)" }}
          className="absolute inset-0 "
        ></div>
        <div className="relative max-w-7xl mx-auto h-full px-6 flex flex-col justify-center ">
          <h1 className="text-3xl font-bold text-white">
            Frequently Asked Questions
          </h1>
          <div className="flex gap-2 mt-4 text-gray-300">
            <span className="text-sm">Home</span>

            <span>/</span>

            <span className="text-yellow-500 text-sm">FAQ</span>
          </div>
        </div>
      </section>
      <section className="bg-gray-50 py-12">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-yellow-700 font-semibold uppercase tracking-widest">
            Frequently Asked Questions
          </h2>
          <h1 className="text-3xl font-bold mt-3 text-gray-900">
            Everything You Need To Know
          </h1>
          <p className="max-w-3xl  mt-6 text-gray-600 text-sm">
            Find answers to the most common questions about our construction
            services, quotations, timelines and how Pamoja Construction works
            with clients.
          </p>

          <div className="space-y-5 mt-8">
            {faqs.map((faq, index) => (
              <div key={index} className="bg-white shadow-md overflow-hidden">
                <button onClick={() => setOpen(open === index ? null : index)}>
                  <h3 className="font-semibold text-lg">{faq.question}</h3>
                  <ChevronDown
                    className={`duration-300 ${
                      open === index
                        ? "transform transition-transform  rotate-180 text-yellow-600"
                        : "rotate-0"
                    }`}
                  />
                </button>
                <div
                  className={`overflow-hidden transition-all duration-300 ${
                    open === index ? "max-h-40" : "max-h-0"
                  }`}
                >
                  <div className="overflow-hidden ">
                    <p className="px-8 pb-5 text-gray-600 leading-8 text-sm">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        style={{ backgroundColor: "rgba(10, 10, 32, 1.0)" }}
        className=" py-20"
      >
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold text-white">
            Still Have Questions?
          </h2>

          <p className="text-gray-300 mt-6 max-w-2xl mx-auto leading-8 text-sm">
            Our team is ready to answer your questions and help you plan your
            next construction project.
          </p>

          <button
            onClick={() => {
              onNav("/contact");
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="mt-10 bg-yellow-700 hover:bg-yellow-600 duration-300 px-10 py-4  text-white font-semibold flex items-center gap-3 mx-auto"
          >
            Contact Us
            <ArrowRight size={18} />
          </button>
        </div>
      </section>
      <Footer />
    </>
  );
}
