import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { 
  ArrowLeft, 
  User, 
  Lock, 
  Bell, 
  Shield,
  Mail,
  Phone,
  Globe,
  CreditCard,
  AlertCircle,
  Check,
  Loader2,
  Eye,
  EyeOff,
  Package
} from "lucide-react";
import Header from "@/components/Header";
import { useToast } from "@/hooks/use-toast";

interface UserData {
  name: string;
  email: string;
  phone?: string;
  country?: string;
  role: string;
  notifications: {
    orderUpdates: boolean;
    promotions: boolean;
    newsletter: boolean;
  };
  security: {
    twoFactorEnabled: boolean;
    lastPasswordChange?: string;
  };
}

const AccountSettings = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [userData, setUserData] = useState<UserData>({
    name: "",
    email: "",
    phone: "",
    country: "",
    role: "user",
    notifications: {
      orderUpdates: true,
      promotions: false,
      newsletter: false,
    },
    security: {
      twoFactorEnabled: false,
    },
  });

  const [passwords, setPasswords] = useState({
    current: "",
    new: "",
    confirm: "",
  });

  useEffect(() => {
    // Check if user is logged in
    const userSession = localStorage.getItem("userSession");
    if (!userSession) {
      toast({
        title: "Authentication Required",
        description: "Please sign in to access account settings.",
        variant: "destructive",
      });
      navigate("/");
      return;
    }

    // Load user data
    const sessionData = JSON.parse(userSession);
    
    // Load saved preferences or use defaults
    const savedPreferences = localStorage.getItem(`userPreferences_${sessionData.email}`);
    if (savedPreferences) {
      const preferences = JSON.parse(savedPreferences);
      setUserData({
        ...userData,
        ...sessionData,
        ...preferences,
      });
    } else {
      setUserData({
        ...userData,
        ...sessionData,
        phone: sessionData.email === "demo@example.com" ? "+1 234 567 8900" : "",
        country: sessionData.email === "demo@example.com" ? "United States" : "",
      });
    }
  }, [navigate, toast]);

  const handleProfileUpdate = async () => {
    setLoading(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Save to localStorage
    const userSession = JSON.parse(localStorage.getItem("userSession") || "{}");
    const updatedSession = {
      ...userSession,
      name: userData.name,
    };
    localStorage.setItem("userSession", JSON.stringify(updatedSession));
    
    // Save preferences
    localStorage.setItem(`userPreferences_${userData.email}`, JSON.stringify({
      phone: userData.phone,
      country: userData.country,
      notifications: userData.notifications,
      security: userData.security,
    }));
    
    toast({
      title: "Profile Updated",
      description: "Your profile information has been updated successfully.",
    });
    
    setLoading(false);
  };

  const handlePasswordChange = async () => {
    if (passwords.new !== passwords.confirm) {
      toast({
        title: "Password Mismatch",
        description: "New password and confirmation do not match.",
        variant: "destructive",
      });
      return;
    }

    if (passwords.new.length < 6) {
      toast({
        title: "Weak Password",
        description: "Password must be at least 6 characters long.",
        variant: "destructive",
      });
      return;
    }

    setLoading(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Update security settings
    const updatedUserData = {
      ...userData,
      security: {
        ...userData.security,
        lastPasswordChange: new Date().toISOString(),
      },
    };
    setUserData(updatedUserData);
    
    // Save preferences
    localStorage.setItem(`userPreferences_${userData.email}`, JSON.stringify({
      phone: userData.phone,
      country: userData.country,
      notifications: userData.notifications,
      security: updatedUserData.security,
    }));
    
    toast({
      title: "Password Changed",
      description: "Your password has been changed successfully.",
    });
    
    // Clear password fields
    setPasswords({
      current: "",
      new: "",
      confirm: "",
    });
    
    setLoading(false);
  };

  const handleNotificationChange = (type: keyof typeof userData.notifications) => {
    const updatedUserData = {
      ...userData,
      notifications: {
        ...userData.notifications,
        [type]: !userData.notifications[type],
      },
    };
    setUserData(updatedUserData);
    
    // Save preferences immediately
    localStorage.setItem(`userPreferences_${userData.email}`, JSON.stringify({
      phone: userData.phone,
      country: userData.country,
      notifications: updatedUserData.notifications,
      security: userData.security,
    }));
  };

  const handle2FAToggle = async () => {
    setLoading(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const updatedUserData = {
      ...userData,
      security: {
        ...userData.security,
        twoFactorEnabled: !userData.security.twoFactorEnabled,
      },
    };
    setUserData(updatedUserData);
    
    // Save preferences
    localStorage.setItem(`userPreferences_${userData.email}`, JSON.stringify({
      phone: userData.phone,
      country: userData.country,
      notifications: userData.notifications,
      security: updatedUserData.security,
    }));
    
    toast({
      title: updatedUserData.security.twoFactorEnabled ? "2FA Enabled" : "2FA Disabled",
      description: updatedUserData.security.twoFactorEnabled 
        ? "Two-factor authentication has been enabled for your account."
        : "Two-factor authentication has been disabled.",
    });
    
    setLoading(false);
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
          <h1 className="text-3xl font-bold mb-2">Account Settings</h1>
          <p className="text-muted-foreground">
            Manage your account information and preferences
          </p>
        </div>

        <Tabs defaultValue="profile" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4 lg:w-[400px]">
            <TabsTrigger value="profile">Profile</TabsTrigger>
            <TabsTrigger value="security">Security</TabsTrigger>
            <TabsTrigger value="notifications">Notifications</TabsTrigger>
            <TabsTrigger value="billing">Billing</TabsTrigger>
          </TabsList>

          {/* Profile Tab */}
          <TabsContent value="profile">
            <Card>
              <CardHeader>
                <CardTitle>Profile Information</CardTitle>
                <CardDescription>
                  Update your account information and personal details
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center space-x-4">
                  <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center">
                    <User className="h-10 w-10 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold">{userData.name}</h3>
                    <p className="text-sm text-muted-foreground">{userData.email}</p>
                    {userData.role === "admin" && (
                      <Badge className="mt-1">Administrator</Badge>
                    )}
                  </div>
                </div>

                <Separator />

                <div className="grid gap-4">
                  <div className="grid gap-2">
                    <Label htmlFor="name">Full Name</Label>
                    <Input
                      id="name"
                      value={userData.name}
                      onChange={(e) => setUserData({ ...userData, name: e.target.value })}
                    />
                  </div>

                  <div className="grid gap-2">
                    <Label htmlFor="email">Email Address</Label>
                    <Input
                      id="email"
                      type="email"
                      value={userData.email}
                      disabled
                      className="bg-muted"
                    />
                    <p className="text-sm text-muted-foreground">
                      Email cannot be changed
                    </p>
                  </div>

                  <div className="grid gap-2">
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input
                      id="phone"
                      type="tel"
                      placeholder="+1 234 567 8900"
                      value={userData.phone}
                      onChange={(e) => setUserData({ ...userData, phone: e.target.value })}
                    />
                  </div>

                  <div className="grid gap-2">
                    <Label htmlFor="country">Country</Label>
                    <Input
                      id="country"
                      placeholder="United States"
                      value={userData.country}
                      onChange={(e) => setUserData({ ...userData, country: e.target.value })}
                    />
                  </div>
                </div>

                <Button onClick={handleProfileUpdate} disabled={loading}>
                  {loading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Saving...
                    </>
                  ) : (
                    <>
                      <Check className="mr-2 h-4 w-4" />
                      Save Changes
                    </>
                  )}
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Security Tab */}
          <TabsContent value="security">
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Change Password</CardTitle>
                  <CardDescription>
                    Update your password to keep your account secure
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid gap-2">
                    <Label htmlFor="current-password">Current Password</Label>
                    <div className="relative">
                      <Input
                        id="current-password"
                        type={showCurrentPassword ? "text" : "password"}
                        value={passwords.current}
                        onChange={(e) => setPasswords({ ...passwords, current: e.target.value })}
                      />
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        className="absolute right-2 top-1/2 -translate-y-1/2 h-7 w-7"
                        onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                      >
                        {showCurrentPassword ? (
                          <EyeOff className="h-4 w-4" />
                        ) : (
                          <Eye className="h-4 w-4" />
                        )}
                      </Button>
                    </div>
                  </div>

                  <div className="grid gap-2">
                    <Label htmlFor="new-password">New Password</Label>
                    <div className="relative">
                      <Input
                        id="new-password"
                        type={showNewPassword ? "text" : "password"}
                        value={passwords.new}
                        onChange={(e) => setPasswords({ ...passwords, new: e.target.value })}
                      />
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        className="absolute right-2 top-1/2 -translate-y-1/2 h-7 w-7"
                        onClick={() => setShowNewPassword(!showNewPassword)}
                      >
                        {showNewPassword ? (
                          <EyeOff className="h-4 w-4" />
                        ) : (
                          <Eye className="h-4 w-4" />
                        )}
                      </Button>
                    </div>
                  </div>

                  <div className="grid gap-2">
                    <Label htmlFor="confirm-password">Confirm New Password</Label>
                    <Input
                      id="confirm-password"
                      type="password"
                      value={passwords.confirm}
                      onChange={(e) => setPasswords({ ...passwords, confirm: e.target.value })}
                    />
                  </div>

                  {userData.security.lastPasswordChange && (
                    <p className="text-sm text-muted-foreground">
                      Last changed: {new Date(userData.security.lastPasswordChange).toLocaleDateString()}
                    </p>
                  )}

                  <Button onClick={handlePasswordChange} disabled={loading}>
                    {loading ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Changing Password...
                      </>
                    ) : (
                      <>
                        <Lock className="mr-2 h-4 w-4" />
                        Change Password
                      </>
                    )}
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Two-Factor Authentication</CardTitle>
                  <CardDescription>
                    Add an extra layer of security to your account
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="space-y-1">
                      <div className="flex items-center space-x-2">
                        <Shield className="h-4 w-4 text-primary" />
                        <span className="font-medium">2FA Status</span>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        {userData.security.twoFactorEnabled
                          ? "Your account is protected with 2FA"
                          : "Enable 2FA for enhanced security"}
                      </p>
                    </div>
                    <Switch
                      checked={userData.security.twoFactorEnabled}
                      onCheckedChange={handle2FAToggle}
                      disabled={loading}
                    />
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Notifications Tab */}
          <TabsContent value="notifications">
            <Card>
              <CardHeader>
                <CardTitle>Notification Preferences</CardTitle>
                <CardDescription>
                  Choose what notifications you want to receive
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="space-y-1">
                      <div className="flex items-center space-x-2">
                        <Package className="h-4 w-4" />
                        <span className="font-medium">Order Updates</span>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        Receive notifications about your order status
                      </p>
                    </div>
                    <Switch
                      checked={userData.notifications.orderUpdates}
                      onCheckedChange={() => handleNotificationChange("orderUpdates")}
                    />
                  </div>

                  <Separator />

                  <div className="flex items-center justify-between">
                    <div className="space-y-1">
                      <div className="flex items-center space-x-2">
                        <Bell className="h-4 w-4" />
                        <span className="font-medium">Promotions</span>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        Get notified about special offers and discounts
                      </p>
                    </div>
                    <Switch
                      checked={userData.notifications.promotions}
                      onCheckedChange={() => handleNotificationChange("promotions")}
                    />
                  </div>

                  <Separator />

                  <div className="flex items-center justify-between">
                    <div className="space-y-1">
                      <div className="flex items-center space-x-2">
                        <Mail className="h-4 w-4" />
                        <span className="font-medium">Newsletter</span>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        Receive our weekly newsletter with tips and news
                      </p>
                    </div>
                    <Switch
                      checked={userData.notifications.newsletter}
                      onCheckedChange={() => handleNotificationChange("newsletter")}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Billing Tab */}
          <TabsContent value="billing">
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Payment Methods</CardTitle>
                  <CardDescription>
                    Manage your saved payment methods
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center space-x-4">
                        <CreditCard className="h-8 w-8 text-muted-foreground" />
                        <div>
                          <p className="font-medium">•••• •••• •••• 4242</p>
                          <p className="text-sm text-muted-foreground">Expires 12/24</p>
                        </div>
                      </div>
                      <Button variant="outline" size="sm">
                        Remove
                      </Button>
                    </div>

                    <Button variant="outline" className="w-full">
                      <CreditCard className="mr-2 h-4 w-4" />
                      Add Payment Method
                    </Button>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Billing History</CardTitle>
                  <CardDescription>
                    View your past transactions and invoices
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="text-center py-8">
                    <AlertCircle className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                    <p className="text-muted-foreground">
                      Visit the <Button variant="link" className="px-1" onClick={() => navigate("/my-orders")}>My Orders</Button> page to view your billing history
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default AccountSettings;