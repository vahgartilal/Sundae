import { Mail, Phone, MapPin, Send } from "lucide-react";
import { Button } from "./ui/button";

const ContactSection = () => {
  return (
    <section id="contact" className="py-20 bg-brand-cream">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Contact Info */}
          <div className="animate-slide-up">
            <span className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary font-body font-semibold text-sm mb-4">
              GET IN TOUCH
            </span>
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
              Let's Make Something <span className="text-gradient">Sweet</span>
            </h2>
            <p className="font-body text-muted-foreground text-lg mb-8">
              Whether you have questions about our flavours, want to book a party, or just want to say hello, 
              we'd love to hear from you. Drop us a line and we'll get back to you soon!
            </p>

            {/* Contact Cards */}
            <div className="space-y-4 mb-8">
              <div className="flex items-start gap-4 p-6 rounded-2xl bg-background shadow-soft">
                <div className="flex-shrink-0 w-12 h-12 rounded-xl gradient-hero flex items-center justify-center">
                  <Phone className="w-6 h-6 text-primary-foreground" />
                </div>
                <div>
                  <h3 className="font-display text-lg font-bold text-foreground mb-1">
                    Phone
                  </h3>
                  <p className="font-body text-muted-foreground text-sm">
                    +44 (0)20 1234 5678
                  </p>
                  <p className="font-body text-muted-foreground text-xs mt-1">
                    Mon-Sun: 10am - 9pm
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-6 rounded-2xl bg-background shadow-soft">
                <div className="flex-shrink-0 w-12 h-12 rounded-xl gradient-hero flex items-center justify-center">
                  <Mail className="w-6 h-6 text-primary-foreground" />
                </div>
                <div>
                  <h3 className="font-display text-lg font-bold text-foreground mb-1">
                    Email
                  </h3>
                  <p className="font-body text-muted-foreground text-sm">
                    hello@sundaesunday.com
                  </p>
                  <p className="font-body text-muted-foreground text-xs mt-1">
                    We'll respond within 24 hours
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-6 rounded-2xl bg-background shadow-soft">
                <div className="flex-shrink-0 w-12 h-12 rounded-xl gradient-hero flex items-center justify-center">
                  <MapPin className="w-6 h-6 text-primary-foreground" />
                </div>
                <div>
                  <h3 className="font-display text-lg font-bold text-foreground mb-1">
                    Address
                  </h3>
                  <p className="font-body text-muted-foreground text-sm">
                    123 Sweet Street<br />
                    Dessert District<br />
                    City 12345
                  </p>
                </div>
              </div>
            </div>

            {/* Social/Additional Info */}
            <div className="p-6 rounded-2xl bg-background">
              <h3 className="font-display text-lg font-bold text-foreground mb-3">
                Follow Our Sweet Journey
              </h3>
              <p className="font-body text-muted-foreground text-sm mb-4">
                Stay updated with our latest flavours, special offers, and behind-the-scenes moments.
              </p>
              <div className="flex gap-3">
                <Button variant="outline" size="sm" className="rounded-full">
                  Instagram
                </Button>
                <Button variant="outline" size="sm" className="rounded-full">
                  Facebook
                </Button>
                <Button variant="outline" size="sm" className="rounded-full">
                  Twitter
                </Button>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="animate-scale-in animation-delay-200">
            <div className="bg-background rounded-3xl p-8 shadow-card">
              <h3 className="font-display text-2xl font-bold text-foreground mb-6">
                Send Us a Message
              </h3>
              
              <form className="space-y-6">
                <div>
                  <label htmlFor="name" className="font-body font-semibold text-foreground text-sm mb-2 block">
                    Your Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    className="w-full px-4 py-3 rounded-xl border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary font-body text-foreground"
                    placeholder="John Smith"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="font-body font-semibold text-foreground text-sm mb-2 block">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    className="w-full px-4 py-3 rounded-xl border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary font-body text-foreground"
                    placeholder="john@example.com"
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="font-body font-semibold text-foreground text-sm mb-2 block">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    className="w-full px-4 py-3 rounded-xl border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary font-body text-foreground"
                    placeholder="+44 (0)20 1234 5678"
                  />
                </div>

                <div>
                  <label htmlFor="subject" className="font-body font-semibold text-foreground text-sm mb-2 block">
                    Subject
                  </label>
                  <select
                    id="subject"
                    className="w-full px-4 py-3 rounded-xl border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary font-body text-foreground"
                  >
                    <option>General Enquiry</option>
                    <option>Party Booking</option>
                    <option>Custom Order</option>
                    <option>Feedback</option>
                    <option>Other</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="font-body font-semibold text-foreground text-sm mb-2 block">
                    Message
                  </label>
                  <textarea
                    id="message"
                    rows={5}
                    className="w-full px-4 py-3 rounded-xl border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary font-body text-foreground resize-none"
                    placeholder="Tell us how we can help..."
                  />
                </div>

                <Button type="submit" variant="default" size="lg" className="w-full rounded-full">
                  <Send className="w-5 h-5 mr-2" />
                  Send Message
                </Button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;


