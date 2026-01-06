import Header from "./components/sections/Header";
import Hero from "./components/sections/Hero";
import Empathy from "./components/sections/Empathy";
import Services from "./components/sections/Services";
import Technology from "./components/sections/Technology";
import Doctors from "./components/sections/Doctors";
import BeforeAfter from "./components/sections/BeforeAfter";
import PatientJourney from "./components/sections/PatientJourney";
import Stats from "./components/sections/Stats";
import Testimonials from "./components/sections/Testimonials";
import Insurance from "./components/sections/Insurance";
import VirtualTour from "./components/sections/VirtualTour";
import Promo from "./components/sections/Promo";
import FAQ from "./components/sections/FAQ";
import FinalCTA from "./components/sections/FinalCTA";
import Footer from "./components/sections/Footer";
import WhatsAppButton from "./components/WhatsAppButton";

function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Empathy />
        <Services />
        <Technology />
        <Doctors />
        <BeforeAfter />
        <PatientJourney />
        <Stats />
        <Testimonials />
        <Insurance />
        <VirtualTour />
        <Promo />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}

export default App;
