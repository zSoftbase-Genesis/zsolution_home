// src/components/About.jsx
import { Award, Users, Globe, Target, Zap, TrendingUp } from 'lucide-react';

const About = () => {
  const values = [
    { icon: Award, title: 'Excellence', description: 'Delivering premium quality solutions' },
    { icon: Users, title: 'Client-Centric', description: 'Your success is our priority' },
    { icon: Globe, title: 'Global Reach', description: 'Serving clients worldwide' },
    { icon: Target, title: 'Innovation', description: 'Cutting-edge technology solutions' },
  ];

  const stats = [
    { value: '20+', label: 'Projects', icon: TrendingUp },
    { value: '98%', label: 'Success Rate', icon: Zap },
    { value: '10+', label: 'Experts', icon: Users },
    { value: '5+', label: 'Years', icon: Award },
  ];

  return (
    <section id="about" className="py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left side - Image collage */}
          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
                alt="Team collaboration"
                className="w-full h-[500px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary-900/40 to-transparent"></div>
            </div>
            {/* Floating card */}
            <div className="absolute -bottom-8 -left-8 bg-white rounded-xl shadow-xl p-4 backdrop-blur-sm animate-float">
              <div className="flex items-center gap-3">
                <div className="bg-green-100 p-2 rounded-full">
                  <Award className="h-6 w-6 text-green-600" />
                </div>
                <div>
                  <p className="font-bold text-gray-900">ISO 27001 Certified</p>
                  <p className="text-sm text-gray-600">Security compliant</p>
                </div>
              </div>
            </div>
            <div className="absolute -bottom-8 -right-8 bg-white rounded-xl shadow-xl p-4 backdrop-blur-sm animate-float delay-500">
              <div className="flex items-center gap-3">
                <div className="bg-primary-100 p-2 rounded-full">
                  <Users className="h-6 w-6 text-primary-600" />
                </div>
                <div>
                  <p className="font-bold text-gray-900">10+ Experts</p>
                  <p className="text-sm text-gray-600">Multinational team</p>
                </div>
              </div>
            </div>
          </div>
          
          {/* Right side - Content */}
          <div>
            <span className="text-primary-600 font-semibold text-sm uppercase tracking-wider">About Us</span>
            <h2 className="text-4xl md:text-5xl font-bold mt-2 mb-6">
              Leading Digital & <span className="gradient-text">Security Partner</span>
            </h2>
            <p className="text-gray-600 text-lg mb-6">
              Founded in 2018, zSolutions has grown into a premier consulting firm specializing in software development, cybersecurity, compliance, and VAS solutions. We combine technical excellence with business acumen to deliver transformative results.
            </p>
            <p className="text-gray-600 mb-8">
              Our mission is to empower businesses with secure, innovative, and scalable technology solutions. With a team of certified experts and industry partnerships, we ensure your digital assets remain protected while driving growth.
            </p>
            
            {/* Values grid */}
            <div className="grid sm:grid-cols-2 gap-4 mb-8">
              {values.map((value, idx) => (
                <div key={idx} className="flex items-start gap-3">
                  <div className="bg-primary-100 p-2 rounded-lg">
                    <value.icon className="h-5 w-5 text-primary-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">{value.title}</h4>
                    <p className="text-sm text-gray-600">{value.description}</p>
                  </div>
                </div>
              ))}
            </div>
            
            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-6 border-t border-gray-200">
              {stats.map((stat, idx) => (
                <div key={idx} className="text-center">
                  <div className="text-2xl font-bold text-primary-600">{stat.value}</div>
                  <div className="text-sm text-gray-600">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;