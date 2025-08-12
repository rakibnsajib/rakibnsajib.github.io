"use client";

import { motion } from "framer-motion";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Card } from "./ui/card";

const testimonials = [
  {
    name: "Dr. Prodip Kumar Sarker",
    role: "Associate Professor, Begum Rokeya University, Rangpur",
    image: "https://avatars.githubusercontent.com/u/2345678?v=4",
    content: "His research on explainable AI for autism spectrum disorder identification demonstrates both technical depth and social impact. A truly dedicated researcher."
  }
];

const TestimonialsSection = () => {
  return (
    <section className="py-12 md:py-20 overflow-hidden bg-black">
      <div className="container px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center mb-8 md:mb-16"
        >
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-normal mb-4">Trusted by Researchers</h2>
          <p className="text-muted-foreground text-base">
            Collaborating with leading researchers and engineers in AI
          </p>
        </motion.div>

        <div className="relative flex flex-col antialiased">
          {testimonials.length > 3 ? (
            // Sliding version for more than 3 testimonials
            <div className="relative flex overflow-hidden py-4">
              <div className="animate-marquee flex min-w-full shrink-0 items-stretch gap-8">
                {testimonials.map((testimonial, index) => (
                  <Card key={`${index}-1`} className="w-[400px] shrink-0 bg-black/40 backdrop-blur-xl border-white/5 hover:border-white/10 transition-all duration-300 p-8">
                    <div className="flex items-center gap-4 mb-6">
                      <Avatar className="h-12 w-12">
                        <AvatarImage src={testimonial.image} />
                        <AvatarFallback>{testimonial.name[0]}</AvatarFallback>
                      </Avatar>
                      <div>
                        <h4 className="font-medium text-white/90">{testimonial.name}</h4>
                        <p className="text-sm text-white/60">{testimonial.role}</p>
                      </div>
                    </div>
                    <p className="text-white/70 leading-relaxed">
                      {testimonial.content}
                    </p>
                  </Card>
                ))}
              </div>
              <div className="animate-marquee flex min-w-full shrink-0 items-stretch gap-8">
                {testimonials.map((testimonial, index) => (
                  <Card key={`${index}-2`} className="w-[400px] shrink-0 bg-black/40 backdrop-blur-xl border-white/5 hover:border-white/10 transition-all duration-300 p-8">
                    <div className="flex items-center gap-4 mb-6">
                      <Avatar className="h-12 w-12">
                        <AvatarImage src={testimonial.image} />
                        <AvatarFallback>{testimonial.name[0]}</AvatarFallback>
                      </Avatar>
                      <div>
                        <h4 className="font-medium text-white/90">{testimonial.name}</h4>
                        <p className="text-sm text-white/60">{testimonial.role}</p>
                      </div>
                    </div>
                    <p className="text-white/70 leading-relaxed">
                      {testimonial.content}
                    </p>
                  </Card>
                ))}
              </div>
            </div>
          ) : (
            // Static grid version for 3 or fewer testimonials
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto py-4">
              {testimonials.map((testimonial, index) => (
                <Card key={index} className="bg-black/40 backdrop-blur-xl border-white/5 hover:border-white/10 transition-all duration-300 p-8">
                  <div className="flex items-center gap-4 mb-6">
                    <Avatar className="h-12 w-12">
                      <AvatarImage src={testimonial.image} />
                      <AvatarFallback>{testimonial.name[0]}</AvatarFallback>
                    </Avatar>
                    <div>
                      <h4 className="font-medium text-white/90">{testimonial.name}</h4>
                      <p className="text-sm text-white/60">{testimonial.role}</p>
                    </div>
                  </div>
                  <p className="text-white/70 leading-relaxed">
                    {testimonial.content}
                  </p>
                </Card>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;