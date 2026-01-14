import { Button } from "./ui/button";

const brands = [
  {
    name: "Magnum",
    description: "Premium Belgian chocolate ice cream bars",
    image: "https://images.unsplash.com/photo-1629385701021-fcd568a743e8?w=400&h=400&fit=crop",
    color: "from-amber-800 to-amber-600",
  },
  {
    name: "Cornetto",
    description: "Classic cone with chocolate and cream",
    image: "https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?w=400&h=400&fit=crop",
    color: "from-amber-500 to-yellow-400",
  },
  {
    name: "Golden Gaytime",
    description: "Toffee and vanilla coated in honeycomb",
    image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=400&h=400&fit=crop",
    color: "from-yellow-500 to-amber-400",
  },
  {
    name: "Paddle Pop",
    description: "Rainbow flavored frozen treat for kids",
    image: "https://images.unsplash.com/photo-1488900128323-21503983a07e?w=400&h=400&fit=crop",
    color: "from-purple-500 to-pink-400",
  },
];

const BrandsSection = () => {
  return (
    <section id="brands" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16 animate-slide-up">
          <span className="inline-block px-4 py-2 rounded-full bg-brand-lemon/20 text-secondary-foreground font-body font-semibold text-sm mb-4">
            DISCOVER
          </span>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Our <span className="text-gradient">Brands</span>
          </h2>
          <p className="font-body text-muted-foreground text-lg max-w-2xl mx-auto">
            From classic favorites to new innovations, explore our range of delicious ice creams
          </p>
        </div>

        {/* Brands Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {brands.map((brand, index) => (
            <div
              key={brand.name}
              className="group relative bg-card rounded-3xl overflow-hidden shadow-card hover:shadow-glow transition-all duration-500 hover:-translate-y-2 animate-slide-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Image */}
              <div className={`aspect-square bg-gradient-to-br ${brand.color} p-6 flex items-center justify-center`}>
                <img
                  src={brand.image}
                  alt={brand.name}
                  className="w-full h-full object-cover rounded-2xl group-hover:scale-110 transition-transform duration-500"
                />
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="font-display text-xl font-bold text-card-foreground mb-2">
                  {brand.name}
                </h3>
                <p className="font-body text-muted-foreground text-sm mb-4">
                  {brand.description}
                </p>
                <Button variant="outline" size="sm" className="w-full group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                  Explore
                </Button>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <Button variant="default" size="lg">
            View All Ice Creams
          </Button>
        </div>
      </div>
    </section>
  );
};

export default BrandsSection;
