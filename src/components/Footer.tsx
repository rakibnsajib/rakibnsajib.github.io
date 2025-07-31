import { Github, Twitter, Mail, Linkedin } from "lucide-react";
import { Button } from "./ui/button";

const Footer = () => {
  return (
    <footer className="w-full py-6 md:py-12 mt-8 md:mt-20">
      <div className="container px-4">
        <div className="glass glass-hover rounded-xl p-4 md:p-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 md:gap-8">
            <div className="space-y-3 md:space-y-4">
              <h3 className="mono-title text-lg">Rakib Hossain Sajib</h3>
              <p className="mono-text text-sm text-muted-foreground leading-relaxed">
                ML Engineer & AI Researcher building innovative solutions for real-world challenges.
              </p>
              <div className="flex space-x-4">
                <Button variant="ghost" size="icon" asChild>
                  <a href="mailto:rakibnsajib@gmail.com" target="_blank" rel="noopener noreferrer">
                    <Mail className="w-4 h-4" />
                  </a>
                </Button>
                <Button variant="ghost" size="icon" asChild>
                  <a href="https://github.com/rakibnsajib" target="_blank" rel="noopener noreferrer">
                    <Github className="w-4 h-4" />
                  </a>
                </Button>
                <Button variant="ghost" size="icon" asChild>
                  <a href="https://linkedin.com/in/rakibnsajib" target="_blank" rel="noopener noreferrer">
                    <Linkedin className="w-4 h-4" />
                  </a>
                </Button>
                <Button variant="ghost" size="icon" asChild>
                  <a href="https://www.kaggle.com/rakibhossainsajib" target="_blank" rel="noopener noreferrer">
                    <span className="w-4 h-4 flex items-center justify-center font-bold text-sm">k</span>
                  </a>
                </Button>
              </div>
            </div>

            <div className="space-y-4 hidden md:block">
              <h4 className="mono-title text-base">Research</h4>
              <ul className="space-y-2">
                <li>
                  <a href="#projects" className="mono-text text-sm text-muted-foreground hover:text-primary transition-colors">
                    Projects
                  </a>
                </li>
                <li>
                  <a href="#experience" className="mono-text text-sm text-muted-foreground hover:text-primary transition-colors">
                    Publications
                  </a>
                </li>
              </ul>
            </div>

            <div className="space-y-4 hidden md:block">
              <h4 className="mono-title text-base">Expertise</h4>
              <ul className="space-y-2">
                <li>
                  <a href="#" className="mono-text text-sm text-muted-foreground hover:text-primary transition-colors">
                    Computer Vision
                  </a>
                </li>
                <li>
                  <a href="#" className="mono-text text-sm text-muted-foreground hover:text-primary transition-colors">
                    Biomedical AI
                  </a>
                </li>
              </ul>
            </div>

            <div className="space-y-4 hidden md:block">
              <h4 className="mono-title text-base">Contact</h4>
              <ul className="space-y-2">
                <li>
                  <a href="mailto:rakibnsajib@gmail.com" className="mono-text text-sm text-muted-foreground hover:text-primary transition-colors">
                    rakibnsajib@gmail.com
                  </a>
                </li>
                <li>
                  <a href="tel:+8801823517770" className="mono-text text-sm text-muted-foreground hover:text-primary transition-colors">
                    +880 182 351 7770
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-4 md:mt-8 pt-4 md:pt-8 border-t border-white/10">
            <p className="mono-text text-sm text-muted-foreground text-center">
              © {new Date().getFullYear()} Rakib Hossain Sajib. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;