import { HeroSection } from "@/components/HeroSection";
import { Card, CardContent } from "@/components/ui/card";
import { Target, Eye, Heart, Users } from "lucide-react";
import teamImage from "@assets/generated_images/IT_team_collaboration_meeting_24d2e045.png";

export default function About() {
  //todo: remove mock functionality - values data
  const values = [
    {
      icon: Target,
      title: "Excellence",
      description: "Nous visons l'excellence dans chaque projet, en fournissant des solutions de la plus haute qualité.",
    },
    {
      icon: Heart,
      title: "Engagement",
      description: "Nous nous engageons pleinement envers la réussite de nos clients et la satisfaction de leurs besoins.",
    },
    {
      icon: Users,
      title: "Collaboration",
      description: "Nous travaillons en étroite collaboration avec nos clients pour créer des solutions sur mesure.",
    },
    {
      icon: Eye,
      title: "Innovation",
      description: "Nous restons à la pointe de la technologie pour offrir des solutions innovantes et modernes.",
    },
  ];

  return (
    <div>
      <HeroSection
        title="À Propos de Nous"
        subtitle="Votre partenaire de confiance pour la transformation digitale en Afrique"
        backgroundImage={teamImage}
        showCTA={false}
      />

      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Notre Mission</h2>
              <p className="text-lg text-muted-foreground mb-4">
                Africa Infotech Innovation est né de la volonté de démocratiser l'accès aux 
                technologies de pointe en Afrique. Nous croyons que chaque entreprise, quelle 
                que soit sa taille, mérite des solutions IT professionnelles et performantes.
              </p>
              <p className="text-lg text-muted-foreground mb-4">
                Notre mission est d'accompagner les entreprises africaines dans leur transformation 
                digitale en leur fournissant des solutions innovantes, sécurisées et adaptées à 
                leurs besoins spécifiques.
              </p>
              <p className="text-lg text-muted-foreground">
                Avec une équipe d'experts passionnés et certifiés, nous combinons expertise 
                technique locale et standards internationaux pour offrir un service d'excellence.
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
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">Notre Vision</h2>
            <Card className="bg-primary text-primary-foreground">
              <CardContent className="p-8 text-center">
                <p className="text-xl leading-relaxed">
                  Devenir le leader des solutions IT en Afrique de l'Ouest, reconnu pour notre 
                  excellence technique, notre innovation constante et notre engagement envers la 
                  réussite de nos clients. Nous visons à être le partenaire de choix pour toute 
                  entreprise cherchant à se moderniser et à prospérer dans l'ère numérique.
                </p>
              </CardContent>
            </Card>
          </div>

          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">Nos Valeurs</h2>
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
