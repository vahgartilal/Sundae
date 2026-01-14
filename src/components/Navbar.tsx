import { useState } from "react";
import { Menu, X, Search } from "lucide-react";
import { Button } from "./ui/button";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [logoError, setLogoError] = useState(false);
  const [logoSrc, setLogoSrc] = useState("/logos/Sundaelogo.png");

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-foreground text-background backdrop-blur-md">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20 md:h-24">
          {/* Desktop Left Navigation (Flavours + Our Story) */}
          <div className="hidden md:flex flex-1 items-center gap-8">
            <a
              href="#flavours"
              className="font-body font-semibold text-background hover:text-primary transition-colors"
            >
              Flavours
            </a>
            <a
              href="#story"
              className="font-body font-semibold text-background hover:text-primary transition-colors"
            >
              Our Story
            </a>
          </div>

          {/* Center Logo */}
          <a href="#" className="flex items-center justify-center">
            {!logoError ? (
              <img
                src={logoSrc}
                alt="Sundae Sunday"
                className="h-14 md:h-20 w-auto"
                onError={() => {
                  setLogoError(true);
                }}
              />
            ) : (
              <div className="w-12 h-12 rounded-full gradient-hero flex items-center justify-center">
                <span className="text-primary-foreground font-display font-bold text-lg">
                  SS
                </span>
              </div>
            )}
          </a>

          {/* Desktop Right Navigation (Location, Bookings, Contact, Search) */}
          <div className="hidden md:flex flex-1 items-center justify-end gap-8">
            <a
              href="#location"
              className="font-body font-semibold text-background hover:text-primary transition-colors"
            >
              Location
            </a>
            <a
              href="#bookings"
              className="font-body font-semibold text-background hover:text-primary transition-colors"
            >
              Bookings
            </a>
            <a
              href="#contact"
              className="font-body font-semibold text-background hover:text-primary transition-colors"
            >
              Contact
            </a>
            <button
              onClick={() => setSearchOpen(!searchOpen)}
              className="p-2 rounded-full hover:bg-background/20 transition-colors"
              aria-label="Search"
            >
              <Search className="w-5 h-5 text-background" />
            </button>

            {/* Mobile Menu Button (shown only on small screens) */}
            <button
              className="md:hidden p-2 ml-2"
              onClick={() => setIsOpen(!isOpen)}
              aria-label="Toggle menu"
            >
              {isOpen ? (
                <X className="w-6 h-6 text-background" />
              ) : (
                <Menu className="w-6 h-6 text-background" />
              )}
            </button>
          </div>

          {/* Mobile Menu Button (fallback if flex-1 right block is hidden) */}
          <button
            className="md:hidden p-2"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? (
              <X className="w-6 h-6 text-background" />
            ) : (
              <Menu className="w-6 h-6 text-background" />
            )}
          </button>
        </div>

        {/* Search Bar */}
        {searchOpen && (
          <div className="hidden md:block pb-3 animate-slide-up">
            <input
              type="text"
              placeholder="Search ice creams..."
              className="w-full max-w-md mx-auto block px-4 py-2 rounded-full border border-border bg-muted focus:outline-none focus:ring-2 focus:ring-primary font-body"
            />
          </div>
        )}

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden py-4 border-t border-background/20 animate-slide-up">
            <div className="flex flex-col gap-4">
              <a
                href="#location"
                className="font-body font-semibold text-background hover:text-primary transition-colors py-2"
              >
                Location
              </a>
              <a
                href="#flavours"
                className="font-body font-semibold text-background hover:text-primary transition-colors py-2"
              >
                Flavours
              </a>
              <a
                href="#bookings"
                className="font-body font-semibold text-background hover:text-primary transition-colors py-2"
              >
                Bookings
              </a>
              <a
                href="#story"
                className="font-body font-semibold text-background hover:text-primary transition-colors py-2"
              >
                Our Story
              </a>
              <a
                href="#contact"
                className="font-body font-semibold text-background hover:text-primary transition-colors py-2"
              >
                Contact
              </a>
              <input
                type="text"
                placeholder="Search ice creams..."
                className="px-4 py-2 rounded-full border border-border bg-muted focus:outline-none focus:ring-2 focus:ring-primary font-body"
              />
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
