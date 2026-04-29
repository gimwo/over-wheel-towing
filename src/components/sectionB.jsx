import React, { useEffect } from 'react';
import { IoCall } from 'react-icons/io5';
import AOS from 'aos';
import 'aos/dist/aos.css';
import config from '../config';

const SectionB = () => {
  const {
    heroTitle = 'Default Hero Title',
    heroSubtitle = 'Default Hero Subtitle',
    learnAboutText = 'Learn About',
    phoneNumber = '',
    phoneLabel = '',
    heroBackgroundImage = '',
    cardData = [],
    description = 'Default description',
  } = config.sections.sectionB || {};

  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
      easing: 'ease-out',
    });
  }, []);

  return (
    <>
      {/* Hero Section */}
      <section
        id="landing"
        className="relative w-full h-screen bg-cover bg-center flex items-center justify-center text-center text-white"
        style={{
          backgroundImage: `
            linear-gradient(rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.6)),
            url("${heroBackgroundImage}")
          `,
        }}
        data-aos="fade-in"
      >
        <div className="max-w-5xl mx-auto px-6 py-8">
          <h1
            className="font-bold leading-tight tracking-tight text-4xl md:text-5xl lg:text-6xl text-orange-500 mb-6"
            data-aos="fade-up"
          >
            {heroTitle}
          </h1>

          <div className="w-24 h-1 bg-orange-500 mx-auto mb-8" data-aos="fade-up" data-aos-delay="100" />

          <h2 
            className="text-xl md:text-2xl lg:text-3xl font-light text-white/90 mb-10" 
            data-aos="fade-up" 
            data-aos-delay="200"
          >
            {heroSubtitle}
          </h2>

          <div className="flex flex-col sm:flex-row justify-center items-center gap-4" data-aos="fade-up" data-aos-delay="300">
            <button
              className="w-full sm:w-auto px-8 py-3 text-base font-semibold text-orange-500 bg-white border-2 border-white rounded-lg hover:bg-transparent hover:text-white transition-all duration-300 shadow-lg hover:shadow-xl"
              type="button"
              aria-label="Learn more about our services"
              onClick={() => {
                const servicesSection = document.getElementById('services');
                if (servicesSection) {
                  servicesSection.scrollIntoView({ behavior: 'smooth' });
                }
              }}
            >
              {learnAboutText}
            </button>

            {phoneNumber && (
              <button
                className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-3 text-base font-semibold text-white bg-orange-600 border-2 border-orange-600 rounded-lg hover:bg-orange-700 hover:border-orange-700 transition-all duration-300 shadow-lg hover:shadow-xl"
                type="button"
                onClick={() => window.location.href = `tel:${phoneNumber}`}
                aria-label={`Call us at ${phoneLabel}`}
              >
                <IoCall className="text-xl" />
                {phoneLabel}
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Cards & Description Section */}
      <section className="w-full py-16 md:py-20 bg-gray-50">
        {/* Service Cards */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {cardData.length > 0 ? (
              cardData.map((card, index) => (
                <div
                  key={index}
                  className="bg-white rounded-xl shadow-md hover:shadow-xl transition-shadow duration-300 overflow-hidden"
                  data-aos="fade-up"
                  data-aos-delay={100 + index * 100}
                >
                  <div className="p-8">
                    <h3 className="text-2xl font-bold text-orange-600 text-center mb-4">
                      {card.title}
                    </h3>
                    <div className="w-16 h-1 bg-orange-600 mx-auto mb-6" />
                    <p className="text-gray-600 text-center leading-relaxed">
                      {card.description}
                    </p>
                  </div>
                </div>
              ))
            ) : (
              <p className="col-span-full text-center text-gray-500">No services available.</p>
            )}
          </div>

          {/* Description */}
          <div 
            className="max-w-4xl mx-auto bg-white rounded-xl shadow-md p-8 md:p-12" 
            data-aos="fade-up" 
            data-aos-delay="300"
          >
            <p className="text-gray-700 text-center text-lg leading-relaxed">
              {description}
            </p>
          </div>
        </div>
      </section>
    </>
  );
};

export default SectionB;