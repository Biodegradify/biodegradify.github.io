import Navigation from "@/components/Navigation";
import About from "@/components/About";
import HowItWorks from "@/components/HowItWorks";
import Footer from "@/components/Footer";

const AboutPage = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <div className="pt-20">
        <About />
        <HowItWorks />
      </div>
      <Footer />
    </div>
  );
};

export default AboutPage;
