import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Contact from "@/components/Contact";
import { Mail, Linkedin, Github } from "lucide-react";
import teamMember1 from "@/assets/prady.png";
import teamMember2 from "@/assets/soham.png";
import teamMember3 from "@/assets/dhairya.png";

const ContactPage = () => {
  const team = [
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

  return (
    <div className="min-h-screen">
      <Navigation />
      
      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-gradient-to-b from-secondary/30 to-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6 animate-fade-in">
              Meet the <span className="text-primary">Team</span>
            </h1>
            <p className="text-lg sm:text-xl text-muted-foreground animate-fade-in-up">
              We're high school students on a mission to eliminate single-use plastics, one restaurant at a time
            </p>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {team.map((member, index) => (
                <div
                  key={member.name}
                  className="bg-card rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2 animate-fade-in"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  {/* Photo */}
                  <div className="relative h-80 overflow-hidden">
                    <img
                      src={member.image}
                      alt={`${member.name} - ${member.role}`}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                    />
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    <h3 className="text-2xl font-bold mb-1">{member.name}</h3>
                    <p className="text-primary font-medium mb-4">{member.role}</p>
                    <p className="text-muted-foreground text-sm mb-6 leading-relaxed">
                      {member.bio}
                    </p>

                    {/* Social Links */}
                    <div className="flex gap-3 pt-4 border-t border-border">
                      <a
                        href={`mailto:${member.email}`}
                        className="flex items-center justify-center w-10 h-10 rounded-lg bg-secondary hover:bg-primary hover:text-primary-foreground transition-colors"
                        aria-label={`Email ${member.name}`}
                      >
                        <Mail className="w-5 h-5" />
                      </a>
                      <a
                        href={member.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-center w-10 h-10 rounded-lg bg-secondary hover:bg-primary hover:text-primary-foreground transition-colors"
                        aria-label={`${member.name}'s LinkedIn`}
                      >
                        <Linkedin className="w-5 h-5" />
                      </a>
                      <a
                        href={member.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-center w-10 h-10 rounded-lg bg-secondary hover:bg-primary hover:text-primary-foreground transition-colors"
                        aria-label={`${member.name}'s GitHub`}
                      >
                        <Github className="w-5 h-5" />
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <Contact />

      <Footer />
    </div>
  );
};

export default ContactPage;
