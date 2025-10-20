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
import { useLanguage } from "@/components/LanguageProvider";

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
  const { t } = useLanguage();
  const { data: servicesData } = useQuery<Service[]>({
    queryKey: ["/api/services"],
  });

  const stats = [
    { value: "100+", label: t("home.stats.projects") },
    { value: "50+", label: t("home.stats.clients") },
    { value: "10+", label: t("home.stats.years") },
    { value: "98%", label: t("home.stats.rate") },
  ];

  const services = servicesData?.slice(0, 4).map((service) => ({
    title: service.title,
    description: service.description,
    icon: iconMap[service.slug] || Code,
    href: `/services/${service.slug}`,
  })) || [];

  const features = [
    { title: t("home.why.expertise.title"), desc: t("home.why.expertise.desc") },
    { title: t("home.why.quality.title"), desc: t("home.why.quality.desc") },
    { title: t("home.why.support.title"), desc: t("home.why.support.desc") },
    { title: t("home.why.innovation.title"), desc: t("home.why.innovation.desc") },
  ];

  return (
    <div>
      <HeroSection
        title={t("home.hero.title")}
        subtitle={t("home.hero.subtitle")}
        backgroundImage={heroImage}
      />

      <StatsSection stats={stats} />

      <section className="py-20">
        <div className="container mx-auto px-6">
          <FadeIn>
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">{t("home.services.title")}</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                {t("home.services.subtitle")}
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
                  {t("home.why.title")}
                </h2>
                <p className="text-lg text-muted-foreground mb-8">
                  {t("home.why.subtitle")}
                </p>
                <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {features.map((feature) => (
                    <StaggerItem key={feature.title}>
                      <div className="flex flex-col gap-1">
                        <div className="flex items-start gap-3">
                          <CheckCircle className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                          <span className="text-sm font-semibold">{feature.title}</span>
                        </div>
                        <p className="text-xs text-muted-foreground ml-8">{feature.desc}</p>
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
        title={t("home.cta.title")}
        description={t("home.cta.subtitle")}
        buttonText={t("home.cta.button")}
        buttonHref="/contact"
      />
    </div>
  );
}
