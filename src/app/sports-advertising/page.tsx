'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import Image from 'next/image';
import Head from 'next/head';
import { useInView } from 'react-intersection-observer';
import Link from 'next/link';

// Background animation components
interface FloatingBallProps {
  size: string | number;
  delay: number;
  duration: number;
  xRange: string[] | number[];
  yRange: string[] | number[];
  className: string;
}

const FloatingBall = ({ size, delay, duration, xRange, yRange, className }: FloatingBallProps) => {
  return (
    <motion.div
      className={`absolute rounded-full opacity-10 ${className}`}
      style={{ width: size, height: size }}
      animate={{
        x: xRange,
        y: yRange,
      }}
      transition={{
        x: {
          repeat: Infinity,
          repeatType: "reverse",
          duration,
          delay,
        },
        y: {
          repeat: Infinity,
          repeatType: "reverse",
          duration: duration * 1.3,
          delay: delay * 0.7,
        }
      }}
    />
  );
};

// Testimonial data
const testimonials = [
  {
    quote: "Partnering with this team doubled our brand recognition among sports fans within just one season.",
    author: "Sarah Johnson",
    company: "NexGen Athletics"
  },
  {
    quote: "The ROI on our championship series sponsorship exceeded projections by 40%. Absolutely game-changing.",
    author: "Michael Torres",
    company: "Velocity Brands"
  },
  {
    quote: "They delivered seamless integration across digital and physical touchpoints, creating a truly memorable fan experience.",
    author: "David Chen",
    company: "Summit Enterprises"
  }
];

const tiers = [
  {
    title: 'Starter Spotlights',
    price: 'from $50,000',
    description: 'Perfect for brands looking to establish their first sports presence.',
    features: [
      'Digital banners across team platforms',
      'Halftime sponsored features',
      'Branded crowd gear (t-shirts, towels)',
      'Post-game visibility opportunities'
    ],
    icon: '🏆'
  },
  {
    title: 'Power Plays',
    price: 'up to $1,000,000',
    description: 'Elevated regional presence with comprehensive touchpoints.',
    features: [
      'Regional team partnerships',
      'Social media campaign integration',
      'In-stadium presence & experiential zones',
      'Fan engagement activations',
      'Player meet & greet opportunities'
    ],
    icon: '🚀'
  },
  {
    title: 'Elite Contracts',
    price: '$10M+',
    description: 'Maximum impact with global reach and full category exclusivity.',
    features: [
      'Full campaign ownership (TV, web, events)',
      'Top athlete endorsements & appearances',
      'Global reach & media prestige',
      'VIP hospitality access',
      'Custom content creation rights',
      'First right of refusal for premier events'
    ],
    highlight: true,
    icon: '⭐'
  },
];

const sportImages = [
  {
    src: '/sports1.jpg',
    alt: 'Stadium filled with cheering fans during championship game',
    caption: 'Championship Moments'
  },
  {
    src: '/sports2.jpg',
    alt: 'Brand activation zone with interactive fan experiences',
    caption: 'Fan Engagement'
  },
  {
    src: '/sports3.jpg',
    alt: 'Athletes celebrating with branded gear visible',
    caption: 'Visibility That Matters'
  },
  {
    src: '/22.jpg',
    alt: 'Digital scoreboard with sponsor integration during key play',
    caption: 'Prime Positioning'
  }
];

export default function SportsAdvertisingPage() {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const { ref: statsRef, inView: statsInView } = useInView({ triggerOnce: true, threshold: 0.1 });
  
  // Rotate testimonials
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 8000);
    
    return () => clearInterval(interval);
  }, []);

  // SEO metadata
  const pageTitle = "Elite Sports Advertising & Sponsorship Opportunities";
  const pageDescription = "Transform your brand with premium sports sponsorship packages. From digital presence to global campaigns, elevate your reach with targeted sports advertising solutions.";

  return (
    <>
      <Head>
        <title>{pageTitle}</title>
        <meta name="description" content={pageDescription} />
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={pageDescription} />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={pageTitle} />
        <meta name="twitter:description" content={pageDescription} />
      </Head>

      <section className="relative bg-gradient-to-br from-black via-gray-900 to-black text-white py-20 px-4 md:px-10 overflow-hidden">
        {/* Animated background elements */}
        <div className="absolute inset-0 overflow-hidden">
          <FloatingBall size="15vw" delay={0} duration={15} xRange={["0%", "20%"]} yRange={["10%", "30%"]} className="bg-amber-500" />
          <FloatingBall size="10vw" delay={2} duration={20} xRange={["70%", "90%"]} yRange={["60%", "80%"]} className="bg-blue-600" />
          <FloatingBall size="8vw" delay={5} duration={18} xRange={["40%", "60%"]} yRange={["20%", "40%"]} className="bg-purple-700" />
        </div>

        <div className="max-w-6xl mx-auto relative z-10">
          {/* Hero Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="inline-block mb-4 p-2 bg-gradient-to-r from-amber-500 to-amber-300 rounded-full"
            >
              <span className="text-2xl">🏟️</span>
            </motion.div>
            
            <motion.h1 
              className="text-4xl md:text-6xl font-bold mb-6 leading-tight bg-clip-text text-transparent bg-gradient-to-r from-white via-amber-100 to-amber-300"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              Built for Brands That <span className="text-amber-400">Play to Win</span>
            </motion.h1>
            
            <motion.p 
              className="text-lg md:text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              We don't chase trends — we set the standard. This isn't just advertising.
              This is sports domination — with your brand leading the charge.
            </motion.p>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.6 }}
              className="mt-8 flex flex-col sm:flex-row justify-center gap-4"
            >
              <Link href="https://www.skysports.com"
              target="_blank"
               rel="noopener noreferrer" >
              <Button variant="default" className="bg-amber-500 hover:bg-amber-400 text-black px-8 py-6 text-lg font-medium rounded-full group transition-all duration-300 hover:shadow-lg hover:shadow-amber-500/30">
                <span className="group-hover:mr-2 transition-all">WORK IN THE MEDIA (ITM)</span>
                <span className="opacity-0 group-hover:opacity-100 transition-all">→</span>
              </Button> 
              </Link>

            <Link href="https://www.espn.com"
                target="_blank"
                rel="noopener noreferrer"> 
              <Button variant="outline" className="border-amber-500 text-amber-400 hover:bg-amber-500/10 px-8 py-6 text-lg font-medium rounded-full transition-all duration-300 hover:shadow-lg hover:shadow-amber-500/20">
              OUR CLIENTS 
              </Button> 
              </Link>
            </motion.div>
          </motion.div>

          {/* Stats Section */}
          <motion.div 
            ref={statsRef}
            className="grid grid-cols-2 md:grid-cols-4 gap-6 my-20"
          >
            {[
              { value: '150M+', label: 'Fans Reached' },
              { value: '200%', label: 'Average ROI' },
              { value: '15+', label: 'Sports Leagues' },
              { value: '24/7', label: 'Brand Visibility' }
            ].map((stat, idx) => (
              <motion.div
                key={idx}
                className="bg-black/40 backdrop-blur-sm border border-gray-800 p-4 md:p-6 rounded-xl text-center hover:border-amber-500/50 transition-all duration-300"
                initial={{ opacity: 0, y: 20 }}
                animate={statsInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.2 * idx }}
              >
                <motion.div 
                  className="text-2xl md:text-4xl font-bold text-amber-400 mb-1"
                  initial={{ opacity: 0 }}
                  animate={statsInView ? { opacity: 1 } : {}}
                  transition={{ duration: 0.8, delay: 0.5 + 0.1 * idx }}
                >
                  {stat.value}
                </motion.div>
                <p className="text-sm md:text-base text-gray-400">{stat.label}</p>
              </motion.div>
            ))}
          </motion.div>

          {/* Main Content */}
          <div className="grid gap-12 md:grid-cols-2 items-start">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-2xl md:text-3xl font-bold text-amber-400 mb-6 flex items-center">
                <span className="bg-amber-500/20 p-2 rounded-lg mr-3">🎯</span>
                What You Get
              </h2>
              
              <ul className="space-y-6 text-gray-200">
                {[
                  { title: 'Prime-Time Presence', desc: 'Be seen during game-winning moments that fans never forget.' },
                  { title: 'Massive Audience Scale', desc: 'Reach millions across demographics with targeted precision.' },
                  { title: 'No Red Tape', desc: 'Our streamlined process eliminates inventory or delivery headaches.' },
                  { title: 'Tailored Campaigns', desc: 'Custom strategies built to own the moment and capture attention.' }
                ].map((item, idx) => (
                  <motion.li 
                    key={idx}
                    className="flex items-start group"
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: 0.2 * idx }}
                  >
                    <span className="bg-gradient-to-br from-amber-400 to-amber-600 p-2 rounded-lg mr-3 flex-shrink-0 group-hover:scale-110 transition-transform duration-300">✓</span>
                    <div>
                      <h3 className="font-semibold text-lg text-white">{item.title}</h3>
                      <p className="text-gray-400">{item.desc}</p>
                    </div>
                  </motion.li>
                ))}
              </ul>
              
              {/* Testimonial slider */}
              <motion.div 
                className="mt-12 bg-gradient-to-br from-gray-900 to-black border border-gray-800 p-6 rounded-xl relative overflow-hidden"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.4 }}
              >
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-amber-500 to-transparent"></div>
                <div className="text-2xl mb-3">💬</div>
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentTestimonial}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.5 }}
                  >
                    <p className="text-gray-200 italic mb-4">"{testimonials[currentTestimonial].quote}"</p>
                    <div>
                      <p className="font-medium text-amber-400">{testimonials[currentTestimonial].author}</p>
                      <p className="text-sm text-gray-500">{testimonials[currentTestimonial].company}</p>
                    </div>
                  </motion.div>
                </AnimatePresence>
                <div className="flex justify-center mt-4 space-x-2">
                  {testimonials.map((_, idx) => (
                    <button 
                      key={idx}
                      onClick={() => setCurrentTestimonial(idx)}
                      className={`w-2 h-2 rounded-full transition-all duration-300 ${currentTestimonial === idx ? 'bg-amber-500 w-6' : 'bg-gray-700'}`}
                      aria-label={`View testimonial ${idx + 1}`}
                    />
                  ))}
                </div>
              </motion.div>
            </motion.div>

            {/* Pricing Tiers */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-gradient-to-br from-gray-900 to-black border border-gray-800 p-6 rounded-xl"
            >
              <h2 className="text-2xl md:text-3xl font-bold mb-8 flex items-center">
                <span className="bg-amber-500/20 p-2 rounded-lg mr-3">💼</span>
                Sponsorship Tiers
              </h2>
              
              <div className="space-y-6">
                {tiers.map((tier, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.15 * idx }}
                    className={`p-5 rounded-xl ${
                      tier.highlight 
                        ? 'bg-gradient-to-br from-amber-900/80 to-amber-800/60 border-2 border-amber-500/80' 
                        : 'bg-black/40 backdrop-blur-sm border border-gray-800 hover:border-gray-700'
                    } relative group transition-all duration-300 hover:shadow-xl ${tier.highlight ? 'hover:shadow-amber-500/20' : 'hover:shadow-gray-800/50'}`}
                  >
                    {tier.highlight && (
                      <div className="absolute -top-3 -right-2 bg-amber-500 text-black text-xs font-bold px-3 py-1 rounded-full">
                        MOST POPULAR
                      </div>
                    )}
                    
                    <div className="flex items-center mb-3">
                      <span className="text-2xl mr-3">{tier.icon}</span>
                      <h3 className="text-xl font-bold">{tier.title}</h3>
                    </div>
                    
                    <p className={`text-2xl font-bold mb-2 ${tier.highlight ? 'text-amber-400' : 'text-gray-200'}`}>
                      {tier.price}
                    </p>
                    
                    <p className="text-sm text-gray-400 mb-4">{tier.description}</p>
                    
                    <ul className="space-y-2 mb-6">
                      {tier.features.map((feature, i) => (
                        <li key={i} className="flex items-start text-gray-300">
                          <span className={`text-xs mr-2 ${tier.highlight ? 'text-amber-400' : 'text-gray-500'}`}>●</span>
                          <span className="text-sm">{feature}</span>
                        </li>
                      ))}
                    </ul>
                    
                    <Button 
                      variant={tier.highlight ? "default" : "outline"} 
                      className={`w-full ${
                        tier.highlight 
                          ? 'bg-amber-500 hover:bg-amber-400 text-black' 
                          : 'border-gray-700 hover:border-amber-500 text-gray-300'
                      } transition-all duration-300 group-hover:shadow-lg`}
                    >
                      Get Details
                    </Button>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Gallery Section */}
          <motion.div 
            className="my-20"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-2xl md:text-3xl font-bold text-center mb-6 flex items-center justify-center">
              <span className="bg-amber-500/20 p-2 rounded-lg mr-3">📸</span>
              See It. Feel It. Sponsor It.
            </h2>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {sportImages.map((img, index) => (
                <motion.div 
                  key={index}
                  className="group relative h-60 sm:h-72 rounded-xl overflow-hidden cursor-pointer"
                  whileHover={{ y: -5 }}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.1 * index }}
                >
                  <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent opacity-60 z-10 group-hover:opacity-80 transition-opacity duration-300"></div>
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute bottom-0 left-0 p-4 z-20">
                    <h3 className="text-lg font-semibold text-white">{img.caption}</h3>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* CTA Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mt-16 mb-8 bg-gradient-to-br from-gray-900 to-black border border-gray-800 rounded-2xl p-8 md:p-12"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="bg-amber-500/20 p-3 rounded-full inline-block mb-6"
            >
              <span className="text-3xl">🔥</span>
            </motion.div>
            
            <h2 className="text-2xl md:text-4xl font-bold mb-4">Ready to Dominate the Sports Landscape?</h2>
            
            <p className="text-lg text-gray-300 mb-8 max-w-3xl mx-auto">
              Only a few elite sponsorships are available each season. Secure yours before the competition does.
            </p>
            
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              
              
            </div>
          </motion.div>
          
          {/* Footer Section */}
          <div className="border-t border-gray-800 pt-8 text-center text-gray-500 text-sm">
            <p>© {new Date().getFullYear()} Premium Sports Advertising. All rights reserved.</p>
          </div>
        </div>
      </section>
    </>
  );
}
