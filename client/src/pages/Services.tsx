import { HeroSection } from "@/components/HeroSection";
import { ServiceCard } from "@/components/ServiceCard";
import { Code, Shield, Server, Cloud, Database, Network, Smartphone, Headphones } from "lucide-react";
import techBg from "@assets/generated_images/Abstract_technology_network_background_18e1ac25.png";

export default function Services() {
  //todo: remove mock functionality - services data
  const services = [
    {
      title: "Développement Web",
      description: "Sites web modernes, applications web et e-commerce sur mesure pour votre entreprise.",
      icon: Code,
      href: "/services/developpement-web",
    },
    {
      title: "Cybersécurité",
      description: "Audit de sécurité, protection contre les menaces et formation à la sécurité informatique.",
      icon: Shield,
      href: "/services/cybersecurite",
    },
    {
      title: "Infrastructure IT",
      description: "Installation et maintenance de réseaux professionnels, serveurs et systèmes.",
      icon: Server,
      href: "/services/infrastructure",
    },
    {
      title: "Solutions Cloud",
      description: "Migration cloud, stockage sécurisé et gestion de vos données dans le cloud.",
      icon: Cloud,
      href: "/services/cloud",
    },
    {
      title: "Gestion de Bases de Données",
      description: "Conception, optimisation et maintenance de bases de données performantes.",
      icon: Database,
      href: "/services/base-de-donnees",
    },
    {
      title: "Réseaux & Télécommunications",
      description: "Configuration réseau, VPN, et solutions de télécommunications professionnelles.",
      icon: Network,
      href: "/services/reseaux",
    },
    {
      title: "Applications Mobiles",
      description: "Développement d'applications mobiles iOS et Android natives et hybrides.",
      icon: Smartphone,
      href: "/services/applications-mobiles",
    },
    {
      title: "Support & Maintenance",
      description: "Support technique 24/7 et maintenance préventive de vos systèmes IT.",
      icon: Headphones,
      href: "/services/support",
    },
  ];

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
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Une Gamme Complète de Services IT
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              De la conception à la maintenance, nous vous accompagnons à chaque étape 
              de votre transformation digitale avec des solutions adaptées à vos besoins.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service) => (
              <ServiceCard key={service.title} {...service} />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-card py-20">
        <div className="container mx-auto px-6 text-center">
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
        </div>
      </section>
    </div>
  );
}
