import React, { useState, useEffect } from 'react';
import {
  IoCallOutline,
  IoMailOutline,
} from "react-icons/io5";
import { TfiWorld } from "react-icons/tfi";
import { MdOutlineLocationOn } from "react-icons/md";
import { LuSquareArrowOutUpRight } from "react-icons/lu";
import {
  FaLinkedin,
  FaFacebookSquare,
  FaTwitter,
  FaTiktok,
  FaInstagram,
  FaYoutube,
} from "react-icons/fa";
import { FaSquareGooglePlus } from "react-icons/fa6";

import AOS from 'aos';
import 'aos/dist/aos.css';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Button } from './ui/button';
import config from '../config';
import bizIcon from "../assets/icons/bizSolutions-icon.png";

const SectionE = () => {
  const { profileImage, profileAlt, businessName, contact, socialMedia } =
    config.sections.sectionE || {};

  const [formData, setFormData] = useState({
    name: '',
    subject: '',
    message: '',
  });

  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
      easing: 'ease-out',
    });
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const { name, subject, message } = formData;

    const mailtoLink = `mailto:${
      contact?.email || "info@bizsolutions.us"
    }?cc=webconsultant@bizsolutions.us,bizsolutionssupport@bizsolutions.us&subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(`Name: ${name}\n\nMessage: ${message}`)}`;

    window.location.href = mailtoLink;
  };

  // Social media icons - only include if URL exists and is not empty
  const socialMediaLinks = [
    { href: socialMedia?.googlePlus, icon: FaSquareGooglePlus, label: 'Google Plus' },
    { href: socialMedia?.linkedIn, icon: FaLinkedin, label: 'LinkedIn' },
    { href: socialMedia?.facebook, icon: FaFacebookSquare, label: 'Facebook' },
    { href: socialMedia?.twitter, icon: FaTwitter, label: 'Twitter' },
    { href: socialMedia?.tiktok, icon: FaTiktok, label: 'TikTok' },
    { href: socialMedia?.instagram, icon: FaInstagram, label: 'Instagram' },
    { href: socialMedia?.youtube, icon: FaYoutube, label: 'YouTube' },
  ].filter(link => link.href && link.href.trim() !== '');

  return (
    <section id="contact" className="w-full py-16 md:py-24 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-12" data-aos="fade-up">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-orange-600 mb-4">
            Contact Us
          </h2>
          <div className="w-24 h-1 bg-orange-600" />
        </div>

        {/* Two-Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Contact Form */}
          <Card className="shadow-xl border-orange-100" data-aos="fade-right">
            <CardHeader>
              <CardTitle className="text-2xl text-gray-900">Send us a message!</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Name Input */}
                <div className="space-y-2">
                  <label htmlFor="name" className="text-sm font-medium text-gray-700">
                    Name
                  </label>
                  <Input
                    id="name"
                    name="name"
                    type="text"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your Name"
                    required
                    className="w-full"
                  />
                </div>

                {/* Subject Input */}
                <div className="space-y-2">
                  <label htmlFor="subject" className="text-sm font-medium text-gray-700">
                    Subject
                  </label>
                  <Input
                    id="subject"
                    name="subject"
                    type="text"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="Your Subject"
                    required
                    className="w-full"
                  />
                </div>

                {/* Message Input */}
                <div className="space-y-2">
                  <label htmlFor="message" className="text-sm font-medium text-gray-700">
                    Message
                  </label>
                  <Textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Your Message"
                    required
                    className="w-full min-h-[120px]"
                  />
                </div>

                {/* Submit Button */}
                <Button 
                  type="submit" 
                  className="w-full bg-orange-600 hover:bg-orange-700 text-white font-semibold py-6 text-base"
                >
                  Send Message
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Contact Information */}
          <div className="space-y-8" data-aos="fade-left">
            {/* Business Name/Logo */}
            <Card className="shadow-lg border-orange-100">
              <CardContent className="p-8">
                {profileImage ? (
                  <img
                    src={profileImage}
                    alt={profileAlt || "Business profile"}
                    className="h-28 object-contain"
                  />
                ) : (
                  <h3 className="text-3xl font-bold text-orange-600">
                    {businessName || "BizSolutions"}
                  </h3>
                )}
              </CardContent>
            </Card>

            {/* Contact Details */}
            <Card className="shadow-lg border-orange-100">
              <CardContent className="p-8 space-y-6">
                {/* Phone */}
                {contact?.phone && (
                  <div className="flex items-center gap-4 group">
                    <div className="flex-shrink-0 w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center group-hover:bg-orange-200 transition-colors">
                      <IoCallOutline className="text-2xl text-orange-600" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-500 font-medium">Phone</p>
                      <a
                        href={`tel:${contact.phone}`}
                        className="text-gray-900 hover:text-orange-600 font-semibold transition-colors"
                      >
                        {contact.phoneLabel || contact.phone}
                      </a>
                    </div>
                  </div>
                )}

                {/* Email */}
                {contact?.email && (
                  <div className="flex items-center gap-4 group">
                    <div className="flex-shrink-0 w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center group-hover:bg-orange-200 transition-colors">
                      <IoMailOutline className="text-2xl text-orange-600" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-500 font-medium">Email</p>
                      <a
                        href={`mailto:${contact.email}`}
                        className="text-gray-900 hover:text-orange-600 font-semibold transition-colors break-all lowercase"
                      >
                        {contact.email}
                      </a>
                    </div>
                  </div>
                )}

                {/* Website */}
                {contact?.website && (
                  <div className="flex items-center gap-4 group">
                    <div className="flex-shrink-0 w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center group-hover:bg-orange-200 transition-colors">
                      <TfiWorld className="text-2xl text-orange-600" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-500 font-medium">Website</p>
                      <a
                        href={contact.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-gray-900 hover:text-orange-600 font-semibold transition-colors break-all"
                      >
                        {contact.website}
                      </a>
                    </div>
                  </div>
                )}

                {/* Address */}
                {contact?.address && (
                  <div className="flex items-center gap-4 group">
                    <div className="flex-shrink-0 w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center group-hover:bg-orange-200 transition-colors">
                      <MdOutlineLocationOn className="text-2xl text-orange-600" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-500 font-medium">Address</p>
                      <p className="text-gray-900 font-semibold">{contact.address}</p>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Action Buttons & Social Media */}
            <Card className="shadow-lg border-orange-100">
              <CardContent className="p-8 space-y-6">
                {/* BizSolutions Link & Website Button */}
                <div className="flex flex-wrap items-center gap-4">
                  {/* BizSolutions Icon - Only show if URL exists */}
                  {socialMedia?.bizSolutionsUrl && socialMedia.bizSolutionsUrl.trim() !== '' && (
                    <button
                      onClick={() => window.open(socialMedia.bizSolutionsUrl, '_blank')}
                      className="flex-shrink-0 hover:opacity-80 transition-opacity"
                      aria-label="Visit BizSolutions Profile"
                    >
                      <img 
                        src={bizIcon} 
                        alt="BizSolutions" 
                        className="w-12 h-12 object-contain"
                      />
                    </button>
                  )}

                  {/* Main Website Button */}
                  {contact?.website && (
                    <Button
                      variant="outline"
                      className="flex items-center gap-2 border-orange-600 text-orange-600 hover:bg-orange-600 hover:text-white transition-all"
                      onClick={() => window.open(contact.website, '_blank')}
                    >
                      <LuSquareArrowOutUpRight className="w-4 h-4" />
                      Visit Website
                    </Button>
                  )}
                </div>

                {/* Social Media Icons - Only show if there are any */}
                {socialMediaLinks.length > 0 && (
                  <div>
                    <p className="text-sm text-gray-500 font-medium mb-4">Follow Us</p>
                    <div className="flex flex-wrap items-center gap-4">
                      {socialMediaLinks.map((link, index) => {
                        const IconComponent = link.icon;
                        return (
                          <a
                            key={index}
                            href={link.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-gray-600 hover:text-orange-600 transition-colors"
                            aria-label={link.label}
                          >
                            <IconComponent className="w-8 h-8" />
                          </a>
                        );
                      })}
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SectionE;