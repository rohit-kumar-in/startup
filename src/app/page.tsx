import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import StatsBar from "@/components/StatsBar";
import Services from "@/components/Services";
import Portfolio from "@/components/Portfolio";
import Process from "@/components/Process";
import WhyFluxory from "@/components/WhyFluxory";
import Pricing from "@/components/Pricing";
import Testimonials from "@/components/Testimonials";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import MobileStickyCA from "@/components/MobileStickyCA";

export default function Home() {
  return (
    <main className="relative">
      <Navbar />
      <Hero />
      <StatsBar />
      <Services />
      <Portfolio />
      <Process />
      <WhyFluxory />
      <Pricing />
      <Testimonials />
      <Contact />
      <Footer />
      <MobileStickyCA />
    </main>
  );
}
