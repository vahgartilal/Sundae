import { Heart, Clock, Sparkles } from "lucide-react";
import { Button } from "./ui/button";

const features = [
  {
    icon: Clock,
    title: "Our History",
    description: "Over 100 years of making moments sweeter with every scoop",
    link: "#history",
  },
  {
    icon: Heart,
    title: "Happiness Manifesto",
    description: "Our commitment to spreading joy one ice cream at a time",
    link: "#manifesto",
  },
  {
    icon: Sparkles,
    title: "Quality Promise",
    description: "Using only the finest ingredients for unforgettable taste",
    link: "#quality",
  },
];

const AboutSection = () => {
  return (
    <section id="story" className="py-20 bg-brand-cream">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Content */}
          <div className="animate-slide-up">
            <span className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary font-body font-semibold text-sm mb-4">
              OUR STORY
            </span>
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
              The Story of <span className="text-gradient">Sundae Sunday</span>
            </h2>
            <p className="font-body text-muted-foreground text-lg mb-8">
              Born from a passion for creating unforgettable ice cream experiences, Sundae Sunday brings joy to every celebration. 
              Our commitment to quality ingredients and creative flavours has made us the go-to destination for ice cream lovers 
              and party planners alike.
            </p>

            {/* Features */}
            <div className="space-y-4">
              {features.map((feature, index) => (
                <a
                  key={feature.title}
                  href={feature.link}
                  className="group flex items-start gap-4 p-4 rounded-2xl bg-background hover:shadow-soft transition-all duration-300 hover:-translate-x-1 animate-slide-up"
                  style={{ animationDelay: `${index * 100 + 200}ms` }}
                >
                  <div className="flex-shrink-0 w-12 h-12 rounded-xl gradient-hero flex items-center justify-center group-hover:scale-110 transition-transform">
                    <feature.icon className="w-6 h-6 text-primary-foreground" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-bold text-foreground mb-1 group-hover:text-primary transition-colors">
                      {feature.title}
                    </h3>
                    <p className="font-body text-muted-foreground text-sm">
                      {feature.description}
                    </p>
                  </div>
                </a>
              ))}
            </div>

            <div className="mt-8">
              <Button variant="default" size="lg">
                Learn More About Us
              </Button>
            </div>
          </div>

          {/* Image/Visual */}
          <div className="relative animate-scale-in animation-delay-300">
            <div className="relative z-10">
              <div className="aspect-square rounded-3xl overflow-hidden shadow-card">
                <img
                  src="https://images.unsplash.com/photo-1570197788417-0e82375c9371?w=600&h=600&fit=crop"
                  alt="Ice cream factory"
                  className="w-full h-full object-cover"
                />
              </div>
              
              {/* Floating badge */}
              <div className="absolute -bottom-6 -left-6 bg-background rounded-2xl p-4 shadow-card animate-float">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full gradient-hero flex items-center justify-center">
                    <span className="font-display font-bold text-primary-foreground text-lg">100+</span>
                  </div>
                  <div>
                    <p className="font-display font-bold text-foreground">Years</p>
                    <p className="font-body text-muted-foreground text-sm">of Excellence</p>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Decorative elements */}
            <div className="absolute -top-8 -right-8 w-32 h-32 bg-brand-lemon/30 rounded-full blur-2xl" />
            <div className="absolute -bottom-8 -left-8 w-24 h-24 bg-brand-baby-blue/30 rounded-full blur-2xl" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
