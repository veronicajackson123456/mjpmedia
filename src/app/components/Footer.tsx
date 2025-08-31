"use client";

import React from 'react';
import Link from 'next/link';
import { 
  ChevronRight, 
  Mail, 
  Phone, 
  MapPin, 
  Facebook, 
  Twitter, 
  Instagram, 
  Linkedin, 
  ArrowUp, 
  Globe
} from 'lucide-react';
import { Button } from '@/components/ui/button';

const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <footer className="bg-gray-950 text-gray-300">
      {/* Main Footer Content */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Column 1: Company Info */}
          <div className="space-y-4">
            <div className="flex items-center">
              <span className="text-yellow-500 font-bold text-xl">MJ PROMOTIONS</span>
              <span className="text-white font-bold">Finance Office Ltd</span>
            </div>
            
            <p className="text-sm">
              America&apos;s #1 Sports Advertising & Promotions Agency, delivering high-impact solutions through innovative campaigns.
            </p>
            
            <div className="flex space-x-3 pt-2">
              <a href="#" className="h-8 w-8 rounded-full bg-gray-800 hover:bg-yellow-600 transition-colors duration-300 flex items-center justify-center">
                <Facebook size={16} />
              </a>
              <a href="#" className="h-8 w-8 rounded-full bg-gray-800 hover:bg-yellow-600 transition-colors duration-300 flex items-center justify-center">
                <Twitter size={16} />
              </a>
              <a href="#" className="h-8 w-8 rounded-full bg-gray-800 hover:bg-yellow-600 transition-colors duration-300 flex items-center justify-center">
                <Instagram size={16} />
              </a>
              <a href="#" className="h-8 w-8 rounded-full bg-gray-800 hover:bg-yellow-600 transition-colors duration-300 flex items-center justify-center">
                <Linkedin size={16} />
              </a>
            </div>
          </div>
          
          {/* Column 2: Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-white">Quick Links</h3>
            <ul className="space-y-2">
              {['sports-advertising', 'About', 'Terms and Conditions', 'Contact'].map((item) => (
                <li key={item} className="transition-colors duration-200">
                  <Link href={`/${item.toLowerCase().replace(/\s+/g, '-')}`} className="hover:text-yellow-400 flex items-center">
                    <ChevronRight size={14} className="mr-1 text-yellow-500" /> 
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          
          
          
          {/* Column 4: Contact Us */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-white">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-start">
                <MapPin size={18} className="mr-3 mt-1 text-yellow-500" />
                <span>MJP Finance Office LTD. 6 St Katherines Street Northampton Co no  165662618</span>
              </li>
              <li className="flex items-center">
                <Phone size={18} className="mr-3 text-yellow-500" />
                <span>03337723948</span>
              </li>
              <li className="flex items-center">
                <Mail size={18} className="mr-3 text-yellow-500" />
                <span>cnbcfinanceofficeltd@gmail.com</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
      
      
      
      {/* Copyright Section */}
      <div className="bg-black py-4 px-4">
        <div className="container mx-auto flex flex-col md:flex-row justify-between items-center text-sm">
          <p>© {new Date().getFullYear()} CNBC Finance Office Ltd. All rights reserved.</p>
          <div className="flex space-x-4 mt-2 md:mt-0">
            <Link href="/privacy-policy" className="hover:text-yellow-400">Privacy Policy</Link>
            <Link href="/terms-and-conditions" className="hover:text-yellow-400">Terms of Service</Link>
            <Link href="/" className="hover:text-yellow-400">Cookies Policy</Link>
          </div>
        </div>
      </div>
      
      {/* Scroll to Top Button */}
      <button 
        onClick={scrollToTop} 
        className="fixed bottom-8 right-8 bg-yellow-500 hover:bg-yellow-600 text-black p-3 rounded-full shadow-lg transition-colors duration-300 z-50"
        aria-label="Scroll to top"
      >
        <ArrowUp size={20} />
      </button>
    </footer>
  );
};

export default Footer;
