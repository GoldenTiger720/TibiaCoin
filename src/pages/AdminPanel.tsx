import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Package, 
  Users, 
  DollarSign, 
  TrendingUp,
  CheckCircle,
  Clock,
  AlertCircle,
  LogOut,
  Edit,
  Plus
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

// Mock data
const mockOrders = [
  {
    id: "ORD-001",
    customer: "john.doe@email.com",
    package: "Starter Pack",
    coins: 100,
    amount: "$9.99",
    status: "pending",
    date: "2024-01-15",
    paymentMethod: "PIX"
  },
  {
    id: "ORD-002",
    customer: "maria.silva@email.com",
    package: "Pro Pack",
    coins: 500,
    amount: "$39.99",
    status: "delivered",
    date: "2024-01-14",
    paymentMethod: "Credit Card"
  },
  {
    id: "ORD-003",
    customer: "carlos.santos@email.com",
    package: "Ultimate Pack",
    coins: 1200,
    amount: "$79.99",
    status: "processing",
    date: "2024-01-13",
    paymentMethod: "PIX"
  },
  {
    id: "ORD-004",
    customer: "ana.costa@email.com",
    package: "Pro Pack",
    coins: 500,
    amount: "$39.99",
    status: "delivered",
    date: "2024-01-12",
    paymentMethod: "Credit Card"
  },
  {
    id: "ORD-005",
    customer: "pedro.oliveira@email.com",
    package: "Starter Pack",
    coins: 100,
    amount: "$9.99",
    status: "pending",
    date: "2024-01-11",
    paymentMethod: "PIX"
  }
];

const mockInventory = [
  { id: 1, package: "Starter Pack", coins: 100, price: "$9.99", stock: 1000 },
  { id: 2, package: "Pro Pack", coins: 500, price: "$39.99", stock: 500 },
  { id: 3, package: "Ultimate Pack", coins: 1200, price: "$79.99", stock: 200 },
];

interface AdminPanelProps {
  onLogout: () => void;
}

export default function AdminPanel({ onLogout }: AdminPanelProps) {
  const [orders, setOrders] = useState(mockOrders);
  const [inventory, setInventory] = useState(mockInventory);
  const navigate = useNavigate();
  const { toast } = useToast();

  const handleStatusUpdate = (orderId: string, newStatus: string) => {
    setOrders(orders.map(order => 
      order.id === orderId ? { ...order, status: newStatus } : order
    ));
    
    toast({
      title: "Status Updated",
      description: `Order ${orderId} marked as ${newStatus}`,
    });
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "delivered":
        return <Badge className="bg-green-500 hover:bg-green-600 text-xs"><CheckCircle className="w-3 h-3 mr-1" />Delivered</Badge>;
      case "processing":
        return <Badge className="bg-blue-500 hover:bg-blue-600 text-xs"><Clock className="w-3 h-3 mr-1" />Processing</Badge>;
      case "pending":
        return <Badge variant="secondary" className="text-xs"><AlertCircle className="w-3 h-3 mr-1" />Pending</Badge>;
      default:
        return <Badge variant="outline" className="text-xs">{status}</Badge>;
    }
  };

  const handleLogout = () => {
    onLogout();
    navigate("/");
    toast({
      title: "Signed Out",
      description: "You have been successfully signed out.",
    });
  };

  const totalOrders = orders.length;
  const totalRevenue = orders.reduce((sum, order) => 
    sum + parseFloat(order.amount.replace('$', '')), 0
  );
  const deliveredOrders = orders.filter(order => order.status === "delivered").length;
  const pendingOrders = orders.filter(order => order.status === "pending").length;

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div>
            <h1 className="text-xl sm:text-2xl font-bold text-primary">Tibia Coins Admin</h1>
            <p className="text-xs sm:text-sm text-muted-foreground">Administrator Dashboard</p>
          </div>
          <Button onClick={handleLogout} variant="outline" size="sm" className="gap-1 sm:gap-2">
            <LogOut className="w-4 h-4" />
            <span className="hidden sm:inline">Sign Out</span>
            <span className="sm:hidden">Out</span>
          </Button>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-xs sm:text-sm font-medium">Total Orders</CardTitle>
              <Package className="h-3 w-3 sm:h-4 sm:w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-xl sm:text-2xl font-bold">{totalOrders}</div>
              <p className="text-xs text-muted-foreground">All time orders</p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-xs sm:text-sm font-medium">Total Revenue</CardTitle>
              <DollarSign className="h-3 w-3 sm:h-4 sm:w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-xl sm:text-2xl font-bold">${totalRevenue.toFixed(2)}</div>
              <p className="text-xs text-muted-foreground">Total earnings</p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-xs sm:text-sm font-medium">Delivered</CardTitle>
              <CheckCircle className="h-3 w-3 sm:h-4 sm:w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-xl sm:text-2xl font-bold">{deliveredOrders}</div>
              <p className="text-xs text-muted-foreground">Completed orders</p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-xs sm:text-sm font-medium">Pending</CardTitle>
              <AlertCircle className="h-3 w-3 sm:h-4 sm:w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-xl sm:text-2xl font-bold">{pendingOrders}</div>
              <p className="text-xs text-muted-foreground">Awaiting delivery</p>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <Tabs defaultValue="orders" className="space-y-6">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="orders" className="text-xs sm:text-sm">Orders</TabsTrigger>
            <TabsTrigger value="inventory" className="text-xs sm:text-sm">Inventory</TabsTrigger>
          </TabsList>
          
          <TabsContent value="orders">
            <Card>
              <CardHeader>
                <CardTitle>Recent Orders</CardTitle>
                <CardDescription>
                  Manage customer orders and delivery status
                </CardDescription>
              </CardHeader>
              <CardContent className="p-0 sm:p-6">
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead className="text-xs">Order ID</TableHead>
                        <TableHead className="text-xs hidden sm:table-cell">Customer</TableHead>
                        <TableHead className="text-xs">Package</TableHead>
                        <TableHead className="text-xs">Amount</TableHead>
                        <TableHead className="text-xs hidden md:table-cell">Payment</TableHead>
                        <TableHead className="text-xs hidden lg:table-cell">Date</TableHead>
                        <TableHead className="text-xs">Status</TableHead>
                        <TableHead className="text-xs">Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {orders.map((order) => (
                        <TableRow key={order.id}>
                          <TableCell className="font-medium text-xs">{order.id}</TableCell>
                          <TableCell className="text-xs hidden sm:table-cell truncate max-w-[150px]">{order.customer}</TableCell>
                          <TableCell className="text-xs">
                            {order.package}
                            <span className="text-xs text-muted-foreground block">
                              {order.coins} coins
                            </span>
                          </TableCell>
                          <TableCell className="text-xs">{order.amount}</TableCell>
                          <TableCell className="text-xs hidden md:table-cell">{order.paymentMethod}</TableCell>
                          <TableCell className="text-xs hidden lg:table-cell">{order.date}</TableCell>
                          <TableCell>{getStatusBadge(order.status)}</TableCell>
                          <TableCell>
                            <div className="flex gap-1">
                              {order.status === "pending" && (
                                <Button
                                  size="sm"
                                  onClick={() => handleStatusUpdate(order.id, "processing")}
                                  className="text-xs px-2 py-1"
                                >
                                  Process
                                </Button>
                              )}
                              {order.status === "processing" && (
                                <Button
                                  size="sm"
                                  onClick={() => handleStatusUpdate(order.id, "delivered")}
                                  className="text-xs px-2 py-1"
                                >
                                  Deliver
                                </Button>
                              )}
                            </div>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
          
          <TabsContent value="inventory">
            <Card>
              <CardHeader className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                  <CardTitle>Coin Packages Inventory</CardTitle>
                  <CardDescription>
                    Manage available coin packages and stock levels
                  </CardDescription>
                </div>
                <Button className="gap-2 w-full sm:w-auto">
                  <Plus className="w-4 h-4" />
                  <span className="hidden sm:inline">Add Package</span>
                  <span className="sm:hidden">Add</span>
                </Button>
              </CardHeader>
              <CardContent className="p-0 sm:p-6">
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead className="text-xs">Package Name</TableHead>
                        <TableHead className="text-xs">Coins</TableHead>
                        <TableHead className="text-xs">Price</TableHead>
                        <TableHead className="text-xs">Stock</TableHead>
                        <TableHead className="text-xs">Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {inventory.map((item) => (
                        <TableRow key={item.id}>
                          <TableCell className="font-medium text-xs">{item.package}</TableCell>
                          <TableCell className="text-xs">{item.coins.toLocaleString()}</TableCell>
                          <TableCell className="text-xs">{item.price}</TableCell>
                          <TableCell>
                            <Badge variant={item.stock < 100 ? "destructive" : "secondary"} className="text-xs">
                              {item.stock} units
                            </Badge>
                          </TableCell>
                          <TableCell>
                            <Button size="sm" variant="outline" className="gap-1 text-xs px-2 py-1">
                              <Edit className="w-3 h-3" />
                              <span className="hidden sm:inline">Edit</span>
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}