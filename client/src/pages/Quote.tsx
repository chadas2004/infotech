import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { FileText } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";

export default function Quote() {
  const { t } = useLanguage();
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    service: "",
    budget: "",
    description: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const response = await fetch("/api/quotes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error("Failed to send quote request");
      }

      toast({
        title: t("quote.form.success"),
        description: t("quote.form.success.desc"),
      });
      setFormData({
        name: "",
        email: "",
        phone: "",
        company: "",
        service: "",
        budget: "",
        description: "",
      });
    } catch (error) {
      toast({
        title: t("quote.form.error"),
        description: t("quote.form.error.desc"),
        variant: "destructive",
      });
    }
  };

  return (
    <div>
      <div className="bg-card border-b py-12">
        <div className="container mx-auto px-6 text-center">
          <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
            <FileText className="h-8 w-8 text-primary" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">{t("quote.hero.title")}</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            {t("quote.hero.subtitle")}
          </p>
        </div>
      </div>

      <section className="py-20">
        <div className="container mx-auto px-6 max-w-3xl">
          <Card>
            <CardHeader>
              <CardTitle>{t("quote.form.title")}</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="quote-name">{t("quote.form.name")} *</Label>
                    <Input
                      id="quote-name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      required
                      data-testid="input-quote-name"
                    />
                  </div>
                  <div>
                    <Label htmlFor="quote-company">{t("quote.form.company")}</Label>
                    <Input
                      id="quote-company"
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      data-testid="input-quote-company"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="quote-email">{t("quote.form.email")} *</Label>
                    <Input
                      id="quote-email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      required
                      data-testid="input-quote-email"
                    />
                  </div>
                  <div>
                    <Label htmlFor="quote-phone">{t("quote.form.phone")} *</Label>
                    <Input
                      id="quote-phone"
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      required
                      data-testid="input-quote-phone"
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="quote-service">{t("quote.form.service")} *</Label>
                  <Select
                    value={formData.service}
                    onValueChange={(value) => setFormData({ ...formData, service: value })}
                    required
                  >
                    <SelectTrigger id="quote-service" data-testid="select-quote-service">
                      <SelectValue placeholder={t("quote.form.service.select")} />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="developpement-web">{t("services.web")}</SelectItem>
                      <SelectItem value="cybersecurite">{t("services.security")}</SelectItem>
                      <SelectItem value="infrastructure">{t("services.infrastructure")}</SelectItem>
                      <SelectItem value="cloud">{t("services.cloud")}</SelectItem>
                      <SelectItem value="autre">Autre</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="quote-budget">{t("quote.form.budget")}</Label>
                  <Select
                    value={formData.budget}
                    onValueChange={(value) => setFormData({ ...formData, budget: value })}
                  >
                    <SelectTrigger id="quote-budget" data-testid="select-quote-budget">
                      <SelectValue placeholder={t("quote.form.service.select")} />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="small">Moins de 500 000 FCFA</SelectItem>
                      <SelectItem value="medium">500 000 - 2 000 000 FCFA</SelectItem>
                      <SelectItem value="large">2 000 000 - 5 000 000 FCFA</SelectItem>
                      <SelectItem value="xlarge">Plus de 5 000 000 FCFA</SelectItem>
                      <SelectItem value="unknown">À déterminer</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="quote-description">{t("quote.form.description")} *</Label>
                  <Textarea
                    id="quote-description"
                    rows={6}
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    required
                    data-testid="input-quote-description"
                  />
                </div>

                <Button type="submit" size="lg" className="w-full" data-testid="button-submit-quote">
                  <FileText className="mr-2 h-5 w-5" />
                  {t("quote.form.submit")}
                </Button>
              </form>
            </CardContent>
          </Card>

          <Card className="mt-8 bg-primary text-primary-foreground">
            <CardContent className="p-6">
              <h3 className="font-semibold mb-2">Besoin d'aide pour votre demande ?</h3>
              <p className="text-sm text-primary-foreground/90 mb-4">
                Notre équipe est disponible pour vous accompagner dans la définition de vos besoins.
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href="/contact"
                  className="inline-flex items-center justify-center rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-white text-primary hover:bg-white/90 h-10 px-6 border"
                  data-testid="button-quote-contact"
                >
                  Nous contacter
                </a>
                <a
                  href="https://wa.me/22995792329"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-[#25D366] hover:bg-[#20bd5a] text-white h-10 px-6 border"
                  data-testid="button-quote-whatsapp"
                >
                  WhatsApp
                </a>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}
