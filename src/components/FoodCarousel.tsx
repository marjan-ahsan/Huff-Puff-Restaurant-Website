"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, ShoppingCart } from "lucide-react";
import { motion } from "framer-motion";

const foodItems = [
  {
    name: "Pappardelle",
    subtitle: "With Vegetable",
    price: "$35.00",
    image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?q=80&w=600&auto=format&fit=crop",
  },
  {
    name: "Ravioli Stuffed",
    subtitle: "With Pesto Sauce",
    price: "$42.00",
    image: "https://images.unsplash.com/photo-1482049016688-2d3e1b311543?q=80&w=600&auto=format&fit=crop",
  },
  {
    name: "Classic Lasagna",
    subtitle: "With Beef Ragout",
    price: "$38.00",
    image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?q=80&w=600&auto=format&fit=crop",
  },
  {
    name: "Seafood Risotto",
    subtitle: "With Lemon Zest",
    price: "$48.00",
    image: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?q=80&w=600&auto=format&fit=crop",
  },
];

const FoodCarousel = () => {
  const scrollRef = useRef<HTMLDivElement>(null);

  const handleScrollLeft = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: -300, behavior: "smooth" });
    }
  };

  const handleScrollRight = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: 300, behavior: "smooth" });
    }
  };

  return (
    <div className="relative py-12 md:py-20 px-4 md:px-6 max-w-7xl mx-auto">
      <div className="flex justify-between items-end mb-6 md:mb-10">
        <div>
          <h2 className="text-2xl md:text-4xl lg:text-5xl font-serif text-white">Popular <span className="text-primary italic">Dishes</span></h2>
          <p className="text-gray-500 mt-1 md:mt-2 text-xs md:text-base">Explore our most-loved signature recipes.</p>
        </div>
        <div className="flex gap-2 md:gap-4">
          <button 
            type="button"
            onClick={handleScrollLeft}
            className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-white/5 backdrop-blur-xl border border-white/10 flex items-center justify-center text-white hover:bg-primary hover:border-primary transition-all duration-300 cursor-pointer active:scale-95"
            aria-label="Scroll left"
          >
            <ChevronLeft size={20} />
          </button>
          <button 
            type="button"
            onClick={handleScrollRight}
            className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-primary border border-primary flex items-center justify-center text-white hover:bg-primary/80 transition-all duration-300 cursor-pointer active:scale-95"
            aria-label="Scroll right"
          >
            <ChevronRight size={20} />
          </button>
        </div>
      </div>

      <div 
        ref={scrollRef}
        className="flex gap-4 md:gap-6 overflow-x-auto pb-6 md:pb-10 snap-x snap-mandatory no-scrollbar"
        style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
      >
        {foodItems.map((item, index) => (
          <motion.div
            key={item.name}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.15 }}
            whileHover={{ y: -8 }}
            className="snap-start flex-shrink-0 w-[220px] md:w-[280px] lg:w-[300px] p-4 md:p-5 bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl shadow-2xl group cursor-pointer"
          >
            {/* Food Image */}
            <div className="relative w-full aspect-square rounded-full overflow-hidden mb-4 md:mb-5 shadow-xl bg-gray-800 border-2 border-white/5 group-hover:shadow-[0_15px_30px_rgba(255,45,45,0.15)] transition-shadow duration-500">
              <Image 
                src={item.image} 
                alt={item.name} 
                fill 
                sizes="(max-width: 768px) 200px, 280px"
                className="object-cover group-hover:scale-110 transition-transform duration-700"
              />
            </div>
            
            {/* Info */}
            <div className="space-y-2 md:space-y-3">
              <div>
                <h3 className="text-sm md:text-lg font-serif font-bold text-white group-hover:text-primary transition-colors">{item.name}</h3>
                <p className="text-[11px] md:text-sm text-gray-500 mt-0.5">{item.subtitle}</p>
              </div>
              
              <div className="flex justify-between items-center pt-1">
                <span className="text-lg md:text-xl font-bold text-white">{item.price}</span>
                <button 
                  type="button"
                  className="bg-primary text-white p-2 md:p-2.5 rounded-lg hover:scale-110 active:scale-95 transition-all shadow-[0_4px_12px_rgba(255,45,45,0.3)] cursor-pointer"
                >
                  <ShoppingCart size={16} />
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default FoodCarousel;
