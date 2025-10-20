import { useRoute, Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle, ArrowLeft } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import type { Service } from "@shared/schema";
import serverImg from "@assets/generated_images/Professional_server_room_infrastructure_25f6e388.png";
import securityImg from "@assets/generated_images/Cybersecurity_protection_illustration_4b41f1b8.png";
import cloudImg from "@assets/generated_images/Cloud_and_web_development_a76d843d.png";

const imageMap: Record<string, string> = {
  "developpement-web": cloudImg,
  "cybersecurite": securityImg,
  "infrastructure": serverImg,
  "cloud": cloudImg,
  "base-de-donnees": serverImg,
  "reseaux": serverImg,
  "applications-mobiles": cloudImg,
  "support": securityImg,
};

export default function ServiceDetail() {
  const [, params] = useRoute("/services/:slug");
  
  const { data: service, isLoading } = useQuery<Service>({
    queryKey: ["/api/services", params?.slug],
    enabled: !!params?.slug,
  });

  // Fallback pour les anciennes données mockées (pour compatibilité)
  const mockServiceDetails: Record<string, any> = {
    "developpement-web": {
      title: "Développement Web",
      description: "Création de sites web et applications web modernes, performants et sécurisés",
      image: cloudImg,
      features: [
        "Sites web responsives et modernes",
        "Applications web sur mesure",
        "E-commerce et boutiques en ligne",
        "Systèmes de gestion de contenu (CMS)",
        "Optimisation SEO et performances",
        "Maintenance et support continu",
      ],
      details: `Nous créons des solutions web qui répondent parfaitement à vos besoins. 
      Que vous ayez besoin d'un site vitrine, d'une plateforme e-commerce ou d'une application 
      web complexe, notre équipe de développeurs expérimentés vous accompagne de la conception 
      à la mise en ligne et au-delà.`,
    },
    "cybersecurite": {
      title: "Cybersécurité",
      description: "Protection complète de vos systèmes informatiques contre les menaces",
      image: securityImg,
      features: [
        "Audit de sécurité complet",
        "Protection contre les malwares et virus",
        "Pare-feu et systèmes de détection",
        "Sauvegardes sécurisées",
        "Formation du personnel",
        "Veille et mise à jour permanente",
      ],
      details: `La sécurité de vos données est notre priorité. Nous mettons en place des solutions 
      de cybersécurité complètes pour protéger votre entreprise contre les menaces actuelles 
      et futures. De l'audit initial à la surveillance continue, nous assurons la sécurité de 
      votre infrastructure IT.`,
    },
    "infrastructure": {
      title: "Infrastructure IT",
      description: "Installation et maintenance de réseaux et systèmes professionnels",
      image: serverImg,
      features: [
        "Installation de réseaux d'entreprise",
        "Configuration de serveurs",
        "Virtualisation et optimisation",
        "Maintenance préventive",
        "Support technique expert",
        "Documentation complète",
      ],
      details: `Une infrastructure IT robuste est la fondation de toute entreprise moderne. 
      Nous concevons, installons et maintenons des infrastructures adaptées à vos besoins, 
      évolutives et performantes. Notre expertise couvre tous les aspects techniques, du câblage 
      à la configuration avancée des serveurs.`,
    },
    "cloud": {
      title: "Solutions Cloud",
      description: "Migration et gestion de vos données dans le cloud",
      image: cloudImg,
      features: [
        "Migration vers le cloud",
        "Stockage sécurisé et évolutif",
        "Sauvegarde automatique",
        "Accès à distance sécurisé",
        "Optimisation des coûts",
        "Support et monitoring 24/7",
      ],
      details: `Passez au cloud en toute sérénité avec nos solutions adaptées. Nous vous 
      accompagnons dans la migration de vos systèmes vers le cloud, assurant une transition 
      fluide et sécurisée. Bénéficiez de la flexibilité, de la scalabilité et de la réduction 
      des coûts qu'offre le cloud computing.`,
    },
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4" />
          <p className="text-muted-foreground">Chargement du service...</p>
        </div>
      </div>
    );
  }

  if (!service) {
    return (
      <div className="container mx-auto px-6 py-20 text-center">
        <h1 className="text-3xl font-bold mb-4">Service non trouvé</h1>
        <Link href="/services">
          <Button data-testid="button-back-services">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Retour aux services
          </Button>
        </Link>
      </div>
    );
  }

  const serviceImage = service.imageUrl || imageMap[service.slug] || cloudImg;
  const serviceFeatures = Array.isArray(service.features) ? service.features : [];

  return (
    <div>
      <div className="bg-card border-b py-12">
        <div className="container mx-auto px-6">
          <Link href="/services">
            <Button variant="ghost" className="mb-6" data-testid="button-back">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Retour aux services
            </Button>
          </Link>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">{service.title}</h1>
          <p className="text-xl text-muted-foreground">{service.description}</p>
        </div>
      </div>

      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
            <div>
              <img
                src={serviceImage}
                alt={service.title}
                className="rounded-lg shadow-lg w-full"
              />
            </div>
            <div>
              <h2 className="text-3xl font-bold mb-6">Ce que nous offrons</h2>
              <p className="text-lg text-muted-foreground mb-8 whitespace-pre-wrap">{service.details}</p>
              <div className="space-y-3">
                {serviceFeatures.map((feature: string, index: number) => (
                  <div key={index} className="flex items-start gap-3">
                    <CheckCircle className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <Card className="bg-primary text-primary-foreground">
            <CardContent className="p-8 text-center">
              <h3 className="text-2xl font-bold mb-4">
                Intéressé par ce service ?
              </h3>
              <p className="text-lg text-primary-foreground/90 mb-6">
                Demandez un devis gratuit et sans engagement pour votre projet
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/devis">
                  <Button
                    size="lg"
                    variant="secondary"
                    className="bg-white text-primary hover:bg-white/90"
                    data-testid="button-devis-detail"
                  >
                    Demander un Devis
                  </Button>
                </Link>
                <Link href="/contact">
                  <Button
                    size="lg"
                    variant="outline"
                    className="bg-white/10 backdrop-blur-sm hover:bg-white/20 border-white/30 text-white"
                    data-testid="button-contact-detail"
                  >
                    Nous Contacter
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}
