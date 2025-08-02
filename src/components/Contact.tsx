import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useState, useEffect, useRef } from "react";
import { useToast } from "@/hooks/use-toast";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [isVisible, setIsVisible] = useState(false);
  const { toast } = useToast();
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    toast({
      title: "Message received!",
      description: `Thank you ${formData.name}! I'll get back to you at ${formData.email} soon.`,
    });
    setFormData({ name: '', email: '', message: '' });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  return (
    <section 
      ref={sectionRef}
      id="contact" 
      className={`relative py-16 md:py-20 px-8 md:px-12 bg-background overflow-hidden transition-all duration-1000 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}
    >
      {/* Tetris Animation Background */}
      <div className="absolute inset-0 opacity-10">
        <div className="tetris-block block-1"></div>
        <div className="tetris-block block-2"></div>
        <div className="tetris-block block-3"></div>
        <div className="tetris-block block-4"></div>
        <div className="tetris-block block-5"></div>
      </div>

      <div className="relative max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-playfair text-foreground mb-6">
            Contact
          </h2>
          <div className="flex items-center justify-center gap-4">
            <div className="w-12 h-px bg-muted-foreground"></div>
            <p className="text-lg font-cormorant italic text-muted-foreground">
              Let's create something beautiful together
            </p>
            <div className="w-12 h-px bg-muted-foreground"></div>
          </div>
        </div>
        
        <div className="grid md:grid-cols-2 gap-16">
          {/* Contact Form */}
          <div className="space-y-8">
            <div className="text-center md:text-left">
              <h3 className="text-2xl font-playfair text-foreground mb-2">Send me a message</h3>
              <p className="font-cormorant italic text-muted-foreground">I'd love to hear from you</p>
            </div>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <label className="text-sm font-cormorant italic text-muted-foreground tracking-wide">Name</label>
                <Input
                  type="text"
                  name="name"
                  placeholder="Your beautiful name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="bg-background border-muted/50 rounded-none border-0 border-b-2 px-0 py-3 focus-visible:ring-0 focus-visible:border-foreground transition-colors font-cormorant text-lg"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-cormorant italic text-muted-foreground tracking-wide">Email</label>
                <Input
                  type="email"
                  name="email"
                  placeholder="your.email@domain.com"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="bg-background border-muted/50 rounded-none border-0 border-b-2 px-0 py-3 focus-visible:ring-0 focus-visible:border-foreground transition-colors font-cormorant text-lg"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-cormorant italic text-muted-foreground tracking-wide">Message</label>
                <Textarea
                  name="message"
                  placeholder="Tell me about your project, ideas, or just say hello..."
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  className="bg-background border-muted/50 rounded-none border-2 p-4 focus-visible:ring-0 focus-visible:border-foreground transition-colors resize-none font-cormorant text-lg"
                />
              </div>
              <Button 
                type="submit"
                className="w-full bg-foreground text-background hover:bg-foreground/90 rounded-none py-6 text-lg font-cormorant tracking-wide transition-all duration-300 hover:scale-[1.02]"
              >
                Send Message ✦
              </Button>
            </form>
          </div>

          {/* Contact Info */}
          <div className="space-y-12">
            <div className="text-center md:text-left">
              <h3 className="text-2xl font-playfair text-foreground mb-2">Get in touch</h3>
              <p className="font-cormorant italic text-muted-foreground">Other ways to reach me</p>
            </div>
            
            <div className="space-y-8">
              <div className="border border-muted/30 p-6 hover:border-muted/60 transition-colors">
                <h4 className="font-playfair text-lg text-foreground mb-3">Email</h4>
                <a 
                  href="mailto:sweta.negi208@gmail.com" 
                  className="font-cormorant italic text-muted-foreground hover:text-foreground transition-colors text-lg"
                >
                  sweta.negi208@gmail.com
                </a>
              </div>
              
              <div className="border border-muted/30 p-6 hover:border-muted/60 transition-colors">
                <h4 className="font-playfair text-lg text-foreground mb-3">Phone</h4>
                <p className="font-cormorant italic text-muted-foreground text-lg">
                  +91 9154417614
                </p>
              </div>
              
              <div className="border border-muted/30 p-6 hover:border-muted/60 transition-colors">
                <h4 className="font-playfair text-lg text-foreground mb-3">Location</h4>
                <p className="font-cormorant italic text-muted-foreground text-lg">
                  Hyderabad, India
                </p>
              </div>
            </div>
            
            <div className="space-y-4">
              <h4 className="font-playfair text-lg text-foreground">Follow me</h4>
              <div className="flex flex-wrap gap-4">
                <a 
                  href="https://github.com/NoensLeftToe" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="px-4 py-2 border border-muted/50 font-cormorant italic text-muted-foreground hover:text-foreground hover:border-foreground transition-colors"
                >
                  GitHub
                </a>
                <a 
                  href="https://www.linkedin.com/in/sweta-negi-56399017a/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="px-4 py-2 border border-muted/50 font-cormorant italic text-muted-foreground hover:text-foreground hover:border-foreground transition-colors"
                >
                  LinkedIn
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;