import Navbar from "../components/layout/Navbar";
import HeroSection from "../components/sections/HeroSection";
import UploadSection from "../components/sections/UploadSection";
import CountdownSection from "../components/sections/CountdownSection";
import Footer from "../components/sections/Footer";
import BackgroundEffects from "../components/effects/BackgroundEffects";

export default function Home() {
  return (
    <main className="page">
      <BackgroundEffects />

      <Navbar />

      <HeroSection />

      <UploadSection />

      <CountdownSection />

      <Footer />
    </main>
  );
}