// src/components/Partners.jsx

const Partners = () => {
  const partners = [
    { name: 'Microsoft Partner', logo: 'https://upload.wikimedia.org/wikipedia/commons/9/96/Microsoft_logo_%282012%29.svg', bg: 'bg-white' },
    { name: 'AWS Advanced', logo: 'https://upload.wikimedia.org/wikipedia/commons/9/93/Amazon_Web_Services_Logo.svg', bg: 'bg-white' },
    { name: 'ISO Certified', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/96/ISO_Logo.svg/800px-ISO_Logo.svg.png', bg: 'bg-white' },
    { name: 'Cisco Security', logo: 'https://upload.wikimedia.org/wikipedia/commons/0/08/Cisco_logo_blue_2016.svg', bg: 'bg-gray-900' },
    { name: 'IBM Partner', logo: 'https://upload.wikimedia.org/wikipedia/commons/5/51/IBM_logo.svg', bg: 'bg-white' },
    { name: 'Google Cloud', logo: 'https://upload.wikimedia.org/wikipedia/commons/5/51/Google_Cloud_logo.svg', bg: 'bg-white' },
    { name: 'Aiico Insurance', logo: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTIZFdtLAykbwJYDkuPi6PxsE0zdX9kkcpoZw&s', bg: 'bg-white' },
    { name: 'Aiico Insurance', logo: 'https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/49/a9/a0/49a9a000-9821-490c-3eac-98b288931465/AppIcon-0-0-1x_U007ephone-0-1-85-220.png/1200x630wa.png', bg: 'bg-white' }
  ];

  return (
    <section id="partners" className="py-20 bg-white">
      <div className="container-custom">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-primary-600 font-semibold text-sm uppercase tracking-wider">Trusted Partnerships</span>
          <h2 className="text-4xl md:text-5xl font-bold mt-2 mb-4">
            Our <span className="gradient-text">Global Partners</span>
          </h2>
          <p className="text-gray-600 text-lg">
            Collaborating with industry leaders to deliver excellence and innovation
          </p>
        </div>
        
        {/* Partnership image banner */}
        <div className="relative rounded-2xl overflow-hidden mb-12 h-64 md:h-80">
          <img 
            src="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
            alt="Partnership meeting"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary-900/80 to-secondary-900/80 flex items-center justify-center">
            <div className="text-center text-white p-6">
              <p className="text-2xl md:text-3xl font-bold mb-2">Strategic Alliances</p>
              <p className="text-lg">Together we build secure digital ecosystems</p>
            </div>
          </div>
        </div>
        
        {/* Partner logos grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 items-center">
          {partners.map((partner, idx) => (
            <div key={idx} className={`${partner.bg} rounded-xl p-6 shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1`}>
              <img 
                src={partner.logo} 
                alt={partner.name}
                className="w-full h-12 object-contain filter grayscale hover:grayscale-0 transition-all duration-300"
              />
            </div>
          ))}
        </div>
        
        <div className="mt-12 text-center">
          <button className="bg-gradient-to-r from-primary-600 to-secondary-500 text-white px-8 py-3 rounded-full font-semibold hover:shadow-lg transition-all duration-300">
            Become Our Partner
          </button>
        </div>
      </div>
    </section>
  );
};

export default Partners;