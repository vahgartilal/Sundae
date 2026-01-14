import { useState } from "react";
import { Button } from "./ui/button";

const Hero = () => {
  const [logoError, setLogoError] = useState(false);
  const [logoSrc, setLogoSrc] = useState("/logos/Sundaelogo.png");

  return (
    <section className="relative min-h-screen hearts-pattern flex items-center justify-center overflow-hidden pt-24 md:pt-28">

      <div className="container mx-auto px-4 py-12 md:py-20">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Content */}
          <div className="text-center lg:text-left animate-slide-up">
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground mb-6 leading-tight flex items-center justify-center lg:justify-start gap-3 flex-wrap">
              Welcome to{" "}
              {!logoError ? (
                <img
                  src={logoSrc}
                  alt="Sundae Sunday"
                  className="h-12 md:h-16 lg:h-20 w-auto inline-block"
                  onError={() => {
                    setLogoError(true);
                  }}
                />
              ) : (
                <span className="text-brand-lemon drop-shadow-lg">
                  Sundae Sunday
                </span>
              )}
            </h1>
            <p className="font-body text-lg md:text-xl text-primary-foreground/90 mb-8 max-w-xl mx-auto lg:mx-0">
              Here at Sundae Sunday, we create unforgettable ice cream experiences.
              Discover our delicious flavours and book your next celebration!
            </p>
            <Button variant="hero" size="lg" asChild>
              <a href="#brands">
                CLICK HERE FOR MORE DETAILS
              </a>
            </Button>
          </div>

          {/* Ice Cream Image */}
          <div className="relative animate-scale-in animation-delay-200">
            <div className="relative z-10 flex justify-center">
              <img
                src="https://assets.unileversolutions.com/v1/124475667.jpg"
                alt="Delicious ice cream treats including Magnum, Cornetto, and Golden Gaytime"
                className="w-full max-w-lg object-contain drop-shadow-2xl animate-float"
              />
            </div>
            {/* Glow effect behind image */}
            <div className="absolute inset-0 bg-[#FFF700]/30 blur-3xl rounded-full scale-75" />
          </div>
        </div>
      </div>

      {/* Wave divider */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg
          viewBox="0 0 1440 120"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full"
        >
          <path
            d="M0 120L60 110C120 100 240 80 360 70C480 60 600 60 720 65C840 70 960 80 1080 85C1200 90 1320 90 1380 90L1440 90V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z"
            fill="hsl(var(--background))"
          />
        </svg>
      </div>
    </section>
  );
};

export default Hero;
