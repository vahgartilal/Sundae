import { Button } from "./ui/button";

const flavours = [
  {
    name: "Classic Vanilla",
    description: "Rich Madagascar vanilla with a smooth, creamy finish",
    image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=400&h=400&fit=crop",
    color: "bg-amber-100",
  },
  {
    name: "Chocolate Indulgence",
    description: "Belgian dark chocolate with cocoa swirls",
    image: "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?w=400&h=400&fit=crop",
    color: "bg-amber-800",
  },
  {
    name: "Strawberry Dream",
    description: "Fresh strawberries blended with sweet cream",
    image: "https://images.unsplash.com/photo-1501443762994-82bd5dace89a?w=400&h=400&fit=crop",
    color: "bg-pink-300",
  },
  {
    name: "Mint Paradise",
    description: "Cool peppermint with chocolate chips",
    image: "/mintsundae.jpg",
    color: "bg-green-300",
  },
  {
    name: "Salted Caramel",
    description: "Sweet caramel ribbons with sea salt crystals",
    image: "https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?w=400&h=400&fit=crop",
    color: "bg-amber-400",
  },
  {
    name: "Cookie Crumble",
    description: "Vanilla ice cream loaded with cookie chunks",
    image: "https://images.unsplash.com/photo-1488900128323-21503983a07e?w=400&h=400&fit=crop",
    color: "bg-yellow-200",
  },
];

const FlavoursSection = () => {
  return (
    <section id="flavours" className="py-20 bg-brand-cream">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16 animate-slide-up">
          <span className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary font-body font-semibold text-sm mb-4">
            TASTE THE DIFFERENCE
          </span>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Our <span className="text-gradient">Flavours</span>
          </h2>
          <p className="font-body text-muted-foreground text-lg max-w-2xl mx-auto">
            From timeless classics to innovative creations, every flavour is crafted with premium ingredients 
            and a passion for perfection.
          </p>
        </div>

        {/* Flavours Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {flavours.map((flavour, index) => (
            <div
              key={flavour.name}
              className="group relative bg-background rounded-3xl overflow-hidden shadow-card hover:shadow-glow transition-all duration-500 hover:-translate-y-2 animate-slide-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Image */}
              <div className={`aspect-square ${flavour.color} p-6 flex items-center justify-center overflow-hidden`}>
                <img
                  src={flavour.image}
                  alt={flavour.name}
                  className="w-full h-full object-cover rounded-2xl group-hover:scale-110 transition-transform duration-500"
                />
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="font-display text-xl font-bold text-foreground mb-2">
                  {flavour.name}
                </h3>
                <p className="font-body text-muted-foreground text-sm mb-4">
                  {flavour.description}
                </p>
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="w-full rounded-full group-hover:bg-primary group-hover:text-primary-foreground transition-colors"
                >
                  Try This Flavour
                </Button>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <p className="font-body text-muted-foreground mb-6">
            Can't decide? Create your own custom sundae with multiple flavours!
          </p>
          <Button variant="default" size="lg" className="rounded-full">
            Create Your Sundae
          </Button>
        </div>
      </div>
    </section>
  );
};

export default FlavoursSection;

