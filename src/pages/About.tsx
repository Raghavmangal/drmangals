import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Award, Heart, Users, Target } from "lucide-react";
import aboutImage from "@/assets/about-image.jpg";

const About = () => {
  const values = [
    {
      icon: Heart,
      title: "Patient-First Approach",
      description: "Every decision we make prioritizes patient well-being and comfort",
    },
    {
      icon: Award,
      title: "Excellence in Care",
      description: "We maintain the highest standards of medical excellence and professionalism",
    },
    {
      icon: Users,
      title: "Experienced Team",
      description: "Our specialists bring decades of combined medical expertise",
    },
    {
      icon: Target,
      title: "Comprehensive Care",
      description: "Integrated healthcare services for all your medical needs",
    },
  ];

  return (
    <div className="min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <section className="py-20 medical-gradient text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-6 animate-fade-in">About Us</h1>
          <p className="text-xl max-w-3xl mx-auto animate-fade-in-up">
            Your trusted healthcare partner in Jaipur, committed to delivering exceptional medical care
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
            <div className="animate-fade-in">
              <img
                src={aboutImage}
                alt="Medical Team"
                className="rounded-2xl shadow-xl w-full"
              />
            </div>
            <div className="animate-fade-in-up">
              <h2 className="text-4xl font-bold mb-6">Welcome to Dr. Mangal's Multi-Speciality Center</h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  Welcome to Dr. Mangal's Multi-Speciality Center, your trusted healthcare center in Jaipur, 
                  offering a broad range of medical services to meet all your health needs. Our Center focuses 
                  on personalized care through an expert team of doctors and specialists across various fields.
                </p>
                <p>
                  Whether it's a general check-up, specialized treatments, or preventive healthcare, we provide 
                  comprehensive services under one roof. Our goal is to offer high-quality medical care, ensuring 
                  that every patient receives the best possible treatment.
                </p>
                <p>
                  Visit us for professional consultations, diagnostics, and more, as we are dedicated to helping 
                  you maintain your health and well-being with state-of-the-art facilities and experienced 
                  healthcare providers.
                </p>
              </div>
            </div>
          </div>

          {/* Our Values */}
          <div className="mb-20">
            <h2 className="text-4xl font-bold text-center mb-12 animate-fade-in">Our Core Values</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {values.map((value, index) => (
                <div
                  key={index}
                  className="text-center p-6 rounded-xl bg-secondary/20 hover:bg-secondary/40 smooth-transition animate-fade-in"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                    <value.icon className="text-primary-foreground" size={32} />
                  </div>
                  <h3 className="font-semibold text-lg mb-2">{value.title}</h3>
                  <p className="text-muted-foreground text-sm">{value.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Mission & Vision */}
          <div className="grid md:grid-cols-2 gap-8 mb-20">
            <div className="p-8 rounded-xl bg-primary/5 border-2 border-primary/20 animate-fade-in">
              <h3 className="text-2xl font-bold mb-4 text-primary">Our Mission</h3>
              <p className="text-muted-foreground leading-relaxed">
                To provide accessible, affordable, and high-quality healthcare services to all our patients. 
                We strive to create a welcoming environment where every individual receives personalized 
                attention and comprehensive medical care tailored to their unique needs.
              </p>
            </div>
            <div className="p-8 rounded-xl bg-accent/5 border-2 border-accent/20 animate-fade-in-up">
              <h3 className="text-2xl font-bold mb-4 text-accent">Our Vision</h3>
              <p className="text-muted-foreground leading-relaxed">
                To be the leading multi-speciality healthcare center in Rajasthan, recognized for excellence 
                in patient care, medical innovation, and community health education. We envision a healthier 
                community through preventive care and advanced treatment options.
              </p>
            </div>
          </div>

          {/* Why Choose Us */}
          <div className="text-center max-w-4xl mx-auto animate-fade-in">
            <h2 className="text-4xl font-bold mb-6">Why Choose Us?</h2>
            <div className="space-y-4 text-muted-foreground text-left">
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                <p><strong className="text-foreground">Expert Medical Team:</strong> Our doctors are highly qualified specialists with extensive experience in their respective fields.</p>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                <p><strong className="text-foreground">Advanced Technology:</strong> We utilize state-of-the-art medical equipment and cutting-edge treatment techniques.</p>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                <p><strong className="text-foreground">Comprehensive Services:</strong> From diagnostics to treatment and follow-up care, everything is available under one roof.</p>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                <p><strong className="text-foreground">Patient-Centric Care:</strong> We prioritize your comfort, privacy, and individual healthcare needs.</p>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                <p><strong className="text-foreground">Convenient Location:</strong> Easily accessible location in Jaipur with ample parking facilities.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default About;
