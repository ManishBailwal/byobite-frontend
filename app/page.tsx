
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import FeaturedPlaces from "@/components/FeaturedPlaces";
import HowItWorks from "@/components/HowItWorks";
import WhyBYOBite from "@/components/WhyBYOBite";
import PopularLocations from "@/components/PopularLocations";
import CallToAction from "@/components/CallToAction";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="flex min-h-screen w-full flex-col">
      <Header />
      <Hero />
      <FeaturedPlaces />
      <HowItWorks/>
      <WhyBYOBite/>
      <PopularLocations/>
      <CallToAction/>
      <Footer/>
    </main>
  );
}
