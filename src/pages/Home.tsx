import Hero from "@/components/Hero";
import ImpactMetrics from "@/components/ImpactMetrics";
import Partners from "@/components/Partners";
import Footer from "@/components/Footer";
import Navigation from "@/components/Navigation";

const Home = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <Hero />
      <ImpactMetrics />
      <Partners />
      <Footer />
    </div>
  );
};

export default Home;
