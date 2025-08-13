import { useEffect, useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle, Coins, Download, Home } from "lucide-react";

const OrderSuccess = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [order, setOrder] = useState<any>(null);

  const orderId = searchParams.get("orderId");

  useEffect(() => {
    if (orderId) {
      const orders = JSON.parse(localStorage.getItem("orders") || "[]");
      const foundOrder = orders.find((o: any) => o.id === orderId);
      setOrder(foundOrder);
    }
  }, [orderId]);

  if (!order) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Card className="max-w-md">
          <CardContent className="pt-6">
            <p>Order not found.</p>
            <Button onClick={() => navigate("/")} className="mt-4">
              Return Home
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background py-12 px-4">
      <div className="container mx-auto max-w-2xl">
        <Card className="text-center">
          <CardHeader>
            <div className="mx-auto w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mb-4">
              <CheckCircle className="h-8 w-8 text-primary" />
            </div>
            <CardTitle className="text-2xl text-primary">Payment Successful!</CardTitle>
            <CardDescription>
              Your Tibia Coins purchase has been processed successfully
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="bg-muted/50 rounded-lg p-6">
              <h3 className="font-semibold mb-4">Order Details</h3>
              <div className="space-y-3 text-left">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Order ID:</span>
                  <span className="font-mono">{order.id}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Package:</span>
                  <span>{order.packageName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Coins:</span>
                  <span className="flex items-center">
                    <Coins className="h-4 w-4 mr-1 text-primary" />
                    {order.coins}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Character:</span>
                  <span>{order.character}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">World:</span>
                  <span>{order.world}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Amount:</span>
                  <span className="font-semibold text-primary">${order.amount}</span>
                </div>
              </div>
            </div>

            <div className="bg-primary/10 rounded-lg p-4">
              <p className="text-sm">
                🎉 Your Tibia Coins will be delivered to your character <strong>{order.character}</strong> in world <strong>{order.world}</strong> within 1-2 hours.
              </p>
            </div>

            <div className="bg-muted/30 rounded-lg p-4">
              <p className="text-sm text-muted-foreground">
                You will receive an email confirmation at <strong>{order.email}</strong> with your order details and delivery tracking information.
              </p>
            </div>

            <div className="flex gap-4 justify-center">
              <Button variant="outline" onClick={() => navigate("/")}>
                <Home className="h-4 w-4 mr-2" />
                Return Home
              </Button>
              <Button onClick={() => window.print()}>
                <Download className="h-4 w-4 mr-2" />
                Download Receipt
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default OrderSuccess;