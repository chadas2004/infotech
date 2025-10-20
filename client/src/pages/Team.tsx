import { useQuery } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Mail, Linkedin, Twitter } from "lucide-react";
import { FadeIn } from "@/components/animations/FadeIn";
import { StaggerContainer, StaggerItem } from "@/components/animations/StaggerContainer";

export default function Team() {
  const { data: members, isLoading } = useQuery({
    queryKey: ["/api/team"],
  });

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4" />
          <p className="text-muted-foreground">Chargement...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-background via-primary/5 to-background overflow-hidden">
        <div className="container mx-auto px-6">
          <FadeIn direction="up">
            <div className="max-w-3xl mx-auto text-center">
              <h1 className="text-4xl md:text-5xl font-bold mb-6">
                Notre Équipe
              </h1>
              <p className="text-xl text-muted-foreground">
                Rencontrez les experts qui transforment vos idées en réalité technologique
              </p>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Team Members Section */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          {!Array.isArray(members) || members.length === 0 ? (
            <FadeIn>
              <Card className="max-w-2xl mx-auto">
                <CardContent className="py-12 text-center">
                  <p className="text-muted-foreground">
                    Notre équipe sera bientôt présentée ici.
                  </p>
                </CardContent>
              </Card>
            </FadeIn>
          ) : (
            <StaggerContainer>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {members.map((member: any, index: number) => (
                  <StaggerItem key={member.id} index={index}>
                    <Card className="h-full hover-elevate active-elevate-2 transition-all duration-300" data-testid={`card-member-${member.id}`}>
                      <CardContent className="p-6">
                        <div className="text-center">
                          {member.imageUrl ? (
                            <div className="mb-4 flex justify-center">
                              <img
                                src={member.imageUrl}
                                alt={member.name}
                                className="w-32 h-32 rounded-full object-cover border-4 border-primary/10"
                              />
                            </div>
                          ) : (
                            <div className="mb-4 flex justify-center">
                              <div className="w-32 h-32 rounded-full bg-primary/10 flex items-center justify-center">
                                <span className="text-4xl font-bold text-primary">
                                  {member.name.charAt(0)}
                                </span>
                              </div>
                            </div>
                          )}
                          
                          <h3 className="text-xl font-bold mb-1">{member.name}</h3>
                          <p className="text-primary font-medium mb-4">{member.role}</p>
                          <p className="text-muted-foreground text-sm mb-6">{member.bio}</p>
                          
                          <div className="flex justify-center gap-2">
                            {member.email && (
                              <Button
                                size="icon"
                                variant="outline"
                                asChild
                                data-testid={`button-email-${member.id}`}
                              >
                                <a href={`mailto:${member.email}`} target="_blank" rel="noopener noreferrer">
                                  <Mail className="h-4 w-4" />
                                </a>
                              </Button>
                            )}
                            {member.linkedin && (
                              <Button
                                size="icon"
                                variant="outline"
                                asChild
                                data-testid={`button-linkedin-${member.id}`}
                              >
                                <a href={member.linkedin} target="_blank" rel="noopener noreferrer">
                                  <Linkedin className="h-4 w-4" />
                                </a>
                              </Button>
                            )}
                            {member.twitter && (
                              <Button
                                size="icon"
                                variant="outline"
                                asChild
                                data-testid={`button-twitter-${member.id}`}
                              >
                                <a href={member.twitter} target="_blank" rel="noopener noreferrer">
                                  <Twitter className="h-4 w-4" />
                                </a>
                              </Button>
                            )}
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </StaggerItem>
                ))}
              </div>
            </StaggerContainer>
          )}
        </div>
      </section>
    </div>
  );
}
