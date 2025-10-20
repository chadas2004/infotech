import { useEffect } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { MessageCircle, FileText, Package, Users } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";

export default function Dashboard() {
  const { toast } = useToast();
  const { isAuthenticated, isLoading } = useAuth();

  const { data: messages } = useQuery({
    queryKey: ["/api/admin/messages"],
    enabled: isAuthenticated,
  });

  const { data: quotes } = useQuery({
    queryKey: ["/api/admin/quotes"],
    enabled: isAuthenticated,
  });

  const { data: services } = useQuery({
    queryKey: ["/api/admin/services"],
    enabled: isAuthenticated,
  });

  const { data: team } = useQuery({
    queryKey: ["/api/admin/team"],
    enabled: isAuthenticated,
  });

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      toast({
        title: "Non autorisé",
        description: "Vous devez vous connecter pour accéder à l'administration.",
        variant: "destructive",
      });
      setTimeout(() => {
        window.location.href = "/login";
      }, 500);
      return;
    }
  }, [isAuthenticated, isLoading, toast]);

  if (isLoading || !isAuthenticated) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4" />
          <p className="text-muted-foreground">Chargement...</p>
        </div>
      </div>
    );
  }

  const unreadMessages = Array.isArray(messages) ? messages.filter((m: any) => !m.read).length : 0;
  const pendingQuotes = Array.isArray(quotes) ? quotes.filter((q: any) => q.status === "pending").length : 0;
  const activeServices = Array.isArray(services) ? services.filter((s: any) => s.active).length : 0;
  const activeTeamMembers = Array.isArray(team) ? team.filter((t: any) => t.active).length : 0;

  return (
    <div className="container mx-auto px-6 py-8">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold mb-2">Tableau de Bord</h1>
          <p className="text-muted-foreground">Bienvenue dans l'espace d'administration</p>
        </div>
        <Button 
          variant="outline" 
          onClick={async () => {
            await fetch("/api/admin/logout", { method: "POST" });
            window.location.href = "/login";
          }} 
          data-testid="button-logout"
        >
          Se déconnecter
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Messages</CardTitle>
            <MessageCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{Array.isArray(messages) ? messages.length : 0}</div>
            <p className="text-xs text-muted-foreground">
              {unreadMessages} non lu{unreadMessages !== 1 ? "s" : ""}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Devis</CardTitle>
            <FileText className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{Array.isArray(quotes) ? quotes.length : 0}</div>
            <p className="text-xs text-muted-foreground">
              {pendingQuotes} en attente
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Services</CardTitle>
            <Package className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{Array.isArray(services) ? services.length : 0}</div>
            <p className="text-xs text-muted-foreground">
              {activeServices} actif{activeServices !== 1 ? "s" : ""}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Équipe</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{Array.isArray(team) ? team.length : 0}</div>
            <p className="text-xs text-muted-foreground">
              {activeTeamMembers} actif{activeTeamMembers !== 1 ? "s" : ""}
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Link href="/admin/messages">
          <Card className="hover-elevate cursor-pointer transition-all">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MessageCircle className="h-5 w-5" />
                Messages de Contact
              </CardTitle>
              <CardDescription>
                Gérer les messages reçus via le formulaire de contact
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button className="w-full" data-testid="button-view-messages">
                Voir les messages
              </Button>
            </CardContent>
          </Card>
        </Link>

        <Link href="/admin/quotes">
          <Card className="hover-elevate cursor-pointer transition-all">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="h-5 w-5" />
                Demandes de Devis
              </CardTitle>
              <CardDescription>
                Consulter et gérer les demandes de devis
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button className="w-full" data-testid="button-view-quotes">
                Voir les devis
              </Button>
            </CardContent>
          </Card>
        </Link>

        <Link href="/admin/services">
          <Card className="hover-elevate cursor-pointer transition-all">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Package className="h-5 w-5" />
                Gestion des Services
              </CardTitle>
              <CardDescription>
                Ajouter, modifier ou supprimer des services
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button className="w-full" data-testid="button-manage-services">
                Gérer les services
              </Button>
            </CardContent>
          </Card>
        </Link>

        <Link href="/admin/team">
          <Card className="hover-elevate cursor-pointer transition-all">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="h-5 w-5" />
                Gestion de l'Équipe
              </CardTitle>
              <CardDescription>
                Ajouter, modifier ou supprimer des membres
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button className="w-full" data-testid="button-manage-team">
                Gérer l'équipe
              </Button>
            </CardContent>
          </Card>
        </Link>
      </div>
    </div>
  );
}
