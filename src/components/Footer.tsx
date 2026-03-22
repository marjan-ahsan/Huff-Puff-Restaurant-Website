"use client";

import React from "react";
import Link from "next/link";
import { Facebook, Twitter, Instagram, Mail, Phone, MapPin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-[#0a0a0a] pt-16 md:pt-24 pb-8 md:pb-12 px-4 md:px-6 border-t border-white/5">
      <div className="container mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 mb-12 md:mb-16">
          {/* Brand */}
          <div className="space-y-4 md:space-y-6 col-span-2 md:col-span-1">
            <Link href="/" className="text-2xl md:text-3xl font-serif font-bold tracking-tight">
              Huff <span className="text-primary">&</span> Puff
            </Link>
            <p className="text-gray-500 leading-relaxed max-w-sm text-sm md:text-base">
              Crafting unforgettable culinary memories since 2010. Experience the art of fine dining.
            </p>
            <div className="flex gap-3">
              {[Facebook, Twitter, Instagram].map((Icon, i) => (
                <a key={i} href="#" className="w-9 h-9 md:w-10 md:h-10 rounded-full glass border-white/10 flex items-center justify-center text-gray-400 hover:text-primary transition-colors">
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4 md:space-y-6">
            <h4 className="text-sm md:text-lg font-bold text-white uppercase tracking-widest">Quick Links</h4>
            <ul className="space-y-3 md:space-y-4 text-gray-500 text-sm md:text-base">
              <li><Link href="/" className="hover:text-primary transition-colors">Home</Link></li>
              <li><Link href="/menu" className="hover:text-primary transition-colors">Menu</Link></li>
              <li><Link href="/about" className="hover:text-primary transition-colors">About Us</Link></li>
              <li><Link href="/contact" className="hover:text-primary transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-4 md:space-y-6 col-span-2 md:col-span-1">
            <h4 className="text-sm md:text-lg font-bold text-white uppercase tracking-widest">Connect</h4>
            <ul className="space-y-3 md:space-y-4 text-gray-500 text-sm md:text-base">
              <li className="flex gap-3 md:gap-4">
                <MapPin size={18} className="text-primary flex-shrink-0 mt-0.5" />
                <span>123 Culinary Ave, Foodie District, NY 10001</span>
              </li>
              <li className="flex gap-3 md:gap-4">
                <Phone size={18} className="text-primary flex-shrink-0 mt-0.5" />
                <span>+1 (123) 456-7890</span>
              </li>
              <li className="flex gap-3 md:gap-4">
                <Mail size={18} className="text-primary flex-shrink-0 mt-0.5" />
                <span className="break-all">hello@huffandpuff.com</span>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="space-y-4 md:space-y-6 col-span-2 md:col-span-1">
            <h4 className="text-sm md:text-lg font-bold text-white uppercase tracking-widest">Newsletter</h4>
            <p className="text-gray-500 text-sm md:text-base">Get the latest updates and exclusive offers.</p>
            <div className="flex gap-2">
              <input 
                type="email" 
                placeholder="Email address" 
                className="bg-white/5 border border-white/10 text-white rounded-lg px-3 md:px-4 py-2 w-full focus:outline-none focus:border-primary transition-colors text-sm"
                aria-label="Email address"
              />
              <button className="bg-primary text-white px-4 py-2 rounded-lg text-sm font-bold transition-all hover:shadow-[0_5px_15px_rgba(255,45,45,0.3)] cursor-pointer whitespace-nowrap">
                JOIN
              </button>
            </div>
          </div>
        </div>

        <div className="pt-8 md:pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center text-xs md:text-sm text-gray-500 gap-4 md:gap-6">
          <p>© 2026 Huff & Puff Restaurant. All rights reserved.</p>
          <div className="flex gap-6 md:gap-8">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
