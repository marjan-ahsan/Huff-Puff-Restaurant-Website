"use client";

import React, { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FoodCard from "@/components/FoodCard";
import { motion, AnimatePresence } from "framer-motion";

const categories = ["All", "Pasta", "Pizza", "Salads", "Drinks"];

const menuItems = [
  { name: "Pappardelle", subtitle: "With Vegetable", price: "$35.00", category: "Pasta", image: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?q=80&w=600&auto=format&fit=crop" },
  { name: "Margherita", subtitle: "Fresh Basil & Moza", price: "$28.00", category: "Pizza", image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?q=80&w=600&auto=format&fit=crop" },
  { name: "Caesar Salad", subtitle: "Crispy Croutons", price: "$22.00", category: "Salads", image: "https://images.unsplash.com/photo-1546793665-c74683f339c1?q=80&w=600&auto=format&fit=crop" },
  { name: "Ravioli Stuffed", subtitle: "With Pesto Sauce", price: "$42.00", category: "Pasta", image: "https://images.unsplash.com/photo-1611270629569-8b357cb88da9?q=80&w=600&auto=format&fit=crop" },
  { name: "Pepperoni", subtitle: "Spicy Salami", price: "$32.00", category: "Pizza", image: "https://images.unsplash.com/photo-1628840042765-356cda07504e?q=80&w=600&auto=format&fit=crop" },
  { name: "Greek Salad", subtitle: "Feta & Olives", price: "$20.00", category: "Salads", image: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?q=80&w=600&auto=format&fit=crop" },
  { name: "Red Wine", subtitle: "Vintage 2018", price: "$55.00", category: "Drinks", image: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?q=80&w=600&auto=format&fit=crop" },
  { name: "Iced Tea", subtitle: "Lemon & Mint", price: "$8.00", category: "Drinks", image: "https://images.unsplash.com/photo-1499638673689-79a0b5115d87?q=80&w=600&auto=format&fit=crop" },
];

const MenuPage = () => {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredItems = activeCategory === "All" 
    ? menuItems 
    : menuItems.filter(item => item.category === activeCategory);

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      
      <main className="pt-32 md:pt-40 pb-16 md:pb-24 px-4 md:px-6 bg-background">
        <div className="container mx-auto">
          {/* Header */}
          <div className="text-center space-y-3 md:space-y-4 mb-10 md:mb-16">
            <motion.span 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-primary font-bold uppercase tracking-[0.2em] md:tracking-[0.3em] text-xs md:text-sm block"
            >
              Our Menu
            </motion.span>
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-5xl lg:text-7xl font-serif text-white"
            >
              Explore Our <span className="text-primary italic">Cuisine</span>
            </motion.h1>
          </div>

          {/* Categories */}
          <div className="flex overflow-x-auto no-scrollbar gap-3 md:gap-4 mb-10 md:mb-16 pb-2 md:justify-center">
            {categories.map((cat, idx) => (
              <motion.button
                key={cat}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: idx * 0.1 }}
                onClick={() => setActiveCategory(cat)}
                className={`px-5 md:px-8 py-2.5 md:py-3 rounded-full font-bold transition-all duration-300 text-sm md:text-base whitespace-nowrap flex-shrink-0 cursor-pointer ${
                  activeCategory === cat 
                    ? "bg-primary text-white shadow-[0_5px_20px_rgba(255,45,45,0.4)]" 
                    : "glass text-gray-400 hover:text-white"
                }`}
              >
                {cat}
              </motion.button>
            ))}
          </div>

          {/* Grid */}
          <motion.div 
            layout
            className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-8"
          >
            <AnimatePresence mode="popLayout">
              {filteredItems.map((item) => (
                <motion.div
                  key={item.name}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4 }}
                >
                  <FoodCard {...item} />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default MenuPage;
