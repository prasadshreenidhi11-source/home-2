import { useState } from "react";
import Preloader from "./components/Preloader";
import HeroSection from "./components/HeroSection";
import AboutSection from "./components/AboutSection";
import Services from "./components/Services";
import WhyChooseUs from "./components/WhyChooseUs";
import Testimonials from "./components/Testimonials";
import Locations from "./components/Locations";
import Blog from "./components/Blog";
import CTA from "./components/CTA";
import Footer from "./components/Footer";


import "./App.css";

function App() {
  const [showPreloader, setShowPreloader] = useState(true);

  return (
    <>
      {showPreloader && <Preloader onFinish={() => setShowPreloader(false)} />}
      <HeroSection />
      <div className="pp-page-bg">
        <AboutSection/>
        <Services />
        <WhyChooseUs />
        <Testimonials />
        <Locations />
        <Blog />
        <CTA />
        <Footer />
      </div>
    </>
  );
}

export default App;