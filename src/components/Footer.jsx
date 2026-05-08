// src/components/Footer.jsx
import { Mail, Phone, MapPin } from 'lucide-react';
import logo from "../assets/logo.png";

const Footer = () => {
  return (
    <footer className="relative bg-gray-900 text-gray-300 pt-16 pb-8 overflow-hidden">
      {/* Faint background image - global connectivity */}
      <div className="absolute inset-0 z-0">
        <img
        src="https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=2070&q=80"
          alt="Global network connectivity"
          className="w-full h-full object-cover opacity-30"
        />
        {/* Subtle gradient overlay to ensure text contrast */}
        <div className="absolute inset-0 bg-gradient-to-b from-gray-900/80 to-gray-900/90"></div>
      </div>
      
      <div className="container-custom relative z-10">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Company Info */}
          <div>
            <div className="flex flex-row items-center gap-1.5">
              <img src={logo} alt="zSolutions Logo" style={{ height: '45px' }}
              />
              <p className={`text-[20px] font-bold text-white`}>zSolutions</p>
            </div>
            <p className="text-sm mb-4">
              Empowering businesses with innovative software development, cybersecurity, and VAS solutions.
            </p>
          </div>
          
          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><a href="/" className="hover:text-primary-400 transition-colors">Home</a></li>
              <li><a href="/services" className="hover:text-primary-400 transition-colors">Services</a></li>
              <li><a href="/industries" className="hover:text-primary-400 transition-colors">Industries</a></li>
              <li><a href="/about" className="hover:text-primary-400 transition-colors">About Us</a></li>
              <li><a href="/contact" className="hover:text-primary-400 transition-colors">Contact</a></li>
            </ul>
          </div>
          
          {/* Services Links */}
          <div>
            <h4 className="text-white font-semibold mb-4">Our Services</h4>
            <ul className="space-y-2">
              <li><a href="/services" className="hover:text-primary-400 transition-colors">Software Development</a></li>
              <li><a href="/services" className="hover:text-primary-400 transition-colors">Cybersecurity</a></li>
              <li><a href="/services" className="hover:text-primary-400 transition-colors">Compliance & Audit</a></li>
              <li><a href="/services" className="hover:text-primary-400 transition-colors">Training & Awareness</a></li>
              <li><a href="/services" className="hover:text-primary-400 transition-colors">VAS Solutions</a></li>
            </ul>
          </div>
          
          {/* Contact Info */}
          <div>
            <h4 className="text-white font-semibold mb-4">Get in Touch</h4>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <MapPin className="h-4 w-4 text-primary-400" />
                <span className="text-sm">10 Theo Okunnusi street, Alapere, Ketu, Lagos State</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-primary-400" />
                <span className="text-sm">+2347064274313, +2349062838855, +2348029313116</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-primary-400" />
                <span className="text-sm">contactus@zsolutionsit.com</span>
              </div>
            </div>
          </div>
        </div>
        
        <div className="border-t border-gray-800 pt-8 text-center text-sm">
          <p>&copy; {new Date().getFullYear()} zSolutions. All rights reserved. | Cybersecurity & Software Consulting</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;