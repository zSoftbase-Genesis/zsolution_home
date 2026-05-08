import { Link } from 'react-router-dom';
import { Code2, Shield, ClipboardCheck, ArrowRight } from 'lucide-react';

const ServicesPreview = () => {
  const previewServices = [
    {
      icon: Code2,
      title: 'Software Development',
      description: 'Custom enterprise software, web & mobile apps with cutting-edge technologies.',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    },
    {
      icon: Shield,
      title: 'Cybersecurity',
      description: 'Comprehensive security assessments and advanced threat protection.',
      image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    },
    {
      icon: ClipboardCheck,
      title: 'Compliance & Audit',
      description: 'GDPR, HIPAA, ISO 27001 compliance readiness and security audits.',
      image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    },
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="container-custom">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-primary-600 font-semibold text-sm uppercase tracking-wider">Our Expertise</span>
          <h2 className="text-4xl md:text-5xl font-bold mt-2 mb-4">
            Core <span className="gradient-text">Services</span>
          </h2>
          <p className="text-gray-600 text-lg">
            Explore our key offerings – from development to compliance.
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {previewServices.map((service, idx) => (
            <div key={idx} className="group relative bg-white rounded-2xl shadow-lg overflow-hidden card-hover">
              <div className="relative h-48 overflow-hidden">
                <img src={service.image} alt={service.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                <div className="absolute inset-0 bg-gradient-to-r from-primary-600 to-secondary-500 opacity-60"></div>
                <div className="absolute bottom-4 left-4">
                  <service.icon className="h-10 w-10 text-white" />
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold mb-3">{service.title}</h3>
                <p className="text-gray-600 mb-4">{service.description}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="text-center mt-10">
          <Link to="/services" className="inline-flex items-center gap-2 bg-primary-600 text-white px-6 py-3 rounded-full font-semibold hover:bg-primary-700 transition-all">
            View All Services <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ServicesPreview;