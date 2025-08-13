import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Coins, Shield, Zap, Clock } from "lucide-react";
import Header from "./Header";

const Hero = () => {
  const navigate = useNavigate();
  
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <Header />
      {/* Animated background */}
      <div className="absolute inset-0 bg-gradient-to-br from-background via-card to-background">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,215,0,0.1)_0%,transparent_50%)]" />
        <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-primary/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-48 h-48 bg-blue-500/20 rounded-full blur-3xl animate-pulse delay-1000" />
      </div>

      <div className="relative z-10 container mx-auto px-4 text-center pt-20 md:pt-0">
        {/* Main hero content */}
        <div className="max-w-4xl mx-auto space-y-6 md:space-y-8">
          <div className="space-y-4">
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-8xl font-bold bg-gradient-to-r from-primary via-yellow-400 to-primary bg-clip-text text-transparent animate-fade-in">
              TIBIA COINS
            </h1>
            <p className="text-lg sm:text-xl lg:text-2xl text-muted-foreground max-w-2xl mx-auto px-4">
              Premium coins for the ultimate Tibia experience. Fast delivery, secure payments, and the best prices guaranteed.
            </p>
          </div>

          {/* CTA buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center px-4">
            <Button 
              size="lg" 
              className="w-full sm:w-auto text-base sm:text-lg px-6 sm:px-8 py-5 sm:py-6 bg-gradient-to-r from-primary to-yellow-400 hover:from-yellow-400 hover:to-primary transition-all duration-300 shadow-[0_0_30px_rgba(255,215,0,0.3)]"
              onClick={() => navigate("/buy-coins")}
            >
              <Coins className="mr-2 h-5 w-5 sm:h-6 sm:w-6" />
              Buy Coins Now
            </Button>
            <Button 
              variant="outline" 
              size="lg" 
              className="w-full sm:w-auto text-base sm:text-lg px-6 sm:px-8 py-5 sm:py-6 border-primary text-primary hover:bg-primary hover:text-primary-foreground"
              onClick={() => navigate("/packages")}
            >
              View Packages
            </Button>
          </div>

          {/* Trust indicators */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8 mt-8 sm:mt-12 lg:mt-16 px-4">
            <div className="flex flex-col items-center space-y-2">
              <div className="p-3 sm:p-4 rounded-full bg-primary/10 border border-primary/20">
                <Shield className="h-6 w-6 sm:h-8 sm:w-8 text-primary" />
              </div>
              <span className="text-xs sm:text-sm font-medium">100% Secure</span>
            </div>
            <div className="flex flex-col items-center space-y-2">
              <div className="p-3 sm:p-4 rounded-full bg-primary/10 border border-primary/20">
                <Zap className="h-6 w-6 sm:h-8 sm:w-8 text-primary" />
              </div>
              <span className="text-xs sm:text-sm font-medium">Instant Delivery</span>
            </div>
            <div className="flex flex-col items-center space-y-2">
              <div className="p-3 sm:p-4 rounded-full bg-primary/10 border border-primary/20">
                <Clock className="h-6 w-6 sm:h-8 sm:w-8 text-primary" />
              </div>
              <span className="text-xs sm:text-sm font-medium">24/7 Support</span>
            </div>
            <div className="flex flex-col items-center space-y-2">
              <div className="p-3 sm:p-4 rounded-full bg-primary/10 border border-primary/20">
                <Coins className="h-6 w-6 sm:h-8 sm:w-8 text-primary" />
              </div>
              <span className="text-xs sm:text-sm font-medium">Best Prices</span>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-primary rounded-full flex justify-center">
          <div className="w-1 h-3 bg-primary rounded-full mt-2 animate-pulse" />
        </div>
      </div>
    </section>
  );
};

export default Hero;