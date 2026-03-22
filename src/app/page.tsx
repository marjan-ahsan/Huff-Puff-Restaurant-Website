import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import FoodCarousel from "@/components/FoodCarousel";
import Footer from "@/components/Footer";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Star, Clock, Utensils } from "lucide-react";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      
      <main>
        {/* Hero Section */}
        <Hero />

        {/* Popular Dishes Carousel */}
        <FoodCarousel />

        {/* Featured Section (Split Architecture) */}
        <section className="section-padding bg-[#0a0a0a]">
          <div className="container mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 md:gap-16 items-center">
              <div className="relative group">
                <div className="relative aspect-[4/5] overflow-hidden rounded-2xl md:rounded-3xl shadow-2xl border-2 md:border-4 border-white/5">
                  <Image 
                    src="https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=1000&auto=format&fit=crop" 
                    alt="Chef at work" 
                    fill 
                    className="object-cover group-hover:scale-105 transition-transform duration-[3000ms]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                </div>
                {/* Floating Stats */}
                <div className="absolute -bottom-4 right-4 md:-bottom-8 md:-right-8 glass p-4 md:p-6 rounded-xl md:rounded-2xl shadow-2xl border-white/20">
                  <div className="flex items-center gap-3 md:gap-4">
                    <div className="w-10 h-10 md:w-12 md:h-12 bg-primary rounded-lg md:rounded-xl flex items-center justify-center text-white">
                      <Clock size={20} />
                    </div>
                    <div>
                      <p className="text-xl md:text-2xl font-bold text-white">15+</p>
                      <p className="text-[10px] md:text-xs text-gray-400 uppercase tracking-widest font-bold">Years Experience</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-6 md:space-y-8 mt-8 lg:mt-0">
                <div className="space-y-3 md:space-y-4">
                  <span className="text-primary font-bold uppercase tracking-[0.2em] md:tracking-[0.3em] text-xs md:text-sm italic">About Our Story</span>
                  <h2 className="text-3xl md:text-5xl lg:text-6xl font-serif text-white leading-tight">
                    We Create More Than <br className="hidden md:block" /> Just <span className="text-primary italic">Food</span>.
                  </h2>
                </div>
                <p className="text-gray-400 text-base md:text-lg leading-relaxed max-w-xl">
                  Founded in 2010, Huff & Puff has been at the forefront of culinary innovation. We combine traditional techniques with modern flair to bring you a dining experience that stays with you long after the meal is over.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6 pt-4 md:pt-6">
                  <div className="flex items-start gap-3 md:gap-4 p-4 md:p-6 glass-card border-white/5">
                    <Utensils className="text-primary w-6 h-6 md:w-8 md:h-8 flex-shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-white font-bold mb-1 text-sm md:text-base">Authentic Taste</h4>
                      <p className="text-xs md:text-sm text-gray-500">Original recipes from master chefs.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 md:gap-4 p-4 md:p-6 glass-card border-white/5">
                    <Star className="text-primary w-6 h-6 md:w-8 md:h-8 flex-shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-white font-bold mb-1 text-sm md:text-base">Fine Dining</h4>
                      <p className="text-xs md:text-sm text-gray-500">Premium service and atmosphere.</p>
                    </div>
                  </div>
                </div>
                <Link href="/about" className="btn-primary group inline-flex items-center gap-2 md:gap-3">
                  Read Full Story <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Stats / Banner Section */}
        <section className="py-12 md:py-20 bg-primary relative overflow-hidden">
          <div className="container mx-auto px-4 md:px-6 relative z-10">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-12 text-center">
              {[
                { label: "Happy Clients", value: "250K+" },
                { label: "Expert Chefs", value: "15" },
                { label: "Quality Awards", value: "12" },
                { label: "Food Varieties", value: "100+" },
              ].map((stat) => (
                <div key={stat.label} className="space-y-1 md:space-y-2">
                  <h3 className="text-2xl md:text-4xl lg:text-5xl font-serif font-black text-white">{stat.value}</h3>
                  <p className="text-white/80 font-medium uppercase tracking-[0.05em] md:tracking-[0.1em] text-[10px] md:text-xs">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="absolute top-0 left-0 w-full h-full opacity-10 bg-[radial-gradient(circle_at_center,_white_1px,_transparent_1px)] bg-[size:30px_30px]" />
        </section>

        {/* Testimonials */}
        <section className="section-padding bg-[#0f0f0f]">
          <div className="container mx-auto">
            <div className="text-center space-y-3 md:space-y-4 mb-12 md:mb-20">
              <span className="text-primary font-bold uppercase tracking-[0.2em] md:tracking-[0.3em] text-xs md:text-sm">Testimonials</span>
              <h2 className="text-3xl md:text-5xl lg:text-6xl font-serif text-white">What Our <span className="text-primary italic">Guests</span> Say</h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
              {[
                {
                  name: "Sarah Johnson",
                  role: "Food Critic",
                  text: "The Pappardelle was absolutely divine. The texture, the flavor balance... purely exceptional.",
                  image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop"
                },
                {
                  name: "Michael Chen",
                  role: "Regular Guest",
                  text: "Huff & Puff is my go-to for business dinners. The ambiance is unmatched and the service is flawless.",
                  image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=200&auto=format&fit=crop"
                },
                {
                  name: "Elena Rodriguez",
                  role: "Lifestyle Blogger",
                  text: "Everything here is Instagram-worthy, but more importantly, it tastes even better than it looks!",
                  image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=200&auto=format&fit=crop"
                }
              ].map((testimonial) => (
                <div key={testimonial.name} className="glass-card p-6 md:p-10 space-y-4 md:space-y-6 flex flex-col items-center text-center group hover:border-primary/50 transition-colors duration-300">
                  <div className="relative w-16 h-16 md:w-20 md:h-20 rounded-full overflow-hidden border-2 border-primary shadow-lg">
                    <Image src={testimonial.image} alt={testimonial.name} fill className="object-cover" />
                  </div>
                  <div className="flex gap-1">
                    {[1, 2, 3, 4, 5].map((i) => <Star key={i} size={14} fill="#FFD700" color="#FFD700" />)}
                  </div>
                  <p className="text-gray-400 italic leading-relaxed text-sm md:text-base">&quot;{testimonial.text}&quot;</p>
                  <div>
                    <h4 className="text-white font-bold text-sm md:text-base">{testimonial.name}</h4>
                    <p className="text-primary text-[10px] md:text-xs uppercase font-bold tracking-widest mt-1">{testimonial.role}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 md:py-24 px-4 md:px-6 relative overflow-hidden">
          <div className="container mx-auto">
            <div className="glass-card p-8 md:p-12 lg:p-20 relative z-10 overflow-hidden text-center space-y-6 md:space-y-10 border-white/20">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-transparent to-transparent -z-10" />
              <div className="space-y-3 md:space-y-4">
                <h2 className="text-2xl md:text-4xl lg:text-6xl font-serif text-white uppercase tracking-tighter leading-tight">Ready to experience <br className="hidden sm:block" /> <span className="text-primary italic">culinary</span> perfection?</h2>
                <p className="text-gray-400 max-w-2xl mx-auto text-sm md:text-base">Reserve your table now and embark on a flavor journey you&apos;ll never forget.</p>
              </div>
              <div className="flex flex-col sm:flex-row flex-wrap justify-center gap-3 md:gap-6">
                <Link href="/book" className="btn-primary py-3 md:py-4 px-8 md:px-10 text-sm md:text-lg w-full sm:w-auto text-center">Book A Table Now</Link>
                <Link href="/menu" className="btn-secondary py-3 md:py-4 px-8 md:px-10 text-sm md:text-lg w-full sm:w-auto text-center">Explore Menu</Link>
              </div>
            </div>
          </div>
          <div className="absolute -bottom-20 -left-20 w-60 md:w-80 h-60 md:h-80 bg-primary/20 rounded-full blur-[120px] -z-10" />
        </section>
      </main>

      <Footer />
    </div>
  );
}
