import { motion } from "framer-motion";
import { ArrowRight, Brain, ChevronUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import Navigation from "@/components/Navigation";
import { FeaturesSection } from "@/components/features/FeaturesSection";
import { PricingSection } from "@/components/pricing/PricingSection";
import LogoCarousel from "@/components/LogoCarousel";
import TestimonialsSection from "@/components/TestimonialsSection";
import Footer from "@/components/Footer";
import { TextGenerateEffect } from "@/components/ui/text-generate-effect";
import PixelGridAnimation from "@/components/PixelGridAnimation";
import { useState, useEffect } from "react";

const Index = () => {
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrolled = window.scrollY;
      const maxHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = Math.min(scrolled / maxHeight, 1);
      
      setShowBackToTop(scrolled > 300);
      setScrollProgress(progress);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-black text-foreground relative overflow-hidden">
      {/* Ethereal Light Beam Background */}
      <div className="fixed inset-0 z-0 bg-black overflow-hidden">
        {/* Main vertical light beam - responsive positioning */}
        <div className="absolute top-0 right-1/4 md:right-1/3 w-0.5 md:w-1 h-full bg-gradient-to-b from-transparent via-blue-400/60 md:via-blue-400/80 to-transparent transform rotate-12">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/40 md:via-white/60 to-transparent blur-sm"></div>
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cyan-300/30 md:via-cyan-300/40 to-transparent blur-md"></div>
        </div>
        
        {/* Secondary light beams - hidden on mobile for cleaner look */}
        <div className="hidden md:block absolute top-0 right-1/4 w-0.5 h-full bg-gradient-to-b from-transparent via-purple-400/60 to-transparent transform rotate-6 opacity-70">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/40 to-transparent blur-sm"></div>
        </div>
        
        <div className="hidden md:block absolute top-0 right-2/5 w-0.5 h-full bg-gradient-to-b from-transparent via-blue-300/50 to-transparent transform -rotate-3 opacity-50">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/30 to-transparent blur-sm"></div>
        </div>
        
        {/* Glowing orb/energy source - smaller on mobile */}
        <div className="absolute top-1/4 right-1/4 md:right-1/3 w-16 h-16 md:w-32 md:h-32 transform translate-x-1/2">
          <div className="absolute inset-0 bg-gradient-radial from-blue-400/20 md:from-blue-400/30 via-cyan-300/15 md:via-cyan-300/20 to-transparent rounded-full blur-xl md:blur-2xl animate-pulse"></div>
          <div className="absolute inset-2 md:inset-4 bg-gradient-radial from-white/30 md:from-white/40 via-blue-200/20 md:via-blue-200/30 to-transparent rounded-full blur-lg md:blur-xl animate-pulse" style={{animationDuration: '3s'}}></div>
          <div className="absolute inset-4 md:inset-8 bg-gradient-radial from-cyan-100/40 md:from-cyan-100/60 via-blue-100/30 md:via-blue-100/40 to-transparent rounded-full blur-md md:blur-lg"></div>
        </div>
        
        {/* Atmospheric glow */}
        <div className="absolute inset-0 bg-gradient-to-tr from-blue-900/5 md:from-blue-900/10 via-transparent to-purple-900/3 md:to-purple-900/5"></div>
        <div className="absolute inset-0 bg-gradient-to-bl from-transparent via-blue-800/3 md:via-blue-800/5 to-cyan-900/5 md:to-cyan-900/10"></div>
        
        {/* Subtle particle field - fewer particles on mobile */}
        <div className="absolute inset-0">
          {Array.from({length: 15}).map((_, i) => (
            <div
              key={i}
              className="absolute w-0.5 h-0.5 bg-blue-200/30 md:bg-blue-200/40 rounded-full animate-pulse"
              style={{
                top: `${Math.random() * 100}%`,
                left: `${20 + Math.random() * 60}%`,
                animationDelay: `${Math.random() * 4}s`,
                animationDuration: `${3 + Math.random() * 2}s`
              }}
            ></div>
          ))}
          {/* Additional particles for desktop */}
          <div className="hidden md:block">
            {Array.from({length: 15}).map((_, i) => (
              <div
                key={i + 15}
                className="absolute w-0.5 h-0.5 bg-blue-200/40 rounded-full animate-pulse"
                style={{
                  top: `${Math.random() * 100}%`,
                  left: `${20 + Math.random() * 60}%`,
                  animationDelay: `${Math.random() * 4}s`,
                  animationDuration: `${3 + Math.random() * 2}s`
                }}
              ></div>
            ))}
          </div>
        </div>
        
        {/* Dark gradient overlay for content readability - stronger on mobile */}
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/90 md:via-black/80 to-black/50 md:to-transparent"></div>
      </div>

      <Navigation />
      
      {/* Animated Pixel Grid */}
      <PixelGridAnimation />
      
      {/* Hero Section */}
      <motion.section 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative container px-4 pt-24 md:pt-40 pb-8 md:pb-20 z-10"
      >
        
        <div className="max-w-4xl relative z-10">
          <div className="inline-flex items-center gap-2 px-3 md:px-4 py-2 bg-green-500/10 border border-green-500/20 rounded-full mb-4 mt-4 md:mt-8">
            <Brain className="w-3 h-3 md:w-4 md:h-4 text-green-400" />
            <span className="text-xs md:text-sm font-medium text-green-400">AI Researcher</span>
          </div>
          <h1 className="text-xl sm:text-2xl md:text-4xl lg:text-6xl font-normal mb-4 tracking-tight text-left leading-tight">
            <span className="text-white font-medium">
              <TextGenerateEffect words="Rakib Hossain Sajib" />
            </span>
          </h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-sm sm:text-base md:text-base lg:text-lg text-gray-200 mb-6 md:mb-8 text-left leading-relaxed"
          >
            Specialized in computer vision, vision-language models, and biomedical AI. Creating cutting-edge machine learning solutions for real-world challenges.{" "}
            <span className="text-white">Let's build the future together.</span>
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="flex flex-row gap-2 md:gap-4 items-center"
          >
            <Button size="lg" className="button-gradient flex-1 sm:flex-none" onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}>
              View My Work
            </Button>
            <Button size="lg" variant="link" className="text-white flex-1 sm:flex-none justify-center" asChild>
              <a href="https://drive.google.com/file/d/1cG5qIK_2GOvQEApwzeAVXbCntc9bAl3_/view?usp=sharing" target="_blank" rel="noopener noreferrer">
                Download CV <ArrowRight className="ml-2 w-4 h-4" />
              </a>
            </Button>
          </motion.div>
        </div>
      </motion.section>

      {/* Logo Carousel */}
      <div className="relative z-10">
        <LogoCarousel />
      </div>

      {/* Features Section */}
      <div id="projects" className="bg-black/80 backdrop-blur-sm relative z-10">
        <FeaturesSection />
      </div>

      {/* Experience & Education Section */}
      <div className="bg-black/80 backdrop-blur-sm relative z-10">
        <PricingSection />
      </div>

      {/* Testimonials Section */}
      <div className="bg-black/80 backdrop-blur-sm relative z-10">
        <TestimonialsSection />
      </div>

      {/* CTA Section */}
      <section id="cta" className="container px-4 py-12 md:py-20 relative z-10 bg-black/80 backdrop-blur-sm">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="bg-[#0A0A0A]/80 backdrop-blur-lg border border-white/10 rounded-2xl p-8 md:p-12 text-center relative z-10"
        >
          <h2 className="text-2xl md:text-3xl font-bold mb-4">
            Let's Connect & Collaborate
          </h2>
          <p className="text-base text-muted-foreground mb-8 max-w-2xl mx-auto">
            Interested in AI research collaboration or discussing machine learning projects? I'd love to hear from you.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-6">
            <div className="flex items-center gap-2 text-sm text-gray-300">
              📧 rakibnsajib@gmail.com
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-300">
              📱 +880 182 351 7770
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-300">
              📍 Rangpur, Bangladesh
            </div>
          </div>
          <div className="flex justify-center">
            <Button size="lg" className="button-gradient" asChild>
              <a href="mailto:rakibnsajib@gmail.com">
                Send Email
                <ArrowRight className="ml-2 w-4 h-4" />
              </a>
            </Button>
          </div>
        </motion.div>
      </section>

      {/* Footer */}
      <div className="bg-black/80 backdrop-blur-sm relative z-10">
        <Footer />
      </div>

      {/* Back to Top Button */}
      {showBackToTop && (
        <motion.div
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0 }}
          className="fixed bottom-6 right-6 z-50"
        >
          <div className="relative w-12 h-12">
            {/* Progress Circle */}
            <svg className="w-12 h-12 transform -rotate-90" viewBox="0 0 36 36">
              {/* Background circle */}
              <path
                className="text-gray-600"
                stroke="currentColor"
                strokeWidth="2"
                fill="transparent"
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              />
              {/* Progress circle */}
              <path
                className="text-green-500"
                stroke="currentColor"
                strokeWidth="2"
                fill="transparent"
                strokeDasharray={`${scrollProgress * 100}, 100`}
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              />
            </svg>
            {/* Button */}
            <motion.button
              onClick={scrollToTop}
              className="absolute inset-0 w-12 h-12 bg-transparent hover:bg-green-500/10 text-green-500 rounded-full flex items-center justify-center transition-colors duration-300"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <ChevronUp className="w-5 h-5" />
            </motion.button>
          </div>
        </motion.div>
      )}
    </div>
  );
};

export default Index;
