import React from 'react';
import { FaRegCopyright } from "react-icons/fa";
import { MdBusiness, MdAccessTime, MdChat, MdHome } from "react-icons/md";
import BizSolutionsIcon from '../assets/icons/bizSolutions-icon.png';
import config from '../config';

const SectionG = () => {
  const currentYear = new Date().getFullYear(); 
  const { businessName } = config.sections.header || {};

  const bizSolutionsLinks = [
    {
      name: 'BizSolutions',
      url: 'https://bizsolutions.us/',
      icon: MdHome,
      description: 'Our Main Company'
    },
    {
      name: 'MyBizSolutions',
      url: 'https://mybizsolutions.us/home',
      icon: MdBusiness,
      description: 'Business Listings'
    },
    {
      name: 'MyBizBuddy',
      url: 'https://mybizbuddy.co/',
      icon: MdAccessTime,
      description: 'Payroll & Time Keeping'
    },
    {
      name: 'MyBizChat',
      url: 'https://mybizchat.io/',
      icon: MdChat,
      description: 'Business Chat Tool'
    },
  ];

  return (
    <footer className="w-full bg-gray-900 text-white">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Company Info */}
          <div>
            <h3 className="text-xl font-bold text-orange-500 mb-4">
              {businessName || "Business Name"}
            </h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              Professional services you can trust. Powered by BizSolutions - your partner in business growth.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <a href="#landing" className="text-gray-400 hover:text-orange-500 transition-colors text-sm">
                  Home
                </a>
              </li>
              <li>
                <a href="#about" className="text-gray-400 hover:text-orange-500 transition-colors text-sm">
                  About
                </a>
              </li>
              <li>
                <a href="#services" className="text-gray-400 hover:text-orange-500 transition-colors text-sm">
                  Services
                </a>
              </li>
              <li>
                <a href="#contact" className="text-gray-400 hover:text-orange-500 transition-colors text-sm">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* BizSolutions Network */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-4">BizSolutions Network</h4>
            <ul className="space-y-3">
              {bizSolutionsLinks.map((link, index) => {
                const IconComponent = link.icon;
                return (
                  <li key={index}>
                    <a
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 text-gray-400 hover:text-orange-500 transition-colors group"
                    >
                      <div className="flex-shrink-0 w-8 h-8 bg-gray-800 rounded-lg flex items-center justify-center group-hover:bg-orange-500 transition-colors">
                        <IconComponent className="w-4 h-4" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-white">{link.name}</p>
                        <p className="text-xs text-gray-500">
                          {link.description}
                        </p>
                      </div>
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            {/* Copyright */}
            <div className="flex items-center gap-2 text-gray-400 text-sm">
              <FaRegCopyright className="text-xs" />
              <span>
                {currentYear} {businessName || "Business Name"}. All rights reserved.
              </span>
            </div>

            {/* Powered By */}
            <a
              href="https://bizsolutions.us/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-gray-400 hover:text-orange-500 transition-colors"
            >
              <span className="text-sm">Powered by</span>
              <img
                src={BizSolutionsIcon}
                alt="BizSolutions"
                className="h-6 w-auto"
              />
              <span className="text-sm font-semibold">BizSolutions LLC</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default SectionG;