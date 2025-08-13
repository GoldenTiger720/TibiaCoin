import { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { CreditCard, Shield, Coins, ArrowLeft, CheckCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const packages = [
  { id: 1, name: "Starter Pack", coins: 100, price: 9.99 },
  { id: 2, name: "Popular Pack", coins: 500, price: 39.99 },
  { id: 3, name: "Premium Pack", coins: 1000, price: 74.99 },
  { id: 4, name: "Ultimate Pack", coins: 2500, price: 174.99 }
];

const Checkout = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState("credit");
  const [formData, setFormData] = useState({
    email: "",
    character: "",
    world: "",
    cardNumber: "",
    expiry: "",
    cvv: "",
    pixKey: ""
  });

  const packageId = parseInt(searchParams.get("package") || "1");
  const selectedPackage = packages.find(p => p.id === packageId) || packages[0];

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handlePayment = async () => {
    setLoading(true);
    
    // Simulate payment processing
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Create mock order
    const order = {
      id: Math.random().toString(36).substr(2, 9),
      packageName: selectedPackage.name,
      coins: selectedPackage.coins,
      amount: selectedPackage.price,
      character: formData.character,
      world: formData.world,
      email: formData.email,
      paymentMethod,
      status: "processing",
      date: new Date().toISOString(),
      deliveryStatus: "pending"
    };

    // Save to localStorage (mock database)
    const existingOrders = JSON.parse(localStorage.getItem("orders") || "[]");
    existingOrders.push(order);
    localStorage.setItem("orders", JSON.stringify(existingOrders));

    setLoading(false);
    toast({
      title: "Payment Successful!",
      description: `Your order for ${selectedPackage.coins} Tibia Coins has been processed.`,
    });

    navigate(`/order-success?orderId=${order.id}`);
  };

  return (
    <div className="min-h-screen bg-background py-12 px-4">
      <div className="container mx-auto max-w-4xl">
        <Button 
          variant="ghost" 
          onClick={() => navigate("/")}
          className="mb-6 hover:text-primary"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Packages
        </Button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Order Summary */}
          <Card className="lg:order-2">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Coins className="h-5 w-5 mr-2 text-primary" />
                Order Summary
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-semibold">{selectedPackage.name}</h3>
                  <p className="text-sm text-muted-foreground">{selectedPackage.coins} Tibia Coins</p>
                </div>
                <Badge variant="secondary" className="bg-primary/20 text-primary">
                  ${selectedPackage.price}
                </Badge>
              </div>
              <Separator />
              <div className="flex items-center justify-between font-semibold">
                <span>Total</span>
                <span className="text-primary">${selectedPackage.price}</span>
              </div>
              <div className="flex items-center text-sm text-muted-foreground">
                <Shield className="h-4 w-4 mr-2" />
                Secure payment protected by SSL encryption
              </div>
            </CardContent>
          </Card>

          {/* Payment Form */}
          <Card className="lg:order-1">
            <CardHeader>
              <CardTitle>Payment Details</CardTitle>
              <CardDescription>Complete your purchase securely</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Character Info */}
              <div className="space-y-4">
                <h3 className="font-semibold text-lg">Character Information</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="character">Character Name</Label>
                    <Input
                      id="character"
                      placeholder="Enter character name"
                      value={formData.character}
                      onChange={(e) => handleInputChange("character", e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="world">World</Label>
                    <Select onValueChange={(value) => handleInputChange("world", value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select world" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="antica">Antica</SelectItem>
                        <SelectItem value="astera">Astera</SelectItem>
                        <SelectItem value="belobra">Belobra</SelectItem>
                        <SelectItem value="calmera">Calmera</SelectItem>
                        <SelectItem value="celesta">Celesta</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email Address</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="your@email.com"
                    value={formData.email}
                    onChange={(e) => handleInputChange("email", e.target.value)}
                  />
                </div>
              </div>

              <Separator />

              {/* Payment Method */}
              <div className="space-y-4">
                <h3 className="font-semibold text-lg">Payment Method</h3>
                <Select value={paymentMethod} onValueChange={setPaymentMethod}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="credit">Credit Card</SelectItem>
                    <SelectItem value="pix">PIX (Brazil)</SelectItem>
                  </SelectContent>
                </Select>

                {paymentMethod === "credit" && (
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="cardNumber">Card Number</Label>
                      <Input
                        id="cardNumber"
                        placeholder="1234 5678 9012 3456"
                        value={formData.cardNumber}
                        onChange={(e) => handleInputChange("cardNumber", e.target.value)}
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="expiry">Expiry Date</Label>
                        <Input
                          id="expiry"
                          placeholder="MM/YY"
                          value={formData.expiry}
                          onChange={(e) => handleInputChange("expiry", e.target.value)}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="cvv">CVV</Label>
                        <Input
                          id="cvv"
                          placeholder="123"
                          value={formData.cvv}
                          onChange={(e) => handleInputChange("cvv", e.target.value)}
                        />
                      </div>
                    </div>
                  </div>
                )}

                {paymentMethod === "pix" && (
                  <div className="space-y-2">
                    <Label htmlFor="pixKey">PIX Key (Optional)</Label>
                    <Input
                      id="pixKey"
                      placeholder="your-pix-key@email.com"
                      value={formData.pixKey}
                      onChange={(e) => handleInputChange("pixKey", e.target.value)}
                    />
                    <p className="text-sm text-muted-foreground">
                      PIX payment will generate a QR code for instant payment
                    </p>
                  </div>
                )}
              </div>
            </CardContent>
            <CardFooter>
              <Button 
                className="w-full bg-gradient-to-r from-primary to-gaming-gold-light hover:from-gaming-gold-light hover:to-primary"
                onClick={handlePayment}
                disabled={loading || !formData.character || !formData.world || !formData.email}
              >
                {loading ? (
                  "Processing Payment..."
                ) : (
                  <>
                    <CreditCard className="h-4 w-4 mr-2" />
                    Complete Payment - ${selectedPackage.price}
                  </>
                )}
              </Button>
            </CardFooter>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Checkout;