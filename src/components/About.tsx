import React, { useEffect, useRef, useState } from "react";
import { Leaf, Users, Target, Recycle } from "lucide-react";

const About = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const features = [
    {
      icon: Users,
      title: "Student-Founded",
      description: "Started by passionate high school students who saw the urgent need for sustainable change in their community.",
    },
    {
      icon: Target,
      title: "Mission-Driven",
      description: "Our goal is simple: eliminate single-use plastics from the restaurant industry, one meal at a time.",
    },
    {
      icon: Recycle,
      title: "Circular Economy",
      description: "We don't just replace plastic—we create a complete cycle from sourcing to composting.",
    },
    {
      icon: Leaf,
      title: "Environmental Impact",
      description: "Every biodegradable container prevents harmful plastic from ending up in landfills and oceans.",
    },
  ];

  return (
    <section ref={sectionRef} id="about" className="py-20 md:py-32 bg-secondary/30 relative overflow-hidden">
      <div className="absolute inset-0 leaf-pattern"></div>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className={`text-center mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 mb-6">
              <Leaf className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium text-primary">Our Mission</span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6">
              Our <span className="text-primary">Story</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Biodegradify was born from a simple observation: local restaurants wanted to be sustainable, 
              but lacked accessible, affordable alternatives to plastic packaging. As high school students, 
              we decided to be the change we wanted to see.
            </p>
          </div>

          {/* Mission Statement */}
          <div className={`bg-card rounded-2xl p-8 md:p-12 shadow-lg mb-12 transition-all duration-1000 delay-200 organic-glow ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <h3 className="text-2xl md:text-3xl font-bold mb-4 text-center">The Problem We're Solving</h3>
            <p className="text-lg text-muted-foreground text-center max-w-3xl mx-auto">
              Every year, millions of tons of single-use plastic packaging end up in our landfills and oceans. 
              Traditional takeout containers take centuries to decompose, harming wildlife and ecosystems. 
              We're changing that narrative by providing restaurants with packaging that naturally breaks down, 
              returning nutrients to the earth instead of polluting it.
            </p>
          </div>

          {/* Features Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
            {features.map((feature, index) => (
              <div
                key={feature.title}
                className={`bg-card rounded-xl p-6 md:p-8 shadow-md hover:shadow-lg transition-all duration-500 organic-glow group ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                }`}
                style={{ transitionDelay: `${(index + 3) * 100}ms` }}
              >
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                    <feature.icon className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="text-xl font-semibold mb-2">{feature.title}</h4>
                    <p className="text-muted-foreground">{feature.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
