import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  ArrowLeft, 
  Package, 
  Clock, 
  CheckCircle, 
  AlertCircle,
  Coins,
  Calendar,
  MapPin,
  CreditCard,
  Download,
  Eye
} from "lucide-react";
import Header from "@/components/Header";
import { useToast } from "@/hooks/use-toast";

interface Order {
  id: string;
  date: string;
  character: string;
  world: string;
  packageName: string;
  coins: number;
  amount: number;
  paymentMethod: string;
  deliveryStatus: "pending" | "processing" | "delivered";
  email: string;
  transactionId?: string;
}

const MyOrders = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [orders, setOrders] = useState<Order[]>([]);
  const [activeTab, setActiveTab] = useState("all");
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  useEffect(() => {
    // Check if user is logged in
    const userSession = localStorage.getItem("userSession");
    if (!userSession) {
      toast({
        title: "Authentication Required",
        description: "Please sign in to view your orders.",
        variant: "destructive",
      });
      navigate("/");
      return;
    }

    // Load user's orders (in real app, this would be an API call)
    const allOrders = JSON.parse(localStorage.getItem("orders") || "[]");
    const userData = JSON.parse(userSession);
    
    // Filter orders for current user
    const userOrders = allOrders.filter((order: Order) => order.email === userData.email);
    
    // Add some mock orders for demo
    if (userOrders.length === 0 && userData.email === "demo@example.com") {
      const mockOrders: Order[] = [
        {
          id: "ORD-DEMO-001",
          date: new Date(Date.now() - 86400000).toISOString(),
          character: "DemoPlayer",
          world: "Antica",
          packageName: "Starter Pack",
          coins: 250,
          amount: 24.99,
          paymentMethod: "credit card",
          deliveryStatus: "delivered",
          email: userData.email,
          transactionId: "TXN-123456"
        },
        {
          id: "ORD-DEMO-002",
          date: new Date(Date.now() - 172800000).toISOString(),
          character: "DemoPlayer",
          world: "Antica",
          packageName: "Knight's Bundle",
          coins: 550,
          amount: 44.99,
          paymentMethod: "paypal",
          deliveryStatus: "processing",
          email: userData.email,
          transactionId: "TXN-123457"
        },
        {
          id: "ORD-DEMO-003",
          date: new Date(Date.now() - 432000000).toISOString(),
          character: "DemoPlayer",
          world: "Antica",
          packageName: "Ultimate Pack",
          coins: 850,
          amount: 64.99,
          paymentMethod: "credit card",
          deliveryStatus: "delivered",
          email: userData.email,
          transactionId: "TXN-123458"
        }
      ];
      setOrders(mockOrders);
    } else {
      setOrders(userOrders);
    }
  }, [navigate, toast]);

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "pending":
        return <Clock className="h-4 w-4" />;
      case "processing":
        return <AlertCircle className="h-4 w-4" />;
      case "delivered":
        return <CheckCircle className="h-4 w-4" />;
      default:
        return <Clock className="h-4 w-4" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "pending":
        return "secondary";
      case "processing":
        return "default";
      case "delivered":
        return "default";
      default:
        return "secondary";
    }
  };

  const filteredOrders = orders.filter(order => {
    if (activeTab === "all") return true;
    return order.deliveryStatus === activeTab;
  });

  const handleDownloadReceipt = (order: Order) => {
    toast({
      title: "Receipt Downloaded",
      description: `Receipt for order ${order.id} has been downloaded.`,
    });
  };

  const handleTrackOrder = (order: Order) => {
    setSelectedOrder(order);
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

        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">My Orders</h1>
          <p className="text-muted-foreground">
            Track your Tibia Coin purchases and delivery status
          </p>
        </div>

        {/* Order Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium">Total Orders</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{orders.length}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium">Total Spent</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                ${orders.reduce((sum, order) => sum + order.amount, 0).toFixed(2)}
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium">Total Coins</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold flex items-center">
                <Coins className="h-5 w-5 mr-1 text-primary" />
                {orders.reduce((sum, order) => sum + order.coins, 0)}
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium">Delivered</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">
                {orders.filter(o => o.deliveryStatus === "delivered").length}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Orders Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="mb-6">
            <TabsTrigger value="all">
              All Orders ({orders.length})
            </TabsTrigger>
            <TabsTrigger value="pending">
              Pending ({orders.filter(o => o.deliveryStatus === "pending").length})
            </TabsTrigger>
            <TabsTrigger value="processing">
              Processing ({orders.filter(o => o.deliveryStatus === "processing").length})
            </TabsTrigger>
            <TabsTrigger value="delivered">
              Delivered ({orders.filter(o => o.deliveryStatus === "delivered").length})
            </TabsTrigger>
          </TabsList>

          <TabsContent value={activeTab}>
            {filteredOrders.length === 0 ? (
              <Card>
                <CardContent className="text-center py-12">
                  <Package className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                  <h3 className="text-lg font-semibold mb-2">No orders found</h3>
                  <p className="text-muted-foreground mb-4">
                    {activeTab === "all" 
                      ? "You haven't made any purchases yet."
                      : `No ${activeTab} orders.`}
                  </p>
                  <Button onClick={() => navigate("/buy-coins")}>
                    Buy Coins Now
                  </Button>
                </CardContent>
              </Card>
            ) : (
              <div className="grid gap-4">
                {filteredOrders.map((order) => (
                  <Card key={order.id}>
                    <CardHeader>
                      <div className="flex justify-between items-start">
                        <div>
                          <CardTitle className="text-lg flex items-center gap-2">
                            Order #{order.id}
                            <Badge variant={getStatusColor(order.deliveryStatus)}>
                              {getStatusIcon(order.deliveryStatus)}
                              <span className="ml-1">{order.deliveryStatus}</span>
                            </Badge>
                          </CardTitle>
                          <CardDescription>
                            <div className="flex items-center gap-4 mt-2">
                              <span className="flex items-center gap-1">
                                <Calendar className="h-3 w-3" />
                                {new Date(order.date).toLocaleDateString()}
                              </span>
                              <span className="flex items-center gap-1">
                                <MapPin className="h-3 w-3" />
                                {order.world}
                              </span>
                              <span className="flex items-center gap-1">
                                <CreditCard className="h-3 w-3" />
                                {order.paymentMethod}
                              </span>
                            </div>
                          </CardDescription>
                        </div>
                        <div className="text-right">
                          <div className="text-2xl font-bold">${order.amount}</div>
                          <div className="text-sm text-muted-foreground">
                            {order.coins} coins
                          </div>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                        <div>
                          <p className="text-sm font-medium mb-1">Package</p>
                          <p className="text-sm text-muted-foreground">{order.packageName}</p>
                        </div>
                        <div>
                          <p className="text-sm font-medium mb-1">Character</p>
                          <p className="text-sm text-muted-foreground">{order.character}</p>
                        </div>
                        {order.transactionId && (
                          <div>
                            <p className="text-sm font-medium mb-1">Transaction ID</p>
                            <p className="text-sm text-muted-foreground font-mono">
                              {order.transactionId}
                            </p>
                          </div>
                        )}
                      </div>

                      <div className="flex gap-2">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleTrackOrder(order)}
                        >
                          <Eye className="h-4 w-4 mr-1" />
                          View Details
                        </Button>
                        {order.deliveryStatus === "delivered" && (
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => handleDownloadReceipt(order)}
                          >
                            <Download className="h-4 w-4 mr-1" />
                            Download Receipt
                          </Button>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </TabsContent>
        </Tabs>

        {/* Order Details Modal */}
        {selectedOrder && (
          <div className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <Card className="max-w-2xl w-full max-h-[90vh] overflow-y-auto">
              <CardHeader>
                <CardTitle>Order Details</CardTitle>
                <CardDescription>Order #{selectedOrder.id}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm font-medium">Order Date</p>
                    <p className="text-sm text-muted-foreground">
                      {new Date(selectedOrder.date).toLocaleString()}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm font-medium">Status</p>
                    <Badge variant={getStatusColor(selectedOrder.deliveryStatus)}>
                      {getStatusIcon(selectedOrder.deliveryStatus)}
                      <span className="ml-1">{selectedOrder.deliveryStatus}</span>
                    </Badge>
                  </div>
                  <div>
                    <p className="text-sm font-medium">Character</p>
                    <p className="text-sm text-muted-foreground">{selectedOrder.character}</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium">World</p>
                    <p className="text-sm text-muted-foreground">{selectedOrder.world}</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium">Package</p>
                    <p className="text-sm text-muted-foreground">{selectedOrder.packageName}</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium">Coins</p>
                    <p className="text-sm text-muted-foreground">{selectedOrder.coins} coins</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium">Payment Method</p>
                    <p className="text-sm text-muted-foreground capitalize">
                      {selectedOrder.paymentMethod}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm font-medium">Total Amount</p>
                    <p className="text-sm text-muted-foreground">${selectedOrder.amount}</p>
                  </div>
                </div>

                {/* Order Timeline */}
                <div className="border-t pt-4">
                  <h4 className="font-medium mb-4">Delivery Timeline</h4>
                  <div className="space-y-4">
                    <div className="flex gap-4">
                      <div className="relative">
                        <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                          <CheckCircle className="h-4 w-4 text-white" />
                        </div>
                        {selectedOrder.deliveryStatus !== "pending" && (
                          <div className="absolute top-8 left-1/2 transform -translate-x-1/2 w-0.5 h-8 bg-green-500" />
                        )}
                      </div>
                      <div>
                        <p className="font-medium">Order Placed</p>
                        <p className="text-sm text-muted-foreground">
                          {new Date(selectedOrder.date).toLocaleString()}
                        </p>
                      </div>
                    </div>

                    {(selectedOrder.deliveryStatus === "processing" || selectedOrder.deliveryStatus === "delivered") && (
                      <div className="flex gap-4">
                        <div className="relative">
                          <div className={`w-8 h-8 ${selectedOrder.deliveryStatus === "delivered" ? "bg-green-500" : "bg-blue-500"} rounded-full flex items-center justify-center`}>
                            <AlertCircle className="h-4 w-4 text-white" />
                          </div>
                          {selectedOrder.deliveryStatus === "delivered" && (
                            <div className="absolute top-8 left-1/2 transform -translate-x-1/2 w-0.5 h-8 bg-green-500" />
                          )}
                        </div>
                        <div>
                          <p className="font-medium">Processing</p>
                          <p className="text-sm text-muted-foreground">
                            Preparing your coin delivery
                          </p>
                        </div>
                      </div>
                    )}

                    {selectedOrder.deliveryStatus === "delivered" && (
                      <div className="flex gap-4">
                        <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                          <CheckCircle className="h-4 w-4 text-white" />
                        </div>
                        <div>
                          <p className="font-medium">Delivered</p>
                          <p className="text-sm text-muted-foreground">
                            Coins sent to {selectedOrder.character}
                          </p>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                <div className="flex justify-end gap-2 pt-4">
                  <Button variant="outline" onClick={() => setSelectedOrder(null)}>
                    Close
                  </Button>
                  {selectedOrder.deliveryStatus === "delivered" && (
                    <Button onClick={() => handleDownloadReceipt(selectedOrder)}>
                      <Download className="h-4 w-4 mr-1" />
                      Download Receipt
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
};

export default MyOrders;