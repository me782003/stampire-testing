import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Features from "@/components/Features";
import HowItWorks from "@/components/HowItWorks";
import StampShowcase from "@/components/StampShowcase";
import Stats from "@/components/Stats";
import Download from "@/components/Download";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Features />
        <HowItWorks />
        <StampShowcase />
        <Stats />
        <Download />
      </main>
      <Footer />
    </>
  );
}
