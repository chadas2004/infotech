import { HeroSection } from "@/components/HeroSection";
import { ServiceCard } from "@/components/ServiceCard";
import { StatsSection } from "@/components/StatsSection";
import { CTASection } from "@/components/CTASection";
import { Code, Shield, Server, Cloud, Database, Network, Smartphone, Headphones, CheckCircle } from "lucide-react";
import heroImage from "@assets/generated_images/Professional_African_IT_office_workspace_52bd0b56.png";
import { useQuery } from "@tanstack/react-query";
import type { Service } from "@shared/schema";
import { FadeIn } from "@/components/animations/FadeIn";
import { StaggerContainer, StaggerItem } from "@/components/animations/StaggerContainer";
import { AnimatedImage } from "@/components/animations/AnimatedImage";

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

export default function Home() {
  const { data: servicesData } = useQuery<Service[]>({
    queryKey: ["/api/services"],
  });

  //todo: remove mock functionality - stats data
  const stats = [
    { value: "100+", label: "Projets Réalisés" },
    { value: "50+", label: "Clients Satisfaits" },
    { value: "10+", label: "Années d'Expérience" },
    { value: "24/7", label: "Support Disponible" },
  ];

  const services = servicesData?.slice(0, 4).map((service) => ({
    title: service.title,
    description: service.description,
    icon: iconMap[service.slug] || Code,
    href: `/services/${service.slug}`,
  })) || [];

  //todo: remove mock functionality - features data
  const features = [
    "Expertise technique avancée",
    "Support client réactif",
    "Solutions personnalisées",
    "Prix compétitifs",
    "Équipe certifiée",
    "Garantie de satisfaction",
  ];

  return (
    <div>
      <HeroSection
        title="Votre Partenaire IT de Confiance en Afrique"
        subtitle="Des solutions informatiques innovantes et sécurisées pour propulser votre entreprise vers le futur"
        backgroundImage={heroImage}
      />

      <StatsSection stats={stats} />

      <section className="py-20">
        <div className="container mx-auto px-6">
          <FadeIn>
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Nos Services</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Des solutions complètes pour répondre à tous vos besoins informatiques
              </p>
            </div>
          </FadeIn>
          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service) => (
              <StaggerItem key={service.title}>
                <ServiceCard {...service} />
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      <section className="bg-card py-20">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <FadeIn direction="right">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold mb-6">
                  Pourquoi Choisir Africa Infotech Innovation ?
                </h2>
                <p className="text-lg text-muted-foreground mb-8">
                  Nous combinons expertise technique, innovation et service client exceptionnel pour 
                  transformer vos défis IT en opportunités de croissance.
                </p>
                <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {features.map((feature) => (
                    <StaggerItem key={feature}>
                      <div className="flex items-start gap-3">
                        <CheckCircle className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                        <span className="text-sm">{feature}</span>
                      </div>
                    </StaggerItem>
                  ))}
                </StaggerContainer>
              </div>
            </FadeIn>
            <FadeIn direction="left" delay={0.2}>
              <AnimatedImage
                src={heroImage}
                alt="Notre équipe"
                className="rounded-lg shadow-lg"
              />
            </FadeIn>
          </div>
        </div>
      </section>

      <CTASection
        title="Prêt à Transformer Votre Infrastructure IT ?"
        description="Contactez-nous dès aujourd'hui pour une consultation gratuite et découvrez comment nous pouvons vous aider."
        buttonText="Demander un Devis Gratuit"
        buttonHref="/devis"
      />
    </div>
  );
}
