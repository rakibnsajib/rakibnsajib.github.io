import { motion } from "framer-motion";
import { Code, Database, Brain, Cpu, BarChart, Shield, Globe, FileCode, Zap, Cloud } from "lucide-react";

const LogoCarousel = () => {
  // Your technology stack with icons based on CV
  const techStack = [
    { name: "Python", icon: <Code className="w-5 h-5 md:w-6 md:h-6" />, color: "text-yellow-400" },
    { name: "TensorFlow", icon: <Brain className="w-5 h-5 md:w-6 md:h-6" />, color: "text-orange-400" },
    { name: "PyTorch", icon: <Cpu className="w-5 h-5 md:w-6 md:h-6" />, color: "text-red-400" },
    { name: "OpenCV", icon: <Shield className="w-5 h-5 md:w-6 md:h-6" />, color: "text-blue-400" },
    { name: "Scikit-learn", icon: <BarChart className="w-5 h-5 md:w-6 md:h-6" />, color: "text-green-400" },
    { name: "SQL", icon: <Database className="w-5 h-5 md:w-6 md:h-6" />, color: "text-cyan-400" },
    { name: "Flask", icon: <Globe className="w-5 h-5 md:w-6 md:h-6" />, color: "text-gray-400" },
    { name: "FastAPI", icon: <Zap className="w-5 h-5 md:w-6 md:h-6" />, color: "text-emerald-400" },
    { name: "Docker", icon: <Cloud className="w-5 h-5 md:w-6 md:h-6" />, color: "text-blue-500" },
    { name: "FAISS", icon: <Database className="w-5 h-5 md:w-6 md:h-6" />, color: "text-purple-400" },
    { name: "Gradio", icon: <FileCode className="w-5 h-5 md:w-6 md:h-6" />, color: "text-indigo-400" },
    { name: "Git", icon: <Code className="w-5 h-5 md:w-6 md:h-6" />, color: "text-orange-500" },
  ];

  return (
    <div className="w-full bg-background/50 backdrop-blur-sm py-4 md:py-8 mt-6 md:mt-16">
      <div className="container px-4">
        <div className="text-center mb-4 md:mb-6">
          <h3 className="text-base sm:text-lg md:text-xl lg:text-2xl font-medium text-gray-400 mb-1">Technologies & Frameworks</h3>
          <p className="text-xs md:text-sm text-gray-500">Powered by cutting-edge AI and ML tools</p>
        </div>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-12 gap-4 md:gap-6 max-w-7xl mx-auto justify-items-center"
        >
          {techStack.map((tech, index) => (
            <motion.div
              key={tech.name}
              className="flex flex-col items-center justify-center space-y-1 md:space-y-2 w-full"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ 
                duration: 0.4, 
                delay: index * 0.05,
                ease: "easeOut"
              }}
              whileHover={{ 
                scale: 1.05,
                transition: { duration: 0.2 }
              }}
            >
              <div className={`${tech.color} transition-colors duration-200 flex items-center justify-center`}>
                {tech.icon}
              </div>
              <span className="text-xs md:text-sm text-gray-400 font-medium text-center leading-tight">{tech.name}</span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
};

export default LogoCarousel;