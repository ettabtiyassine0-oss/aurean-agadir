import ConceptDemoBanner from "@/components/ConceptDemoBanner";
import Navbar from "@/components/Navbar";
import ScrollProgress from "@/components/ScrollProgress";
import Hero from "@/components/Hero";
import LocationBar from "@/components/LocationBar";
import WaveDivider from "@/components/WaveDivider";
import About from "@/components/About";
import Accommodations from "@/components/Accommodations";
import Wellness from "@/components/Wellness";
import Experiences from "@/components/Experiences";
import Gastronomy from "@/components/Gastronomy";
import Testimonials from "@/components/Testimonials";
import Booking from "@/components/Booking";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <ConceptDemoBanner />
      <ScrollProgress />
      <Navbar />

      <Hero />
      <LocationBar />
      <WaveDivider fromColor="#F5F1EB" toColor="#E8D5B0" />

      <About />
      <WaveDivider fromColor="#FDFAF6" />

      <Accommodations />
      <Wellness />
      <Experiences />
      <Gastronomy />
      <Testimonials />
      <Booking />
      <Footer />

    </>
  );
}
