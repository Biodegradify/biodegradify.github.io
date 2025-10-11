import React from "react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Star, MapPin, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import restaurant1 from "@/assets/restaurant-1.jpg";
import restaurant2 from "@/assets/restaurant-2.jpg";
import restaurant3 from "@/assets/restaurant-3.jpg";

const RestaurantsPage = () => {
  const restaurants = [
    {
      name: "Verde Bistro",
      image: restaurant1,
      cuisine: "Farm-to-Table",
      location: "Downtown",
      description:
        "A pioneer in sustainable dining, Verde Bistro has been using our biodegradable packaging since day one. Their commitment to zero-waste practices makes them a true sustainability leader.",
      rating: 5,
      impactMetrics: {
        plasticSaved: "120kg",
        mealsPacked: "2,400+",
        partnership: "12 months",
      },
    },
    {
      name: "Fresh Bowl",
      image: restaurant2,
      cuisine: "Healthy Bowls & Smoothies",
      location: "Midtown",
      description:
        "Fresh Bowl serves over 500 meals weekly in our compostable containers. Their dedication to health extends beyond food to environmental wellness.",
      rating: 5,
      impactMetrics: {
        plasticSaved: "95kg",
        mealsPacked: "2,000+",
        partnership: "10 months",
      },
    },
    {
      name: "Garden Table",
      image: restaurant3,
      cuisine: "Plant-Based Cuisine",
      location: "Westside",
      description:
        "A 100% plant-based restaurant that walks the talk. Garden Table's partnership with us ensures every meal is sustainable from farm to table to compost.",
      rating: 5,
      impactMetrics: {
        plasticSaved: "85kg",
        mealsPacked: "1,800+",
        partnership: "8 months",
      },
    },
  ];

  const otherPartners = [
    "Eco Eats",
    "Green Leaf Cafe",
    "Sustainable Bites",
    "Earth Kitchen",
    "Pure Plate",
    "The Conscious Chef",
    "Nature's Harvest",
    "Sprout & Stem",
  ];

  return (
    <div className="min-h-screen">
      <Navigation />
      
      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-gradient-to-b from-secondary/30 to-background relative overflow-hidden">
        <div className="absolute inset-0 leaf-pattern"></div>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 mb-6 animate-scale-in">
              <Star className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium text-primary">Trusted Partners</span>
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6 animate-fade-in">
              Our <span className="text-primary">Restaurant Partners</span>
            </h1>
            <p className="text-lg sm:text-xl text-muted-foreground animate-fade-in-up">
              Meet the forward-thinking restaurants leading the sustainable packaging revolution in our community
            </p>
          </div>
        </div>
      </section>

      {/* Featured Partners */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto space-y-16">
            {restaurants.map((restaurant, index) => (
              <div
                key={restaurant.name}
                className={`grid grid-cols-1 lg:grid-cols-2 gap-8 items-center animate-fade-in ${
                  index % 2 === 1 ? "lg:grid-flow-dense" : ""
                }`}
              >
                {/* Image */}
                <div className={`${index % 2 === 1 ? "lg:col-start-2" : ""}`}>
                  <div className="relative rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 organic-glow group">
                    <img
                      src={restaurant.image}
                      alt={`${restaurant.name} restaurant`}
                      className="w-full h-[400px] object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    <div className="absolute top-4 right-4 bg-primary text-primary-foreground px-4 py-2 rounded-full flex items-center gap-2 shadow-lg">
                      <Star className="w-4 h-4 fill-current" />
                      <span className="font-semibold">{restaurant.rating}.0</span>
                    </div>
                    <div className="absolute bottom-4 left-4 bg-background/90 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-medium">
                      {restaurant.cuisine}
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className={`${index % 2 === 1 ? "lg:col-start-1 lg:row-start-1" : ""}`}>
                  <div className="bg-card rounded-2xl p-8 shadow-lg organic-glow">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-sm mb-4">
                      <MapPin className="w-4 h-4 text-primary" />
                      <span className="text-primary font-medium">{restaurant.location}</span>
                    </div>
                    
                    <h2 className="text-3xl md:text-4xl font-bold mb-3">{restaurant.name}</h2>
                    <p className="text-muted-foreground mb-6 leading-relaxed">
                      {restaurant.description}
                    </p>

                    {/* Impact Metrics */}
                    <div className="grid grid-cols-3 gap-4 mb-6">
                      <div className="bg-gradient-to-br from-primary/10 to-accent/10 rounded-lg p-4 text-center border border-primary/20">
                        <div className="text-2xl font-bold text-primary mb-1">
                          {restaurant.impactMetrics.plasticSaved}
                        </div>
                        <div className="text-xs text-muted-foreground font-medium">Plastic Saved</div>
                      </div>
                      <div className="bg-gradient-to-br from-primary/10 to-accent/10 rounded-lg p-4 text-center border border-primary/20">
                        <div className="text-2xl font-bold text-primary mb-1">
                          {restaurant.impactMetrics.mealsPacked}
                        </div>
                        <div className="text-xs text-muted-foreground font-medium">Meals Packed</div>
                      </div>
                      <div className="bg-gradient-to-br from-primary/10 to-accent/10 rounded-lg p-4 text-center border border-primary/20">
                        <div className="text-2xl font-bold text-primary mb-1">
                          {restaurant.impactMetrics.partnership}
                        </div>
                        <div className="text-xs text-muted-foreground font-medium">Partnership</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Other Partners */}
      <section className="py-20 bg-secondary/30 relative overflow-hidden">
        <div className="absolute inset-0 leaf-pattern"></div>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 mb-6">
              <Star className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium text-primary">Growing Network</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              More Amazing Partners
            </h2>
            <p className="text-muted-foreground mb-12">
              We're proud to work with these additional restaurants committed to sustainability
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {otherPartners.map((partner) => (
                <div
                  key={partner}
                  className="bg-card rounded-xl p-6 shadow-md hover:shadow-lg transition-all duration-300 hover:-translate-y-1 organic-glow group"
                >
                  <p className="font-semibold text-center group-hover:text-primary transition-colors">{partner}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center bg-gradient-to-br from-primary to-accent rounded-3xl p-12 text-primary-foreground organic-glow relative overflow-hidden">
            <div className="absolute inset-0 leaf-pattern opacity-20"></div>
            <div className="relative z-10">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Join Our Growing Network
              </h2>
              <p className="text-lg mb-8 opacity-90">
                Ready to make your restaurant more sustainable? Let's talk about how we can help.
              </p>
              <Button
                size="lg"
                variant="secondary"
                className="text-lg px-8 organic-glow"
                onClick={() => window.location.href = '/contact'}
              >
                Become a Partner
                <ExternalLink className="ml-2 w-5 h-5" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default RestaurantsPage;
