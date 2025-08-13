import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Coins, Crown, Gem, Shield, Star, Zap } from "lucide-react";
import Header from "@/components/Header";

const ViewPackages = () => {
  const navigate = useNavigate();

  const packages = [
    {
      id: 1,
      name: "Starter Pack",
      coins: 250,
      price: 24.99,
      bonus: 0,
      popular: false,
      icon: Shield,
      features: [
        "250 Tibia Coins",
        "Instant delivery",
        "24/7 support",
        "Secure payment"
      ]
    },
    {
      id: 2,
      name: "Knight's Bundle",
      coins: 500,
      price: 44.99,
      bonus: 50,
      popular: false,
      icon: Zap,
      features: [
        "500 Tibia Coins",
        "50 Bonus Coins",
        "Priority delivery",
        "Email confirmation"
      ]
    },
    {
      id: 3,
      name: "Ultimate Pack",
      coins: 750,
      price: 64.99,
      bonus: 100,
      popular: true,
      icon: Star,
      features: [
        "750 Tibia Coins",
        "100 Bonus Coins",
        "VIP support",
        "Loyalty points"
      ]
    },
    {
      id: 4,
      name: "Master's Choice",
      coins: 1000,
      price: 84.99,
      bonus: 150,
      popular: false,
      icon: Gem,
      features: [
        "1000 Tibia Coins",
        "150 Bonus Coins",
        "Premium support",
        "Exclusive offers"
      ]
    },
    {
      id: 5,
      name: "Premium Bundle",
      coins: 1500,
      price: 119.99,
      bonus: 300,
      popular: false,
      icon: Crown,
      features: [
        "1500 Tibia Coins",
        "300 Bonus Coins",
        "Priority queue",
        "Special rewards"
      ]
    },
    {
      id: 6,
      name: "Legendary Pack",
      coins: 2500,
      price: 189.99,
      bonus: 500,
      popular: false,
      icon: Coins,
      features: [
        "2500 Tibia Coins",
        "500 Bonus Coins",
        "VIP treatment",
        "Maximum value"
      ]
    }
  ];

  const handleSelectPackage = (pkg: typeof packages[0]) => {
    navigate("/buy-coins", { state: { selectedPackage: pkg.coins.toString() } });
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <div className="container mx-auto px-4 pt-24 pb-12">
        <Button
          variant="ghost"
          onClick={() => navigate("/")}
          className="mb-6"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Home
        </Button>

        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4">Choose Your Package</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Select from our variety of coin packages. The more you buy, the more bonus coins you get!
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {packages.map((pkg) => {
            const Icon = pkg.icon;
            return (
              <Card
                key={pkg.id}
                className={`relative transition-all hover:shadow-lg ${
                  pkg.popular ? "ring-2 ring-primary" : ""
                }`}
              >
                {pkg.popular && (
                  <Badge className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                    Most Popular
                  </Badge>
                )}
                
                <CardHeader className="text-center pb-4">
                  <div className="mx-auto w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                    <Icon className="h-8 w-8 text-primary" />
                  </div>
                  <CardTitle className="text-2xl">{pkg.name}</CardTitle>
                  <CardDescription className="text-lg">
                    {pkg.coins} Coins
                    {pkg.bonus > 0 && (
                      <span className="text-green-600 font-semibold">
                        {" "}+ {pkg.bonus} Bonus
                      </span>
                    )}
                  </CardDescription>
                </CardHeader>
                
                <CardContent>
                  <div className="text-center mb-6">
                    <div className="text-3xl font-bold text-primary">${pkg.price}</div>
                    {pkg.bonus > 0 && (
                      <p className="text-sm text-muted-foreground mt-1">
                        Total: {pkg.coins + pkg.bonus} coins
                      </p>
                    )}
                  </div>
                  
                  <ul className="space-y-2 mb-6">
                    {pkg.features.map((feature, index) => (
                      <li key={index} className="flex items-center text-sm">
                        <div className="w-1.5 h-1.5 bg-primary rounded-full mr-2" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  
                  <Button
                    className="w-full"
                    onClick={() => handleSelectPackage(pkg)}
                    variant={pkg.popular ? "default" : "outline"}
                  >
                    Select Package
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <div className="mt-12 text-center">
          <Card className="max-w-2xl mx-auto bg-primary/5 border-primary/20">
            <CardContent className="p-6">
              <h3 className="text-xl font-semibold mb-2">Why Buy More?</h3>
              <p className="text-muted-foreground">
                Larger packages come with bonus coins, giving you more value for your money. 
                Save up to 20% when you choose our premium packages!
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default ViewPackages;