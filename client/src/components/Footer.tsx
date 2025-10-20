import { Link } from "wouter";
import { Mail, Phone, MapPin } from "lucide-react";
import { useLanguage } from "./LanguageProvider";
import logo from "@assets/Africa_Infotech_Innovation_logo_d714841a_1760976200471.png";

export function Footer() {
  const { t } = useLanguage();
  
  return (
    <footer className="bg-card border-t">
      <div className="container mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center space-x-3 mb-4">
              <img 
                src={logo} 
                alt="Africa Infotech Innovation" 
                className="w-10 h-10 object-contain"
              />
              <span className="font-bold text-lg">Africa Infotech Innovation</span>
            </div>
            <p className="text-sm text-muted-foreground">
              {t("footer.description")}
            </p>
          </div>

          <div>
            <h3 className="font-semibold mb-4">{t("footer.navigation")}</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/" data-testid="link-footer-home">
                  <span className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                    {t("nav.home")}
                  </span>
                </Link>
              </li>
              <li>
                <Link href="/services" data-testid="link-footer-services">
                  <span className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                    {t("nav.services")}
                  </span>
                </Link>
              </li>
              <li>
                <Link href="/a-propos" data-testid="link-footer-about">
                  <span className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                    {t("nav.about")}
                  </span>
                </Link>
              </li>
              <li>
                <Link href="/contact" data-testid="link-footer-contact">
                  <span className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                    {t("nav.contact")}
                  </span>
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">{t("footer.services")}</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/services/developpement-web" data-testid="link-footer-web-dev">
                  <span className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                    {t("services.web")}
                  </span>
                </Link>
              </li>
              <li>
                <Link href="/services/cybersecurite" data-testid="link-footer-security">
                  <span className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                    {t("services.security")}
                  </span>
                </Link>
              </li>
              <li>
                <Link href="/services/infrastructure" data-testid="link-footer-infrastructure">
                  <span className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                    {t("services.infrastructure")}
                  </span>
                </Link>
              </li>
              <li>
                <Link href="/services/cloud" data-testid="link-footer-cloud">
                  <span className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                    {t("services.cloud")}
                  </span>
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">{t("footer.contact")}</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-2">
                <Phone className="h-4 w-4 mt-0.5 text-muted-foreground" />
                <div className="text-sm">
                  <p className="text-muted-foreground">+229 95 79 23 29</p>
                  <p className="text-muted-foreground">+229 91 14 24 78</p>
                </div>
              </li>
              <li className="flex items-start gap-2">
                <Mail className="h-4 w-4 mt-0.5 text-muted-foreground" />
                <p className="text-sm text-muted-foreground">contact@africainfotech.com</p>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="h-4 w-4 mt-0.5 text-muted-foreground" />
                <p className="text-sm text-muted-foreground">{t("contact.location")}</p>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t mt-8 pt-8 text-center">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} Africa Infotech Innovation. {t("footer.rights")}
          </p>
        </div>
      </div>
    </footer>
  );
}
