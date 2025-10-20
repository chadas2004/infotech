import { HeroSection } from "@/components/HeroSection";
import { ServiceCard } from "@/components/ServiceCard";
import { Code, Shield, Server, Cloud, Database, Network, Smartphone, Headphones } from "lucide-react";
import techBg from "@assets/generated_images/Abstract_technology_network_background_18e1ac25.png";
import { useQuery } from "@tanstack/react-query";
import type { Service } from "@shared/schema";
import { FadeIn } from "@/components/animations/FadeIn";
import { StaggerContainer, StaggerItem } from "@/components/animations/StaggerContainer";

const iconMap: Record<string, any> = {
  "developpement-web": Code,
  "cybersecurite": Shield,
  "infrastructure": Server,
  "cloud": Cloud,
  "base-de-donnees": Database,
  "reseaux": Network,
  "applications-mobiles": Smartphone,
  "support": Headphones,
};

export default function Services() {
  const { data: servicesData, isLoading } = useQuery<Service[]>({
    queryKey: ["/api/services"],
  });

  const services = servicesData?.map((service) => ({
    title: service.title,
    description: service.description,
    icon: iconMap[service.slug] || Code,
    href: `/services/${service.slug}`,
  })) || [];

  return (
    <div>
      <HeroSection
        title="Nos Services Informatiques"
        subtitle="Des solutions complètes et personnalisées pour répondre à tous vos besoins technologiques"
        backgroundImage={techBg}
        showCTA={false}
      />

      <section className="py-20">
        <div className="container mx-auto px-6">
          <FadeIn>
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Une Gamme Complète de Services IT
              </h2>
              <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
                De la conception à la maintenance, nous vous accompagnons à chaque étape 
                de votre transformation digitale avec des solutions adaptées à vos besoins.
              </p>
            </div>
          </FadeIn>

          {isLoading ? (
            <div className="text-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4" />
              <p className="text-muted-foreground">Chargement des services...</p>
            </div>
          ) : services.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-muted-foreground">Aucun service disponible pour le moment.</p>
            </div>
          ) : (
            <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {services.map((service) => (
                <StaggerItem key={service.title}>
                  <ServiceCard {...service} />
                </StaggerItem>
              ))}
            </StaggerContainer>
          )}
        </div>
      </section>

      <section className="bg-card py-20">
        <div className="container mx-auto px-6 text-center">
          <FadeIn>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Besoin d'un Service Personnalisé ?
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
              Nos experts sont à votre disposition pour analyser vos besoins spécifiques 
              et vous proposer des solutions sur mesure.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/devis"
                className="inline-flex items-center justify-center rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-primary text-primary-foreground hover-elevate active-elevate-2 h-10 px-8 py-3 border border-primary-border"
                data-testid="button-services-devis"
              >
                Demander un Devis
              </a>
              <a
                href="/contact"
                className="inline-flex items-center justify-center rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 border border-input bg-background hover-elevate active-elevate-2 h-10 px-8 py-3"
                data-testid="button-services-contact"
              >
                Nous Contacter
              </a>
            </div>
          </FadeIn>
        </div>
      </section>
    </div>
  );
}
