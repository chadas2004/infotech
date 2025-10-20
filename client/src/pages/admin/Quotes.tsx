import { useEffect } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { useQuery, useMutation } from "@tanstack/react-query";
import { queryClient, apiRequest } from "@/lib/queryClient";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Mail, Phone, Calendar, Trash2, Check, ArrowLeft, Building } from "lucide-react";
import { Link } from "wouter";
import { isUnauthorizedError } from "@/lib/authUtils";

export default function Quotes() {
  const { toast } = useToast();
  const { isAuthenticated, isLoading } = useAuth();

  const { data: quotes } = useQuery({
    queryKey: ["/api/admin/quotes"],
    enabled: isAuthenticated,
  });

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      toast({
        title: "Non autorisé",
        description: "Connexion requise...",
        variant: "destructive",
      });
      setTimeout(() => {
        window.location.href = "/api/login";
      }, 500);
    }
  }, [isAuthenticated, isLoading, toast]);

  const updateStatusMutation = useMutation({
    mutationFn: async ({ id, status }: { id: string; status: string }) => {
      await apiRequest(`/api/admin/quotes/${id}/status`, "PATCH", { status });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/quotes"] });
      toast({
        title: "Statut mis à jour",
        description: "Le statut de la demande a été modifié.",
      });
    },
    onError: (error) => {
      if (isUnauthorizedError(error as Error)) {
        window.location.href = "/api/login";
        return;
      }
      toast({
        title: "Erreur",
        description: "Impossible de mettre à jour le statut.",
        variant: "destructive",
      });
    },
  });

  const markAsReadMutation = useMutation({
    mutationFn: async (id: string) => {
      await apiRequest(`/api/admin/quotes/${id}/read`, "PATCH");
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/quotes"] });
    },
    onError: (error) => {
      if (isUnauthorizedError(error as Error)) {
        window.location.href = "/api/login";
      }
    },
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      await apiRequest(`/api/admin/quotes/${id}`, "DELETE");
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/quotes"] });
      toast({
        title: "Supprimé",
        description: "La demande de devis a été supprimée.",
      });
    },
    onError: (error) => {
      if (isUnauthorizedError(error as Error)) {
        window.location.href = "/api/login";
        return;
      }
      toast({
        title: "Erreur",
        description: "Impossible de supprimer la demande.",
        variant: "destructive",
      });
    },
  });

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

  const getStatusBadge = (status: string) => {
    const variants: Record<string, "default" | "secondary" | "destructive" | "outline"> = {
      pending: "default",
      in_progress: "secondary",
      completed: "outline",
      rejected: "destructive",
    };
    
    const labels: Record<string, string> = {
      pending: "En attente",
      in_progress: "En cours",
      completed: "Terminé",
      rejected: "Refusé",
    };

    return <Badge variant={variants[status] || "default"}>{labels[status] || status}</Badge>;
  };

  return (
    <div className="container mx-auto px-6 py-8">
      <div className="mb-8">
        <Link href="/admin">
          <Button variant="ghost" className="mb-4" data-testid="button-back-dashboard">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Retour au tableau de bord
          </Button>
        </Link>
        <h1 className="text-3xl font-bold mb-2">Demandes de Devis</h1>
        <p className="text-muted-foreground">
          {Array.isArray(quotes) ? quotes.length : 0} demande{Array.isArray(quotes) && quotes.length !== 1 ? "s" : ""} reçue{Array.isArray(quotes) && quotes.length !== 1 ? "s" : ""}
        </p>
      </div>

      <div className="space-y-4">
        {Array.isArray(quotes) && quotes.length === 0 && (
          <Card>
            <CardContent className="py-12 text-center">
              <p className="text-muted-foreground">Aucune demande de devis pour le moment</p>
            </CardContent>
          </Card>
        )}

        {Array.isArray(quotes) && quotes.map((quote: any) => (
          <Card key={quote.id} className={!quote.read ? "border-primary" : ""}>
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <CardTitle>{quote.name}</CardTitle>
                    {!quote.read && <Badge>Nouveau</Badge>}
                    {getStatusBadge(quote.status)}
                  </div>
                  <CardDescription className="space-y-1">
                    <div className="flex items-center gap-2">
                      <Mail className="h-3 w-3" />
                      <span>{quote.email}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Phone className="h-3 w-3" />
                      <span>{quote.phone}</span>
                    </div>
                    {quote.company && (
                      <div className="flex items-center gap-2">
                        <Building className="h-3 w-3" />
                        <span>{quote.company}</span>
                      </div>
                    )}
                    <div className="flex items-center gap-2">
                      <Calendar className="h-3 w-3" />
                      <span>{new Date(quote.createdAt).toLocaleDateString("fr-FR")}</span>
                    </div>
                  </CardDescription>
                </div>
                <div className="flex gap-2">
                  {!quote.read && (
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={() => markAsReadMutation.mutate(quote.id)}
                      disabled={markAsReadMutation.isPending}
                      data-testid={`button-mark-read-${quote.id}`}
                    >
                      <Check className="h-4 w-4" />
                    </Button>
                  )}
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={() => deleteMutation.mutate(quote.id)}
                    disabled={deleteMutation.isPending}
                    data-testid={`button-delete-${quote.id}`}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h4 className="font-semibold mb-1">Service :</h4>
                  <p className="text-sm">{quote.service}</p>
                </div>
                {quote.budget && (
                  <div>
                    <h4 className="font-semibold mb-1">Budget estimé :</h4>
                    <p className="text-sm">{quote.budget}</p>
                  </div>
                )}
              </div>
              <div>
                <h4 className="font-semibold mb-1">Description du projet :</h4>
                <p className="text-sm whitespace-pre-wrap">{quote.description}</p>
              </div>
              <div>
                <h4 className="font-semibold mb-2">Statut :</h4>
                <Select
                  value={quote.status}
                  onValueChange={(value) => updateStatusMutation.mutate({ id: quote.id, status: value })}
                  disabled={updateStatusMutation.isPending}
                >
                  <SelectTrigger className="w-full md:w-[250px]" data-testid={`select-status-${quote.id}`}>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="pending">En attente</SelectItem>
                    <SelectItem value="in_progress">En cours</SelectItem>
                    <SelectItem value="completed">Terminé</SelectItem>
                    <SelectItem value="rejected">Refusé</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
