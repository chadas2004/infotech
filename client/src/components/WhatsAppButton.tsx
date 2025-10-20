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
      className="fixed bottom-8 right-8 z-50 rounded-full w-16 h-16 shadow-2xl hover:scale-110 transition-transform"
      style={{ backgroundColor: "#25D366" }}
      size="icon"
      data-testid="button-whatsapp-float"
    >
      <MessageCircle className="h-7 w-7 text-white" />
    </Button>
  );
}
