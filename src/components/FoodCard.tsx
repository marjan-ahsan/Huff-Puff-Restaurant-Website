"use client";

import React from "react";
import Image from "next/image";
import { ShoppingCart } from "lucide-react";
import { motion } from "framer-motion";

interface FoodCardProps {
  image: string;
  name: string;
  subtitle: string;
  price: string;
  delay?: number;
}

const FoodCard: React.FC<FoodCardProps> = ({ image, name, subtitle, price, delay = 0 }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay }}
      whileHover={{ y: -8 }}
      className="flex-shrink-0 w-full p-3 md:p-6 glass-card relative group"
    >
      <div className="relative w-full aspect-square rounded-full overflow-hidden mb-3 md:mb-6 shadow-2xl group-hover:shadow-[0_20px_40px_rgba(255,45,45,0.15)] transition-shadow duration-500 bg-gray-900 border-2 md:border-4 border-white/5">
        <Image 
          src={image} 
          alt={name} 
          fill 
          className="object-cover group-hover:scale-110 transition-transform duration-700"
        />
      </div>
      
      <div className="space-y-2 md:space-y-4">
        <div>
          <h3 className="text-sm md:text-xl font-serif font-bold text-white group-hover:text-primary transition-colors truncate">{name}</h3>
          <p className="text-[10px] md:text-sm text-gray-500 mt-0.5 md:mt-1 truncate">{subtitle}</p>
        </div>
        
        <div className="flex justify-between items-center pt-1 md:pt-2">
          <span className="text-base md:text-2xl font-bold text-white tracking-tight">{price}</span>
          <button className="bg-primary text-white p-2 md:p-3 rounded-lg md:rounded-xl hover:scale-110 active:scale-95 transition-all shadow-[0_5px_15px_rgba(255,45,45,0.3)] cursor-pointer">
            <ShoppingCart size={14} className="md:w-5 md:h-5" />
          </button>
        </div>
      </div>

      {/* Subtle glow on card */}
      <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-2xl pointer-events-none" />
    </motion.div>
  );
};

export default FoodCard;
