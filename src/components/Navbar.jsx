// src/components/Navbar.jsx - updated
import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import logo from "../assets/logo.png";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  const navItems = [
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services' },
    { name: 'Industries', path: '/industries' },
    { name: 'Partners', path: '/partners' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white/95 backdrop-blur-md shadow-lg' : 'bg-transparent'}`}>
      <div className="container-custom">
        <div className="flex justify-between items-center py-4">
        <div className="flex flex-row items-center gap-1.5">
            <img src={logo} alt="zSolutions Logo" style={{ height: '45px' }}
            />
            <p className={`text-[20px] font-bold ${scrolled ? 'text-[#143056]' : 'text-white'}`}>zSolutions</p>
          </div>

          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <Link
                key={item.name}
                to={item.path}
                className={`relative font-medium transition-all hover:text-primary-600 ${location.pathname === item.path ? 'text-primary-600 after:absolute after:left-0 after:bottom-[-4px] after:w-full after:h-0.5 after:bg-primary-600' : 'text-gray-700'}`}
              >
                {item.name}
              </Link>
            ))}
            <Link to="/contact" className="bg-gradient-to-r from-primary-600 to-secondary-500 text-white px-6 py-2 rounded-full font-semibold hover:shadow-lg transition">
              Get Quote
            </Link>
          </div>

          {/* Mobile menu toggle - same as before but using Link */}
          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)}>{isOpen ? <X /> : <Menu />}</button>
          </div>
        </div>
        {/* Mobile menu - map over navItems with Link */}
        {isOpen && (
          <div className="md:hidden py-4 space-y-3 border-t">
            {navItems.map((item) => (
              <Link key={item.name} to={item.path} onClick={() => setIsOpen(false)} className="block py-2 px-4 rounded-lg text-gray-700 hover:bg-gray-50">
                {item.name}
              </Link>
            ))}
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;