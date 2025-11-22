import { useState } from "react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { timeStamp } from "console";

const Contact = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    timeStamp:"2025-11-18 10:30:00",
    name: "",
    email: "",
    phone: "",
    department: "",
    message: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
e.preventDefault();

 


    async function postData(){
      try {
        const response = await fetch("https://script.google.com/macros/s/AKfycbwUMiUir56p48sQvFC7GLGD-T8GO_V9IHvhO8BWhQw15V0pasQ4L97HkbFlkKDcnweNUQ/exec?name="+formData.name +"&email="+formData.email +"&phone="+formData.phone +"&department="+formData.department +"&message=" + formData.message, {
          method: "GET" // Convert to JSON string
        });
        
        {
console.log(response);
        }

        // if (!response.ok) {
        //   throw new Error(`HTTP error! status: ${response.status}`);
        // }

        // const data = await response.json(); // Parse the response
        // console.log('Success:', data);
        
        // // Optional: Show success message to user
        // alert('Data submitted successfully!');
        
        // return data;
        
      } catch (error) {
        console.error('Error posting data:', error);
        // alert('Failed to submit data. Please try again.');
        // throw error;

        
      }
    }

    await postData()
    toast({
      title: "Appointment Request Received!",
      description: "We'll contact you shortly to confirm your appointment.",
    });
    setFormData({ name: "", email: "", phone: "", department: "", message: "" });
  };
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const contactInfo = [
    {
      icon: Phone,
      title: "Phone",
      details: ["+91 9799984888"],
      action: "tel:+919799984888",
    },
    {
      icon: Mail,
      title: "Email",
      details: ["drmangals@gmail.com"],
      action: "mailto:drmangals@gmail.com",
    },
    {
      icon: MapPin,
      title: "Address",
      details: ["Jaipur, Rajasthan", "India"],
      action: "https://maps.app.goo.gl/ufBX5pGdVkbNkiwX8",
    },
    {
      icon: Clock,
      title: "Working Hours",
      details: ["Mon - Sat: 9:00 AM to 9:00 PM", "Sunday: Closed"],
      action: null,
    },
  ];

  return (
    <div className="min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <section className="py-20 medical-gradient text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-6 animate-fade-in">Contact Us</h1>
          <p className="text-xl max-w-3xl mx-auto animate-fade-in-up">
            Get in touch with us for appointments, inquiries, or any assistance
          </p>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="py-16 bg-secondary/20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {contactInfo.map((info, index) => (
              <Card key={index} className="hover:shadow-lg smooth-transition animate-fade-in" style={{ animationDelay: `${index * 0.1}s` }}>
                <CardContent className="p-6 text-center">
                  <div className="w-14 h-14 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                    <info.icon className="text-primary-foreground" size={24} />
                  </div>
                  <h3 className="font-semibold text-lg mb-3">{info.title}</h3>
                  {info.details.map((detail, idx) => (
                    info.action ? (
                      <a
                        key={idx}
                        href={info.action}
                        target={info.action.startsWith('http') ? '_blank' : undefined}
                        rel={info.action.startsWith('http') ? 'noopener noreferrer' : undefined}
                        className="block text-muted-foreground text-sm hover:text-primary smooth-transition"
                      >
                        {detail}
                      </a>
                    ) : (
                      <p key={idx} className="text-muted-foreground text-sm">{detail}</p>
                    )
                  ))}
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form & Map */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Form */}
            <div className="animate-fade-in">
              <h2 className="text-3xl font-bold mb-6">Book an Appointment</h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium mb-2">
                    Full Name *
                  </label>
                  <Input
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="Enter your full name"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium mb-2">
                    Email Address *
                  </label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="your.email@example.com"
                  />
                </div>
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium mb-2">
                    Phone Number *
                  </label>
                  <Input
                    id="phone"
                    name="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    placeholder="+91 XXXXX XXXXX"
                  />
                </div>
                <div>
                  <label htmlFor="department" className="block text-sm font-medium mb-2">
                    Department
                  </label>
                  <select
                    id="department"
                    name="department"
                    value={formData.department}
                    onChange={handleChange}
                    className="w-full px-3 py-2 border border-input rounded-md bg-background"
                  >
                    <option value="">Select a department</option>
                    <option value="dental">Dental Care</option>
                    <option value="hair">Hair Transplant</option>
                    <option value="plastic">Plastic Surgery</option>
                    <option value="chest">Chest & Allergy</option>
                    <option value="general">General Consultation</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-medium mb-2">
                    Message
                  </label>
                  <Textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={4}
                    placeholder="Tell us about your concern or preferred appointment time..."
                  />
                </div>
                <Button type="submit" size="lg" className="w-full">
                  Submit Appointment Request
                </Button>
              </form>
            </div>

            {/* Map */}
            <div className="animate-fade-in-up">
              <h2 className="text-3xl font-bold mb-6">Find Us</h2>
              <div className="rounded-xl overflow-hidden shadow-lg h-[500px] bg-secondary/20 flex items-center justify-center">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d227748.3825624477!2d75.65046970453908!3d26.88514445066971!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x396c4adf4c57e281%3A0xce1c63a0cf22e09!2sJaipur%2C%20Rajasthan!5e0!3m2!1sen!2sin!4v1234567890123!5m2!1sen!2sin"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Dr. Mangal's Multi-Speciality Center Location"
                ></iframe>
              </div>
              <div className="mt-6 p-6 bg-accent/5 border-2 border-accent/20 rounded-xl">
                <h3 className="font-semibold text-lg mb-3">Quick Contact Options</h3>
                <div className="space-y-3">
                  <a
                    href="tel:+919799984888"
                    className="block w-full px-4 py-3 bg-primary text-primary-foreground rounded-lg text-center font-medium hover:opacity-90 smooth-transition"
                  >
                    Call Now
                  </a>
                  <a
                    href="https://wa.me/9799984888"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block w-full px-4 py-3 bg-accent text-accent-foreground rounded-lg text-center font-medium hover:opacity-90 smooth-transition"
                  >
                    WhatsApp
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Emergency Contact */}
      <section className="py-16 bg-destructive/10">
        <div className="container mx-auto px-4 text-center max-w-3xl">
          <h2 className="text-3xl font-bold mb-4 text-destructive">Emergency Services</h2>
          <p className="text-muted-foreground mb-6">
            For medical emergencies, please call us immediately or visit the nearest emergency room.
          </p>
          <a
            href="tel:+919799984888"
            className="inline-block px-8 py-4 bg-destructive text-destructive-foreground rounded-lg font-bold text-lg hover:opacity-90 smooth-transition"
          >
            Emergency: +91 9799984888
          </a>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Contact;
