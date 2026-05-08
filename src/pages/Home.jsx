// src/pages/Home.jsx
import Hero from '../components/Hero';
import ServicesPreview from '../components/ServicesPreview';
import IndustriesPreview from '../components/IndustriesPreview';
import PartnersPreview from '../components/PartnersPreview';
import AboutPreview from '../components/AboutPreview';
import ContactPreview from '../components/ContactPreview';

const Home = () => {
  return (
    <>
      <Hero />
      <ServicesPreview />
      <IndustriesPreview />
      <PartnersPreview />
      <AboutPreview />
      <ContactPreview />
    </>
  );
};

export default Home;