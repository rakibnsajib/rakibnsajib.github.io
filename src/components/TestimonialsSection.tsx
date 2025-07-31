"use client";

import { motion } from "framer-motion";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Card } from "./ui/card";

const testimonials = [
  {
    name: "Dr. Sarah Chen",
    role: "AI Research Director",
    image: "https://avatars.githubusercontent.com/u/1234567?v=4",
    content: "Rakib's work on Vision-Language Models for medical diagnosis shows exceptional promise. His ability to combine technical expertise with practical applications is remarkable."
  },
  {
    name: "Prof. Michael Rodriguez",
    role: "Computer Vision Professor",
    image: "https://avatars.githubusercontent.com/u/2345678?v=4",
    content: "His research on explainable AI for autism spectrum disorder identification demonstrates both technical depth and social impact. A truly dedicated researcher."
  },
  {
    name: "Dr. Emily Zhang",
    role: "Medical AI Specialist",
    image: "https://avatars.githubusercontent.com/u/3456789?v=4",
    content: "The lightweight brain tumor diagnosis system Rakib developed for edge devices is innovative and practical. His focus on real-world deployment is impressive."
  },
  {
    name: "James Wilson",
    role: "ML Engineering Lead",
    image: "https://avatars.githubusercontent.com/u/4567890?v=4",
    content: "Working with Rakib on the RAG-based chatbot project was excellent. His understanding of both traditional ML and modern LLM techniques is outstanding."
  },
  {
    name: "Dr. Lisa Thompson",
    role: "Biomedical Researcher",
    image: "https://avatars.githubusercontent.com/u/5678901?v=4",
    content: "Rakib's contribution to our skin disease detection research has been invaluable. His technical skills and research methodology are top-notch."
  },
  {
    name: "Alex Kumar",
    role: "Senior Data Scientist",
    image: "https://avatars.githubusercontent.com/u/6789012?v=4",
    content: "His work on DDoS defense systems showcases his versatility across different domains. Rakib consistently delivers high-quality research and implementations."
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
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;