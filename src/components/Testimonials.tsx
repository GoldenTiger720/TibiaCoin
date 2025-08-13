import { Card, CardContent } from "@/components/ui/card";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Marcus Silva",
    level: "Level 847 Knight",
    content: "Amazing service! I've been buying coins here for over a year and never had any issues. Fast delivery and great prices.",
    rating: 5,
    avatar: "MS"
  },
  {
    name: "Ana Costa",
    level: "Level 623 Sorcerer",
    content: "The customer support is incredible. They helped me with my purchase at 3 AM and solved everything quickly!",
    rating: 5,
    avatar: "AC"
  },
  {
    name: "João Pedro",
    level: "Level 901 Paladin",
    content: "Best place to buy Tibia Coins. Secure, fast, and reliable. I recommend it to all my guild members.",
    rating: 5,
    avatar: "JP"
  },
  {
    name: "Carla Mendes",
    level: "Level 456 Druid",
    content: "I was skeptical at first, but after my first purchase I became a loyal customer. Excellent service!",
    rating: 5,
    avatar: "CM"
  },
  {
    name: "Rafael Santos",
    level: "Level 1001 Knight",
    content: "The instant delivery is real! Got my coins in less than 5 minutes. Will definitely buy again.",
    rating: 5,
    avatar: "RS"
  },
  {
    name: "Fernanda Lima",
    level: "Level 734 Sorcerer",
    content: "Great prices and amazing bonuses. The extra coins in premium packages are really worth it!",
    rating: 5,
    avatar: "FL"
  }
];

const Testimonials = () => {
  return (
    <section className="py-24 px-4">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-6xl font-bold mb-4 bg-gradient-to-r from-primary to-yellow-400 bg-clip-text text-transparent">
            What Our Players Say
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Join thousands of satisfied Tibia players who trust us for their coin purchases.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card 
              key={index}
              className="relative overflow-hidden border border-border hover:border-primary/50 transition-all duration-300 hover:shadow-[0_0_20px_rgba(255,215,0,0.1)] hover:scale-105"
            >
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-1">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-primary text-primary" />
                    ))}
                  </div>
                  <Quote className="h-6 w-6 text-primary/50" />
                </div>
                
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  "{testimonial.content}"
                </p>
                
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 rounded-full bg-primary/20 border border-primary/30 flex items-center justify-center">
                    <span className="text-sm font-bold text-primary">
                      {testimonial.avatar}
                    </span>
                  </div>
                  <div>
                    <div className="font-semibold text-foreground">
                      {testimonial.name}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {testimonial.level}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Trust badges */}
        <div className="mt-16 flex flex-wrap justify-center items-center gap-8 opacity-60">
          <div className="text-2xl font-bold">Trustpilot ★★★★★</div>
          <div className="text-2xl font-bold">PayPal Verified</div>
          <div className="text-2xl font-bold">SSL Secured</div>
          <div className="text-2xl font-bold">5000+ Reviews</div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;