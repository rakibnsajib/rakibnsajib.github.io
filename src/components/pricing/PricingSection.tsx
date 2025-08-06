import { motion } from "framer-motion";
import { Check, Award, Trophy, Star, Newspaper } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CardSpotlight } from "./CardSpotlight";

const ExperienceCard = ({
  title,
  organization,
  period,
  description,
  highlights,
  isCurrent,
}: {
  title: string;
  organization: string;
  period: string;
  description: string;
  highlights: string[];
  isCurrent?: boolean;
}) => (
  <CardSpotlight className={`h-full ${isCurrent ? "border-primary" : "border-white/10"} border-2`}>
    <div className="relative h-full p-6 flex flex-col">
      {isCurrent && (
        <span className="text-xs font-medium bg-primary/10 text-primary rounded-full px-3 py-1 w-fit mb-4">
          Current
        </span>
      )}
      <h3 className="text-lg font-medium mb-2">{title}</h3>
      <div className="mb-4">
        <span className="text-base font-semibold text-primary">{organization}</span>
        <p className="text-sm text-gray-400">{period}</p>
      </div>
      <p className="text-gray-400 mb-6">{description}</p>
      <ul className="space-y-3 mb-8 flex-grow">
        {highlights.map((highlight, index) => (
          <li key={index} className="flex items-center gap-2">
            <Check className="w-5 h-5 text-primary" />
            <span className="text-sm text-gray-300">{highlight}</span>
          </li>
        ))}
      </ul>
    </div>
  </CardSpotlight>
);

export const PricingSection = () => {
  return (
    <section className="container px-4 py-12 md:py-24">
      {/* Experience Section */}
            <div id="experience" className="mb-12 md:mb-20">
        <div className="max-w-2xl mx-auto text-center mb-8 md:mb-12">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-normal mb-6"
          >
            <span className="block sm:inline">Professional</span>{" "}
            <span className="text-gradient font-medium">Experience</span>
          </motion.h2>
        </div>

        <div className="max-w-2xl mx-auto mb-8 md:mb-16">
          <ExperienceCard
            title="Research Assistant"
            organization="ELITE Lab"
            period="Oct 2024 - Present"
            description="Focused on computer vision tasks involving Vision-Language Models (VLMs)"
            highlights={[
              "Computer vision research",
              "Vision-Language Models (VLMs)",
              "Model accuracy improvement",
              "Cutting-edge AI techniques"
            ]}
            isCurrent
          />
        </div>
      </div>

      {/* Education Section */}
      <div id="education" className="mb-12 md:mb-20">
        <div className="max-w-2xl mx-auto text-center mb-12">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-normal mb-6"
          >
            <span className="block sm:inline">Academic</span>{" "}
            <span className="text-gradient font-medium">Background</span>
          </motion.h2>
        </div>

        <div className="max-w-2xl mx-auto">
          <ExperienceCard
            title="B.Sc. (Engg.) in Computer Science & Engineering"
            organization="Begum Rokeya University, Rangpur"
            period="Jan 2020 - Present"
            description="Specialized in AI/ML with focus on medical diagnosis applications"
            highlights={[
              "CGPA: 3.48 / 4.00",
              "Machine Learning & AI",
              "Digital Image Processing"
            ]}
          />
        </div>
      </div>

      {/* Publications Section */}
      <div id="publications">
        <div className="max-w-2xl mx-auto text-center mb-8 md:mb-12">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-normal mb-6"
          >
            <span className="block sm:inline">Research</span>{" "}
            <span className="text-gradient font-medium">Publications</span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 gap-6 max-w-6xl mx-auto">
          <div className="p-4 md:p-6 bg-black/40 backdrop-blur-xl border border-white/10 rounded-xl transition-all duration-300 hover:bg-black/60 hover:border-green-500/30 hover:shadow-lg hover:shadow-green-500/10 hover:-translate-y-1 cursor-pointer">
            <h3 className="text-sm md:text-base font-medium mb-2 text-green-400">✓ Accepted</h3>
            <h4 className="text-base md:text-lg font-semibold mb-2">A SHAP-Guided Ensemble Learning Framework for Explainable Autism Spectrum Disorder Identification</h4>
            <p className="text-sm md:text-base text-gray-400 mb-2">QPAIN2025</p>
          </div>
          
          <div className="p-4 md:p-6 bg-black/40 backdrop-blur-xl border border-white/10 rounded-xl transition-all duration-300 hover:bg-black/60 hover:border-green-500/30 hover:shadow-lg hover:shadow-green-500/10 hover:-translate-y-1 cursor-pointer">
            <h3 className="text-sm md:text-base font-medium mb-2 text-green-400">✓ Accepted</h3>
            <h4 className="text-base md:text-lg font-semibold mb-2">NeuroVision-Lite: Lightweight and Explainable Brain Tumor Diagnosis for Edge Devices</h4>
            <p className="text-sm md:text-base text-gray-400 mb-2">ASYU2025, Türkiye</p>
          </div>
          
          <div className="p-4 md:p-6 bg-black/40 backdrop-blur-xl border border-white/10 rounded-xl transition-all duration-300 hover:bg-black/60 hover:border-yellow-500/30 hover:shadow-lg hover:shadow-yellow-500/10 hover:-translate-y-1 cursor-pointer">
            <h3 className="text-sm md:text-base font-medium mb-2 text-yellow-400">⏳ Under Review</h3>
            <h4 className="text-base md:text-lg font-semibold mb-2">SkinDisNet: A Comprehensive Clinical Image Dataset for Skin Disease Detection and Classification</h4>
          </div>
          
          <div className="p-4 md:p-6 bg-black/40 backdrop-blur-xl border border-white/10 rounded-xl transition-all duration-300 hover:bg-black/60 hover:border-yellow-500/30 hover:shadow-lg hover:shadow-yellow-500/10 hover:-translate-y-1 cursor-pointer">
            <h3 className="text-sm md:text-base font-medium mb-2 text-yellow-400">⏳ Under Review</h3>
            <h4 className="text-base md:text-lg font-semibold mb-2">CANGuard: A Spatio-Temporal CNN-GRU-Attention Hybrid Architecture for Intrusion Detection in In-Vehicle CAN Networks</h4>
          </div>
          
          <div className="p-4 md:p-6 bg-black/40 backdrop-blur-xl border border-white/10 rounded-xl transition-all duration-300 hover:bg-black/60 hover:border-yellow-500/30 hover:shadow-lg hover:shadow-yellow-500/10 hover:-translate-y-1 cursor-pointer">
            <h3 className="text-sm md:text-base font-medium mb-2 text-yellow-400">⏳ Under Review</h3>
            <h4 className="text-base md:text-lg font-semibold mb-2">Improving Fine-Grained Rice Leaf Disease Detection via Angular-Compactness Dual Loss Learning</h4>
          </div>
        </div>
      </div>

      {/* Certifications Section */}
      <div className="mt-32">
        <div className="max-w-2xl mx-auto text-center mb-12">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-normal mb-6"
          >
            <span className="block sm:inline">Professional</span>{" "}
            <span className="text-gradient font-medium">Certifications</span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 gap-6 max-w-6xl mx-auto">
          <div className="p-4 md:p-6 bg-black/40 backdrop-blur-xl border border-white/10 rounded-xl transition-all duration-300 hover:bg-black/60 hover:border-green-500/30 hover:shadow-lg hover:shadow-green-500/10 hover:-translate-y-1 cursor-pointer">
            <div className="flex flex-col md:flex-row md:items-center gap-3 md:gap-4">
              <img src="/aiquest.png" alt="aiQuest Intelligence" className="w-8 h-8 md:w-12 md:h-12 object-contain hidden md:block" />
              <div className="flex-1">
                <h3 className="text-base md:text-xl font-semibold mb-2">Data Science & Machine Learning with Python Certificate</h3>
                <p className="text-sm md:text-base text-green-400 mb-2">aiQuest Intelligence • Credential ID: 8655999</p>
                <p className="text-sm md:text-base text-gray-400">Issued: March 2024</p>
              </div>
              <a 
                href="https://aiquest.org/verification/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="hidden md:inline-block text-green-400 hover:text-green-300 transition-colors text-sm border border-green-400 hover:border-green-300 px-3 py-1 rounded"
              >
                Verify Credential
              </a>
            </div>
          </div>
          
          <div className="p-4 md:p-6 bg-black/40 backdrop-blur-xl border border-white/10 rounded-xl transition-all duration-300 hover:bg-black/60 hover:border-green-500/30 hover:shadow-lg hover:shadow-green-500/10 hover:-translate-y-1 cursor-pointer">
            <div className="flex flex-col md:flex-row md:items-center gap-3 md:gap-4">
              <img src="/ibm-logo.png" alt="IBM" className="w-8 h-8 md:w-12 md:h-12 object-contain hidden md:block" />
              <div className="flex-1">
                <h3 className="text-base md:text-xl font-semibold mb-2">IBM Data Science Professional Certificate</h3>
                <p className="text-sm md:text-base text-green-400 mb-2">IBM • Issuer: Coursera</p>
                <p className="text-sm md:text-base text-gray-400">Issued: January 2024</p>
              </div>
              <a 
                href="https://www.coursera.org/account/accomplishments/professional-cert/F7W8VK8WMG5K" 
                target="_blank" 
                rel="noopener noreferrer"
                className="hidden md:inline-block text-green-400 hover:text-green-300 transition-colors text-sm border border-green-400 hover:border-green-300 px-3 py-1 rounded"
              >
                Verify Credential
              </a>
            </div>
          </div>
          
          <div className="p-4 md:p-6 bg-black/40 backdrop-blur-xl border border-white/10 rounded-xl transition-all duration-300 hover:bg-black/60 hover:border-green-500/30 hover:shadow-lg hover:shadow-green-500/10 hover:-translate-y-1 cursor-pointer">
            <div className="flex flex-col md:flex-row md:items-center gap-3 md:gap-4">
              <img src="/coursera-logo.png" alt="Coursera" className="w-8 h-8 md:w-12 md:h-12 object-contain hidden md:block" />
              <div className="flex-1">
                <h3 className="text-base md:text-xl font-semibold mb-2">Machine Learning Specialization</h3>
                <p className="text-sm md:text-base text-green-400 mb-2">Stanford University • Issuer: Coursera</p>
                <p className="text-sm md:text-base text-gray-400">Issued: January 2024</p>
              </div>
              <a 
                href="https://www.coursera.org/account/accomplishments/specialization/K2KCUUNEYEDE" 
                target="_blank" 
                rel="noopener noreferrer"
                className="hidden md:inline-block text-green-400 hover:text-green-300 transition-colors text-sm border border-green-400 hover:border-green-300 px-3 py-1 rounded"
              >
                Verify Credential
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Honors and Awards Section */}
      <div className="mt-32">
        <div className="max-w-2xl mx-auto text-center mb-12">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-normal mb-6"
          >
            <span className="block sm:inline">Honors and</span>{" "}
            <span className="text-gradient font-medium">Awards</span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 gap-6 max-w-6xl mx-auto">
          <div className="p-4 md:p-6 bg-black/40 backdrop-blur-xl border border-white/10 rounded-xl transition-all duration-300 hover:bg-black/60 hover:border-green-500/30 hover:shadow-lg hover:shadow-green-500/10 hover:-translate-y-1 cursor-pointer">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 md:gap-4">
              <div className="flex items-start gap-3 flex-1">
                <div className="flex flex-col items-center gap-2">
                  <div className="p-2 bg-green-500/10 border border-green-500/20 rounded-lg">
                    <Award className="w-5 h-5 text-green-400" />
                  </div>
                  <span className="text-xs text-gray-400 md:hidden">2025</span>
                </div>
                <div className="flex-1">
                  <h3 className="text-base md:text-lg font-semibold mb-2">Best Paper Award</h3>
                  <p className="text-sm md:text-base text-green-400 mb-2">2025 IEEE International Conference on Quantum Photonics, Artificial Intelligence, and Networking (QPAIN)</p>
                </div>
              </div>
              <span className="text-sm text-gray-400 md:text-base hidden md:block">2025</span>
            </div>
          </div>
          
          <div className="p-4 md:p-6 bg-black/40 backdrop-blur-xl border border-white/10 rounded-xl transition-all duration-300 hover:bg-black/60 hover:border-green-500/30 hover:shadow-lg hover:shadow-green-500/10 hover:-translate-y-1 cursor-pointer">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 md:gap-4">
              <div className="flex items-start gap-3 flex-1">
                <div className="p-2 bg-primary/10 border border-primary/20 rounded-lg">
                  <Star className="w-5 h-5 text-primary" />
                </div>
                <div className="flex-1">
                  <h3 className="text-base md:text-lg font-semibold mb-2">Kaggle Notebook Expert</h3>
                  <p className="text-sm md:text-base text-primary mb-2">Rank: 1,493 out of 52,028</p>
                  <p className="text-sm text-gray-400">
                    <a href="https://www.kaggle.com/rakibhossainsajib" target="_blank" rel="noopener noreferrer" className="text-primary hover:text-green-300 transition-colors">
                      View Kaggle Profile →
                    </a>
                  </p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="p-4 md:p-6 bg-black/40 backdrop-blur-xl border border-white/10 rounded-xl transition-all duration-300 hover:bg-black/60 hover:border-green-500/30 hover:shadow-lg hover:shadow-green-500/10 hover:-translate-y-1 cursor-pointer">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 md:gap-4">
              <div className="flex items-start gap-3 flex-1">
                <div className="flex flex-col items-center gap-2">
                  <div className="p-2 bg-yellow-500/10 border border-yellow-500/20 rounded-lg">
                    <Trophy className="w-5 h-5 text-yellow-400" />
                  </div>
                  <span className="text-xs text-gray-400 md:hidden">2023</span>
                </div>
                <div className="flex-1">
                  <h3 className="text-base md:text-lg font-semibold mb-2">1st Prize Winner</h3>
                  <p className="text-sm md:text-base text-green-400 mb-2">Mobile Game App & Job Festival 2023 – Quiz Challenge</p>
                  <p className="text-sm md:text-base text-gray-400">Awarded first place in the quiz challenge held during the Mobile Game App & Job Festival 2023.</p>
                </div>
              </div>
              <span className="text-sm text-gray-400 md:text-base hidden md:block">2023</span>
            </div>
          </div>
          
          <div className="p-4 md:p-6 bg-black/40 backdrop-blur-xl border border-white/10 rounded-xl transition-all duration-300 hover:bg-black/60 hover:border-green-500/30 hover:shadow-lg hover:shadow-green-500/10 hover:-translate-y-1 cursor-pointer">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 md:gap-4">
              <div className="flex items-start gap-3 flex-1">
                <div className="flex flex-col items-center gap-2">
                  <div className="p-2 bg-blue-500/10 border border-blue-500/20 rounded-lg">
                    <Newspaper className="w-5 h-5 text-blue-400" />
                  </div>
                  <span className="text-xs text-gray-400 md:hidden">2020</span>
                </div>
                <div className="flex-1">
                  <h3 className="text-base md:text-lg font-semibold mb-2">Featured in Newspaper</h3>
                  <p className="text-sm md:text-base text-primary mb-2">COVID-19 Chatbot Initiative</p>
                  <p className="text-sm md:text-base text-gray-400">Recognized in national media for developing a chatbot that provided pandemic-related assistance during COVID-19.</p>
                </div>
              </div>
              <span className="text-sm text-gray-400 md:text-base hidden md:block">2020</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};