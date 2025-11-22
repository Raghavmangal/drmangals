import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle, Award, Users, Heart } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import DepartmentCard from "@/components/DepartmentCard";
import heroImage from "@/assets/hero-medical.jpg";
import dentalIcon from "@/assets/dental-icon.png";
import hairIcon from "@/assets/hair-icon.png";
import plasticIcon from "@/assets/plastic-surgery-icon.png";
import chestIcon from "@/assets/chest-icon.png";
import aboutImage from "@/assets/about-image.jpg";

const Index = () => {
  const departments = [
    {
      title: "Dental Care",
      description: "Comprehensive dental services including cosmetic dentistry, implants, and orthodontics.",
      icon: dentalIcon,
      link: "/departments/dental-care",
    },
    {
      title: "Hair Transplant",
      description: "Advanced hair restoration techniques using the latest FUE and FUT methods.",
      icon: hairIcon,
      link: "/departments/hair-transplant",
    },
    {
      title: "Plastic Surgery",
      description: "Expert cosmetic and reconstructive surgery procedures for aesthetic enhancement.",
      icon: plasticIcon,
      link: "/departments/plastic-surgery",
    },
    {
      title: "Chest & Allergy",
      description: "Specialized treatment for respiratory conditions, asthma, and allergies.",
      icon: chestIcon,
      link: "/departments/chest-allergy",
    },
  ];

  const features = [
    { icon: Award, title: "Expert Doctors", description: "Highly qualified specialists with years of experience" },
    { icon: Users, title: "Patient-Centered Care", description: "Personalized treatment plans for every patient" },
    { icon: Heart, title: "Modern Facilities", description: "State-of-the-art equipment and technology" },
    { icon: CheckCircle, title: "Comprehensive Services", description: "All specialties under one roof" },
  ];

  return (
    <div className="min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <section className="relative h-[600px] flex items-center">
        <div className="absolute inset-0">
          <img src={heroImage} alt="Medical Center" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-primary/90 to-primary/60"></div>
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-2xl text-primary-foreground animate-fade-in-up">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Your Health, Our Priority
            </h1>
            <p className="text-xl mb-8 text-primary-foreground/90">
              Comprehensive healthcare services with expert specialists in Jaipur. Experience personalized care and advanced treatments under one roof.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button size="lg" variant="secondary" asChild>
                <Link to="/contact">
                  Book Appointment <ArrowRight className="ml-2" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild className="bg-transparent border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary">
                <Link to="/departments">Our Departments</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="text-center animate-fade-in" style={{ animationDelay: `${index * 0.1}s` }}>
                <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                  <feature.icon className="text-primary-foreground" size={32} />
                </div>
                <h3 className="font-semibold text-lg mb-2">{feature.title}</h3>
                <p className="text-muted-foreground text-sm">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Departments Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 animate-fade-in">
            <h2 className="text-4xl font-bold mb-4">Our Departments</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Comprehensive care across multiple specialties with expert doctors and modern facilities
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 animate-fade-in-up">
            {departments.map((dept, index) => (
              <div key={index} style={{ animationDelay: `${index * 0.1}s` }} className="animate-fade-in-up">
                <DepartmentCard {...dept} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Preview Section */}
      <section className="py-20 bg-secondary/20">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="animate-fade-in">
              <img
                src={aboutImage}
                alt="Medical Team"
                className="rounded-2xl shadow-xl w-full"
              />
            </div>
            <div className="animate-fade-in-up">
              <h2 className="text-4xl font-bold mb-6">About Dr. Mangal's Multi-Speciality Center</h2>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                Welcome to Dr. Mangal's Multi-Speciality Center, your trusted healthcare partner in Jaipur. 
                We offer a broad range of medical services with a focus on personalized care through our expert 
                team of doctors and specialists.
              </p>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                Whether it's a general check-up, specialized treatments, or preventive healthcare, we provide 
                comprehensive services under one roof. Our goal is to offer high-quality medical care with 
                state-of-the-art facilities.
              </p>
              <Button asChild>
                <Link to="/about">
                  Learn More About Us <ArrowRight className="ml-2" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 medical-gradient">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-3xl mx-auto text-primary-foreground animate-fade-in">
            <h2 className="text-4xl font-bold mb-6">Ready to Get Started?</h2>
            <p className="text-xl mb-8 text-primary-foreground/90">
              Book your appointment today and experience quality healthcare with our expert team
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Button size="lg" variant="secondary" asChild>
                <Link to="/contact">Book Appointment</Link>
              </Button>
              <Button size="lg" variant="outline" asChild className="bg-transparent border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary">
                <a href="tel:+919799984888">Call Now</a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;
