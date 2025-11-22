import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import DepartmentCard from "@/components/DepartmentCard";
import dentalIcon from "@/assets/dental-icon.png";
import hairIcon from "@/assets/hair-icon.png";
import plasticIcon from "@/assets/plastic-surgery-icon.png";
import chestIcon from "@/assets/chest-icon.png";

const Departments = () => {
  const departments = [
    {
      title: "Dental Care",
      description: "Comprehensive dental services including cosmetic dentistry, implants, root canals, and orthodontics. Our dental specialists provide pain-free treatments with the latest technology.",
      icon: dentalIcon,
      link: "/departments/dental-care",
    },
    {
      title: "Hair Transplant",
      description: "Advanced hair restoration using FUE and FUT techniques. We specialize in natural-looking results with minimal downtime and maximum hair density.",
      icon: hairIcon,
      link: "/departments/hair-transplant",
    },
    {
      title: "Plastic Surgery",
      description: "Expert cosmetic and reconstructive procedures including rhinoplasty, liposuction, breast augmentation, and facial rejuvenation for aesthetic enhancement.",
      icon: plasticIcon,
      link: "/departments/plastic-surgery",
    },
    {
      title: "Chest & Allergy",
      description: "Specialized treatment for asthma, COPD, allergic rhinitis, and other respiratory conditions with comprehensive pulmonary function tests.",
      icon: chestIcon,
      link: "/departments/chest-allergy",
    },
  ];

  return (
    <div className="min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <section className="py-20 medical-gradient text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-6 animate-fade-in">Our Departments</h1>
          <p className="text-xl max-w-3xl mx-auto animate-fade-in-up">
            Comprehensive healthcare services across multiple specialties with expert doctors and modern facilities
          </p>
        </div>
      </section>

      {/* Departments Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {departments.map((dept, index) => (
              <div key={index} className="animate-fade-in-up" style={{ animationDelay: `${index * 0.1}s` }}>
                <DepartmentCard {...dept} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Additional Info */}
      <section className="py-16 bg-secondary/20">
        <div className="container mx-auto px-4 text-center max-w-4xl">
          <h2 className="text-3xl font-bold mb-6 animate-fade-in">All Specialties Under One Roof</h2>
          <p className="text-muted-foreground leading-relaxed mb-8 animate-fade-in-up">
            At Dr. Mangal's Multi-Speciality Center, we understand that your health needs are diverse. 
            That's why we've brought together expert specialists from various medical fields to provide 
            you with comprehensive care in one convenient location. Each department is equipped with 
            state-of-the-art technology and staffed by experienced professionals dedicated to your well-being.
          </p>
          <p className="text-muted-foreground leading-relaxed animate-fade-in-up">
            Our integrated approach ensures seamless coordination between departments, allowing for 
            holistic treatment plans that address all aspects of your health.
          </p>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Departments;
