"use client";

import React from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Image from "next/image";
import { motion } from "framer-motion";

const chefs = [
  { name: "Julian Rossi", role: "Head Chef", image: "https://images.unsplash.com/photo-1577219491135-ce391730fb2c?q=80&w=600&auto=format&fit=crop" },
  { name: "Elena Bianco", role: "Sous Chef", image: "https://images.unsplash.com/photo-1595257841889-eca2678454e2?q=80&w=600&auto=format&fit=crop" },
  { name: "Marco Silva", role: "Pastry Chef", image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=600&auto=format&fit=crop" },
  { name: "Sofia Loren", role: "Sommelier", image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=600&auto=format&fit=crop" },
];

const AboutPage = () => {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      
      <main className="bg-background">
        {/* Banner Section */}
        <section className="pt-32 md:pt-40 pb-16 md:pb-24 relative overflow-hidden bg-[#0f0f0f]">
          <div className="container mx-auto px-4 md:px-6 relative z-10 text-center space-y-3 md:space-y-4">
            <motion.span 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-primary font-bold uppercase tracking-[0.2em] md:tracking-[0.3em] text-xs md:text-sm italic block"
            >
              Our Journey
            </motion.span>
            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-6xl lg:text-8xl font-serif text-white uppercase leading-tight"
            >
              A Story of <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-white font-black">Passion</span>
            </motion.h1>
          </div>
          <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-background to-transparent" />
        </section>

        {/* Story Section */}
        <section className="section-padding">
          <div className="container mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-20 items-center">
              <div className="relative group">
                <div className="relative aspect-[3/4] rounded-2xl md:rounded-3xl overflow-hidden glass shadow-2xl">
                  <Image 
                    src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=1000&auto=format&fit=crop" 
                    alt="Fine dining restaurant interior" 
                    fill 
                    className="object-cover transition-transform duration-[4000ms] group-hover:scale-110"
                  />
                </div>
                <div className="absolute -bottom-6 -right-2 md:-bottom-10 md:-right-10 w-32 h-32 md:w-48 md:h-48 rounded-full border-4 md:border-8 border-[#0f0f0f] overflow-hidden glass shadow-2xl">
                  <Image src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=400&auto=format&fit=crop" alt="Restaurant ambiance" fill className="object-cover" />
                </div>
              </div>
              
              <div className="space-y-6 md:space-y-8 mt-8 md:mt-0">
                <h2 className="text-3xl md:text-5xl font-serif text-white leading-tight">Mastering the Art of <span className="italic text-primary">Flavor</span>.</h2>
                <p className="text-gray-400 text-base md:text-lg leading-relaxed">
                  Founded in 2010 by Chef Julian Rossi, Huff & Puff began as a small family bistro in Florence. Our focus has always been on the purity of ingredients and the technical excellence required to make them shine.
                </p>
                <div className="space-y-4 md:space-y-6">
                  {[
                    "Sourcing only local organic ingredients.",
                    "Traditional wood-fired techniques.",
                    "Experimental flavor combinations.",
                  ].map((point, i) => (
                    <motion.div 
                      key={i}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.1 }}
                      className="flex items-center gap-3 md:gap-4 text-white font-medium text-sm md:text-base"
                    >
                      <div className="w-2 h-2 rounded-full bg-primary flex-shrink-0" />
                      {point}
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Chefs Section */}
        <section className="section-padding bg-[#0a0a0a]">
          <div className="container mx-auto">
            <div className="text-center space-y-3 md:space-y-4 mb-12 md:mb-20">
              <span className="text-primary font-bold uppercase tracking-[0.2em] md:tracking-[0.3em] text-xs md:text-sm">Culinary Masters</span>
              <h2 className="text-3xl md:text-5xl font-serif text-white">Meet Our <span className="text-primary italic">Chefs</span></h2>
            </div>
            
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-8">
              {chefs.map((chef, i) => (
                <motion.div 
                  key={chef.name}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="group relative overflow-hidden rounded-2xl md:rounded-3xl glass p-3 md:p-4 text-center space-y-3 md:space-y-4 hover:border-primary/50 transition-colors duration-300"
                >
                  <div className="relative aspect-square rounded-xl md:rounded-2xl overflow-hidden grayscale group-hover:grayscale-0 transition-all duration-500">
                    <Image src={chef.image} alt={chef.name} fill className="object-cover group-hover:scale-110 transition-transform duration-700" />
                  </div>
                  <div className="pb-2">
                    <h4 className="text-sm md:text-xl font-bold text-white uppercase tracking-wider">{chef.name}</h4>
                    <p className="text-primary text-[10px] md:text-xs font-bold uppercase tracking-[0.15em] md:tracking-[0.2em] mt-1 italic">{chef.role}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Timeline */}
        <section className="section-padding">
          <div className="container mx-auto">
             <div className="text-center mb-12 md:mb-20">
               <h2 className="text-3xl md:text-4xl font-serif text-white">Our Heritage</h2>
             </div>
             <div className="flex flex-col gap-8 md:gap-12 max-w-4xl mx-auto">
                {[
                  { yr: "2010", txt: "The first Huff & Puff opens in Florence." },
                  { yr: "2015", txt: "Awarded Michelin Star for innovation." },
                  { yr: "2020", txt: "Global expansion to New York and Paris." },
                  { yr: "2024", txt: "Voted #1 Premium Dining Experience." },
                ].map((item, i) => (
                  <motion.div 
                    key={i} 
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="flex gap-4 md:gap-8 items-center group cursor-default"
                  >
                    <span className="text-4xl md:text-6xl lg:text-8xl font-serif font-black text-white/10 group-hover:text-primary/40 transition-colors duration-500 select-none flex-shrink-0">{item.yr}</span>
                    <p className="text-base md:text-xl text-gray-400 group-hover:text-white transition-colors duration-500">{item.txt}</p>
                  </motion.div>
                ))}
             </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default AboutPage;
