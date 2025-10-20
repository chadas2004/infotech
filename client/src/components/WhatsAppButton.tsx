import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

export function WhatsAppButton() {
  const phoneNumbers = ["+229 95 79 23 29", "+229 91 14 24 78"];
  
  const handleClick = () => {
    const message = encodeURIComponent("Bonjour, je souhaite obtenir des informations sur vos services.");
    const whatsappUrl = `https://wa.me/22995792329?text=${message}`;
    window.open(whatsappUrl, "_blank");
  };

  return (
    <Button
      onClick={handleClick}
      className="rounded-full shadow-2xl hover:scale-110 transition-transform"
      style={{ 
        position: "fixed",
        bottom: "32px",
        right: "32px",
        width: "64px",
        height: "64px",
        backgroundColor: "#25D366",
        zIndex: 50
      }}
      size="icon"
      data-testid="button-whatsapp-float"
    >
      <MessageCircle className="h-7 w-7 text-white" />
    </Button>
  );
}
