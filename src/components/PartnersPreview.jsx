import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const PartnersPreview = () => {
  const partnerLogos = [
    'https://upload.wikimedia.org/wikipedia/commons/9/96/Microsoft_logo_%282012%29.svg',
    'https://upload.wikimedia.org/wikipedia/commons/9/93/Amazon_Web_Services_Logo.svg',
    'https://upload.wikimedia.org/wikipedia/commons/thumb/9/96/ISO_Logo.svg/800px-ISO_Logo.svg.png',
    'https://upload.wikimedia.org/wikipedia/commons/0/08/Cisco_logo_blue_2016.svg',
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container-custom">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold">Trusted <span className="gradient-text">Partners</span></h2>
          <p className="text-gray-600">Collaborating with global leaders</p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 items-center">
          {partnerLogos.map((logo, idx) => (
            <div key={idx} className="bg-gray-50 rounded-xl p-6 shadow-md hover:shadow-xl transition">
              <img src={logo} alt="partner" className="h-12 object-contain mx-auto filter grayscale hover:grayscale-0 transition" />
            </div>
          ))}
        </div>
        <div className="text-center mt-10">
          <Link to="/partners" className="inline-flex items-center gap-2 bg-primary-600 text-white px-6 py-3 rounded-full hover:bg-primary-700">
            View All Partners <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default PartnersPreview;