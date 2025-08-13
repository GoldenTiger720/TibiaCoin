import { Shield, Zap, Headphones, CreditCard, Lock, Trophy } from "lucide-react";

const features = [
  {
    icon: Shield,
    title: "100% Secure Transactions",
    description: "Your payments are protected with bank-level security and SSL encryption. We never store your payment information."
  },
  {
    icon: Zap,
    title: "Instant Delivery",
    description: "Receive your Tibia Coins immediately after payment confirmation. No waiting, no delays - start playing right away."
  },
  {
    icon: Headphones,
    title: "24/7 Customer Support",
    description: "Our dedicated support team is available around the clock to help you with any questions or issues."
  },
  {
    icon: CreditCard,
    title: "Multiple Payment Options",
    description: "Pay with credit card, PIX, or other convenient payment methods. Choose what works best for you."
  },
  {
    icon: Lock,
    title: "Account Safety Guaranteed",
    description: "All coin transfers are done through official Tibia methods. Your account safety is our top priority."
  },
  {
    icon: Trophy,
    title: "Best Market Prices",
    description: "We offer the most competitive prices in the market with regular discounts and special promotions."
  }
];

const Features = () => {
  return (
    <section className="py-24 px-4 bg-card/50">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-6xl font-bold mb-4 bg-gradient-to-r from-primary to-yellow-400 bg-clip-text text-transparent">
            Why Choose Us?
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            We provide the most reliable and secure Tibia Coin service with unmatched customer satisfaction.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="group p-8 rounded-xl bg-card border border-border hover:border-primary/50 transition-all duration-300 hover:shadow-[0_0_30px_rgba(255,215,0,0.1)] hover:scale-105"
            >
              <div className="mb-6">
                <div className="w-16 h-16 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                  <feature.icon className="h-8 w-8 text-primary" />
                </div>
              </div>
              
              <h3 className="text-xl font-semibold mb-3 text-foreground">
                {feature.title}
              </h3>
              
              <p className="text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        {/* Stats section */}
        <div className="mt-20 grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
          <div className="space-y-2">
            <div className="text-4xl lg:text-5xl font-bold text-primary">50K+</div>
            <div className="text-muted-foreground">Happy Customers</div>
          </div>
          <div className="space-y-2">
            <div className="text-4xl lg:text-5xl font-bold text-primary">1M+</div>
            <div className="text-muted-foreground">Coins Delivered</div>
          </div>
          <div className="space-y-2">
            <div className="text-4xl lg:text-5xl font-bold text-primary">99.9%</div>
            <div className="text-muted-foreground">Success Rate</div>
          </div>
          <div className="space-y-2">
            <div className="text-4xl lg:text-5xl font-bold text-primary">24/7</div>
            <div className="text-muted-foreground">Support Available</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;