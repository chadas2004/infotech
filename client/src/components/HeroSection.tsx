import { Button } from "@/components/ui/button";
import { MessageCircle, FileText } from "lucide-react";
import { Link } from "wouter";
import { motion } from "framer-motion";

interface HeroSectionProps {
  title: string;
  subtitle: string;
  backgroundImage: string;
  showCTA?: boolean;
}

export function HeroSection({ title, subtitle, backgroundImage, showCTA = true }: HeroSectionProps) {
  const handleWhatsApp = () => {
    const message = encodeURIComponent("Bonjour, je souhaite obtenir des informations sur vos services.");
    const whatsappUrl = `https://wa.me/22995792329?text=${message}`;
    window.open(whatsappUrl, "_blank");
  };

  return (
    <div className="relative min-h-[600px] md:min-h-[700px] flex items-center justify-center overflow-hidden">
      <motion.div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${backgroundImage})` }}
        initial={{ scale: 1.1 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-black/50" />
      
      <div className="relative z-10 container mx-auto px-6 text-center text-white">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-4xl md:text-5xl lg:text-7xl font-bold mb-6 max-w-4xl mx-auto"
        >
          {title}
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-lg md:text-xl text-white/90 mb-8 max-w-3xl mx-auto"
        >
          {subtitle}
        </motion.p>
        
        {showCTA && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button
                onClick={handleWhatsApp}
                size="lg"
                className="bg-[#25D366] hover:bg-[#20bd5a] text-white"
                data-testid="button-hero-whatsapp"
              >
                <MessageCircle className="mr-2 h-5 w-5" />
                Contactez-nous sur WhatsApp
              </Button>
            </motion.div>
            <Link href="/devis">
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button
                  size="lg"
                  variant="outline"
                  className="bg-white/10 backdrop-blur-sm hover:bg-white/20 border-white/30 text-white"
                  data-testid="button-hero-devis"
                >
                  <FileText className="mr-2 h-5 w-5" />
                  Demander un Devis Gratuit
                </Button>
              </motion.div>
            </Link>
          </motion.div>
        )}
      </div>
    </div>
  );
}
