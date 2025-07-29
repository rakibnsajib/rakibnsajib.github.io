import { motion } from "framer-motion";
import { Code, Database, Brain, Cpu, BarChart, Shield } from "lucide-react";

const LogoCarousel = () => {
  // Your technology stack with icons
  const techStack = [
    { name: "Python", icon: <Code className="w-5 h-5 md:w-6 md:h-6" />, color: "text-yellow-400" },
    { name: "TensorFlow", icon: <Brain className="w-5 h-5 md:w-6 md:h-6" />, color: "text-orange-400" },
    { name: "PyTorch", icon: <Cpu className="w-5 h-5 md:w-6 md:h-6" />, color: "text-red-400" },
    { name: "OpenCV", icon: <Shield className="w-5 h-5 md:w-6 md:h-6" />, color: "text-blue-400" },
    { name: "Scikit-learn", icon: <BarChart className="w-5 h-5 md:w-6 md:h-6" />, color: "text-green-400" },
    { name: "FAISS", icon: <Database className="w-5 h-5 md:w-6 md:h-6" />, color: "text-purple-400" },
    { name: "Flask", icon: <Code className="w-5 h-5 md:w-6 md:h-6" />, color: "text-gray-400" },
    { name: "Gradio", icon: <Brain className="w-5 h-5 md:w-6 md:h-6" />, color: "text-indigo-400" },
  ];

  const extendedTech = [...techStack, ...techStack];

  return (
    <div className="w-full overflow-hidden bg-background/50 backdrop-blur-sm py-4 md:py-8 mt-6 md:mt-16">
      <div className="text-center mb-4 md:mb-6">
        <h3 className="text-sm md:text-base font-medium text-gray-400 mb-1">Technologies & Frameworks</h3>
        <p className="text-xs md:text-sm text-gray-500">Powered by cutting-edge AI and ML tools</p>
      </div>
      <motion.div 
        className="flex space-x-8 md:space-x-12"
        initial={{ opacity: 0, x: "0%" }}
        animate={{
          opacity: 1,
          x: "-50%"
        }}
        transition={{
          opacity: { duration: 0.5 },
          x: {
            duration: 20,
            repeat: Infinity,
            ease: "linear",
            delay: 0.5
          }
        }}
        style={{
          width: "fit-content",
          display: "flex",
          gap: "2rem"
        }}
      >
        {extendedTech.map((tech, index) => (
          <motion.div
            key={`tech-${index}`}
            className="flex flex-col items-center space-y-1 md:space-y-2 min-w-[60px] md:min-w-[80px]"
            initial={{ opacity: 0.7 }}
            whileHover={{ 
              opacity: 1,
              scale: 1.05,
              transition: { duration: 0.2 }
            }}
          >
            <div className={`${tech.color}`}>
              {tech.icon}
            </div>
            <span className="text-xs md:text-sm text-gray-400 font-medium">{tech.name}</span>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
};

export default LogoCarousel;