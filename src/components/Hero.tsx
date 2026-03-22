"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { Star, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import gsap from "gsap";

const Hero = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const leavesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Parallax effect on mouse move
    const handleMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      const xPos = (clientX / window.innerWidth - 0.5) * 20;
      const yPos = (clientY / window.innerHeight - 0.5) * 20;

      gsap.to(containerRef.current, {
        x: xPos,
        y: yPos,
        duration: 1,
        ease: "power2.out",
      });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  // Floating leaves animation
  useEffect(() => {
    const leaves = document.querySelectorAll(".floating-leaf");
    leaves.forEach((leaf, index) => {
      gsap.to(leaf, {
        y: "random(-20, 20)",
        x: "random(-20, 20)",
        rotation: "random(-15, 15)",
        duration: "random(2, 4)",
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        delay: index * 0.2,
      });
    });
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden bg-background">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#1a1a1a] to-[#0f0f0f] z-0" />
      
      {/* Container */}
      <motion.div 
        ref={containerRef}
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        className="glass-card relative z-10 w-[95%] max-w-7xl mx-auto p-12 md:p-20 overflow-hidden"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          
          {/* LEFT SIDE: Text + CTA */}
          <div className="space-y-10 order-2 md:order-1">
            <motion.div
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.8 }}
            >
              <h1 className="text-5xl md:text-7xl font-serif text-white leading-tight">
                it&apos;s not just <span className="italic">Food</span>,<br />
                It&apos;s an <span className="text-primary">Experience</span>.
              </h1>
              <p className="mt-8 text-lg text-gray-400 max-w-md leading-relaxed">
                Experience culinary perfection at Huff & Puff. Every dish is a masterpiece, crafted with passion and precision.
              </p>
            </motion.div>

            {/* Buttons */}
            <motion.div 
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.6, duration: 0.8 }}
              className="flex flex-wrap gap-4"
            >
              <Link href="/menu" className="btn-primary flex items-center gap-2 group">
                View Menu <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link href="/book" className="btn-secondary">
                Book A Table
              </Link>
            </motion.div>

            {/* Reviews */}
            <motion.div 
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.8, duration: 0.8 }}
              className="space-y-4 pt-4"
            >
              <p className="text-sm uppercase tracking-widest text-gray-500 font-semibold">Reviews</p>
              <div className="flex items-center gap-4">
                <div className="flex -space-x-3">
                  {[
                    "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=150&auto=format&fit=crop",
                    "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=150&auto=format&fit=crop",
                    "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=150&auto=format&fit=crop",
                    "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=150&auto=format&fit=crop",
                  ].map((url, i) => (
                    <div key={i} className="w-11 h-11 rounded-full border-2 border-background overflow-hidden relative grayscale hover:grayscale-0 transition-all duration-300 z-[1]">
                      <Image 
                        src={url} 
                        alt="Reviewer" 
                        fill 
                        className="object-cover"
                      />
                    </div>
                  ))}
                  <div className="w-11 h-11 rounded-full border-2 border-background bg-gray-800 flex items-center justify-center text-[10px] font-bold text-white z-[2]">45+</div>
                </div>
                <div className="flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <Star key={i} size={16} fill="#FFD700" color="#FFD700" />
                  ))}
                </div>
              </div>
            </motion.div>
          </div>

          {/* RIGHT SIDE: Food Image */}
          <div className="relative flex justify-center order-1 md:order-2">
            <motion.div
              initial={{ scale: 0.8, opacity: 0, rotate: -15 }}
              animate={{ scale: 1, opacity: 1, rotate: 0 }}
              transition={{ delay: 0.3, duration: 1.2, ease: "backOut" }}
              className="relative z-10 w-full max-w-[500px] aspect-square rounded-full shadow-[0_50px_100px_-20px_rgba(0,0,0,0.7)]"
            >
              {/* Main Bowl */}
              <div className="relative w-full h-full rounded-full border-8 border-gray-900 overflow-hidden bg-gray-900 group">
                <Image 
                  src="https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=1000&auto=format&fit=crop" 
                  alt="Delicious Salad" 
                  fill 
                  className="object-cover hover:scale-110 transition-transform duration-[3000ms]"
                  priority
                />
                {/* Glow effect */}
                <div className="absolute inset-0 bg-gradient-to-tr from-transparent to-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
              </div>

              {/* Tomatoes around */}
              <motion.div 
                animate={{ y: [0, -10, 0], rotate: [0, 5, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-4 -right-8 w-24 h-24 z-20"
              >
                  <Image src="https://images.unsplash.com/photo-1558818498-28c1e002b655?q=80&w=200&auto=format&fit=crop" alt="Tomato" fill className="object-contain drop-shadow-2xl" />
              </motion.div>
              
              {/* Floating Leaves */}
              <div ref={leavesRef}>
                <div className="floating-leaf absolute -top-10 left-10 w-16 h-16 opacity-80 rotate-45 pointer-events-none">
                  <Image src="https://images.unsplash.com/photo-1598512752271-33f913a5af13?q=80&w=200&auto=format&fit=crop" alt="Leaf" fill className="object-contain" />
                </div>
                <div className="floating-leaf absolute top-1/2 -right-16 w-12 h-12 opacity-80 -rotate-12 pointer-events-none">
                  <Image src="https://images.unsplash.com/photo-1598512752271-33f913a5af13?q=80&w=200&auto=format&fit=crop" alt="Leaf" fill className="object-contain" />
                </div>
                <div className="floating-leaf absolute bottom-10 -left-10 w-20 h-20 opacity-80 rotate-[120deg] pointer-events-none">
                  <Image src="https://images.unsplash.com/photo-1598512752271-33f913a5af13?q=80&w=200&auto=format&fit=crop" alt="Leaf" fill className="object-contain" />
                </div>
              </div>
            </motion.div>

            {/* Background Circle Blur */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-primary/10 rounded-full blur-[100px] -z-10" />
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
