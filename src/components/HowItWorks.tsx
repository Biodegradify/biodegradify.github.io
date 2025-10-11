import React, { useEffect, useRef, useState } from "react";
import { Package, Truck, Sprout } from "lucide-react";

const HowItWorks = () => {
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

  const steps = [
    {
      icon: Package,
      number: "01",
      title: "Source Sustainable Materials",
      description: "We partner with suppliers who provide 100% biodegradable materials made from plant-based fibers, bamboo, and other renewable resources.",
    },
    {
      icon: Truck,
      number: "02",
      title: "Deliver to Restaurants",
      description: "Our logistics team ensures timely delivery of eco-friendly packaging to partner restaurants, making the transition from plastic seamless and hassle-free.",
    },
    {
      icon: Sprout,
      number: "03",
      title: "Close the Loop",
      description: "Used containers naturally decompose in composting facilities, returning nutrients to the soil and completing the circular lifecycle.",
    },
  ];

  return (
    <section ref={sectionRef} id="how-it-works" className="py-20 md:py-32 relative overflow-hidden">
      <div className="absolute inset-0 leaf-pattern opacity-30"></div>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className={`text-center mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 mb-6">
              <Package className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium text-primary">Our Process</span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6">
              How It <span className="text-primary">Works</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Our simple three-step process transforms restaurant packaging from a waste problem into an environmental solution
            </p>
          </div>

          {/* Steps */}
          <div className="space-y-12 md:space-y-16">
            {steps.map((step, index) => (
              <div
                key={step.number}
                className={`flex flex-col md:flex-row gap-8 items-center transition-all duration-1000 ${
                  isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'
                } ${index % 2 === 1 ? 'md:flex-row-reverse' : ''}`}
                style={{ transitionDelay: `${index * 200}ms` }}
              >
                {/* Icon Circle */}
                <div className="flex-shrink-0">
                  <div className="relative">
                    <div className="w-32 h-32 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-xl organic-glow animate-float">
                      <step.icon className="w-14 h-14 text-primary-foreground" />
                    </div>
                    <div className="absolute -top-2 -right-2 w-12 h-12 rounded-full bg-accent text-primary-foreground flex items-center justify-center font-bold text-sm shadow-lg">
                      {step.number}
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className={`flex-1 ${index % 2 === 1 ? 'md:text-right' : ''}`}>
                  <h3 className="text-2xl md:text-3xl font-bold mb-4">{step.title}</h3>
                  <p className="text-lg text-muted-foreground max-w-xl">{step.description}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Connection Lines (Desktop) */}
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary/20 via-primary/50 to-primary/20 -z-10" />
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
