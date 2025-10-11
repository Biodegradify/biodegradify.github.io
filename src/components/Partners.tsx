import React, { useEffect, useRef, useState } from "react";
import { Quote, Star } from "lucide-react";

const Partners = () => {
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

  const testimonials = [
    {
      name: "Maria Rodriguez",
      role: "Owner, Verde Bistro",
      text: "Switching to Biodegradify was the best decision for our restaurant. Our customers love that we're taking sustainability seriously, and the packaging quality is exceptional.",
      rating: 5,
    },
    {
      name: "James Chen",
      role: "Manager, Fresh Bowl",
      text: "The team at Biodegradify made the transition seamless. No more guilt about takeout packaging—everything composts naturally. Our environmental footprint has never been lower.",
      rating: 5,
    },
    {
      name: "Sarah Thompson",
      role: "Chef & Founder, Garden Table",
      text: "As a farm-to-table restaurant, sustainable packaging was essential. Biodegradify delivered exactly what we needed at a price point that works for small businesses.",
      rating: 5,
    },
  ];

  return (
    <section ref={sectionRef} id="partners" className="py-20 md:py-32 bg-secondary/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className={`text-center mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6">
              What Our <span className="text-primary">Partners</span> Say
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Join a growing community of restaurants committed to sustainable practices
            </p>
          </div>

          {/* Testimonials Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={testimonial.name}
                className={`relative bg-card rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-1000 hover:-translate-y-2 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                }`}
                style={{ transitionDelay: `${index * 150}ms` }}
              >
                {/* Quote Icon */}
                <div className="absolute top-6 right-6 opacity-10">
                  <Quote className="w-16 h-16 text-primary" />
                </div>

                {/* Stars */}
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-primary text-primary" />
                  ))}
                </div>

                {/* Testimonial Text */}
                <p className="text-muted-foreground mb-6 relative z-10">
                  "{testimonial.text}"
                </p>

                {/* Author */}
                <div className="border-t border-border pt-4">
                  <p className="font-semibold text-foreground">{testimonial.name}</p>
                  <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Partner Logos Section */}
          <div className={`mt-16 text-center transition-all duration-1000 delay-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <p className="text-sm text-muted-foreground mb-8">
              Trusted by local favorites including Verde Bistro, Fresh Bowl, Garden Table, and more
            </p>
            <div className="flex flex-wrap justify-center gap-8 items-center opacity-60">
              <div className="text-2xl font-semibold">Verde Bistro</div>
              <div className="text-2xl font-semibold">Fresh Bowl</div>
              <div className="text-2xl font-semibold">Garden Table</div>
              <div className="text-2xl font-semibold">Eco Eats</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Partners;
