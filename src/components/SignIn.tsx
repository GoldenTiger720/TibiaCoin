import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface SignInProps {
  onSuccess: (userData: any) => void;
}

const SignIn = ({ onSuccess }: SignInProps) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();
  const navigate = useNavigate();

  // Mock user data - in real app this would come from backend
  const mockUsers = [
    { email: "admin@example.com", password: "admin123", role: "admin", name: "Admin User" },
    { email: "demo@example.com", password: "password", role: "user", name: "Demo User" },
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    // Simulate API call
    setTimeout(() => {
      const user = mockUsers.find(u => u.email === email && u.password === password);
      
      if (user) {
        // Store user session
        const userData = {
          email: user.email,
          name: user.name,
          role: user.role,
          loginTime: new Date().toISOString()
        };
        
        localStorage.setItem("userSession", JSON.stringify(userData));
        
        // If admin, also set admin authentication for backward compatibility
        if (user.role === "admin") {
          localStorage.setItem("adminAuthenticated", "true");
          localStorage.setItem("adminLoginTime", new Date().toISOString());
        }
        
        toast({
          title: "Success!",
          description: "You have successfully signed in.",
        });
        
        onSuccess(userData);
        
        // Redirect admin users to admin panel
        if (user.role === "admin") {
          navigate("/admin");
        }
      } else {
        toast({
          title: "Error",
          description: "Invalid email or password.",
          variant: "destructive",
        });
      }
      setIsLoading(false);
    }, 1000);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="email">Email</Label>
        <Input
          id="email"
          type="email"
          placeholder="you@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          disabled={isLoading}
        />
      </div>
      <div className="space-y-2">
        <Label htmlFor="password">Password</Label>
        <Input
          id="password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          disabled={isLoading}
        />
      </div>
      <div className="flex items-center justify-between">
        <Button
          variant="link"
          type="button"
          className="text-sm text-muted-foreground"
        >
          Forgot password?
        </Button>
      </div>
      <Button type="submit" className="w-full" disabled={isLoading}>
        {isLoading ? (
          <>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            Signing in...
          </>
        ) : (
          "Sign In"
        )}
      </Button>
      <div className="text-center text-sm text-muted-foreground space-y-1">
        <p>Demo credentials:</p>
        <p>User: demo@example.com / password</p>
        <p>Admin: admin@example.com / admin123</p>
      </div>
    </form>
  );
};

export default SignIn;