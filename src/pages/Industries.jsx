// src/components/Industries.jsx
import { Building2, HeartPulse, ShoppingBag, Landmark, Factory, Wifi } from 'lucide-react';

const Industries = () => {
  const industries = [
    {
      name: 'Financial Services',
      icon: Landmark,
      description: 'Banking, insurance, and fintech security solutions',
      image: 'https://images.unsplash.com/photo-1579621970795-87facc2f976d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      bgColor: 'bg-blue-50'
    },
    {
      name: 'Healthcare',
      icon: HeartPulse,
      description: 'HIPAA compliant systems and patient data protection',
      image: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      bgColor: 'bg-green-50'
    },
    {
      name: 'Retail & E-commerce',
      icon: ShoppingBag,
      description: 'Secure payment gateways and customer data security',
      image: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      bgColor: 'bg-orange-50'
    },
    {
      name: 'Government',
      icon: Building2,
      description: 'Public sector compliance and secure infrastructure',
      image: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      bgColor: 'bg-purple-50'
    },
    {
      name: 'Technology',
      icon: Factory,
      description: 'SaaS security and devsecops integration',
      image: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      bgColor: 'bg-indigo-50'
    },
    {
      name: 'Telecommunications',
      icon: Wifi,
      description: 'Network security and VAS infrastructure',
      image: 'https://images.unsplash.com/photo-1563986768494-4dee2763ff3f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      bgColor: 'bg-cyan-50'
    }
  ];

  return (
    <section id="industries" className="py-20 bg-gray-900 text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1451187580459-43490279c0fa?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80')] bg-cover bg-fixed opacity-10"></div>
      
      <div className="container-custom relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-primary-400 font-semibold text-sm uppercase tracking-wider">Industries We Serve</span>
          <h2 className="text-4xl md:text-5xl font-bold mt-2 mb-4">
            Trusted Across <span className="text-primary-400">Sectors</span>
          </h2>
          <p className="text-gray-300 text-lg">
            Specialized solutions for diverse industries with unique compliance and security requirements
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {industries.map((industry, idx) => (
            <div key={idx} className="group relative overflow-hidden rounded-2xl card-hover">
              <img 
                src={industry.image} 
                alt={industry.name}
                className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/70 to-transparent"></div>
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <div className="flex items-center gap-3 mb-2">
                  <industry.icon className="h-6 w-6 text-primary-400" />
                  <h3 className="text-xl font-bold">{industry.name}</h3>
                </div>
                <p className="text-gray-200 text-sm">{industry.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Industries;