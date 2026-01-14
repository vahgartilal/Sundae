import { MapPin, Clock, Phone } from "lucide-react";
import { Button } from "./ui/button";

const LocationSection = () => {
  return (
    <section id="location" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Map/Image */}
          <div className="relative animate-scale-in order-2 lg:order-1">
            <div className="relative z-10">
              <div className="aspect-square rounded-3xl overflow-hidden shadow-card">
                <img
                  src="/iceparlour.webp"
                  alt="Sundae Sunday ice cream parlour interior with colourful sundaes on display"
                  className="w-full h-full object-cover"
                />
              </div>
              
              {/* Floating address card */}
              <div className="absolute -bottom-6 -right-6 bg-background rounded-2xl p-6 shadow-card animate-float max-w-xs">
                <div className="flex items-start gap-3">
                  <div className="w-12 h-12 rounded-full gradient-hero flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6 text-primary-foreground" />
                  </div>
                  <div>
                    <p className="font-display font-bold text-foreground mb-1">Visit Us</p>
                    <p className="font-body text-muted-foreground text-sm">
                      123 Sweet Street, Dessert District
                    </p>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Decorative elements */}
            <div className="absolute -top-8 -left-8 w-32 h-32 bg-brand-lemon/30 rounded-full blur-2xl" />
            <div className="absolute -bottom-8 -right-8 w-24 h-24 bg-brand-baby-blue/30 rounded-full blur-2xl" />
          </div>

          {/* Content */}
          <div className="animate-slide-up order-1 lg:order-2">
            <span className="inline-block px-4 py-2 rounded-full bg-brand-lemon/20 text-secondary-foreground font-body font-semibold text-sm mb-4">
              FIND US
            </span>
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
              Visit Our <span className="text-gradient">Parlour</span>
            </h2>
            <p className="font-body text-muted-foreground text-lg mb-8">
              Come experience the magic of Sundae Sunday in person. Our welcoming parlour is the perfect spot 
              to enjoy a scoop, plan your party, or simply soak in the sweet atmosphere.
            </p>

            {/* Info Cards */}
            <div className="space-y-4 mb-8">
              <div className="flex items-start gap-4 p-4 rounded-2xl bg-muted">
                <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-background flex items-center justify-center">
                  <MapPin className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-display text-lg font-bold text-foreground mb-1">
                    Address
                  </h3>
                  <p className="font-body text-muted-foreground text-sm">
                    123 Sweet Street, Dessert District, City 12345
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 rounded-2xl bg-muted">
                <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-background flex items-center justify-center">
                  <Clock className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-display text-lg font-bold text-foreground mb-1">
                    Opening Hours
                  </h3>
                  <p className="font-body text-muted-foreground text-sm">
                    Mon-Thu: 10am - 9pm<br />
                    Fri-Sun: 10am - 11pm
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 rounded-2xl bg-muted">
                <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-background flex items-center justify-center">
                  <Phone className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-display text-lg font-bold text-foreground mb-1">
                    Phone
                  </h3>
                  <p className="font-body text-muted-foreground text-sm">
                    +44 (0)20 1234 5678
                  </p>
                </div>
              </div>
            </div>

            <Button variant="default" size="lg" className="rounded-full">
              Get Directions
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LocationSection;

