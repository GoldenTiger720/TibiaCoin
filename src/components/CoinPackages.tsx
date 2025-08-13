import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Check, Star, Coins } from "lucide-react";

const packages = [
  {
    id: 1,
    name: "Starter Pack",
    coins: 100,
    price: 9.99,
    originalPrice: 12.99,
    discount: "23% OFF",
    popular: false,
    features: [
      "100 Tibia Coins",
      "Instant delivery",
      "Email support",
      "Secure payment"
    ]
  },
  {
    id: 2,
    name: "Popular Pack",
    coins: 500,
    price: 39.99,
    originalPrice: 59.99,
    discount: "33% OFF",
    popular: true,
    features: [
      "500 Tibia Coins",
      "Instant delivery",
      "Priority support",
      "Secure payment",
      "Bonus: 50 extra coins"
    ]
  },
  {
    id: 3,
    name: "Premium Pack",
    coins: 1000,
    price: 74.99,
    originalPrice: 119.99,
    discount: "37% OFF",
    popular: false,
    features: [
      "1000 Tibia Coins",
      "Instant delivery",
      "24/7 VIP support",
      "Secure payment",
      "Bonus: 150 extra coins",
      "Special rewards"
    ]
  },
  {
    id: 4,
    name: "Ultimate Pack",
    coins: 2500,
    price: 174.99,
    originalPrice: 299.99,
    discount: "42% OFF",
    popular: false,
    features: [
      "2500 Tibia Coins",
      "Instant delivery",
      "24/7 VIP support",
      "Secure payment",
      "Bonus: 500 extra coins",
      "Exclusive rewards",
      "Account protection"
    ]
  }
];

const CoinPackages = () => {
  return (
    <section className="py-12 sm:py-16 md:py-24 px-4">
      <div className="container mx-auto">
        <div className="text-center mb-8 sm:mb-12 md:mb-16">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-6xl font-bold mb-3 sm:mb-4 bg-gradient-to-r from-primary to-yellow-400 bg-clip-text text-transparent">
            Choose Your Package
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto px-4">
            Select the perfect coin package for your Tibia adventure. All packages include instant delivery and secure payment processing.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 md:gap-8">
          {packages.map((pkg) => (
            <Card 
              key={pkg.id} 
              className={`relative overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-[0_0_40px_rgba(255,215,0,0.2)] ${
                pkg.popular ? 'border-primary shadow-[0_0_30px_rgba(255,215,0,0.15)]' : ''
              }`}
            >
              {pkg.popular && (
                <div className="absolute top-0 left-0 right-0 bg-gradient-to-r from-primary to-yellow-400 text-center py-2">
                  <span className="text-primary-foreground font-bold text-sm flex items-center justify-center">
                    <Star className="h-4 w-4 mr-1" />
                    MOST POPULAR
                  </span>
                </div>
              )}
              
              <CardHeader className={pkg.popular ? 'pt-12' : ''}>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg sm:text-xl md:text-2xl">{pkg.name}</CardTitle>
                  {pkg.discount && (
                    <Badge variant="secondary" className="bg-primary/20 text-primary text-xs">
                      {pkg.discount}
                    </Badge>
                  )}
                </div>
                <CardDescription className="flex items-center text-xl sm:text-2xl md:text-3xl font-bold">
                  <Coins className="h-6 w-6 sm:h-7 sm:w-7 md:h-8 md:w-8 mr-2 text-primary" />
                  {pkg.coins} Coins
                </CardDescription>
              </CardHeader>

              <CardContent>
                <div className="mb-4 sm:mb-6">
                  <div className="flex items-baseline">
                    <span className="text-2xl sm:text-3xl md:text-4xl font-bold text-primary">${pkg.price}</span>
                    {pkg.originalPrice && (
                      <span className="text-sm sm:text-base md:text-lg text-muted-foreground line-through ml-2">
                        ${pkg.originalPrice}
                      </span>
                    )}
                  </div>
                </div>

                <ul className="space-y-3">
                  {pkg.features.map((feature, index) => (
                    <li key={index} className="flex items-center">
                      <Check className="h-4 w-4 text-primary mr-2 flex-shrink-0" />
                      <span className="text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>

              <CardFooter>
                <Button 
                  className={`w-full ${
                    pkg.popular 
                      ? 'bg-gradient-to-r from-primary to-yellow-400 hover:from-yellow-400 hover:to-primary' 
                      : ''
                  }`}
                  variant={pkg.popular ? 'default' : 'outline'}
                  onClick={() => window.location.href = `/checkout?package=${pkg.id}`}
                >
                  Buy Now
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-muted-foreground mb-4">
            Need a custom package? Contact our support team for personalized offers.
          </p>
          <Button variant="outline" size="lg">
            Custom Package Request
          </Button>
        </div>
      </div>
    </section>
  );
};

export default CoinPackages;