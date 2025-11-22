import { Link } from "react-router-dom";
import { Facebook, Twitter, Instagram, Phone, Mail, MapPin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-card border-t mt-20">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* About */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
                <span className="text-primary-foreground font-bold">DM</span>
              </div>
              <div>
                <h3 className="font-bold text-foreground">Dr. Mangal's</h3>
                <p className="text-xs text-muted-foreground">Multi-Speciality Center</p>
              </div>
            </div>
            <p className="text-sm text-muted-foreground">
              Your trusted healthcare partner in Jaipur, offering comprehensive medical services with expert care.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/about" className="text-sm text-muted-foreground hover:text-primary smooth-transition">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/departments" className="text-sm text-muted-foreground hover:text-primary smooth-transition">
                  Departments
                </Link>
              </li>
              <li>
                <Link to="/doctors" className="text-sm text-muted-foreground hover:text-primary smooth-transition">
                  Our Doctors
                </Link>
              </li>
              <li>
                <Link to="/gallery" className="text-sm text-muted-foreground hover:text-primary smooth-transition">
                  Gallery
                </Link>
              </li>
            </ul>
          </div>

          {/* Departments */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Departments</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/departments/dental-care" className="text-sm text-muted-foreground hover:text-primary smooth-transition">
                  Dental Care
                </Link>
              </li>
              <li>
                <Link to="/departments/hair-transplant" className="text-sm text-muted-foreground hover:text-primary smooth-transition">
                  Hair Transplant
                </Link>
              </li>
              <li>
                <Link to="/departments/plastic-surgery" className="text-sm text-muted-foreground hover:text-primary smooth-transition">
                  Plastic Surgery
                </Link>
              </li>
              <li>
                <Link to="/departments/chest-allergy" className="text-sm text-muted-foreground hover:text-primary smooth-transition">
                  Chest & Allergy
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Contact Us</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2">
                <Phone size={16} className="text-primary mt-1 flex-shrink-0" />
                <a href="tel:+919799984888" className="text-sm text-muted-foreground hover:text-primary smooth-transition">
                  +91 9799984888
                </a>
              </li>
              <li className="flex items-start gap-2">
                <Mail size={16} className="text-primary mt-1 flex-shrink-0" />
                <a href="mailto:drmangals@gmail.com" className="text-sm text-muted-foreground hover:text-primary smooth-transition">
                  drmangals@gmail.com
                </a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin size={16} className="text-primary mt-1 flex-shrink-0" />
                <span className="text-sm text-muted-foreground">Jaipur, Rajasthan</span>
              </li>
            </ul>
            <div className="flex gap-3 mt-4">
              <a href="https://www.facebook.com/people/Dr-Mangals-clinic/61567164023853/" className="w-8 h-8 bg-secondary rounded-full flex items-center justify-center hover:bg-primary hover:text-primary-foreground smooth-transition">
                <Facebook size={16} />
              </a>
              {/* <a href="#" className="w-8 h-8 bg-secondary rounded-full flex items-center justify-center hover:bg-primary hover:text-primary-foreground smooth-transition">
                <Twitter size={16} />
              </a> */}
              <a href="#https://www.instagram.com/drmangals.clinic/" className="w-8 h-8 bg-secondary rounded-full flex items-center justify-center hover:bg-primary hover:text-primary-foreground smooth-transition">
                <Instagram size={16} />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t mt-8 pt-8 text-center">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} Dr. Mangal's Multi-Speciality Center. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
