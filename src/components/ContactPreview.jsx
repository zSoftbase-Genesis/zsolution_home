import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, ArrowRight } from 'lucide-react';

const ContactPreview = () => {
  return (
    <section className="py-20 bg-primary-900 text-white">
      <div className="container-custom text-center">
        <h2 className="text-4xl font-bold mb-4">Let's Work Together</h2>
        <p className="text-xl text-gray-200 max-w-2xl mx-auto mb-8">Have a project in mind? Reach out to our experts for a free consultation.</p>
        <div className="flex flex-wrap justify-center gap-8 mb-8">
          <div className="flex items-center gap-2"><Phone className="h-5 w-5"/>+2347064274313</div>
          <div className="flex items-center gap-2"><Mail className="h-5 w-5"/> contactus@zsolutionsit.com</div>
          <div className="flex items-center gap-2"><MapPin className="h-5 w-5"/>10 Theo Okunnusi street, Alapere, Ketu, Lagos State</div>
        </div>
        <Link to="/contact" className="inline-flex items-center gap-2 bg-white text-primary-900 px-8 py-3 rounded-full font-semibold hover:shadow-lg transition">
          Contact Us <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </section>
  );
};

export default ContactPreview;