import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { ArrowLeft, Coins, CreditCard, ShoppingCart } from "lucide-react";
import Header from "@/components/Header";
import { useToast } from "@/hooks/use-toast";

const BuyCoins = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [selectedPackage, setSelectedPackage] = useState("250");
  const [characterName, setCharacterName] = useState("");
  const [world, setWorld] = useState("");
  const [email, setEmail] = useState("");

  const packages = [
    { coins: 250, price: 24.99, bonus: 0 },
    { coins: 500, price: 44.99, bonus: 50 },
    { coins: 750, price: 64.99, bonus: 100 },
    { coins: 1000, price: 84.99, bonus: 150 },
    { coins: 1500, price: 119.99, bonus: 300 },
    { coins: 2500, price: 189.99, bonus: 500 },
  ];

  const handlePurchase = () => {
    if (!characterName || !world || !email) {
      toast({
        title: "Missing Information",
        description: "Please fill in all required fields.",
        variant: "destructive",
      });
      return;
    }

    const selectedPkg = packages.find(pkg => pkg.coins.toString() === selectedPackage);
    if (!selectedPkg) return;

    // Store order details
    const order = {
      id: `ORD-${Date.now()}`,
      date: new Date().toISOString(),
      character: characterName,
      world: world,
      email: email,
      packageName: `${selectedPkg.coins} Coins Package`,
      coins: selectedPkg.coins + selectedPkg.bonus,
      amount: selectedPkg.price,
      paymentMethod: "pending",
      deliveryStatus: "pending"
    };

    localStorage.setItem("pendingOrder", JSON.stringify(order));
    navigate("/checkout");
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

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Package Selection */}
          <div>
            <h1 className="text-3xl font-bold mb-6">Select Your Coin Package</h1>
            
            <RadioGroup
              value={selectedPackage}
              onValueChange={setSelectedPackage}
              className="space-y-4"
            >
              {packages.map((pkg) => (
                <Card
                  key={pkg.coins}
                  className={`cursor-pointer transition-all ${
                    selectedPackage === pkg.coins.toString()
                      ? "ring-2 ring-primary"
                      : ""
                  }`}
                  onClick={() => setSelectedPackage(pkg.coins.toString())}
                >
                  <CardHeader className="pb-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <RadioGroupItem value={pkg.coins.toString()} />
                        <div>
                          <CardTitle className="text-lg flex items-center">
                            <Coins className="mr-2 h-5 w-5 text-primary" />
                            {pkg.coins} Tibia Coins
                            {pkg.bonus > 0 && (
                              <span className="ml-2 text-sm text-green-600">
                                +{pkg.bonus} Bonus
                              </span>
                            )}
                          </CardTitle>
                        </div>
                      </div>
                      <div className="text-2xl font-bold text-primary">
                        ${pkg.price}
                      </div>
                    </div>
                  </CardHeader>
                  {pkg.bonus > 0 && (
                    <CardContent className="pt-0">
                      <p className="text-sm text-muted-foreground">
                        Total: {pkg.coins + pkg.bonus} coins
                      </p>
                    </CardContent>
                  )}
                </Card>
              ))}
            </RadioGroup>
          </div>

          {/* Order Details */}
          <div>
            <Card>
              <CardHeader>
                <CardTitle>Order Details</CardTitle>
                <CardDescription>
                  Enter your character information for delivery
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="character">Character Name</Label>
                  <Input
                    id="character"
                    placeholder="Enter your character name"
                    value={characterName}
                    onChange={(e) => setCharacterName(e.target.value)}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="world">Game World</Label>
                  <Input
                    id="world"
                    placeholder="e.g., Antica, Pacera, Secura"
                    value={world}
                    onChange={(e) => setWorld(e.target.value)}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email">Email Address</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="your@email.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                  <p className="text-sm text-muted-foreground">
                    We'll send order confirmation to this email
                  </p>
                </div>

                <div className="border-t pt-4 mt-6">
                  <div className="flex justify-between mb-2">
                    <span className="text-muted-foreground">Selected Package:</span>
                    <span className="font-medium">
                      {packages.find(p => p.coins.toString() === selectedPackage)?.coins} Coins
                    </span>
                  </div>
                  <div className="flex justify-between mb-4">
                    <span className="text-muted-foreground">Total Price:</span>
                    <span className="text-2xl font-bold text-primary">
                      ${packages.find(p => p.coins.toString() === selectedPackage)?.price}
                    </span>
                  </div>

                  <Button
                    className="w-full"
                    size="lg"
                    onClick={handlePurchase}
                  >
                    <ShoppingCart className="mr-2 h-5 w-5" />
                    Proceed to Checkout
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BuyCoins;