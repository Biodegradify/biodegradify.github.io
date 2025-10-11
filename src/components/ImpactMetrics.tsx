import React, { useEffect, useRef, useState } from "react";
import { Store, Users, Trash2, Leaf } from "lucide-react";

const ImpactMetrics = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [counts, setCounts] = useState({
    restaurants: 0,
    diners: 0,
    plastic: 0,
    trees: 0,
  });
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

  useEffect(() => {
    if (!isVisible) return;

    const targets = {
      restaurants: 12,
      diners: 320,
      plastic: 450,
      trees: 28,
    };

    const duration = 2000;
    const steps = 60;
    const interval = duration / steps;

    let currentStep = 0;

    const timer = setInterval(() => {
      currentStep++;
      const progress = currentStep / steps;

      setCounts({
        restaurants: Math.floor(targets.restaurants * progress),
        diners: Math.floor(targets.diners * progress),
        plastic: Math.floor(targets.plastic * progress),
        trees: Math.floor(targets.trees * progress),
      });

      if (currentStep >= steps) {
        clearInterval(timer);
        setCounts(targets);
      }
    }, interval);

    return () => clearInterval(timer);
  }, [isVisible]);

  const metrics = [
    {
      icon: Store,
      value: counts.restaurants,
      suffix: "+",
      label: "Restaurant Partners",
      color: "from-primary to-accent",
    },
    {
      icon: Users,
      value: counts.diners,
      suffix: "+",
      label: "Diners Served Weekly",
      color: "from-accent to-primary",
    },
    {
      icon: Trash2,
      value: counts.plastic,
      suffix: "kg",
      label: "Plastic Waste Prevented",
      color: "from-primary to-accent",
    },
    {
      icon: Leaf,
      value: counts.trees,
      suffix: "+",
      label: "Trees Worth of CO₂ Offset",
      color: "from-accent to-primary",
    },
  ];

  return (
    <section ref={sectionRef} id="impact" className="py-20 md:py-32 bg-gradient-to-b from-background to-secondary/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className={`text-center mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6">
              Our <span className="text-primary">Impact</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Real numbers, real change. See how we're making a difference in our community and beyond.
            </p>
          </div>

          {/* Metrics Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {metrics.map((metric, index) => (
              <div
                key={metric.label}
                className={`relative group transition-all duration-1000 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className="bg-card rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
                  {/* Icon */}
                  <div className={`inline-flex p-4 rounded-xl bg-gradient-to-br ${metric.color} mb-6`}>
                    <metric.icon className="w-8 h-8 text-primary-foreground" />
                  </div>

                  {/* Value */}
                  <div className="mb-2">
                    <span className="text-4xl md:text-5xl font-bold text-primary animate-counter">
                      {metric.value}
                    </span>
                    <span className="text-2xl font-semibold text-primary ml-1">
                      {metric.suffix}
                    </span>
                  </div>

                  {/* Label */}
                  <p className="text-sm text-muted-foreground font-medium">
                    {metric.label}
                  </p>

                  {/* Decorative Gradient Border */}
                  <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${metric.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300 -z-10`} />
                </div>
              </div>
            ))}
          </div>

          {/* Additional Info */}
          <div className={`mt-12 text-center transition-all duration-1000 delay-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <p className="text-muted-foreground text-sm">
              * Impact metrics updated monthly • Data as of January 2025
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ImpactMetrics;
