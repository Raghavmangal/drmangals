import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { CheckCircle, ArrowRight } from "lucide-react";
import hairIcon from "@/assets/hair-icon.png";

const HairTransplant = () => {
  const services = [
    "FUE (Follicular Unit Extraction)",
    "FUT (Follicular Unit Transplantation)",
    "DHI (Direct Hair Implantation)",
    "Beard & Mustache Transplant",
    "Eyebrow Transplant",
    "Female Hair Restoration",
    "PRP Hair Treatment",
    "Hairline Restoration",
  ];

  const conditions = [
    "Male Pattern Baldness",
    "Female Pattern Hair Loss",
    "Receding Hairline",
    "Thinning Hair",
    "Alopecia Areata",
    "Post-Traumatic Hair Loss",
    "Traction Alopecia",
    "Scarring Alopecia",
  ];

  return (
    <div className="min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <section className="py-20 medical-gradient text-primary-foreground">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-center gap-6 mb-6 animate-fade-in">
            <img src={hairIcon} alt="Hair Transplant" className="w-20 h-20" />
            <h1 className="text-5xl font-bold">Hair Transplant</h1>
          </div>
          <p className="text-xl text-center max-w-3xl mx-auto animate-fade-in-up">
            Advanced hair restoration for natural-looking, permanent results
          </p>
        </div>
      </section>

      {/* Overview */}
      <section className="py-20">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="animate-fade-in mb-12">
            <h2 className="text-3xl font-bold mb-6">Advanced Hair Restoration Techniques</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Our hair transplant department specializes in cutting-edge hair restoration techniques that deliver 
              natural-looking results. We use the latest FUE and FUT methods to ensure minimal scarring, quick 
              recovery, and maximum hair density.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Whether you're experiencing male pattern baldness, female hair loss, or need restoration for beard, 
              eyebrows, or other areas, our expert team provides personalized treatment plans tailored to your 
              specific needs and expectations.
            </p>
          </div>

          {/* Services */}
          <div className="mb-12 animate-fade-in-up">
            <h3 className="text-2xl font-bold mb-6">Our Hair Restoration Services</h3>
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

          {/* Procedure Info */}
          <div className="mb-12 animate-fade-in-up">
            <h3 className="text-2xl font-bold mb-6">Our Hair Transplant Process</h3>
            <div className="space-y-4">
              <div className="p-6 rounded-lg bg-secondary/20">
                <h4 className="font-semibold text-lg mb-2">1. Consultation & Assessment</h4>
                <p className="text-muted-foreground">Detailed analysis of your hair loss pattern and customized treatment planning</p>
              </div>
              <div className="p-6 rounded-lg bg-secondary/20">
                <h4 className="font-semibold text-lg mb-2">2. Pre-Procedure Preparation</h4>
                <p className="text-muted-foreground">Guidelines and preparation instructions for optimal results</p>
              </div>
              <div className="p-6 rounded-lg bg-secondary/20">
                <h4 className="font-semibold text-lg mb-2">3. Hair Transplant Procedure</h4>
                <p className="text-muted-foreground">Painless extraction and implantation using advanced techniques</p>
              </div>
              <div className="p-6 rounded-lg bg-secondary/20">
                <h4 className="font-semibold text-lg mb-2">4. Post-Procedure Care</h4>
                <p className="text-muted-foreground">Comprehensive aftercare support and follow-up appointments</p>
              </div>
            </div>
          </div>

          {/* Why Choose Us */}
          <div className="p-8 rounded-xl bg-accent/5 border-2 border-accent/20 animate-fade-in">
            <h3 className="text-2xl font-bold mb-4">Why Choose Our Hair Transplant Services?</h3>
            <ul className="space-y-3 text-muted-foreground">
              <li className="flex items-start gap-2">
                <CheckCircle className="text-accent flex-shrink-0 mt-1" size={18} />
                <span>Experienced surgeons with thousands of successful procedures</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle className="text-accent flex-shrink-0 mt-1" size={18} />
                <span>Latest FUE and FUT technology for natural-looking results</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle className="text-accent flex-shrink-0 mt-1" size={18} />
                <span>Minimal scarring and quick recovery time</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle className="text-accent flex-shrink-0 mt-1" size={18} />
                <span>Personalized treatment plans for maximum density</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle className="text-accent flex-shrink-0 mt-1" size={18} />
                <span>Lifetime support and follow-up care</span>
              </li>
            </ul>
          </div>

          {/* CTA */}
          <div className="text-center mt-12 animate-fade-in">
            <h3 className="text-2xl font-bold mb-4">Ready to Restore Your Hair?</h3>
            <p className="text-muted-foreground mb-6">Schedule a free consultation with our hair restoration specialists</p>
            <Button asChild size="lg">
              <Link to="/contact">
                Book Free Consultation <ArrowRight className="ml-2" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default HairTransplant;
