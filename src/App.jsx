import { useEffect } from "react";
import { notifyVisitOnce } from "./lib/visitNotifier.js";
import Curtain from "./components/Curtain.jsx";
import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import Stats from "./components/Stats.jsx";
import Services from "./components/Services.jsx";
import About from "./components/About.jsx";
import Marquee from "./components/Marquee.jsx";
import WhyMe from "./components/WhyMe.jsx";
import Skills from "./components/Skills.jsx";
import Projects from "./components/Projects.jsx";
import Testimonials from "./components/Testimonials.jsx";
import CtaBand from "./components/CtaBand.jsx";
import Pricing from "./components/Pricing.jsx";
import Process from "./components/Process.jsx";
import Team from "./components/Team.jsx";
import Problem from "./components/Problem.jsx";
import Faq from "./components/Faq.jsx";
import Offer from "./components/Offer.jsx";
import Contact from "./components/Contact.jsx";
import Footer from "./components/Footer.jsx";
import WhatsAppButton from "./components/WhatsAppButton.jsx";

export default function App() {
  // Prévient par e-mail lors d'une nouvelle visite (voir src/lib/visitNotifier.js).
  useEffect(() => notifyVisitOnce(), []);

  return (
    <>
      <Curtain />
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <Stats />
        <Services />
        <About />
        <Problem />
        <WhyMe />
        <Projects />
        <Testimonials />
        <CtaBand />
        <Process />
        <Skills />
        <Team />
        <Pricing />
        <Faq />
        <Offer />
        <Contact />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
