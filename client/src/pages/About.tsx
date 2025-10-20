import { HeroSection } from "@/components/HeroSection";
import { Card, CardContent } from "@/components/ui/card";
import { Target, Eye, Heart, Users } from "lucide-react";
import teamImage from "@assets/generated_images/IT_team_collaboration_meeting_24d2e045.png";
import { useLanguage } from "@/components/LanguageProvider";

export default function About() {
  const { t } = useLanguage();
  
  const values = [
    {
      icon: Target,
      title: t("about.values.excellence"),
      description: t("about.values.excellence.desc"),
    },
    {
      icon: Heart,
      title: t("about.values.commitment"),
      description: t("about.values.commitment.desc"),
    },
    {
      icon: Users,
      title: t("about.values.integrity"),
      description: t("about.values.integrity.desc"),
    },
    {
      icon: Eye,
      title: t("about.values.innovation"),
      description: t("about.values.innovation.desc"),
    },
  ];

  return (
    <div>
      <HeroSection
        title={t("about.hero.title")}
        subtitle={t("about.hero.subtitle")}
        backgroundImage={teamImage}
        showCTA={false}
      />

      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">{t("about.mission.title")}</h2>
              <p className="text-lg text-muted-foreground">
                {t("about.mission.content")}
              </p>
            </div>
            <div>
              <img
                src={teamImage}
                alt="Notre équipe"
                className="rounded-lg shadow-lg w-full"
              />
            </div>
          </div>

          <div className="mb-20">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">{t("about.vision.title")}</h2>
            <Card className="bg-primary text-primary-foreground">
              <CardContent className="p-8 text-center">
                <p className="text-xl leading-relaxed">
                  {t("about.vision.content")}
                </p>
              </CardContent>
            </Card>
          </div>

          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">{t("about.values.title")}</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {values.map((value) => (
                <Card key={value.title} className="hover-elevate transition-all">
                  <CardContent className="p-6 text-center">
                    <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                      <value.icon className="h-8 w-8 text-primary" />
                    </div>
                    <h3 className="text-xl font-semibold mb-3">{value.title}</h3>
                    <p className="text-muted-foreground">{value.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-card py-20">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Rejoignez Notre Aventure
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
            Ensemble, construisons l'avenir numérique de l'Afrique. Contactez-nous 
            pour découvrir comment nous pouvons vous aider à atteindre vos objectifs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/contact"
              className="inline-flex items-center justify-center rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-primary text-primary-foreground hover-elevate active-elevate-2 h-10 px-8 py-3 border border-primary-border"
              data-testid="button-about-contact"
            >
              Contactez-nous
            </a>
            <a
              href="/services"
              className="inline-flex items-center justify-center rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 border border-input bg-background hover-elevate active-elevate-2 h-10 px-8 py-3"
              data-testid="button-about-services"
            >
              Découvrir nos services
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
