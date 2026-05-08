import { Link } from 'react-router-dom';
import { Award, Users, Globe, Target, ArrowRight } from 'lucide-react';

const AboutPreview = () => {
  return (
    <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="text-primary-600 font-semibold uppercase text-sm">About Us</span>
            <h2 className="text-4xl font-bold mt-2 mb-4">Your Trusted <span className="gradient-text">Security Partner</span></h2>
            <p className="text-gray-600 mb-6">Founded in 2018, zSolutions delivers innovative software and cybersecurity solutions to enterprises worldwide.</p>
            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="flex items-center gap-2"><Award className="text-primary-600"/> <span>ISO 27001 Certified</span></div>
              <div className="flex items-center gap-2"><Users className="text-primary-600"/> <span>10+ Experts</span></div>
              <div className="flex items-center gap-2"><Globe className="text-primary-600"/> <span>Global Reach</span></div>
              <div className="flex items-center gap-2"><Target className="text-primary-600"/> <span>98% Success</span></div>
            </div>
            <Link to="/about" className="inline-flex items-center gap-2 bg-primary-600 text-white px-6 py-3 rounded-full hover:bg-primary-700">
              Learn More About Us <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="relative">
            <img src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Team" className="rounded-2xl shadow-xl" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutPreview;