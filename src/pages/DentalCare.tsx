import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { CheckCircle, ArrowRight } from "lucide-react";
import dentalIcon from "@/assets/dental-icon.png";

const DentalCare = () => {
  const services = [
    "Teeth Whitening & Cosmetic Dentistry",
    "Dental Implants & Crowns",
    "Root Canal Treatment",
    "Orthodontics & Braces",
    "Tooth Extraction & Oral Surgery",
    "Dental Veneers & Bonding",
    "Gum Disease Treatment",
    "Pediatric Dentistry",
  ];

  const conditions = [
    "Tooth Decay & Cavities",
    "Gum Disease (Gingivitis & Periodontitis)",
    "Tooth Sensitivity",
    "Dental Abscess",
    "Malocclusion (Misaligned Teeth)",
    "Tooth Discoloration",
    "Missing Teeth",
    "TMJ Disorders",
  ];

  return (
    <div className="min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <section className="py-20 medical-gradient text-primary-foreground">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-center gap-6 mb-6 animate-fade-in">
            <img src={dentalIcon} alt="Dental Care" className="w-20 h-20" />
            <h1 className="text-5xl font-bold">Dental Care</h1>
          </div>
          <p className="text-xl text-center max-w-3xl mx-auto animate-fade-in-up">
            Comprehensive dental services for a healthy, beautiful smile
          </p>
        </div>
      </section>

      {/* Overview */}
      <section className="py-20">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="animate-fade-in mb-12">
            <h2 className="text-3xl font-bold mb-6">Comprehensive Dental Care Services</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Our dental care department offers a full range of preventive, restorative, and cosmetic dental 
              services. We use the latest technology and techniques to ensure comfortable, pain-free treatments 
              and outstanding results.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              From routine cleanings to complex procedures like dental implants and full mouth reconstruction, 
              our experienced dental team is committed to helping you achieve and maintain optimal oral health.
            </p>
          </div>

          {/* Services */}
          <div className="mb-12 animate-fade-in-up">
            <h3 className="text-2xl font-bold mb-6">Our Dental Services</h3>
            <div className="grid md:grid-cols-2 gap-4">
              {services.map((service, index) => (
                <div key={index} className="flex items-start gap-3 p-4 rounded-lg bg-secondary/20 hover:bg-secondary/40 smooth-transition">
                  <CheckCircle className="text-primary flex-shrink-0 mt-1" size={20} />
                  <span className="text-foreground">{service}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Conditions Treated */}
          <div className="mb-12 animate-fade-in">
            <h3 className="text-2xl font-bold mb-6">Conditions We Treat</h3>
            <div className="grid md:grid-cols-2 gap-4">
              {conditions.map((condition, index) => (
                <div key={index} className="flex items-start gap-3 p-4 rounded-lg bg-primary/5 border border-primary/20">
                  <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                  <span className="text-foreground">{condition}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Why Choose Us */}
          <div className="p-8 rounded-xl bg-accent/5 border-2 border-accent/20 animate-fade-in-up">
            <h3 className="text-2xl font-bold mb-4">Why Choose Our Dental Department?</h3>
            <ul className="space-y-3 text-muted-foreground">
              <li className="flex items-start gap-2">
                <CheckCircle className="text-accent flex-shrink-0 mt-1" size={18} />
                <span>Experienced dentists with advanced training in all aspects of dental care</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle className="text-accent flex-shrink-0 mt-1" size={18} />
                <span>State-of-the-art equipment including digital X-rays and 3D imaging</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle className="text-accent flex-shrink-0 mt-1" size={18} />
                <span>Pain-free treatments with advanced anesthesia techniques</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle className="text-accent flex-shrink-0 mt-1" size={18} />
                <span>Comprehensive care from prevention to complex restorations</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle className="text-accent flex-shrink-0 mt-1" size={18} />
                <span>Flexible scheduling and emergency dental services available</span>
              </li>
            </ul>
          </div>

          {/* CTA */}
          <div className="text-center mt-12 animate-fade-in">
            <h3 className="text-2xl font-bold mb-4">Ready to Transform Your Smile?</h3>
            <p className="text-muted-foreground mb-6">Book a consultation with our dental specialists today</p>
            <Button asChild size="lg">
              <Link to="/contact">
                Book Appointment <ArrowRight className="ml-2" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default DentalCare;
