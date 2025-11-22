import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { CheckCircle, ArrowRight } from "lucide-react";
import plasticIcon from "@/assets/plastic-surgery-icon.png";

const PlasticSurgery = () => {
  const services = [
    "Rhinoplasty (Nose Surgery)",
    "Liposuction & Body Contouring",
    "Breast Augmentation & Reduction",
    "Facelift & Neck Lift",
    "Tummy Tuck (Abdominoplasty)",
    "Eyelid Surgery (Blepharoplasty)",
    "Botox & Dermal Fillers",
    "Scar Revision & Removal",
  ];

  const conditions = [
    "Facial Asymmetry",
    "Aging Signs & Wrinkles",
    "Body Shape Concerns",
    "Post-Pregnancy Changes",
    "Burn Scars",
    "Congenital Deformities",
    "Skin Laxity",
    "Volume Loss in Face",
  ];

  return (
    <div className="min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <section className="py-20 medical-gradient text-primary-foreground">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-center gap-6 mb-6 animate-fade-in">
            <img src={plasticIcon} alt="Plastic Surgery" className="w-20 h-20" />
            <h1 className="text-5xl font-bold">Plastic Surgery</h1>
          </div>
          <p className="text-xl text-center max-w-3xl mx-auto animate-fade-in-up">
            Expert cosmetic and reconstructive surgery for aesthetic enhancement
          </p>
        </div>
      </section>

      {/* Overview */}
      <section className="py-20">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="animate-fade-in mb-12">
            <h2 className="text-3xl font-bold mb-6">Advanced Plastic & Cosmetic Surgery</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Our plastic surgery department offers comprehensive cosmetic and reconstructive procedures 
              designed to enhance your appearance and boost your confidence. We combine artistry with 
              medical expertise to deliver natural-looking, beautiful results.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Whether you're seeking facial rejuvenation, body contouring, or reconstructive surgery, our 
              board-certified plastic surgeons use the latest techniques and technologies to ensure safe, 
              effective treatments with minimal downtime.
            </p>
          </div>

          {/* Services */}
          <div className="mb-12 animate-fade-in-up">
            <h3 className="text-2xl font-bold mb-6">Our Plastic Surgery Services</h3>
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
            <h3 className="text-2xl font-bold mb-6">Conditions We Address</h3>
            <div className="grid md:grid-cols-2 gap-4">
              {conditions.map((condition, index) => (
                <div key={index} className="flex items-start gap-3 p-4 rounded-lg bg-primary/5 border border-primary/20">
                  <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                  <span className="text-foreground">{condition}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Procedure Categories */}
          <div className="mb-12 animate-fade-in-up">
            <h3 className="text-2xl font-bold mb-6">Procedure Categories</h3>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="p-6 rounded-lg bg-primary/5 border-2 border-primary/20">
                <h4 className="font-semibold text-lg mb-3 text-primary">Facial Procedures</h4>
                <ul className="space-y-2 text-muted-foreground text-sm">
                  <li>• Rhinoplasty & Septoplasty</li>
                  <li>• Facelift & Mini Facelift</li>
                  <li>• Eyelid Surgery</li>
                  <li>• Brow Lift</li>
                  <li>• Chin & Cheek Augmentation</li>
                </ul>
              </div>
              <div className="p-6 rounded-lg bg-accent/5 border-2 border-accent/20">
                <h4 className="font-semibold text-lg mb-3 text-accent">Body Procedures</h4>
                <ul className="space-y-2 text-muted-foreground text-sm">
                  <li>• Liposuction & Body Sculpting</li>
                  <li>• Tummy Tuck</li>
                  <li>• Breast Procedures</li>
                  <li>• Arm & Thigh Lift</li>
                  <li>• Mommy Makeover</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Why Choose Us */}
          <div className="p-8 rounded-xl bg-accent/5 border-2 border-accent/20 animate-fade-in">
            <h3 className="text-2xl font-bold mb-4">Why Choose Our Plastic Surgery Department?</h3>
            <ul className="space-y-3 text-muted-foreground">
              <li className="flex items-start gap-2">
                <CheckCircle className="text-accent flex-shrink-0 mt-1" size={18} />
                <span>Board-certified plastic surgeons with extensive training</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle className="text-accent flex-shrink-0 mt-1" size={18} />
                <span>State-of-the-art surgical facility with latest technology</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle className="text-accent flex-shrink-0 mt-1" size={18} />
                <span>Personalized treatment plans for natural-looking results</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle className="text-accent flex-shrink-0 mt-1" size={18} />
                <span>Comprehensive pre and post-operative care</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle className="text-accent flex-shrink-0 mt-1" size={18} />
                <span>High patient satisfaction and safety standards</span>
              </li>
            </ul>
          </div>

          {/* CTA */}
          <div className="text-center mt-12 animate-fade-in">
            <h3 className="text-2xl font-bold mb-4">Begin Your Transformation Journey</h3>
            <p className="text-muted-foreground mb-6">Schedule a consultation to discuss your aesthetic goals</p>
            <Button asChild size="lg">
              <Link to="/contact">
                Book Consultation <ArrowRight className="ml-2" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default PlasticSurgery;
