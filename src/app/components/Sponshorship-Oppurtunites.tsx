"use client";

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { 
  Trophy, 
  Target, 
  Users, 
  ArrowRight, 
  Award, 
  Calendar, 
  Globe, 
  TrendingUp, 
  Zap, 
  Shield, 
  CheckCircle, 
  PhoneCall,
  Star
} from 'lucide-react';
import { 
  Card, 
  CardContent, 
  CardDescription, 
  CardFooter, 
  CardHeader, 
  CardTitle 
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';


const SponsorshipOpportunities: React.FC = () => {
  const [isHovering, setIsHovering] = useState(false);
  const [count, setCount] = useState(0);
  
  // Animated counter effect for the fans count
  useEffect(() => {
    const interval = setInterval(() => {
      if (count < 100) {
        setCount(prev => prev + 1);
      } else {
        clearInterval(interval);
      }
    }, 30);
    
    return () => clearInterval(interval);
  }, [count]);

  // Animation variants
  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: { 
        delay: i * 0.1,
        duration: 0.6,
        ease: "easeOut"
      }
    })
  };

  const slideIn = {
    hidden: { opacity: 0, x: -30 },
    visible: (i: number) => ({
      opacity: 1,
      x: 0,
      transition: { 
        delay: i * 0.1,
        duration: 0.5,
        ease: "easeOut"
      }
    })
  };

  const packages = [
    {
      title: "Football Match Sponsorship",
      description: "Gain visibility at top-tier football matches with stadium ads, LED boards, and in-game promotions.",
      detail: "Reach millions of passionate fans with bulk orders starting at $100,000.",
      icon: <Trophy className="h-6 w-6 text-yellow-400" />,
      tag: "Global Exposure",
      highlight: false,
      features: [
        "Stadium ads & LED boards",
        "In-game promotions",
        "Broadcasting mentions"
      ]
    },
    {
      title: "Basketball Game Branding",
      description: "Elevate your brand with courtside banners, halftime mentions, and fan engagement activities.",
      detail: "Bulk sponsorship packages start at $100,000, ensuring maximum impact.",
      icon: <Target className="h-6 w-6 text-amber-500" />,
      tag: "High Energy",
      highlight: true,
      features: [
        "Courtside banners",
        "Halftime mentions",
        "Fan engagement activities"
      ]
    },
    {
      title: "American Football Halftime Shows",
      description: "Capture the spotlight with halftime show sponsorships, featuring your brand on the big screen.",
      detail: "Bulk deals from $100,000 for massive reach across national broadcasts.",
      icon: <Users className="h-6 w-6 text-yellow-400" />,
      tag: "National Stage",
      highlight: false,
      features: [
        "Halftime show branding",
        "Big screen visibility",
        "National broadcast reach"
      ]
    }
  ];

  const benefits = [
    { text: "Reach millions of viewers across the U.S. and globally", icon: <Globe className="mr-2 h-5 w-5 text-yellow-400" /> },
    { text: "Exclusive bulk packages tailored for high-impact campaigns", icon: <Zap className="mr-2 h-5 w-5 text-yellow-400" /> },
    { text: "Partner with top-tier sporting events for unmatched prestige", icon: <Award className="mr-2 h-5 w-5 text-yellow-400" /> },
    { text: "Customized advertising solutions to meet your brand's goals", icon: <Target className="mr-2 h-5 w-5 text-yellow-400" /> },
    { text: "Comprehensive analytics and ROI reporting", icon: <TrendingUp className="mr-2 h-5 w-5 text-yellow-400" /> }
  ];

  const testimonials = [
    {
      text: "CNBC Finance Office Ltd helped us reach over 5 million potential customers with their targeted approach.",
      author: "Marketing Director, Global Beverage Brand",
      stars: 5
    },
    {
      text: "The ROI from our halftime show sponsorship exceeded our expectations by 130%.",
      author: "CMO, Tech Industry Leader",
      stars: 5
    }
  ];

  return (
    <div className="min-h-screen bg-[url('/22.jpg')] bg-cover bg-fixed bg-gray-950 text-white">
        {/* Introduction Section */}
        <motion.section 
      className="relative h-screen flex items-center justify-center overflow-hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
    >
      {/* Background gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/80 z-10"></div>
      
      {/* Dynamic spotlight effect */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-r from-yellow-500/20 to-amber-600/20 rounded-full blur-3xl"
        animate={{
          scale: isHovering ? 1.1 : 1,
          opacity: isHovering ? 0.7 : 0.4,
        }}
        transition={{ duration: 0.8 }}
      ></motion.div>
      
      <div className="container mx-auto px-6 z-20">
        <div className="max-w-4xl mx-auto text-center">
          <motion.h1 
            className="text-5xl md:text-7xl font-bold mb-6 tracking-tight"
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <span className="inline-block">
              <span className="relative">
                Amplify 
                <motion.span 
                  className="absolute -bottom-2 left-0 w-full h-1 bg-gradient-to-r from-yellow-400 to-amber-500"
                  initial={{ width: 0 }}
                  animate={{ width: '100%' }}
                  transition={{ duration: 0.8, delay: 1.2 }}
                ></motion.span>
              </span>
            </span>
            {' '}
            <span className="inline-block">
              <span className="relative">
                Your 
                <motion.span 
                  className="absolute -bottom-2 left-0 w-full h-1 bg-gradient-to-r from-yellow-400 to-amber-500"
                  initial={{ width: 0 }}
                  animate={{ width: '100%' }}
                  transition={{ duration: 0.8, delay: 1.4 }}
                ></motion.span>
              </span>
            </span>
            {' '}
            <span className="inline-block">
              <span className="relative text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-amber-500">
                Brand
                <motion.span 
                  className="absolute -bottom-2 left-0 w-full h-1 bg-gradient-to-r from-yellow-400 to-amber-500"
                  initial={{ width: 0 }}
                  animate={{ width: '100%' }}
                  transition={{ duration: 0.8, delay: 1.6 }}
                ></motion.span>
              </span>
            </span>
          </motion.h1>
          
          <motion.h2
            className="text-4xl md:text-6xl font-bold mb-8 text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-amber-500"
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            with MJ PROMOTIONS
          </motion.h2>
          
          <motion.p 
            className="text-gray-100 text-lg md:text-xl mb-12 leading-relaxed"
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            Partner with us to showcase your brand to millions of fans through
            premium sports events and halftime shows across the nation.
          </motion.p>
          
          <motion.div
            className="flex flex-col md:flex-row gap-4 justify-center items-center"
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.8 }}
          >
            <motion.div 
              className="bg-white/10 backdrop-blur-md p-4 rounded-lg flex flex-col items-center w-full md:w-auto"
              whileHover={{ scale: 1.05, backgroundColor: 'rgba(255, 255, 255, 0.15)' }}
              transition={{ duration: 0.3 }}
            >
              <span className="text-4xl font-bold text-yellow-400">{count}M+</span>
              <span className="text-gray-200">Fans Reached</span>
            </motion.div>
            
            
            
            <motion.div 
              className="bg-white/10 backdrop-blur-md p-4 rounded-lg flex flex-col items-center w-full md:w-auto"
              whileHover={{ scale: 1.05, backgroundColor: 'rgba(255, 255, 255, 0.15)' }}
              transition={{ duration: 0.3 }}
            >
              <span className="text-4xl font-bold text-yellow-400">100K+</span>
              <span className="text-gray-200">Starting Investment</span>
            </motion.div>
          </motion.div>
          
          <motion.div 
            className="mt-12"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.2 }}
          >
            <span className="inline-block animate-bounce">
              <svg className="w-6 h-6 text-yellow-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
              </svg>
            </span>
          </motion.div>
        </div>
      </div>
    </motion.section>
      {/* Hero Section with Parallax Effect */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-gray-950 z-10"></div>
        <div className="container mx-auto px-4 py-24 md:py-32 relative z-20">
          <motion.div 
            className="text-center max-w-4xl mx-auto"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            custom={0}
            variants={fadeIn}
          >
            <Badge variant="outline" className="mb-4 px-3 py-1 border-yellow-400 text-yellow-400 font-medium">
              Premium Opportunities
            </Badge>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-yellow-400 to-amber-500">
              SPORTS ADVERTISING 
              </span>
            </h1>
            <p className="text-gray-300 max-w-3xl mx-auto text-lg md:text-xl mb-8">
              CNBC Finance Office Ltd, America's Advertising Agency, offers exclusive sponsorship 
              opportunities for major sporting events.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4 mt-8">
              <Link href="https://www.skysports.com"
              target="_blank"
               rel="noopener noreferrer" >
              <Button 
                className="bg-gradient-to-r from-yellow-600 to-amber-600 hover:from-yellow-500 hover:to-amber-500 px-8 py-6 text-lg font-medium rounded-full shadow-lg hover:shadow-xl transition-all duration-300"
                size="lg"
              >
                WORK IN THE MEDIA
              </Button>
              </Link>
              <Link href="https://www.espn.com/" >
              <Button 
                variant="outline" 
                className="border-yellow-600/50 text-yellow-400 hover:bg-yellow-600/10 px-8 py-6 text-lg font-medium rounded-full shadow-lg hover:shadow-xl transition-all duration-300"
                size="lg"
              >
                OUR CLIENTS
              </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </div>

      <div className="container mx-auto px-4 max-w-6xl py-12">

        {/* Feature Images Section */}
        <motion.section
          className="mb-20 grid grid-cols-1 md:grid-cols-2 gap-8"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          custom={2}
          variants={fadeIn}
        >
          <motion.div 
            className="relative overflow-hidden rounded-2xl shadow-2xl h-64 md:h-96 lg:h-[450px] group"
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.3 }}
          >
            <Image 
              src="/111.avif"
              alt="Stadium sponsorship display" 
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex flex-col justify-end p-8">
              <h3 className="text-xl md:text-2xl font-bold text-white mb-2 flex items-center">
                <Calendar className="mr-2 h-6 w-6 text-yellow-400" />
                Game Day Experience
              </h3>
              <p className="text-gray-200 text-lg">Our sponsorships create unforgettable brand moments during live events</p>
            </div>
          </motion.div>
          
          <motion.div 
            className="relative overflow-hidden rounded-2xl shadow-2xl h-64 md:h-96 lg:h-[450px] group"
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.3 }}
          >
            <Image 
              src="/12.jpg"
              alt="Brand activation at sports event" 
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex flex-col justify-end p-8">
              <h3 className="text-xl md:text-2xl font-bold text-white mb-2 flex items-center">
                <Shield className="mr-2 h-6 w-6 text-yellow-400" />
                Premium Brand Association
              </h3>
              <p className="text-gray-200 text-lg">Align your brand with prestigious sporting events for maximum impact</p>
            </div>
          </motion.div>
        </motion.section>

        {/* Sponsorship Packages Section */}
        <motion.section
          className="mb-24"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          custom={3}
          variants={fadeIn}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 relative inline-block mx-auto w-full">
            <span className="relative inline-block">
              Our Sponsorship Packages
              <span className="absolute -bottom-3 left-1/4 right-1/4 h-1 bg-gradient-to-r from-yellow-400 to-amber-500 rounded-full"></span>
            </span>
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {packages.map((pkg, index) => (
              <motion.div
                key={index}
                whileHover={{ y: -8, transition: { duration: 0.3 } }}
                custom={index + 3}
                variants={fadeIn}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="h-full"
              >
                <Card className={`h-full overflow-hidden border-0 ${pkg.highlight 
                  ? 'bg-gradient-to-br from-amber-900/80 to-yellow-900/80 shadow-lg shadow-amber-900/30' 
                  : 'bg-gray-800/90'} hover:shadow-2xl hover:shadow-yellow-900/20 transition-all duration-300`}>
                  <CardHeader className="pb-2">
                    <div className="flex justify-between items-center mb-2">
                      <div className={`p-2 rounded-full ${pkg.highlight ? 'bg-amber-700/30' : 'bg-gray-700/30'}`}>
                        {pkg.icon}
                      </div>
                      <Badge className="bg-yellow-500/20 text-yellow-300 hover:bg-yellow-500/30">
                        {pkg.tag}
                      </Badge>
                    </div>
                    <CardTitle className="text-xl font-bold text-white">
                      {pkg.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="pb-4">
                    <p className="text-gray-300 mb-4">
                      {pkg.description}
                    </p>
                    <div className="space-y-2 mb-4">
                      {pkg.features.map((feature, idx) => (
                        <div key={idx} className="flex items-center text-sm text-gray-300">
                          <CheckCircle className="h-4 w-4 text-yellow-400 mr-2" />
                          <span>{feature}</span>
                        </div>
                      ))}
                    </div>
                    <p className="text-sm text-yellow-300 font-medium">
                      {pkg.detail}
                    </p>
                  </CardContent>
                  <CardFooter>
                    <Button 
                      variant="ghost" 
                      className={`w-full group ${pkg.highlight 
                        ? 'border border-amber-600/40 hover:bg-amber-600/30' 
                        : 'border border-gray-700 hover:bg-yellow-900/20'} hover:text-white transition-all duration-300`}
                    >
                      Learn More
                      <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </Button>
                  </CardFooter>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Testimonials Section */}
        <motion.section
          className="mb-20"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          custom={5}
          variants={fadeIn}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 relative inline-block mx-auto w-full">
            <span className="relative inline-block">
              Client Success Stories
              <span className="absolute -bottom-3 left-1/4 right-1/4 h-1 bg-gradient-to-r from-yellow-400 to-amber-500 rounded-full"></span>
            </span>
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div 
                key={index}
                variants={slideIn}
                custom={index + 5}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                whileHover={{ scale: 1.02, transition: { duration: 0.3 } }}
              >
                <Card className="bg-gray-800/50 border-0 hover:bg-gray-800/80 transition-colors duration-300 shadow-lg">
                  <CardContent className="pt-6">
                    <div className="flex mb-4">
                      {[...Array(testimonial.stars)].map((_, i) => (
                        <Star key={i} className="h-5 w-5 text-yellow-400 fill-yellow-400" />
                      ))}
                    </div>
                    <p className="text-gray-300 italic mb-4 text-lg">&quot; {testimonial.text}&quot; </p>
                    <p className="text-yellow-400 font-medium">{testimonial.author}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Why Sponsor with MJP Section */}
        <motion.section
          className="mb-20"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          custom={6}
          variants={fadeIn}
        >
          <Card className="bg-gradient-to-br from-gray-800/90 to-gray-900/90 border-0 shadow-xl hover:shadow-2xl hover:shadow-yellow-900/20 transition-all duration-300 overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-yellow-400 to-amber-500"></div>
            <CardHeader>
              <CardTitle className="text-2xl md:text-3xl font-semibold text-center text-yellow-400">Why Sponsor with MJ PROMOTIONS?</CardTitle>
              <CardDescription className="text-gray-400 text-center text-lg">
                The leading sports advertising partnership in the industry
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {benefits.map((benefit, index) => (
                  <motion.div
                    key={index}
                    className="flex items-center p-3 rounded-lg bg-gray-800/50 hover:bg-gray-700/50 transition-colors duration-200"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 + index * 0.1 }}
                  >
                    {benefit.icon}
                    <span className="text-lg text-gray-300">{benefit.text}</span>
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.section>

        {/* Stats Section */}
        <motion.section
          className="mb-20 grid grid-cols-1 md:grid-cols-3 gap-8"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          custom={7}
          variants={fadeIn}
        >
          <div className="bg-gray-800/50 rounded-xl p-6 text-center hover:bg-gray-800/80 transition-colors duration-300">
            <h3 className="text-4xl md:text-5xl font-bold text-yellow-400 mb-2">120M+</h3>
            <p className="text-gray-300">Viewers Reached Annually</p>
          </div>
          <div className="bg-gray-800/50 rounded-xl p-6 text-center hover:bg-gray-800/80 transition-colors duration-300">
            <h3 className="text-4xl md:text-5xl font-bold text-yellow-400 mb-2">250+</h3>
            <p className="text-gray-300">Major Event Partnerships</p>
          </div>
          <div className="bg-gray-800/50 rounded-xl p-6 text-center hover:bg-gray-800/80 transition-colors duration-300">
            <h3 className="text-4xl md:text-5xl font-bold text-yellow-400 mb-2">95%</h3>
            <p className="text-gray-300">Client Satisfaction Rate</p>
          </div>
        </motion.section>

        {/* Call to Action Section */}
        <motion.section
          className="text-center"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          custom={8}
          variants={fadeIn}
        >
          <div className="bg-gradient-to-r from-amber-900/30 to-yellow-900/30 p-8 md:p-12 rounded-2xl shadow-xl relative overflow-hidden">
            <div className="absolute inset-0 bg-[url('/sp.jpg')] opacity-10"></div>
            <div className="relative z-10">
              <h2 className="text-2xl md:text-3xl lg:text-4xl font-semibold mb-4 text-yellow-400">Ready to Make an Impact?</h2>
              <p className="text-gray-300 mb-8 max-w-2xl mx-auto text-lg">
                Take your brand to the next level with MJ PROMOTIONS sports sponsorship opportunities. 
                Let's create a campaign that resonates with millions.
              </p>
              <div className="flex flex-col sm:flex-row justify-center gap-4 items-center">
                <Link href="/contact" passHref>
                  <Button 
                    className="bg-gradient-to-r from-yellow-600 to-amber-600 hover:from-yellow-500 hover:to-amber-500 px-8 py-6 text-lg font-medium rounded-full shadow-lg hover:shadow-xl transition-all duration-300 flex items-center"
                  >
                    <PhoneCall className="mr-2 h-5 w-5" />
                    Contact Us Today
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
                <Link href="/" passHref>
                  <Button 
                    variant="outline"
                    className="border-yellow-600/50 text-yellow-400 hover:bg-yellow-600/10 px-8 py-6 text-lg font-medium rounded-full shadow-lg hover:shadow-xl transition-all duration-300"
                  >
                    Download Catalog
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </motion.section>
      </div>

      {/* Footer with Gradient Border */}
      <div className="h-2 bg-gradient-to-r from-yellow-400 to-amber-600 mt-16"></div>
    </div>
  );
};

export default SponsorshipOpportunities;
