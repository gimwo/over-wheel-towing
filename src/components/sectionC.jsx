import React, { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import config from '../config';

const SectionC = () => {
  const {
    servicesTitle = 'Our Services',
    servicesDescription = 'Professional services description',
    cards = [],
    otherServicesTitle = 'Additional Services',
    otherServicesList = [],
  } = config.sections.sectionC || {};

  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
      easing: 'ease-out',
    });
  }, []);

  return (
    <section id="services" className="w-full py-16 md:py-24 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16" data-aos="fade-up">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            {servicesTitle}
          </h2>
          <div className="w-24 h-1 bg-orange-600 mx-auto mb-8" />
          <p className="text-base sm:text-lg md:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed px-4">
            {servicesDescription}
          </p>
        </div>

        {/* Service Cards - Better Spacing */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          {cards.length > 0 ? (
            cards.map((card, index) => (
              <div
                key={index}
                className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2"
                data-aos="fade-up"
                data-aos-delay={100 + index * 100}
              >
                {/* Image Container */}
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={card.imageSrc}
                    alt={card.imageAlt || card.title}
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
                  
                  {/* Title Overlay on Image */}
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <h3 className="text-2xl font-bold text-white drop-shadow-lg">
                      {card.title}
                    </h3>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <p className="text-gray-600 leading-relaxed text-sm">
                    {card.description}
                  </p>
                </div>
              </div>
            ))
          ) : (
            <p className="col-span-full text-center text-gray-500">No services available.</p>
          )}
        </div>

        {/* Additional Services - Professional Design */}
        {otherServicesList.length > 0 && (
          <div
            className="max-w-5xl mx-auto bg-white border-2 border-orange-100 rounded-2xl p-8 md:p-12 shadow-xl"
            data-aos="fade-up"
            data-aos-delay="200"
          >
            <div className="text-center mb-10">
              <h3 className="text-3xl md:text-4xl font-bold text-orange-600 mb-4">
                {otherServicesTitle}
              </h3>
              <div className="w-24 h-1 bg-orange-600 mx-auto" />
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-4 max-w-4xl mx-auto">
              {otherServicesList.map((service, index) => (
                <div
                  key={index}
                  className="flex items-start gap-4 group"
                  data-aos="fade-up"
                  data-aos-delay={250 + index * 50}
                >
                  <div className="flex-shrink-0 mt-1.5">
                    <div className="w-2 h-2 bg-orange-600 rounded-full group-hover:scale-150 transition-transform duration-300" />
                  </div>
                  <span className="text-gray-700 font-medium text-base leading-relaxed group-hover:text-orange-600 transition-colors duration-300">
                    {service}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default SectionC;