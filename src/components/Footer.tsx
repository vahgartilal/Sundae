import { useState } from "react";
import { Facebook, Instagram, Twitter, Youtube } from "lucide-react";

const Footer = () => {
  const [logoError, setLogoError] = useState(false);
  const [logoSrc, setLogoSrc] = useState("/logos/Sundaelogo.png");

  return (
    <footer className="bg-foreground text-background py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          {/* Logo & Description */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              {!logoError ? (
                <img
                  src={logoSrc}
                  alt="Sundae Sunday"
                  className="h-[72px] w-auto"
                  onError={() => {
                    setLogoError(true);
                  }}
                />
              ) : (
                <div className="w-10 h-10 rounded-full gradient-hero flex items-center justify-center">
                  <span className="text-primary-foreground font-display font-bold text-lg">SS</span>
                </div>
              )}
            </div>
            <p className="font-body text-background/70 max-w-sm">
              Creating unforgettable ice cream experiences for every celebration. Discover our delicious flavours and book your next party.
            </p>
            
            {/* Social Links */}
            <div className="flex gap-4 mt-6">
              {[Facebook, Instagram, Twitter, Youtube].map((Icon, index) => (
                <a
                  key={index}
                  href="#"
                  className="w-10 h-10 rounded-full bg-background/10 flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors"
                >
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-display font-bold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2 font-body">
              <li><a href="#location" className="text-background/70 hover:text-brand-lemon transition-colors">Location</a></li>
              <li><a href="#flavours" className="text-background/70 hover:text-brand-lemon transition-colors">Flavours</a></li>
              <li><a href="#bookings" className="text-background/70 hover:text-brand-lemon transition-colors">Bookings</a></li>
              <li><a href="#story" className="text-background/70 hover:text-brand-lemon transition-colors">Our Story</a></li>
              <li><a href="#contact" className="text-background/70 hover:text-brand-lemon transition-colors">Contact</a></li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="font-display font-bold text-lg mb-4">Legal</h3>
            <ul className="space-y-2 font-body">
              <li><a href="#" className="text-background/70 hover:text-brand-lemon transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="text-background/70 hover:text-brand-lemon transition-colors">Terms of Use</a></li>
              <li><a href="#" className="text-background/70 hover:text-brand-lemon transition-colors">Cookie Preferences</a></li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-background/20 text-center font-body text-background/60 text-sm">
          <p>© {new Date().getFullYear()} Sundae Sunday. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
