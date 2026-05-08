// src/components/Services.jsx
import { 
  Code2, Shield, ClipboardCheck, GraduationCap, 
  MessageSquare, Lock 
} from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: Code2,
      title: 'Software Development',
      description: 'Custom enterprise software, web & mobile apps with cutting-edge technologies and agile methodologies.',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      icon: Shield,
      title: 'Cybersecurity',
      description: 'Comprehensive security assessments, penetration testing, and advanced threat protection solutions.',
      image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      color: 'from-purple-500 to-pink-500'
    },
    {
      icon: ClipboardCheck,
      title: 'Compliance & Audit',
      description: 'GDPR, HIPAA, ISO 27001 compliance readiness and security audits for regulatory adherence.',
      image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      color: 'from-green-500 to-emerald-500'
    },
    {
      icon: GraduationCap,
      title: 'Awareness & Training',
      description: 'Cybersecurity awareness programs and professional training for your workforce.',
      image: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      color: 'from-orange-500 to-red-500'
    },
    {
      icon: MessageSquare,
      title: 'VAS Solutions',
      description: 'Bulk SMS provisioning, messaging APIs, and value-added services for business communication.',
      image: 'https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      color: 'from-teal-500 to-cyan-500'
    },
    {
      icon: Lock,
      title: 'Security Audit',
      description: 'In-depth security auditing, vulnerability assessments, and risk management strategies.',
      image: 'https://images.unsplash.com/photo-1555949963-aa79dcee981c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      color: 'from-indigo-500 to-purple-500'
    }
  ];

  return (
    <section id="services" className="py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="container-custom">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-primary-600 font-semibold text-sm uppercase tracking-wider">Our Expertise</span>
          <h2 className="text-4xl md:text-5xl font-bold mt-2 mb-4">
            Comprehensive <span className="gradient-text">Solutions</span>
          </h2>
          <p className="text-gray-600 text-lg">
            End-to-end technology and security services tailored to protect and grow your business
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, idx) => (
            <div key={idx} className="group relative bg-white rounded-2xl shadow-lg overflow-hidden card-hover">
              {/* Image overlay */}
              <div className="relative h-48 overflow-hidden">
                <img 
                  src={service.image} 
                  alt={service.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className={`absolute inset-0 bg-gradient-to-r ${service.color} opacity-60`}></div>
                <div className="absolute bottom-4 left-4">
                  <service.icon className="h-10 w-10 text-white" />
                </div>
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-bold mb-3 group-hover:text-primary-600 transition-colors">
                  {service.title}
                </h3>
                <p className="text-gray-600 mb-4">{service.description}</p>
                <button className="text-primary-600 font-semibold flex items-center gap-2 group-hover:gap-3 transition-all">
                  Learn More
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;