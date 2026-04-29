import React, { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { MdOutlineLocationOn, MdDirections, MdMap } from 'react-icons/md';
import { SiApple, SiGoogleearth } from 'react-icons/si';
import { BsBing } from "react-icons/bs";
import config from '../config';

const SectionF = () => {
  const { address, googleMapsEmbedUrl } = config.sections.sectionF || {};

  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
      easing: 'ease-out',
    });
  }, []);

  const finalAddress = address || '20289 Stevens Creek Blvd #1039, Cupertino, CA 95014';
  const finalGoogleMapsEmbedUrl = googleMapsEmbedUrl || 
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3172.325280103055!2d-122.0326988!3d37.3229978!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x808fb596e9e6a1a3%3A0x1c0e2f5e7c7b5d0a!2s20289%20Stevens%20Creek%20Blvd%20%231039%2C%20Cupertino%2C%20CA%2095014!5e0!3m2!1sen!2sus!4v1699999999999!5m2!1sen!2sus';  

  const mapProviders = [
        {
          name: 'Apple Maps',
          icon: SiApple,
          url: `https://maps.apple.com/?q=${encodeURIComponent(finalAddress)}`,
          color: 'hover:text-gray-800'
        },
        {
          name: 'Bing Maps',
          icon: BsBing,
          url: `https://bing.com/maps?q=${encodeURIComponent(finalAddress)}`,
          color: 'hover:text-blue-600'
        },
        {
          name: 'Google Earth',
          icon: SiGoogleearth,
          url: `https://earth.google.com/web/search/${encodeURIComponent(finalAddress)}`,
          color: 'hover:text-blue-500'
        },
        {
          name: 'Google Maps',
          icon: MdMap,
          url: `https://www.google.com/maps/place/${encodeURIComponent(finalAddress)}`,
          color: 'hover:text-green-600'
        },
  ];

  const openGoogleDirections = () => {
    const destination = encodeURIComponent(finalAddress);
    const googleMapsUrl = `https://www.google.com/maps/dir/?api=1&destination=${destination}`;
    window.open(googleMapsUrl, '_blank');
  };

  return (
    <section id="location" className="w-full py-16 md:py-24 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-12" data-aos="fade-up">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-orange-600 mb-4">
            Our Location
          </h2>
          <div className="w-24 h-1 bg-orange-600" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar with Address & Map Links */}
          <div className="lg:col-span-1 space-y-6" data-aos="fade-right">
            {/* Address Card */}
            <Card className="shadow-lg border-orange-100">
              <CardContent className="p-6">
                <div className="flex items-start gap-3 mb-4">
                  <div className="flex-shrink-0 w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center">
                    <MdOutlineLocationOn className="text-xl text-orange-600" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-gray-900 mb-2">Address</h3>
                    <p className="text-sm text-gray-700 leading-relaxed">
                      {finalAddress}
                    </p>
                  </div>
                </div>
                
                {/* Get Directions Button */}
                <Button
                  onClick={openGoogleDirections}
                  className="w-full bg-orange-600 hover:bg-orange-700 text-white font-semibold flex items-center justify-center gap-2"
                >
                  <MdDirections className="w-5 h-5" />
                  Get Directions
                </Button>
              </CardContent>
            </Card>

            {/* Map Provider Links */}
            <Card className="shadow-lg border-orange-100">
              <CardContent className="p-6">
                <h3 className="text-sm font-semibold text-gray-900 mb-4">Open in:</h3>
                <div className="space-y-3">
                  {mapProviders.map((provider, index) => {
                    const IconComponent = provider.icon;
                    return (
                      <a
                        key={index}
                        href={provider.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`flex items-center gap-3 text-gray-700 ${provider.color} transition-colors group`}
                      >
                        <IconComponent className="w-5 h-5 flex-shrink-0" />
                        <span className="text-sm font-medium group-hover:underline">
                          {provider.name}
                        </span>
                      </a>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Google Maps Embed */}
          <Card 
            className="lg:col-span-3 shadow-xl border-orange-100 overflow-hidden" 
            data-aos="fade-left"
          >
            <div className="relative w-full h-full min-h-[400px] md:min-h-[500px] lg:min-h-[600px]">
              <iframe
                src={finalGoogleMapsEmbedUrl}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Business Location Map"
                className="absolute inset-0 w-full h-full"
              />
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default SectionF;