import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { 
  ShoppingCart, 
  DollarSign, 
  Users, 
  TrendingUp, 
  LogOut, 
  Check, 
  Clock, 
  AlertCircle,
  Coins
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

// Mockup data
const mockOrders = [
  {
    id: "ORD-001",
    date: new Date().toISOString(),
    character: "DragonSlayer",
    world: "Antica",
    packageName: "Starter Pack",
    coins: 250,
    amount: 24.99,
    paymentMethod: "credit card",
    deliveryStatus: "delivered",
    email: "player1@example.com"
  },
  {
    id: "ORD-002",
    date: new Date(Date.now() - 86400000).toISOString(),
    character: "MagicMaster",
    world: "Pacera",
    packageName: "Knight's Bundle",
    coins: 500,
    amount: 44.99,
    paymentMethod: "paypal",
    deliveryStatus: "pending",
    email: "player2@example.com"
  },
  {
    id: "ORD-003",
    date: new Date(Date.now() - 172800000).toISOString(),
    character: "HealerPro",
    world: "Secura",
    packageName: "Ultimate Pack",
    coins: 750,
    amount: 64.99,
    paymentMethod: "pix",
    deliveryStatus: "processing",
    email: "player3@example.com"
  },
  {
    id: "ORD-004",
    date: new Date(Date.now() - 259200000).toISOString(),
    character: "ArrowStorm",
    world: "Calmera",
    packageName: "Starter Pack",
    coins: 250,
    amount: 24.99,
    paymentMethod: "credit card",
    deliveryStatus: "delivered",
    email: "player4@example.com"
  },
  {
    id: "ORD-005",
    date: new Date(Date.now() - 345600000).toISOString(),
    character: "IceWizard",
    world: "Harmonia",
    packageName: "Premium Bundle",
    coins: 1500,
    amount: 119.99,
    paymentMethod: "bank transfer",
    deliveryStatus: "delivered",
    email: "player5@example.com"
  }
];

const AdminDashboard = () => {
  const [orders, setOrders] = useState<any[]>([]);
  const [inventory, setInventory] = useState({
    totalCoins: 10000,
    reservedCoins: 750,
    availableCoins: 9250,
    lastRestocked: new Date().toISOString()
  });
  const [stats, setStats] = useState({
    totalOrders: 0,
    totalRevenue: 0,
    pendingOrders: 0,
    completedOrders: 0
  });
  const navigate = useNavigate();
  const { toast } = useToast();

  useEffect(() => {
    // Path verification - ensure admin is accessing from correct path
    const currentPath = window.location.pathname;
    if (!currentPath.startsWith("/admin")) {
      navigate("/");
      return;
    }

    // Check unified authentication and admin role
    const userSession = localStorage.getItem("userSession");
    if (!userSession) {
      toast({
        title: "Authentication Required",
        description: "Please sign in to access the admin panel.",
        variant: "destructive",
      });
      navigate("/");
      return;
    }

    const userData = JSON.parse(userSession);
    if (userData.role !== "admin") {
      toast({
        title: "Access Denied",
        description: "You don't have permission to access the admin panel.",
        variant: "destructive",
      });
      navigate("/");
      return;
    }

    // Session timeout check (30 minutes)
    const loginTime = new Date(userData.loginTime).getTime();
    const timeSinceLogin = Date.now() - loginTime;
    const thirtyMinutes = 30 * 60 * 1000;
    
    if (timeSinceLogin > thirtyMinutes) {
      localStorage.removeItem("userSession");
      localStorage.removeItem("adminAuthenticated");
      localStorage.removeItem("adminLoginTime");
      toast({
        title: "Session Expired",
        description: "Please login again for security reasons.",
        variant: "destructive",
      });
      navigate("/");
      return;
    }

    // Load orders from localStorage or use mockup data
    const storedOrders = JSON.parse(localStorage.getItem("orders") || "[]");
    const ordersToUse = storedOrders.length > 0 ? storedOrders : mockOrders;
    setOrders(ordersToUse);

    // Calculate stats
    const totalOrders = ordersToUse.length;
    const totalRevenue = ordersToUse.reduce((sum: number, order: any) => sum + order.amount, 0);
    const pendingOrders = ordersToUse.filter((order: any) => order.deliveryStatus === "pending").length;
    const completedOrders = ordersToUse.filter((order: any) => order.deliveryStatus === "delivered").length;

    setStats({ totalOrders, totalRevenue, pendingOrders, completedOrders });

    // Calculate reserved coins
    const reserved = ordersToUse
      .filter((order: any) => order.deliveryStatus === "pending" || order.deliveryStatus === "processing")
      .reduce((sum: number, order: any) => sum + order.coins, 0);
    
    setInventory(prev => ({
      ...prev,
      reservedCoins: reserved,
      availableCoins: prev.totalCoins - reserved
    }));
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("userSession");
    localStorage.removeItem("adminAuthenticated");
    localStorage.removeItem("adminLoginTime");
    toast({
      title: "Logged Out",
      description: "You have been logged out successfully.",
    });
    navigate("/");
  };

  const updateOrderStatus = (orderId: string, newStatus: string) => {
    const updatedOrders = orders.map(order => 
      order.id === orderId ? { ...order, deliveryStatus: newStatus } : order
    );
    setOrders(updatedOrders);
    localStorage.setItem("orders", JSON.stringify(updatedOrders));
    
    toast({
      title: "Order Updated",
      description: `Order ${orderId} status updated to ${newStatus}`,
    });

    // Recalculate stats
    const pendingOrders = updatedOrders.filter((order: any) => order.deliveryStatus === "pending").length;
    const completedOrders = updatedOrders.filter((order: any) => order.deliveryStatus === "delivered").length;
    setStats(prev => ({ ...prev, pendingOrders, completedOrders }));
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "pending": return "secondary";
      case "processing": return "default";
      case "delivered": return "default";
      default: return "secondary";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "pending": return <Clock className="h-4 w-4" />;
      case "processing": return <AlertCircle className="h-4 w-4" />;
      case "delivered": return <Check className="h-4 w-4" />;
      default: return <Clock className="h-4 w-4" />;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b bg-card">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-xl sm:text-2xl font-bold">Admin Dashboard</h1>
          <Button variant="outline" size="sm" onClick={handleLogout}>
            <LogOut className="h-4 w-4 sm:mr-2" />
            <span className="hidden sm:inline">Logout</span>
          </Button>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3 h-auto">
            <TabsTrigger value="overview" className="text-xs sm:text-sm">Overview</TabsTrigger>
            <TabsTrigger value="orders" className="text-xs sm:text-sm">Orders</TabsTrigger>
            <TabsTrigger value="inventory" className="text-xs sm:text-sm">Inventory</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            {/* Stats Cards */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-6">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 p-3 sm:p-6">
                  <CardTitle className="text-xs sm:text-sm font-medium">Total Orders</CardTitle>
                  <ShoppingCart className="h-3 w-3 sm:h-4 sm:w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent className="p-3 pt-0 sm:p-6 sm:pt-0">
                  <div className="text-lg sm:text-2xl font-bold">{stats.totalOrders}</div>
                  <p className="text-[10px] sm:text-xs text-muted-foreground">All time orders</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 p-3 sm:p-6">
                  <CardTitle className="text-xs sm:text-sm font-medium">Total Revenue</CardTitle>
                  <DollarSign className="h-3 w-3 sm:h-4 sm:w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent className="p-3 pt-0 sm:p-6 sm:pt-0">
                  <div className="text-lg sm:text-2xl font-bold">${stats.totalRevenue.toFixed(2)}</div>
                  <p className="text-[10px] sm:text-xs text-muted-foreground">Total earnings</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 p-3 sm:p-6">
                  <CardTitle className="text-xs sm:text-sm font-medium">Pending</CardTitle>
                  <Clock className="h-3 w-3 sm:h-4 sm:w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent className="p-3 pt-0 sm:p-6 sm:pt-0">
                  <div className="text-lg sm:text-2xl font-bold">{stats.pendingOrders}</div>
                  <p className="text-[10px] sm:text-xs text-muted-foreground">Awaiting delivery</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 p-3 sm:p-6">
                  <CardTitle className="text-xs sm:text-sm font-medium">Completed</CardTitle>
                  <Check className="h-3 w-3 sm:h-4 sm:w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent className="p-3 pt-0 sm:p-6 sm:pt-0">
                  <div className="text-lg sm:text-2xl font-bold">{stats.completedOrders}</div>
                  <p className="text-[10px] sm:text-xs text-muted-foreground">Successfully delivered</p>
                </CardContent>
              </Card>
            </div>

            {/* Recent Orders */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base sm:text-xl">Recent Orders</CardTitle>
                <CardDescription className="text-xs sm:text-sm">Latest 5 orders</CardDescription>
              </CardHeader>
              <CardContent className="p-0 sm:p-6">
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead className="text-xs">ID</TableHead>
                        <TableHead className="text-xs hidden sm:table-cell">Character</TableHead>
                        <TableHead className="text-xs hidden md:table-cell">Package</TableHead>
                        <TableHead className="text-xs">Amount</TableHead>
                        <TableHead className="text-xs">Status</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {orders.slice(0, 5).map((order) => (
                        <TableRow key={order.id}>
                          <TableCell className="font-mono text-xs">{order.id.slice(0, 8)}</TableCell>
                          <TableCell className="text-xs hidden sm:table-cell">{order.character}</TableCell>
                          <TableCell className="text-xs hidden md:table-cell">{order.packageName}</TableCell>
                          <TableCell className="text-xs">${order.amount}</TableCell>
                          <TableCell>
                            <Badge variant={getStatusColor(order.deliveryStatus)} className="text-[10px] sm:text-xs">
                              {getStatusIcon(order.deliveryStatus)}
                              <span className="ml-1 hidden sm:inline">{order.deliveryStatus}</span>
                            </Badge>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="orders" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-base sm:text-xl">Orders Management</CardTitle>
                <CardDescription className="text-xs sm:text-sm">Manage all customer orders and delivery status</CardDescription>
              </CardHeader>
              <CardContent className="p-0 sm:p-6">
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead className="text-xs">ID</TableHead>
                        <TableHead className="text-xs hidden sm:table-cell">Date</TableHead>
                        <TableHead className="text-xs hidden lg:table-cell">Character</TableHead>
                        <TableHead className="text-xs hidden xl:table-cell">World</TableHead>
                        <TableHead className="text-xs hidden md:table-cell">Package</TableHead>
                        <TableHead className="text-xs hidden lg:table-cell">Coins</TableHead>
                        <TableHead className="text-xs">Amount</TableHead>
                        <TableHead className="text-xs hidden xl:table-cell">Payment</TableHead>
                        <TableHead className="text-xs">Status</TableHead>
                        <TableHead className="text-xs">Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                  <TableBody>
                    {orders.map((order) => (
                      <TableRow key={order.id}>
                        <TableCell className="font-mono text-xs">{order.id.slice(0, 8)}</TableCell>
                        <TableCell className="text-xs hidden sm:table-cell">{new Date(order.date).toLocaleDateString()}</TableCell>
                        <TableCell className="text-xs hidden lg:table-cell">{order.character}</TableCell>
                        <TableCell className="text-xs hidden xl:table-cell">{order.world}</TableCell>
                        <TableCell className="text-xs hidden md:table-cell">{order.packageName}</TableCell>
                        <TableCell className="hidden lg:table-cell">
                          <div className="flex items-center text-xs">
                            <Coins className="h-3 w-3 mr-1 text-primary" />
                            {order.coins}
                          </div>
                        </TableCell>
                        <TableCell className="text-xs">${order.amount}</TableCell>
                        <TableCell className="text-xs capitalize hidden xl:table-cell">{order.paymentMethod}</TableCell>
                        <TableCell>
                          <Badge variant={getStatusColor(order.deliveryStatus)} className="text-[10px] sm:text-xs">
                            {getStatusIcon(order.deliveryStatus)}
                            <span className="ml-1 hidden sm:inline">{order.deliveryStatus}</span>
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <Select
                            value={order.deliveryStatus}
                            onValueChange={(value) => updateOrderStatus(order.id, value)}
                          >
                            <SelectTrigger className="w-20 sm:w-32 text-xs">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="pending">Pending</SelectItem>
                              <SelectItem value="processing">Processing</SelectItem>
                              <SelectItem value="delivered">Delivered</SelectItem>
                            </SelectContent>
                          </Select>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
                </div>
                {orders.length === 0 && (
                  <div className="text-center py-8 text-muted-foreground">
                    No orders found. Orders will appear here when customers make purchases.
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="inventory" className="space-y-6">
            {/* Inventory Overview */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 md:gap-6">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 p-3 sm:p-6">
                  <CardTitle className="text-xs sm:text-sm font-medium">Total Coins</CardTitle>
                  <Coins className="h-3 w-3 sm:h-4 sm:w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent className="p-3 pt-0 sm:p-6 sm:pt-0">
                  <div className="text-lg sm:text-2xl font-bold">{inventory.totalCoins.toLocaleString()}</div>
                  <p className="text-[10px] sm:text-xs text-muted-foreground">In stock</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 p-3 sm:p-6">
                  <CardTitle className="text-xs sm:text-sm font-medium">Reserved Coins</CardTitle>
                  <Clock className="h-3 w-3 sm:h-4 sm:w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent className="p-3 pt-0 sm:p-6 sm:pt-0">
                  <div className="text-lg sm:text-2xl font-bold text-orange-600">{inventory.reservedCoins.toLocaleString()}</div>
                  <p className="text-[10px] sm:text-xs text-muted-foreground">Pending delivery</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 p-3 sm:p-6">
                  <CardTitle className="text-xs sm:text-sm font-medium">Available Coins</CardTitle>
                  <Check className="h-3 w-3 sm:h-4 sm:w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent className="p-3 pt-0 sm:p-6 sm:pt-0">
                  <div className="text-lg sm:text-2xl font-bold text-green-600">{inventory.availableCoins.toLocaleString()}</div>
                  <p className="text-[10px] sm:text-xs text-muted-foreground">Ready to sell</p>
                </CardContent>
              </Card>
            </div>

            {/* Inventory Management */}
            <Card>
              <CardHeader>
                <CardTitle>Inventory Management</CardTitle>
                <CardDescription>Manage your Tibia Coin stock</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="restock-amount">Restock Amount</Label>
                    <div className="flex space-x-2">
                      <Input
                        id="restock-amount"
                        type="number"
                        placeholder="Enter amount"
                        min="0"
                        step="100"
                      />
                      <Button onClick={() => {
                        toast({
                          title: "Coins Restocked",
                          description: "Successfully added coins to inventory",
                        });
                      }}>
                        Add Coins
                      </Button>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label>Last Restocked</Label>
                    <p className="text-sm text-muted-foreground">
                      {new Date(inventory.lastRestocked).toLocaleString()}
                    </p>
                  </div>
                </div>

                <div className="border-t pt-4">
                  <h4 className="text-sm font-medium mb-2">Low Stock Alert</h4>
                  <div className="flex items-center space-x-2">
                    <Input
                      type="number"
                      placeholder="Alert threshold"
                      defaultValue="1000"
                      className="w-32"
                    />
                    <span className="text-sm text-muted-foreground">coins</span>
                    <Button variant="outline" size="sm">
                      Save Alert Settings
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default AdminDashboard;