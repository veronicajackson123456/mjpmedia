"use client";

import React, { useEffect, useState } from "react";

const Hero = () => {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  return (
    <section className="relative w-full min-h-[80vh] flex items-center justify-center overflow-hidden bg-gradient-to-br from-gray-900 via-black to-gray-800">
      {/* Animated background particles using pure CSS */}
      <div className="absolute inset-0 z-0">
        {Array.from({ length: 15 }).map((_, index) => (
          <div
            key={index}
            className="absolute rounded-full bg-white opacity-70 animate-float"
            style={{
              width: `${Math.random() * 12 + 4}px`,
              height: `${Math.random() * 12 + 4}px`,
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              opacity: Math.random() * 0.5 + 0.1,
              animationDuration: `${Math.random() * 20 + 10}s`,
              animationDelay: `${Math.random() * 5}s`,
            }}
          />
        ))}
      </div>

      {/* Light glow effect */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[40rem] h-[40rem] rounded-full bg-blue-500/10 blur-3xl pointer-events-none"></div>
      <div className="absolute top-1/4 left-3/4 w-[20rem] h-[20rem] rounded-full bg-purple-500/10 blur-3xl pointer-events-none"></div>

      {/* Content */}
      <div
        className={`relative z-10 text-center px-6 max-w-3xl transition-all duration-1000 ease-out ${
          isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
      >
        <h1 
          className={`text-xl md:text-4xl font-extrabold tracking-tight text-yellow-500 drop-shadow-lg transition-all duration-1000 delay-300 ease-out ${
            isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
         America’s #1 Sports Advertising & Promotions Agency
        </h1>
        
        <p
          className={`mt-6 text-lg md:text-xl text-gray-300 font-light leading-relaxed transition-all duration-1000 delay-500 ease-out ${
            isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
         We connect brands with millions through high-impact sponsorships — from football halftime shows to exclusive corporate giveaways.
        </p>
        
        <div
          className={`mt-8 flex flex-col sm:flex-row justify-center gap-4 transition-all duration-1000 delay-700 ease-out ${
            isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <a
            href="/sports-advertising"
            className="bg-white text-black font-medium px-6 py-3 rounded-2xl shadow-xl hover:bg-gray-200 transition-all duration-300 hover:scale-105"
          >
            Browse Collection
          </a>
          
          <a
            href="/contact"
            className="border border-white px-6 py-3 rounded-2xl text-white hover:bg-white hover:text-black transition-all duration-300 hover:scale-105"
          >
            Contact Us
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;