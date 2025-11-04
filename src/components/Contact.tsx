/// <reference path="../react.d.ts" />
import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Mail, MapPin, Phone, Send, Users, Award, Heart } from "lucide-react";
import { toast } from "sonner";
import teamMember1 from "@/assets/prady.png";
import teamMember2 from "@/assets/soham.png";
import teamMember3 from "@/assets/dhairya.png";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    restaurant: "",
    message: "",
  });

  const teamMembers = [
    {
      name: "Pradyum Suda",
      role: "Founder",
      image: teamMember1,
      bio: "Junior at JP Stevens High School, Pradyum is our buisnessman. He is passionate about merging his love for the environment with his knack for business.",
      email: "sudapradyum2008@gmail.com",
      linkedin: "https://linkedin.com",
      github: "https://github.com",
    },
    {
      name: "Soham Aggarwal",
      role: "Co-Founder",
      image: teamMember2,
      bio: "Senior at Lincoln High. Leads operations and restaurant partnerships. Previously organized school-wide sustainability initiatives that diverted 500+ lbs of waste from landfills.",
      email: "aggarwalsoham2008@gmail.com",
      linkedin: "https://linkedin.com",
      github: "https://github.com",
    },
    {
      name: "Dhairya Sarvaiya",
      role: "Web-Developer and Logistics Manager",
      image: teamMember3,
      bio: "Junior at Lincoln High. Manages supply chain and delivery operations. Built custom route optimization software that restaurants used to track their waste.",
      email: "dhairyasarvaiya455@gmail.com",
      linkedin: "https://www.linkedin.com/in/dhairya-sarvaiya-56605934a/",
      github: "https://github.com/Byte717",
    },
  ];

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    
    // Create mailto link
    const subject = `Partnership Inquiry from ${formData.restaurant || formData.name}`;
    const body = `Name: ${formData.name}%0D%0AEmail: ${formData.email}%0D%0ARestaurant: ${formData.restaurant}%0D%0A%0D%0AMessage:%0D%0A${formData.message}`;
    const mailtoLink = `mailto:partner@biodegradify.org?subject=${encodeURIComponent(subject)}&body=${body}`;
    
    window.location.href = mailtoLink;
    
    toast.success("Opening your email client...", {
      description: "Your message will be sent to partner@biodegradify.org",
    });
    
    // Reset form
    setFormData({ name: "", email: "", restaurant: "", message: "" });
  };

  return (
    <section id="contact" className="py-20 md:py-32 bg-gradient-to-b from-background to-secondary/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6">
              Let's <span className="text-primary">Connect</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Ready to make your restaurant more sustainable? We'd love to hear from you.
            </p>
          </div>

          {/* Team Section */}
          <div className="mb-20">
            <div className="text-center mb-12">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 mb-4">
                <Users className="w-5 h-5 text-primary" />
                <span className="text-sm font-medium text-primary">Meet Our Team</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold mb-4">
                The People Behind <span className="text-primary">Biodegradify</span>
              </h3>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Passionate individuals working together to create a more sustainable future for the food industry.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {teamMembers.map((member, index) => (
                <div 
                  key={member.name}
                  className="group bg-card rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2 organic-glow"
                >
                  <div className="text-center mb-4">
                    <div className="relative w-24 h-24 mx-auto mb-4">
                      <img
                        src={member.image}
                        alt={member.name}
                        className="w-full h-full rounded-full object-cover border-4 border-primary/20 group-hover:border-primary/40 transition-all duration-300"
                      />
                      <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                        <Award className="w-4 h-4 text-primary-foreground" />
                      </div>
                    </div>
                    <h4 className="text-xl font-bold mb-1">{member.name}</h4>
                    <p className="text-primary font-medium mb-2">{member.role}</p>
                    <div className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-secondary text-xs font-medium">
                      <Heart className="w-3 h-3 text-primary" />
                      <span>{member.expertise}</span>
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {member.bio}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div className="animate-fade-in-up">
              <div className="bg-card rounded-2xl p-8 shadow-lg organic-glow">
                <h3 className="text-2xl font-bold mb-6 text-center">Send us a Message</h3>
                <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium mb-2">
                    Your Name *
                  </label>
                  <Input
                    id="name"
                    type="text"
                    placeholder="John Doe"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium mb-2">
                    Email Address *
                  </label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="john@restaurant.com"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full"
                  />
                </div>

                <div>
                  <label htmlFor="restaurant" className="block text-sm font-medium mb-2">
                    Restaurant Name
                  </label>
                  <Input
                    id="restaurant"
                    type="text"
                    placeholder="Your Restaurant"
                    value={formData.restaurant}
                    onChange={(e) => setFormData({ ...formData, restaurant: e.target.value })}
                    className="w-full"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium mb-2">
                    Message *
                  </label>
                  <Textarea
                    id="message"
                    placeholder="Tell us about your sustainability goals..."
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full min-h-[150px]"
                  />
                </div>

                <Button type="submit" size="lg" className="w-full group organic-glow">
                  Send Message
                  <Send className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>
                </form>
              </div>
            </div>

            {/* Contact Info */}
            <div className="space-y-8 animate-fade-in-up delay-200">
              {/* Email Card */}
              <div className="bg-card rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 organic-glow">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Mail className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">Email Us</h3>
                    <a 
                      href="mailto:partner@biodegradify.org" 
                      className="text-primary hover:underline"
                    >
                      partner@biodegradify.org
                    </a>
                    <p className="text-sm text-muted-foreground mt-2">
                      We typically respond within 24 hours
                    </p>
                  </div>
                </div>
              </div>

              {/* Location Card */}
              <div className="bg-card rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 organic-glow">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">Serving Locally</h3>
                    <p className="text-muted-foreground">
                      Based in the community, serving restaurants across the region
                    </p>
                  </div>
                </div>
              </div>

              {/* Hours Card */}
              <div className="bg-card rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 organic-glow">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Phone className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">Business Hours</h3>
                    <p className="text-muted-foreground">
                      Monday - Friday: 9am - 6pm<br />
                      Saturday - Sunday: Closed
                    </p>
                  </div>
                </div>
              </div>

              {/* CTA Box */}
              <div className="bg-gradient-to-br from-primary to-accent rounded-2xl p-8 text-primary-foreground organic-glow">
                <h3 className="text-2xl font-bold mb-3">Ready to Go Green?</h3>
                <p className="mb-6 opacity-90">
                  Schedule a call with our team to learn how we can customize a packaging solution for your restaurant.
                </p>
                <Button 
                  variant="secondary" 
                  size="lg" 
                  className="w-full"
                  onClick={() => window.location.href = 'mailto:partner@biodegradify.org'}
                >
                  Schedule a Call
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
