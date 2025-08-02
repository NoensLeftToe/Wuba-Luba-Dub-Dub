import { useState, useEffect, useRef } from "react";

const Footer = () => {
  const [isVisible, setIsVisible] = useState(false);
  const footerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (footerRef.current) {
      observer.observe(footerRef.current);
    }

    return () => observer.disconnect();
  }, []);
  return (
    <footer 
      ref={footerRef}
      className={`py-20 px-8 md:px-12 bg-background transition-all duration-1000 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}
    >
      <div className="max-w-4xl mx-auto text-center">
        {/* Main Heading */}
        <div className="mb-16">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-playfair text-foreground mb-4">
            LET'S BE FRIENDS?
          </h2>
          <div className="flex items-center justify-center gap-4 mb-8">
            <div className="w-8 h-px bg-muted-foreground"></div>
            <p className="text-lg font-cormorant italic text-muted-foreground">
              haha jk... unless?
            </p>
            <div className="w-8 h-px bg-muted-foreground"></div>
          </div>
        </div>

        {/* Links Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-8 md:gap-12 mb-16">
          <a 
            href="https://github.com/NoensLeftToe" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-2xl md:text-3xl font-playfair text-foreground hover:text-muted-foreground transition-colors duration-300"
          >
            GitHub
          </a>
          <a 
            href="https://www.linkedin.com/in/sweta-negi-56399017a/" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-2xl md:text-3xl font-playfair text-foreground hover:text-muted-foreground transition-colors duration-300"
          >
            LinkedIn
          </a>
          <a 
            href="mailto:sweta.negi208@gmail.com"
            className="text-2xl md:text-3xl font-playfair text-foreground hover:text-muted-foreground transition-colors duration-300"
          >
            Email
          </a>
          <a 
            href="/resume.pdf"
            target="_blank"
            className="text-2xl md:text-3xl font-playfair text-foreground hover:text-muted-foreground transition-colors duration-300"
          >
            CV
          </a>
          <a 
            href="https://www.figma.com/@sweta"
            target="_blank"
            rel="noopener noreferrer"
            className="text-2xl md:text-3xl font-playfair text-foreground hover:text-muted-foreground transition-colors duration-300"
          >
            Figma
          </a>
          <a 
            href="https://twitter.com/sweta"
            target="_blank"
            rel="noopener noreferrer"
            className="text-2xl md:text-3xl font-playfair text-foreground hover:text-muted-foreground transition-colors duration-300"
          >
            Twitter
          </a>
        </div>

        {/* Bottom Text */}
        <div className="border-t border-muted/30 pt-8">
          <p className="text-sm font-cormorant italic text-muted-foreground">
            Made with love and Next.js by yours truly. This is my only website.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;