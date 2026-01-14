import { PartyPopper, Users, Cake, Sparkles } from "lucide-react";
import { Button } from "./ui/button";

const packages = [
  {
    icon: Users,
    title: "Small Gathering",
    description: "Perfect for intimate celebrations",
    guests: "Up to 15 guests",
    features: [
      "Choice of 3 flavours",
      "Basic decorations",
      "Party host for 2 hours",
      "Take-home treats",
    ],
  },
  {
    icon: Cake,
    title: "Birthday Bash",
    description: "Make their special day unforgettable",
    guests: "Up to 30 guests",
    features: [
      "Choice of 5 flavours",
      "Themed decorations",
      "Party host for 3 hours",
      "Custom ice cream cake",
      "Party favours",
    ],
    featured: true,
  },
  {
    icon: Sparkles,
    title: "Premium Experience",
    description: "The ultimate celebration package",
    guests: "30+ guests",
    features: [
      "Unlimited flavours",
      "Premium decorations",
      "Dedicated party team",
      "Custom sundae bar",
      "Photography service",
      "Exclusive venue access",
    ],
  },
];

const BookingsSection = () => {
  return (
    <section id="bookings" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16 animate-slide-up">
          <span className="inline-block px-4 py-2 rounded-full bg-brand-lemon/20 text-secondary-foreground font-body font-semibold text-sm mb-4">
            CELEBRATE WITH US
          </span>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            <span className="text-gradient">Party Packages</span>
          </h2>
          <p className="font-body text-muted-foreground text-lg max-w-2xl mx-auto">
            From birthdays to special occasions, we create magical ice cream experiences that your guests 
            will remember forever. Book your celebration today!
          </p>
        </div>

        {/* Packages Grid */}
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto mb-12">
          {packages.map((pkg, index) => (
            <div
              key={pkg.title}
              className={`relative bg-card rounded-3xl overflow-hidden shadow-card hover:shadow-glow transition-all duration-500 hover:-translate-y-2 animate-slide-up ${
                pkg.featured ? "md:-mt-4 md:mb-4 border-2 border-primary" : ""
              }`}
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {pkg.featured && (
                <div className="absolute top-4 right-4 bg-primary text-primary-foreground px-3 py-1 rounded-full text-xs font-body font-semibold">
                  MOST POPULAR
                </div>
              )}

              <div className="p-8">
                {/* Icon */}
                <div className="w-16 h-16 rounded-2xl gradient-hero flex items-center justify-center mb-6">
                  <pkg.icon className="w-8 h-8 text-primary-foreground" />
                </div>

                {/* Title */}
                <h3 className="font-display text-2xl font-bold text-foreground mb-2">
                  {pkg.title}
                </h3>
                <p className="font-body text-muted-foreground text-sm mb-4">
                  {pkg.description}
                </p>

                {/* Guests */}
                <div className="inline-block px-4 py-2 rounded-full bg-muted mb-6">
                  <p className="font-body font-semibold text-foreground text-sm">
                    {pkg.guests}
                  </p>
                </div>

                {/* Features */}
                <div className="space-y-3 mb-8">
                  {pkg.features.map((feature) => (
                    <div key={feature} className="flex items-start gap-2">
                      <div className="w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <div className="w-2 h-2 rounded-full bg-primary" />
                      </div>
                      <p className="font-body text-muted-foreground text-sm">
                        {feature}
                      </p>
                    </div>
                  ))}
                </div>

                {/* CTA */}
                <Button
                  variant={pkg.featured ? "default" : "outline"}
                  className="w-full rounded-full"
                  size="lg"
                >
                  Book This Package
                </Button>
              </div>
            </div>
          ))}
        </div>

        {/* Additional Info */}
        <div className="bg-brand-cream rounded-3xl p-8 md:p-12 text-center animate-scale-in animation-delay-300">
          <div className="flex justify-center mb-6">
            <div className="w-20 h-20 rounded-full gradient-hero flex items-center justify-center">
              <PartyPopper className="w-10 h-10 text-primary-foreground" />
            </div>
          </div>
          <h3 className="font-display text-2xl md:text-3xl font-bold text-foreground mb-4">
            Need Something Custom?
          </h3>
          <p className="font-body text-muted-foreground text-lg mb-8 max-w-2xl mx-auto">
            Have a unique vision for your celebration? We'd love to create a bespoke package 
            tailored to your needs. Get in touch and let's make it happen!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="default" size="lg" className="rounded-full">
              Contact Us
            </Button>
            <Button variant="outline" size="lg" className="rounded-full">
              View Availability
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BookingsSection;

