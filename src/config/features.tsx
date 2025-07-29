import { Brain, Shield, Bot, Activity } from "lucide-react";

export const features = [
  {
    title: "RecipeBot: RAG-Based Multimodal Assistant",
    description: "Built a Retrieval-Augmented Generation chatbot with FAISS for similarity search, Flask backend with LLaMA-4, and Streamlit frontend.",
    icon: <Bot className="w-6 h-6" />,
    image: "/lovable-uploads/86329743-ee49-4f2e-96f7-50508436273d.png",
    githubUrl: "https://github.com/rakibnsajib/Recipebot"
  },
  {
    title: "DDoS Defense System",
    description: "Designed multiclass and multidimensional DDoS attack detection using CICDDoS2019 dataset with Random Forest, XGBoost, MLP, KNN, and Extra Trees.",
    icon: <Shield className="w-6 h-6" />,
    image: "/lovable-uploads/7335619d-58a9-41ad-a233-f7826f56f3e9.png",
    githubUrl: "https://github.com/rakibnsajib/DDoS-Defense-A-Multiclass-and-Multidimensional-Detection-System-with-Diverse-Machine-Learning-Models"
  },
  {
    title: "MediBot: AI-Powered Doctor",
    description: "Built a real-time medical assistant using Gradio, LLaMA 3.2 Vision model, Whisper, and ElevenLabs/gTTS for image-based diagnosis and voice feedback.",
    icon: <Activity className="w-6 h-6" />,
    image: "/lovable-uploads/b6436838-5c1a-419a-9cdc-1f9867df073d.png",
    githubUrl: "https://github.com/rakibnsajib/MediBot-AI-Doctor-with-Vision-and-Voice"
  }
];