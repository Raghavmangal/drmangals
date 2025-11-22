import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { CheckCircle, ArrowRight } from "lucide-react";
import chestIcon from "@/assets/chest-icon.png";

const ChestAllergy = () => {
  const services = [
    "Asthma Management & Treatment",
    "COPD (Chronic Obstructive Pulmonary Disease)",
    "Allergic Rhinitis Treatment",
    "Pulmonary Function Tests",
    "Bronchoscopy",
    "Allergy Testing & Immunotherapy",
    "Sleep Apnea Diagnosis",
    "Respiratory Infection Treatment",
  ];

  const conditions = [
    "Asthma & Wheezing",
    "Chronic Cough",
    "Allergic Rhinitis (Hay Fever)",
    "COPD & Emphysema",
    "Pneumonia & Bronchitis",
    "Sleep Apnea",
    "Sinusitis",
    "Food & Drug Allergies",
  ];

  return (
    <div className="min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <section className="py-20 medical-gradient text-primary-foreground">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-center gap-6 mb-6 animate-fade-in">
            <img src={chestIcon} alt="Chest & Allergy" className="w-20 h-20" />
            <h1 className="text-5xl font-bold">Chest & Allergy</h1>
          </div>
          <p className="text-xl text-center max-w-3xl mx-auto animate-fade-in-up">
            Specialized care for respiratory and allergic conditions
          </p>
        </div>
      </section>

      {/* Overview */}
      <section className="py-20">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="animate-fade-in mb-12">
            <h2 className="text-3xl font-bold mb-6">Expert Chest & Allergy Care</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Our chest and allergy department specializes in the diagnosis and treatment of respiratory 
              conditions and allergic disorders. We provide comprehensive care for asthma, COPD, allergies, 
              and other pulmonary conditions using the latest diagnostic tools and treatment methods.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Our team of pulmonologists and allergists work together to create personalized treatment plans 
              that improve your breathing, reduce symptoms, and enhance your quality of life. From allergy 
              testing to advanced pulmonary function tests, we offer complete respiratory care.
            </p>
          </div>

          {/* Services */}
          <div className="mb-12 animate-fade-in-up">
            <h3 className="text-2xl font-bold mb-6">Our Services</h3>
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

          {/* Treatment Approach */}
          <div className="mb-12 animate-fade-in-up">
            <h3 className="text-2xl font-bold mb-6">Our Treatment Approach</h3>
            <div className="space-y-4">
              <div className="p-6 rounded-lg bg-secondary/20">
                <h4 className="font-semibold text-lg mb-2">1. Comprehensive Evaluation</h4>
                <p className="text-muted-foreground">Detailed assessment including medical history, physical examination, and diagnostic tests</p>
              </div>
              <div className="p-6 rounded-lg bg-secondary/20">
                <h4 className="font-semibold text-lg mb-2">2. Diagnostic Testing</h4>
                <p className="text-muted-foreground">Pulmonary function tests, allergy testing, chest X-rays, and other specialized tests</p>
              </div>
              <div className="p-6 rounded-lg bg-secondary/20">
                <h4 className="font-semibold text-lg mb-2">3. Personalized Treatment Plan</h4>
                <p className="text-muted-foreground">Customized therapy including medications, inhalers, immunotherapy, and lifestyle modifications</p>
              </div>
              <div className="p-6 rounded-lg bg-secondary/20">
                <h4 className="font-semibold text-lg mb-2">4. Ongoing Management</h4>
                <p className="text-muted-foreground">Regular follow-ups, monitoring, and treatment adjustments for optimal control</p>
              </div>
            </div>
          </div>

          {/* Common Symptoms */}
          <div className="mb-12 animate-fade-in">
            <h3 className="text-2xl font-bold mb-6">When to See a Specialist</h3>
            <div className="p-6 rounded-lg bg-accent/5 border-2 border-accent/20">
              <p className="text-muted-foreground mb-4">Consult our chest and allergy specialists if you experience:</p>
              <ul className="grid md:grid-cols-2 gap-2 text-muted-foreground">
                <li className="flex items-start gap-2">
                  <div className="w-2 h-2 bg-accent rounded-full mt-2 flex-shrink-0"></div>
                  <span>Persistent cough or wheezing</span>
                </li>
                <li className="flex items-start gap-2">
                  <div className="w-2 h-2 bg-accent rounded-full mt-2 flex-shrink-0"></div>
                  <span>Shortness of breath</span>
                </li>
                <li className="flex items-start gap-2">
                  <div className="w-2 h-2 bg-accent rounded-full mt-2 flex-shrink-0"></div>
                  <span>Frequent sneezing or nasal congestion</span>
                </li>
                <li className="flex items-start gap-2">
                  <div className="w-2 h-2 bg-accent rounded-full mt-2 flex-shrink-0"></div>
                  <span>Chest tightness or pain</span>
                </li>
                <li className="flex items-start gap-2">
                  <div className="w-2 h-2 bg-accent rounded-full mt-2 flex-shrink-0"></div>
                  <span>Recurring respiratory infections</span>
                </li>
                <li className="flex items-start gap-2">
                  <div className="w-2 h-2 bg-accent rounded-full mt-2 flex-shrink-0"></div>
                  <span>Skin rashes or itching</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Why Choose Us */}
          <div className="p-8 rounded-xl bg-accent/5 border-2 border-accent/20 animate-fade-in-up">
            <h3 className="text-2xl font-bold mb-4">Why Choose Our Department?</h3>
            <ul className="space-y-3 text-muted-foreground">
              <li className="flex items-start gap-2">
                <CheckCircle className="text-accent flex-shrink-0 mt-1" size={18} />
                <span>Experienced pulmonologists and allergists</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle className="text-accent flex-shrink-0 mt-1" size={18} />
                <span>Advanced diagnostic equipment including spirometry and bronchoscopy</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle className="text-accent flex-shrink-0 mt-1" size={18} />
                <span>Comprehensive allergy testing and immunotherapy</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle className="text-accent flex-shrink-0 mt-1" size={18} />
                <span>Patient education and self-management support</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle className="text-accent flex-shrink-0 mt-1" size={18} />
                <span>Emergency care for acute respiratory conditions</span>
              </li>
            </ul>
          </div>

          {/* CTA */}
          <div className="text-center mt-12 animate-fade-in">
            <h3 className="text-2xl font-bold mb-4">Breathe Easier with Expert Care</h3>
            <p className="text-muted-foreground mb-6">Schedule an appointment with our respiratory specialists</p>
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

export default ChestAllergy;
