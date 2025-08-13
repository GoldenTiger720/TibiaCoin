import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Shield, Eye, EyeOff, AlertCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const AdminLogin = () => {
  const [credentials, setCredentials] = useState({ username: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [loginAttempts, setLoginAttempts] = useState(0);
  const [isBlocked, setIsBlocked] = useState(false);
  const [blockTimer, setBlockTimer] = useState(0);
  const navigate = useNavigate();
  const { toast } = useToast();

  // Mock admin credentials
  const ADMIN_CREDENTIALS = {
    username: "admin",
    password: "admin123"
  };

  const MAX_LOGIN_ATTEMPTS = 3;
  const BLOCK_DURATION_MS = 300000; // 5 minutes

  useEffect(() => {
    // Check if user is blocked
    const blockedUntil = localStorage.getItem("adminBlockedUntil");
    if (blockedUntil) {
      const blockedTime = new Date(blockedUntil).getTime();
      const currentTime = new Date().getTime();
      
      if (currentTime < blockedTime) {
        setIsBlocked(true);
        const remainingTime = Math.ceil((blockedTime - currentTime) / 1000);
        setBlockTimer(remainingTime);
        
        const interval = setInterval(() => {
          setBlockTimer(prev => {
            if (prev <= 1) {
              setIsBlocked(false);
              localStorage.removeItem("adminBlockedUntil");
              localStorage.removeItem("adminLoginAttempts");
              setLoginAttempts(0);
              clearInterval(interval);
              return 0;
            }
            return prev - 1;
          });
        }, 1000);
        
        return () => clearInterval(interval);
      } else {
        localStorage.removeItem("adminBlockedUntil");
        localStorage.removeItem("adminLoginAttempts");
      }
    }
    
    // Load previous attempts
    const attempts = parseInt(localStorage.getItem("adminLoginAttempts") || "0");
    setLoginAttempts(attempts);
  }, []);

  const handleLogin = async () => {
    if (isBlocked) {
      return;
    }
    setLoading(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    if (credentials.username === ADMIN_CREDENTIALS.username && 
        credentials.password === ADMIN_CREDENTIALS.password) {
      
      // Reset login attempts on successful login
      localStorage.removeItem("adminLoginAttempts");
      setLoginAttempts(0);
      
      // Set admin session in localStorage
      localStorage.setItem("adminAuthenticated", "true");
      localStorage.setItem("adminLoginTime", new Date().toISOString());
      
      toast({
        title: "Login Successful",
        description: "Welcome to the admin panel!",
      });
      
      navigate("/admin");
    } else {
      // Increment login attempts
      const newAttempts = loginAttempts + 1;
      setLoginAttempts(newAttempts);
      localStorage.setItem("adminLoginAttempts", newAttempts.toString());
      
      if (newAttempts >= MAX_LOGIN_ATTEMPTS) {
        // Block user
        const blockedUntil = new Date(Date.now() + BLOCK_DURATION_MS).toISOString();
        localStorage.setItem("adminBlockedUntil", blockedUntil);
        setIsBlocked(true);
        setBlockTimer(Math.ceil(BLOCK_DURATION_MS / 1000));
        
        toast({
          title: "Account Blocked",
          description: `Too many failed attempts. Try again in 5 minutes.`,
          variant: "destructive",
        });
      } else {
        toast({
          title: "Invalid Credentials",
          description: `${MAX_LOGIN_ATTEMPTS - newAttempts} attempts remaining.`,
          variant: "destructive",
        });
      }
    }
    
    setLoading(false);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <div className="mx-auto w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mb-4">
            <Shield className="h-8 w-8 text-primary" />
          </div>
          <CardTitle className="text-2xl">Admin Login</CardTitle>
          <CardDescription>
            Access the administrative panel
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="username">Username</Label>
            <Input
              id="username"
              type="text"
              placeholder="Enter username"
              value={credentials.username}
              onChange={(e) => setCredentials(prev => ({ ...prev, username: e.target.value }))}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="password">Password</Label>
            <div className="relative">
              <Input
                id="password"
                type={showPassword ? "text" : "password"}
                placeholder="Enter password"
                value={credentials.password}
                onChange={(e) => setCredentials(prev => ({ ...prev, password: e.target.value }))}
              />
              <Button
                type="button"
                variant="ghost"
                size="icon"
                className="absolute right-2 top-1/2 -translate-y-1/2 h-7 w-7"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </Button>
            </div>
          </div>
          
          {isBlocked && (
            <div className="bg-destructive/10 border border-destructive/20 rounded-lg p-3 flex items-start space-x-2">
              <AlertCircle className="h-5 w-5 text-destructive mt-0.5" />
              <div className="text-sm">
                <p className="font-semibold text-destructive">Account Temporarily Blocked</p>
                <p className="text-muted-foreground">Too many failed login attempts. Try again in {formatTime(blockTimer)}.</p>
              </div>
            </div>
          )}
          
          {!isBlocked && loginAttempts > 0 && loginAttempts < MAX_LOGIN_ATTEMPTS && (
            <div className="bg-amber-500/10 border border-amber-500/20 rounded-lg p-3 text-sm">
              <p className="text-amber-700 dark:text-amber-400">
                {MAX_LOGIN_ATTEMPTS - loginAttempts} login attempts remaining
              </p>
            </div>
          )}
          
          <div className="bg-muted/50 rounded-lg p-3 text-sm">
            <p className="font-semibold mb-1">Demo Credentials:</p>
            <p>Username: <code className="bg-background px-1 rounded">admin</code></p>
            <p>Password: <code className="bg-background px-1 rounded">admin123</code></p>
          </div>
        </CardContent>
        <CardFooter>
          <Button 
            className="w-full" 
            onClick={handleLogin}
            disabled={loading || !credentials.username || !credentials.password || isBlocked}
          >
            {loading ? "Signing In..." : isBlocked ? `Blocked (${formatTime(blockTimer)})` : "Sign In"}
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
};

export default AdminLogin;