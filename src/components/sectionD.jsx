import React, { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import { Card, CardContent } from '@/components/ui/card';
import config from '../config';

const SectionD = () => {
  const {
    aboutTitle = 'About',
    aboutImage = {
      src: 'https://images.unsplash.com/photo-1682407186023-12c70a4a35e0',
      alt: 'Default About Image',
    },
    aboutText = [],
  } = config.sections.sectionD || {};

  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
      easing: 'ease-out',
    });
  }, []);

  return (
    <section id="about" className="w-full py-16 md:py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-12" data-aos="fade-up">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-orange-600 mb-4">
            {aboutTitle}
          </h2>
          <div className="w-24 h-1 bg-orange-600" />
        </div>

        {/* About Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Image Side */}
          <Card 
            className="overflow-hidden shadow-xl border-none" 
            data-aos="fade-right"
          >
            <div className="relative aspect-[4/3] w-full">
              <img
                src={aboutImage.src}
                alt={aboutImage.alt}
                className="absolute inset-0 w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
            </div>
          </Card>

          {/* Text Side */}
          <Card 
            className="shadow-lg border-orange-100" 
            data-aos="fade-left"
          >
            <CardContent className="p-6 sm:p-8 md:p-10">
              <div className="space-y-6">
                {Array.isArray(aboutText) && aboutText.length > 0 ? (
                  aboutText.map((paragraph, index) => (
                    <p
                      key={index}
                      className="text-gray-700 leading-relaxed text-base sm:text-lg"
                    >
                      {paragraph}
                    </p>
                  ))
                ) : (
                  <p className="text-gray-700 leading-relaxed text-base sm:text-lg">
                    {aboutText}
                  </p>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default SectionD;