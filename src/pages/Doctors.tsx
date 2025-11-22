import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Award, GraduationCap, Stethoscope } from "lucide-react";

const Doctors = () => {
  const doctors = [
    {
      name: "Dr. K K Mangal",
      specialty: "Plastic & Cosmetic Surgeon",
      qualifications: "MBBS, MS, MCh (Plastic Surgery)",
      experience: "30+ Years Experience",
      expertise: ["Plastic","Cosmetic","Reconstructive","Cancer Surgery","Rhinoplasty", "Liposuction", "Facial Rejuvenation", "Body Contouring"],
    },
     {
      name: "Dr. Siddhartha Mangal",
      specialty: "Oral Maxillofacial Surgeon Implantologist",
      qualifications: "BDS, MDS (Prosthodontist & Implantologist)",
      experience: "15+ Years Experience",
      expertise: ["Cosmetic Dentistry", "Dental Implants", "Root Canal", "Smile Design","Hair Transplant","PRP"],
    },
    {
      name: "Dr. Swapnil Mangal",
      specialty: "Oral Maxillofacial Surgeon Implantologist",
      qualifications: "BDS, MDS (Prosthodontist & Implantologist)",
      experience: "12+ Years Experience",
      expertise: ["Cosmetic Dentistry", "Dental Implants", "Root Canal", "Smile Design"],
    },
    {
      name: "Dr. Vinayak Mangal",
      specialty: "Pulmonologist, Allergy Specialist & SLeep Medicine",
      qualifications: "MBBS, MD",
      experience: "10+ Years Experience",
      expertise: ["","Asthma Management", "COPD Treatment", "Allergy Testing", "Pulmonary Function Tests"],
    },
     {
      name: "Dr. Asha Mangal",
      specialty: "Pulmonologist, Allergy Specialist & SLeep Medicine",
      qualifications: "MBBS, MD",
      experience: "10+ Years Experience",
      expertise: ["","Asthma Management", "COPD Treatment", "Allergy Testing", "Pulmonary Function Tests"],
    }
  ];

  return (
    <div className="min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <section className="py-20 medical-gradient text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-6 animate-fade-in">Our Expert Doctors</h1>
          <p className="text-xl max-w-3xl mx-auto animate-fade-in-up">
            Meet our team of highly qualified specialists dedicated to your health and well-being
          </p>
        </div>
      </section>

      {/* Intro */}
      <section className="py-16 bg-secondary/20">
        <div className="container mx-auto px-4 text-center max-w-4xl">
          <p className="text-muted-foreground leading-relaxed text-lg animate-fade-in">
            Our medical team comprises experienced specialists with advanced training and certifications 
            in their respective fields. Each doctor brings years of expertise and is committed to providing 
            personalized, compassionate care using the latest medical advances.
          </p>
        </div>
      </section>

      {/* Doctors Grid */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {doctors.map((doctor, index) => (
              <Card key={index} className="hover:shadow-lg smooth-transition animate-fade-in-up" style={{ animationDelay: `${index * 0.1}s` }}>
                <CardContent className="p-6">
                  <div className="w-24 h-24 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                    <Stethoscope className="text-primary-foreground" size={40} />
                  </div>
                  <h3 className="text-xl font-bold text-center mb-2">{doctor.name}</h3>
                  <p className="text-primary text-center font-medium mb-4">{doctor.specialty}</p>
                  
                  <div className="space-y-3 mb-4">
                    <div className="flex items-start gap-2 text-sm">
                      <GraduationCap className="text-accent flex-shrink-0 mt-0.5" size={18} />
                      <span className="text-muted-foreground">{doctor.qualifications}</span>
                    </div>
                    <div className="flex items-start gap-2 text-sm">
                      <Award className="text-accent flex-shrink-0 mt-0.5" size={18} />
                      <span className="text-muted-foreground">{doctor.experience}</span>
                    </div>
                  </div>

                  <div className="border-t pt-4">
                    <p className="text-sm font-semibold mb-2">Areas of Expertise:</p>
                    <div className="flex flex-wrap gap-2">
                      {doctor.expertise.map((area, idx) => (
                        <span key={idx} className="text-xs bg-secondary px-3 py-1 rounded-full">
                          {area}
                        </span>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Team Values */}
      <section className="py-16 bg-secondary/20">
        <div className="container mx-auto px-4 max-w-4xl">
          <h2 className="text-3xl font-bold text-center mb-12 animate-fade-in">What Sets Our Team Apart</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center animate-fade-in">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="text-primary-foreground" size={28} />
              </div>
              <h3 className="font-semibold text-lg mb-2">Expertise</h3>
              <p className="text-muted-foreground text-sm">
                Advanced qualifications and continuous medical education
              </p>
            </div>
            <div className="text-center animate-fade-in" style={{ animationDelay: "0.1s" }}>
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <Stethoscope className="text-primary-foreground" size={28} />
              </div>
              <h3 className="font-semibold text-lg mb-2">Experience</h3>
              <p className="text-muted-foreground text-sm">
                Decades of combined medical practice across specialties
              </p>
            </div>
            <div className="text-center animate-fade-in" style={{ animationDelay: "0.2s" }}>
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <GraduationCap className="text-primary-foreground" size={28} />
              </div>
              <h3 className="font-semibold text-lg mb-2">Compassion</h3>
              <p className="text-muted-foreground text-sm">
                Patient-centered approach with empathy and understanding
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Doctors;
