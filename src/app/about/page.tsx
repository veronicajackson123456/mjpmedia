"use client";

import React from "react";

const AboutPage = () => {
  return (
    <section className="min-h-screen bg-[#0f0f0f] text-white px-6 py-20">
      <div className="max-w-5xl mx-auto text-center">
        <h1 className="text-5xl font-extrabold mb-6 text-white">About CNBC Finance Office Ltd</h1>
        <p className="text-lg md:text-xl text-gray-300 mb-10">
          At CNBC Finance Office Ltd, we specialize in delivering high-end promotional solutions that make your brand unforgettable. With a curated selection of premium products and an unwavering commitment to quality, our mission is to elevate your brand presence with elegance and impact.
        </p>
      </div>
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 mt-10">
        <div className="bg-[#1a1a1a] p-8 rounded-2xl shadow-xl">
          <h2 className="text-2xl font-semibold mb-4 text-white">Who We Are</h2>
          <p className="text-gray-300 leading-relaxed">
            CNBC Finance Office Ltd was founded on the belief that first impressions matter. We serve businesses of all sizes—from startups to global enterprises—offering luxury promotional items that stand out. Our team is dedicated to understanding your brand and delivering products that reflect its value.
          </p>
        </div>
        <div className="bg-[#1a1a1a] p-8 rounded-2xl shadow-xl">
          <h2 className="text-2xl font-semibold mb-4 text-white">Our Philosophy</h2>
          <p className="text-gray-300 leading-relaxed">
            We don&apos;t just provide items; we deliver experiences. Every product is selected with care to embody elegance, quality, and lasting impressions. We believe in thoughtful customization that helps your brand remain top-of-mind long after an event or interaction.
          </p>
        </div>
        <div className="bg-[#1a1a1a] p-8 rounded-2xl shadow-xl">
          <h2 className="text-2xl font-semibold mb-4 text-white">Why Choose Us?</h2>
          <ul className="list-disc list-inside text-gray-300 space-y-2">
            <li>Handpicked luxury promotional items</li>
            <li>Tailored branding and customization</li>
            <li>Exceptional customer service</li>
            <li>Fast and reliable delivery</li>
          </ul>
        </div>
        <div className="bg-[#1a1a1a] p-8 rounded-2xl shadow-xl">
          <h2 className="text-2xl font-semibold mb-4 text-white">Our Vision</h2>
          <p className="text-gray-300 leading-relaxed">
            To be the leading provider of premium promotional products, empowering brands to leave a lasting impression across every touchpoint. We&apos;re here to make your brand shine.
          </p>
        </div>
      </div>
    </section>
  );
};

export default AboutPage;
