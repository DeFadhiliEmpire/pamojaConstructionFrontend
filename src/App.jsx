import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./Home";
import QuotePage from "./quote";
import AboutPage from "./About";
import ContactPage from "./contact";
import ProjectsPage from "./projects";
import Brickwork from "./services/Brickwork";
import Roofing from "./services/Roofing";
import Paintwork from "./services/Painting";
import Renovationwork from "./services/Renovation";
import Backyardwork from "./services/Backyard";
import WoodWorking from "./services/woodWork";
import FAQ from "./FAQs";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/quotePage" element={<QuotePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/projects" element={<ProjectsPage />} />
        <Route path="/services/brickwork" element={<Brickwork />} />
        <Route path="/services/roofing" element={<Roofing />} />
        <Route path="/services/painting" element={<Paintwork />} />
        <Route path="/services/renovation" element={<Renovationwork />} />
        <Route path="/services/backyard" element={<Backyardwork />} />
        <Route path="/services/woodwork" element={<WoodWorking />} />
        <Route path="/FAQs" element={<FAQ />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
