"use client";

import React from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Mail, Phone, MapPin, Instagram, Facebook, Twitter } from "lucide-react";
import { motion } from "framer-motion";

const ContactPage = () => {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      
      <main className="bg-background">
        <section className="pt-32 md:pt-40 pb-16 md:pb-24 px-4 md:px-6 relative overflow-hidden">
          <div className="container mx-auto">
            <div className="text-center space-y-3 md:space-y-4 mb-12 md:mb-20">
              <motion.span 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-primary font-bold uppercase tracking-[0.2em] md:tracking-[0.3em] text-xs md:text-sm block"
              >
                Reach Out
              </motion.span>
              <motion.h1 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="text-4xl md:text-5xl lg:text-7xl font-serif text-white uppercase"
              >
                Contact <span className="text-primary italic">Us</span>
              </motion.h1>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 md:gap-16 items-start">
              {/* Info Column */}
              <div className="space-y-8 md:space-y-12">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 gap-4 md:gap-8">
                  {[
                    { icon: Phone, title: "Phone", info: "+1 (123) 456-7890", desc: "Available 24/7" },
                    { icon: Mail, title: "Email", info: "hello@huffandpuff.com", desc: "Support in 24h" },
                    { icon: MapPin, title: "Location", info: "Culinary Ave, NY 10001", desc: "Old Town Square" },
                  ].map((item, i) => (
                    <motion.div 
                      key={item.title}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.1 }}
                      className="glass-card p-5 md:p-8 group hover:border-primary/50 transition-colors duration-300"
                    >
                      <item.icon className="text-primary mb-4 md:mb-6 w-6 h-6 md:w-8 md:h-8 group-hover:scale-110 transition-transform" />
                      <h4 className="text-white font-bold text-base md:text-lg mb-1 md:mb-2">{item.title}</h4>
                      <p className="text-white/90 font-medium text-sm md:text-base break-all">{item.info}</p>
                      <p className="text-[10px] md:text-xs text-gray-400 mt-1 md:mt-2 uppercase tracking-widest">{item.desc}</p>
                    </motion.div>
                  ))}
                </div>

                {/* Map placeholder */}
                <div className="relative aspect-video rounded-2xl md:rounded-3xl overflow-hidden glass shadow-2xl">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.2173786665!2d-73.98784!3d40.7579!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c25855c6480299%3A0x55194ec5a1ae072e!2sTimes%20Square!5e0!3m2!1sen!2sus!4v1710000000000!5m2!1sen!2sus"
                    width="100%"
                    height="100%"
                    style={{ border: 0, filter: "invert(90%) hue-rotate(180deg) saturate(0.3)" }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Restaurant Location"
                    className="absolute inset-0"
                  />
                </div>

                <div className="flex gap-3 md:gap-4">
                  {[Facebook, Twitter, Instagram].map((Icon, i) => (
                    <a key={i} href="#" className="w-11 h-11 md:w-14 md:h-14 rounded-full glass border-white/20 flex items-center justify-center text-white hover:bg-primary transition-all duration-300">
                      <Icon size={20} />
                    </a>
                  ))}
                </div>
              </div>

              {/* Form Column */}
              <motion.div 
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="glass-card p-6 md:p-12 lg:p-16 space-y-6 md:space-y-10"
              >
                <div className="space-y-2">
                  <h3 className="text-2xl md:text-3xl font-serif text-white">Send a Message</h3>
                  <p className="text-gray-400 text-sm md:text-base">Feel free to ask us any questions about our dishes or service.</p>
                </div>

                <form className="space-y-4 md:space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
                    <div className="space-y-1.5 md:space-y-2">
                      <label htmlFor="name" className="text-[10px] md:text-xs font-bold uppercase tracking-[0.15em] md:tracking-[0.2em] text-gray-500">Your Name</label>
                      <input 
                        id="name"
                        type="text" 
                        placeholder="John Doe" 
                        className="w-full glass border-white/10 rounded-lg md:rounded-xl px-4 md:px-6 py-3 md:py-4 focus:outline-none focus:border-primary text-white text-sm md:text-base"
                        aria-label="Your Name"
                      />
                    </div>
                    <div className="space-y-1.5 md:space-y-2">
                      <label htmlFor="email" className="text-[10px] md:text-xs font-bold uppercase tracking-[0.15em] md:tracking-[0.2em] text-gray-500">Email Address</label>
                      <input 
                        id="email"
                        type="email" 
                        placeholder="john@example.com" 
                        className="w-full glass border-white/10 rounded-lg md:rounded-xl px-4 md:px-6 py-3 md:py-4 focus:outline-none focus:border-primary text-white text-sm md:text-base"
                        aria-label="Email Address"
                      />
                    </div>
                  </div>
                  <div className="space-y-1.5 md:space-y-2">
                    <label htmlFor="subject" className="text-[10px] md:text-xs font-bold uppercase tracking-[0.15em] md:tracking-[0.2em] text-gray-500">Subject</label>
                    <input 
                      id="subject"
                      type="text" 
                      placeholder="General Inquiry" 
                      className="w-full glass border-white/10 rounded-lg md:rounded-xl px-4 md:px-6 py-3 md:py-4 focus:outline-none focus:border-primary text-white text-sm md:text-base"
                      aria-label="Subject"
                    />
                  </div>
                  <div className="space-y-1.5 md:space-y-2">
                    <label htmlFor="message" className="text-[10px] md:text-xs font-bold uppercase tracking-[0.15em] md:tracking-[0.2em] text-gray-500">Your Message</label>
                    <textarea 
                      id="message"
                      rows={5} 
                      placeholder="Tell us what's on your mind..." 
                      className="w-full glass border-white/10 rounded-lg md:rounded-xl px-4 md:px-6 py-3 md:py-4 focus:outline-none focus:border-primary text-white resize-none text-sm md:text-base"
                      aria-label="Your Message"
                    ></textarea>
                  </div>
                  <button className="btn-primary py-3 md:py-4 px-8 md:px-10 text-sm md:text-lg w-full">Send Message</button>
                </form>
              </motion.div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default ContactPage;
