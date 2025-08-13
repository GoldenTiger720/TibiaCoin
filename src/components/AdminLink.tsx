import { Button } from "@/components/ui/button";
import { Shield } from "lucide-react";

const AdminLink = () => {
  return (
    <div className="fixed bottom-4 right-4 z-50">
      <Button
        variant="outline"
        size="sm"
        onClick={() => window.location.href = "/admin/login"}
        className="bg-background/80 backdrop-blur-sm border-primary/20 hover:bg-primary/10"
      >
        <Shield className="h-4 w-4 mr-2" />
        Admin Panel
      </Button>
    </div>
  );
};

export default AdminLink;