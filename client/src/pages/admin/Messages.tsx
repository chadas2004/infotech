import { useEffect } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { useQuery, useMutation } from "@tanstack/react-query";
import { queryClient, apiRequest } from "@/lib/queryClient";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Mail, Phone, Calendar, Trash2, Check, ArrowLeft } from "lucide-react";
import { Link } from "wouter";
import { isUnauthorizedError } from "@/lib/authUtils";

export default function Messages() {
  const { toast } = useToast();
  const { isAuthenticated, isLoading } = useAuth();

  const { data: messages } = useQuery({
    queryKey: ["/api/admin/messages"],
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

  const markAsReadMutation = useMutation({
    mutationFn: async (id: string) => {
      await apiRequest(`/api/admin/messages/${id}/read`, "PATCH");
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/messages"] });
      toast({
        title: "Marqué comme lu",
        description: "Le message a été marqué comme lu.",
      });
    },
    onError: (error) => {
      if (isUnauthorizedError(error as Error)) {
        window.location.href = "/api/login";
        return;
      }
      toast({
        title: "Erreur",
        description: "Impossible de marquer le message.",
        variant: "destructive",
      });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      await apiRequest(`/api/admin/messages/${id}`, "DELETE");
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/messages"] });
      toast({
        title: "Supprimé",
        description: "Le message a été supprimé.",
      });
    },
    onError: (error) => {
      if (isUnauthorizedError(error as Error)) {
        window.location.href = "/api/login";
        return;
      }
      toast({
        title: "Erreur",
        description: "Impossible de supprimer le message.",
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

  return (
    <div className="container mx-auto px-6 py-8">
      <div className="mb-8">
        <Link href="/admin">
          <Button variant="ghost" className="mb-4" data-testid="button-back-dashboard">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Retour au tableau de bord
          </Button>
        </Link>
        <h1 className="text-3xl font-bold mb-2">Messages de Contact</h1>
        <p className="text-muted-foreground">
          {Array.isArray(messages) ? messages.length : 0} message{Array.isArray(messages) && messages.length !== 1 ? "s" : ""} reçu{Array.isArray(messages) && messages.length !== 1 ? "s" : ""}
        </p>
      </div>

      <div className="space-y-4">
        {Array.isArray(messages) && messages.length === 0 && (
          <Card>
            <CardContent className="py-12 text-center">
              <p className="text-muted-foreground">Aucun message pour le moment</p>
            </CardContent>
          </Card>
        )}

        {Array.isArray(messages) && messages.map((message: any) => (
          <Card key={message.id} className={!message.read ? "border-primary" : ""}>
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <CardTitle>{message.name}</CardTitle>
                    {!message.read && <Badge>Nouveau</Badge>}
                  </div>
                  <CardDescription className="space-y-1">
                    <div className="flex items-center gap-2">
                      <Mail className="h-3 w-3" />
                      <span>{message.email}</span>
                    </div>
                    {message.phone && (
                      <div className="flex items-center gap-2">
                        <Phone className="h-3 w-3" />
                        <span>{message.phone}</span>
                      </div>
                    )}
                    <div className="flex items-center gap-2">
                      <Calendar className="h-3 w-3" />
                      <span>{new Date(message.createdAt).toLocaleDateString("fr-FR")}</span>
                    </div>
                  </CardDescription>
                </div>
                <div className="flex gap-2">
                  {!message.read && (
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={() => markAsReadMutation.mutate(message.id)}
                      disabled={markAsReadMutation.isPending}
                      data-testid={`button-mark-read-${message.id}`}
                    >
                      <Check className="h-4 w-4" />
                    </Button>
                  )}
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={() => deleteMutation.mutate(message.id)}
                    disabled={deleteMutation.isPending}
                    data-testid={`button-delete-${message.id}`}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="mb-4">
                <h4 className="font-semibold mb-1">Sujet :</h4>
                <p className="text-sm">{message.subject}</p>
              </div>
              <div>
                <h4 className="font-semibold mb-1">Message :</h4>
                <p className="text-sm whitespace-pre-wrap">{message.message}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
