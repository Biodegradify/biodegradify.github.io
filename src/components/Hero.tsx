import React from "react";
import { Button } from "@/components/ui/button";
import { ArrowRight, Leaf } from "lucide-react";
import heroImage from "@/assets/hero-bg.jpg";
import logoImage from "@/assets/logo.jpg";

const Hero = () => {
  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: `url(${heroImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-background/95 via-background/85 to-background/95" />
        <div className="absolute inset-0 leaf-pattern" />
      </div>

      {/* Floating Bubbles */}
      <div className="absolute inset-0 z-5 pointer-events-none">
        <div className="absolute top-20 left-10 w-4 h-4 bg-teal-400/20 rounded-full animate-bubble" style={{ animationDelay: '0s' }}></div>
        <div className="absolute top-40 right-20 w-6 h-6 bg-cyan-400/15 rounded-full animate-bubble" style={{ animationDelay: '2s' }}></div>
        <div className="absolute bottom-40 left-20 w-3 h-3 bg-teal-300/25 rounded-full animate-bubble" style={{ animationDelay: '4s' }}></div>
        <div className="absolute top-60 left-1/3 w-5 h-5 bg-cyan-300/20 rounded-full animate-bubble" style={{ animationDelay: '1s' }}></div>
        <div className="absolute bottom-60 right-1/3 w-4 h-4 bg-teal-500/15 rounded-full animate-bubble" style={{ animationDelay: '3s' }}></div>
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="animate-fade-in">
          {/* Logo */}
          <div className="mb-8 flex justify-center">
            <img 
              src={logoImage} 
              alt="Biodegradify logo - sustainable packaging solution" 
              className="h-32 md:h-40 w-auto object-contain animate-float"
            />
          </div>

          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary mb-6 animate-scale-in">
            <Leaf className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium">Student-Founded • Mission-Driven</span>
          </div>

          {/* Heading */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-6 animate-fade-in-up">
            Packaging the{" "}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent">
              Future
            </span>
          </h1>

          {/* Subheading */}
          <p className="text-lg sm:text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto mb-8 animate-fade-in-up">
            Empowering restaurants to reduce plastic waste with 100% biodegradable packaging solutions
          </p>

          {/* Stats */}
          <div className="flex flex-wrap justify-center gap-8 mb-10 animate-fade-in">
            <div className="text-center">
              <div className="text-3xl sm:text-4xl font-bold text-primary">10+</div>
              <div className="text-sm text-muted-foreground">Restaurant Partners</div>
            </div>
            <div className="text-center">
              <div className="text-3xl sm:text-4xl font-bold text-primary">300+</div>
              <div className="text-sm text-muted-foreground">Diners Weekly</div>
            </div>
            <div className="text-center">
              <div className="text-3xl sm:text-4xl font-bold text-primary">100%</div>
              <div className="text-sm text-muted-foreground">Biodegradable</div>
            </div>
          </div>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-scale-in">
            <Button 
              size="lg" 
              className="group text-lg px-8 py-6 organic-glow transition-all duration-300 hover:shadow-lg hover:scale-105"
              onClick={scrollToContact}
            >
              Join the Movement
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button 
              size="lg" 
              variant="outline"
              className="text-lg px-8 py-6 border-2 border-primary/50 hover:bg-primary/10 hover:border-primary transition-all duration-300 organic-glow"
              onClick={scrollToContact}
            >
              Partner With Us
            </Button>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 rounded-full border-2 border-primary flex items-start justify-center p-2">
          <div className="w-1 h-3 bg-primary rounded-full animate-pulse" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
