import { Link } from 'react-router-dom';
import { Landmark, HeartPulse, ShoppingBag, ArrowRight } from 'lucide-react';

const IndustriesPreview = () => {
  const previewIndustries = [
    { name: 'Financial Services', icon: Landmark, image: 'https://images.unsplash.com/photo-1579621970795-87facc2f976d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' },
    { name: 'Healthcare', icon: HeartPulse, image: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' },
    { name: 'Retail & E-commerce', icon: ShoppingBag, image: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' },
  ];

  return (
    <section className="py-20 bg-gray-900 text-white">
      <div className="container-custom">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold">Industries We Serve</h2>
          <p className="text-gray-300 mt-2">Trusted across key sectors</p>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {previewIndustries.map((ind, idx) => (
            <div key={idx} className="relative rounded-xl overflow-hidden h-64 group">
              <img src={ind.image} alt={ind.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
              <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                <ind.icon className="h-12 w-12 text-white mb-2" />
                <h3 className="text-xl font-bold ml-2">{ind.name}</h3>
              </div>
            </div>
          ))}
        </div>
        <div className="text-center mt-10">
          <Link to="/industries" className="inline-flex items-center gap-2 border border-white text-white px-6 py-3 rounded-full hover:bg-white/10 transition-all">
            View All Industries <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default IndustriesPreview;