import ThemeToggle from "./ThemeToggle";
import { useState } from "react";

const Hero = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="min-h-screen bg-cover bg-center bg-no-repeat text-foreground relative"
        style={{ backgroundImage: "url('/hmm.jpg')" }}
    >
      <ThemeToggle />
      {/* Sticky Top Header */}
      <div className="sticky top-0 z-40 bg-background/95 backdrop-blur-sm border-b border-border/20">
        <div className="flex flex-col md:flex-row justify-between items-start p-8 md:p-12 space-y-4 md:space-y-0">
          {/* Left: Name and Title */}
          <div className="space-y-1">
            <h1 className="text-lg md:text-xl font-playfair text-foreground">
              Sweta Negi
            </h1>
            <p className="text-lg md:text-xl font-cormorant italic text-foreground">
              Full Stack Developer
            </p>
          </div>
          
          {/* Center: Location */}
          <div className="flex-1 text-center">
            <p className="text-lg md:text-xl font-cormorant italic text-foreground">
              Currently based in
            </p>
            <p className="text-lg md:text-xl font-cormorant italic text-foreground">
              Hyderabad, India
            </p>
          </div>
          
          {/* Right: Navigation */}
          <div className="flex flex-col space-y-2 text-right">
           
            <a 
              href="mailto:sweta.negi208@gmail.com"
              className="text-lg md:text-xl font-cormorant italic text-foreground hover:opacity-70 transition-opacity"
            >
              Email
            </a>
            <a 
              href="https://drive.google.com/file/d/1G7tkKk0vcIYMxAdUYg1XUPo9jiA6UA71/view"
              target="_blank"
              className="text-lg md:text-xl font-cormorant italic text-foreground hover:opacity-70 transition-opacity"
            >
              Resume
            </a>
            <a 
              href="https://www.linkedin.com/in/sweta-negi-56399017a/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-lg md:text-xl font-cormorant italic text-foreground hover:opacity-70 transition-opacity"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </div>
      
      {/* Main Content */}
      <div className="px-8 md:px-12 pt-16 md:pt-24">
        <div className="space-y-8 md:space-y-12">
          {/* Large Introduction */}
          <h2 className="text-4xl md:text-6xl lg:text-7xl font-playfair text-foreground leading-tight">
            Call me Sweta.
          </h2>
          
          {/* Description */}
          <div className="space-y-4 text-lg md:text-xl font-cormorant italic text-foreground leading-relaxed max-w-3xl">
            <p>
              Full Stack Developer Committed to crafting clean, interactive interfaces that seamlessly integrate. previously interned at{" "}
              <a 
                href="#" 
                className="underline hover:opacity-70 transition-opacity"
              >
                Zenith Studio
              </a>
              .
            </p>
          </div>
        </div>
      </div>
      
    </section>
  );
};

export default Hero;