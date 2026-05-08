// src/components/Hero.jsx
import { ArrowRight, Shield, Code, TrendingUp, Cloud, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1705339613128-28b8d900fb52?q=80&w=1632&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
          alt="Global network connectivity"
          className="w-full h-full object-cover opacity-80"
        />
        {/* Subtle gradient overlay to ensure text contrast */}
        <div className="absolute inset-0 bg-gradient-to-b from-gray-900/80 to-gray-900/90"></div>
      </div>
      
      
      {/* Animated particles effect */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary-400/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-secondary-400/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      <div className="container-custom relative z-10 text-center">
        <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 mb-6 animate-float">
          <Zap className="h-4 w-4 text-yellow-400" />
          <span className="text-white text-sm font-medium">Trusted by 20+ Enterprises</span>
        </div>
        
        <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
          Secure Your Digital
          <span className="block bg-gradient-to-r from-primary-300 to-secondary-300 bg-clip-text text-transparent">
            Future Today
          </span>
        </h1>
        
        <p className="text-xl text-gray-200 max-w-2xl mx-auto mb-10">
          Leading provider of innovative software development, cybersecurity solutions, compliance audits, and VAS services including bulk SMS provisioning.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link to="/contact" className="group bg-gradient-to-r from-primary-500 to-secondary-500 text-white px-8 py-3 rounded-full font-semibold hover:shadow-2xl transition-all duration-300 hover:scale-105 flex items-center justify-center gap-2">
            Get Started <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
          </Link>
          <Link to="/contact" className="border-2 border-white/30 text-white px-8 py-3 rounded-full font-semibold hover:bg-white/10 transition-all duration-300 backdrop-blur-sm">
            Schedule Consultation
          </Link>
        </div>
        
        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-20 pt-10 border-t border-white/20">
          {[
            { value: '5+', label: 'Years Experience', icon: TrendingUp },
            { value: '20+', label: 'Projects Delivered', icon: Shield },
            { value: '98%', label: 'Client Retention', icon: Code },
            { value: '24/7', label: 'Support Available', icon: Cloud },
          ].map((stat, idx) => (
            <div key={idx} className="text-center">
              <stat.icon className="h-8 w-8 text-primary-300 mx-auto mb-3" />
              <div className="text-3xl font-bold text-white">{stat.value}</div>
              <div className="text-gray-300 text-sm">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;