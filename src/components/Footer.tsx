import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Coins, Mail, MessageCircle, Shield, CreditCard } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-card border-t border-border">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-6">
            <div className="flex items-center space-x-2">
              <Coins className="h-8 w-8 text-primary" />
              <span className="text-2xl font-bold bg-gradient-to-r from-primary to-yellow-400 bg-clip-text text-transparent">
                TibiaCoins
              </span>
            </div>
            <p className="text-muted-foreground">
              The most trusted platform for buying Tibia Coins. Fast, secure, and reliable service since 2020.
            </p>
            <div className="flex space-x-4">
              <div className="flex items-center space-x-2">
                <Shield className="h-5 w-5 text-primary" />
                <span className="text-sm">SSL Secured</span>
              </div>
              <div className="flex items-center space-x-2">
                <CreditCard className="h-5 w-5 text-primary" />
                <span className="text-sm">PCI Compliant</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-6">
            <h3 className="text-lg font-semibold text-foreground">Quick Links</h3>
            <ul className="space-y-3">
              <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors">Buy Coins</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors">Packages</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors">FAQ</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors">Contact</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors">Terms of Service</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors">Privacy Policy</a></li>
            </ul>
          </div>

          {/* Support */}
          <div className="space-y-6">
            <h3 className="text-lg font-semibold text-foreground">Support</h3>
            <ul className="space-y-3">
              <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors">Help Center</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors">Live Chat</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors">Discord Community</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors">Submit Ticket</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors">Order Status</a></li>
            </ul>
            <div className="flex space-x-2">
              <Button size="sm" variant="outline" className="border-primary text-primary">
                <MessageCircle className="h-4 w-4 mr-1" />
                Live Chat
              </Button>
            </div>
          </div>

          {/* Newsletter */}
          <div className="space-y-6">
            <h3 className="text-lg font-semibold text-foreground">Stay Updated</h3>
            <p className="text-muted-foreground">
              Get the latest deals and promotions delivered to your inbox.
            </p>
            <div className="space-y-3">
              <div className="flex space-x-2">
                <Input 
                  placeholder="Enter your email" 
                  className="bg-background border-border"
                />
                <Button size="sm" className="px-3">
                  <Mail className="h-4 w-4" />
                </Button>
              </div>
              <p className="text-xs text-muted-foreground">
                We respect your privacy. Unsubscribe at any time.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-border mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-muted-foreground text-sm">
              © 2024 TibiaCoins. All rights reserved.
            </div>
            <div className="flex items-center space-x-6 text-sm text-muted-foreground">
              <span>Accepted Payments:</span>
              <div className="flex space-x-4">
                <span className="px-2 py-1 bg-primary/10 rounded text-primary font-medium">VISA</span>
                <span className="px-2 py-1 bg-primary/10 rounded text-primary font-medium">MC</span>
                <span className="px-2 py-1 bg-primary/10 rounded text-primary font-medium">PIX</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;