"use client";

import React from 'react';
import { motion } from "framer-motion";
import { Calendar, Watch, Diamond, Smartphone, Star, Clock, Tag, ChevronRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";

interface Promotion {
  title: string;
  description: string;
  validUntil: string;
  brands?: string[];
  icon: React.ReactNode;
  color: string;
}

const promotions: Promotion[] = [
  {
    title: 'Luxury Watch Discount',
    description: 'Save 20% on select luxury watches or receive a complimentary leather strap ($500 value).',
    validUntil: 'June 30, 2025',
    brands: ['Rolex', 'Omega', 'Tag Heuer'],
    icon: <Watch strokeWidth={1.5} />,
    color: 'from-amber-400 to-amber-600',
  },
  {
    title: 'Diamond Jewelry Reward',
    description: 'Spend $5,000+ on diamond jewelry and enjoy a $1,000 voucher for your next purchase.',
    validUntil: 'July 15, 2025',
    icon: <Diamond strokeWidth={1.5} />,
    color: 'from-purple-400 to-pink-600',
  },
  {
    title: 'Premium Electronics Bonus',
    description: 'Purchase a high-end smartphone or laptop and get a free accessory bundle ($300 value).',
    validUntil: 'August 1, 2025',
    brands: ['Apple', 'Samsung', 'Sony'],
    icon: <Smartphone strokeWidth={1.5} />,
    color: 'from-blue-400 to-blue-600',
  },
];

const FeaturedPromotions: React.FC = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 }
    }
  };

  return (
    <section className="py-24 bg-gradient-to-b from-black to-gray-900 text-white relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden opacity-20 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 rounded-full bg-amber-400/30 blur-3xl"></div>
        <div className="absolute bottom-1/3 right-1/4 w-96 h-96 rounded-full bg-purple-500/20 blur-3xl"></div>
      </div>
      
      <div className="container mx-auto px-4 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center justify-center mb-2 space-x-2">
            <Star className="text-amber-400" size={20} fill="currentColor" />
            <span className="uppercase tracking-wider text-amber-400 text-sm font-medium">Limited Time</span>
            <Star className="text-amber-400" size={20} fill="currentColor" />
          </div>
          {/* Title text now forced white */}
          <h2 className="text-4xl font-bold text-white mb-4">Featured Promotions</h2>
          {/* Supporting text now white */}
          <p className="text-white max-w-2xl mx-auto">
            Exclusive offers available for a limited time. Act now to take advantage of these special promotions.
          </p>
        </motion.div>
        
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {promotions.map((promo, index) => (
            <motion.div 
              key={index} 
              variants={itemVariants}
              whileHover={{ y: -8, transition: { duration: 0.2 } }}
            >
              <Card className="bg-gray-800/70 backdrop-blur border-gray-700 shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group h-full flex flex-col">
                <div className={`h-2 w-full bg-gradient-to-r ${promo.color}`}></div>
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${promo.color} flex items-center justify-center shadow-lg mb-4`}>
                      {promo.icon}
                    </div>
                    <Badge variant="outline" className="border-amber-400/30 text-amber-400 group-hover:bg-amber-400 group-hover:text-black transition-colors">
                      <Clock size={12} className="mr-1" /> Limited Offer
                    </Badge>
                  </div>
                  <CardTitle className="text-xl text-white  font-semibold group-hover:text-amber-400 transition-colors">
                    {promo.title}
                  </CardTitle>
                  <CardDescription className="text-gray-200">
                    {promo.description}
                  </CardDescription>
                </CardHeader>
                <CardContent className="flex-grow">
                  {promo.brands && (
                    <div className="flex flex-wrap gap-2 mb-3">
                      {promo.brands.map((brand, i) => (
                        <Badge key={i} variant="secondary" className="bg-gray-200 hover:bg-gray-600">
                          <Tag size={12} className="mr-1 opacity-70" /> {brand}
                        </Badge>
                      ))}
                    </div>
                  )}
                </CardContent>
                <CardFooter className="border-t border-gray-700/50 pt-4 flex justify-between items-center">
                  <div className="flex items-center text-sm text-gray-400">
                    <Calendar size={14} className="mr-2" />
                    Valid until: {promo.validUntil}
                  </div>
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    className="text-amber-400 hover:text-amber-300 hover:bg-amber-400/10 group-hover:translate-x-1 transition-all"
                  >
                    Details <ChevronRight size={16} className="ml-1" />
                  </Button>
                </CardFooter>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default FeaturedPromotions;
