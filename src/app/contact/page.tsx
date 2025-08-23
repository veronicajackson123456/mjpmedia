"use client"

import React, { FormEvent, useState } from 'react';
import { FiMail, FiPhone, FiMapPin } from 'react-icons/fi';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  
  const [status, setStatus] = useState<string | null>(null);
  
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };
  
  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setStatus('Sending...');
    
    try {
      const response = await fetch('/api/send-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      
      if (response.ok) {
        setStatus('Thank you! We will get back to you soon.');
        setFormData({ name: '', email: '', message: '' });
      } else {
        setStatus('Failed to send. Please try again.');
      }
    } catch {
      // Removed the unused 'error' parameter
      setStatus('Failed to send. Please try again.');
    }
  };
  
  return (
    <div className="bg-gray-900 text-white min-h-screen">
      {/* Navigation */}
      <nav className="bg-black p-4">
        <div className="container mx-auto flex justify-between items-center">
          <div className="text-xl font-bold">
            <span className="text-yellow-500">CNBC</span>Finance Office Ltd
          </div>
          <div className="hidden md:flex space-x-6">
            <a href="/" className="hover:text-yellow-500 transition">HOME</a>
            <a href="/products" className="hover:text-yellow-500 transition">PRODUCTS</a>
            <a href="/about" className="hover:text-yellow-500 transition">ABOUT</a>
            <a href="/terms" className="hover:text-yellow-500 transition">TERMS AND CONDITIONS</a>
            <a href="/contact" className="text-yellow-500">CONTACT</a>
          </div>
        </div>
      </nav>
      
      {/* Hero Section */}
      <div className="relative bg-gray-900 py-20">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-4 h-4 bg-white rounded-full"></div>
          <div className="absolute bottom-20 right-20 w-4 h-4 bg-white rounded-full"></div>
          <div className="absolute top-1/2 left-1/3 w-6 h-6 bg-white rounded-full"></div>
          <div className="absolute bottom-40 left-1/4 w-3 h-3 bg-white rounded-full"></div>
        </div>
        <div className="container mx-auto text-center relative z-10 px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Contact CNBC Finance Office Ltd</h1>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            We're here to help elevate your brand. Reach out to discuss how our promotional solutions can make a lasting impression.
          </p>
        </div>
      </div>
      
      {/* Contact Section */}
      <div className="container mx-auto py-16 px-4">
        <div className="grid md:grid-cols-2 gap-12">
          <div className="bg-gray-800 rounded-lg p-8 shadow-lg">
            <h2 className="text-2xl font-bold mb-6 text-center md:text-left">Get in Touch</h2>
            
            <div className="space-y-6">
              <p className="text-gray-300 mb-6">
                Have questions about our premium promotional products? Looking for custom solutions? Our team is ready to assist with all your brand enhancement needs.
              </p>
              
              <div className="flex items-start space-x-4">
                <div className="bg-yellow-500 p-3 rounded-full">
                  <FiMail className="text-gray-900" />
                </div>
                <div>
                  <h3 className="font-bold">Email</h3>
                  <p className="text-gray-300">cnbcfinanceofficeltd@gmail.com</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="bg-yellow-500 p-3 rounded-full">
                  <FiPhone className="text-gray-900" />
                </div>
                <div>
                  <h3 className="font-bold">Phone</h3>
                  <p className="text-gray-300">03337723948</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="bg-yellow-500 p-3 rounded-full">
                  <FiMapPin className="text-gray-900" />
                </div>
                <div>
                  <h3 className="font-bold">Address</h3>
                  <p className="text-gray-300">
                  CNBC Finance Office Ltd<br />
                  6 St Katherines Street <br />
                  Northampton <br />
                  Co no 16502087
                  </p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="bg-gray-800 rounded-lg p-8 shadow-lg">
            <h2 className="text-2xl font-bold mb-6 text-center md:text-left">Send Us a Message</h2>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block mb-2 font-medium">Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full p-3 bg-gray-700 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:outline-none"
                  required
                />
              </div>
              
              <div>
                <label htmlFor="email" className="block mb-2 font-medium">Email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full p-3 bg-gray-700 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:outline-none"
                  required
                />
              </div>
              
              <div>
                <label htmlFor="message" className="block mb-2 font-medium">Message</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={5}
                  className="w-full p-3 bg-gray-700 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:outline-none"
                  required
                />
              </div>
              
              <button
                type="submit"
                className="w-full py-3 px-4 bg-yellow-500 hover:bg-yellow-600 text-gray-900 font-medium rounded-lg transition-colors duration-300"
              >
                Send Message
              </button>
              
              {status && (
                <div className={`mt-4 p-4 rounded-lg text-center ${
                  status === 'Sending...' ? 'bg-blue-900/50' : 
                  status.includes('Thank you') ? 'bg-green-900/50' : 'bg-red-900/50'
                }`}>
                  {status}
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
      
    </div>
  );
};

export default Contact;
