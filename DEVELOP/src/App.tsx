import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { Services } from "./components/Services";
import { WhyChooseUs } from "./components/WhyChooseUs";
import { Process } from "./components/Process";
import { Portfolio } from "./components/Portfolio";
import { CTA } from "./components/CTA";
import { Footer } from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-[#0a0118]">
      <Navbar />
      <Hero />
      <Services />
      <WhyChooseUs />
      <Process />
      <Portfolio />
      <CTA />
      <Footer />
    </div>
  );
}