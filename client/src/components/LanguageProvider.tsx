import { createContext, useContext, useEffect, useState, ReactNode } from "react";

type Language = "fr" | "en";

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const translations: Record<Language, Record<string, string>> = {
  fr: {
    // Navigation
    "nav.home": "Accueil",
    "nav.services": "Services",
    "nav.about": "À Propos",
    "nav.team": "Équipe",
    "nav.contact": "Contact",
    "nav.quote": "Demander un Devis",
    
    // Footer
    "footer.description": "Solutions informatiques professionnelles pour votre entreprise en Afrique.",
    "footer.navigation": "Navigation",
    "footer.services": "Services",
    "footer.contact": "Contact",
    "footer.rights": "Tous droits réservés.",
    
    // Services
    "services.web": "Développement Web",
    "services.security": "Cybersécurité",
    "services.infrastructure": "Infrastructure IT",
    "services.cloud": "Solutions Cloud",
    
    // Contact
    "contact.location": "Bénin, Afrique de l'Ouest",
  },
  en: {
    // Navigation
    "nav.home": "Home",
    "nav.services": "Services",
    "nav.about": "About",
    "nav.team": "Team",
    "nav.contact": "Contact",
    "nav.quote": "Request a Quote",
    
    // Footer
    "footer.description": "Professional IT solutions for your business in Africa.",
    "footer.navigation": "Navigation",
    "footer.services": "Services",
    "footer.contact": "Contact",
    "footer.rights": "All rights reserved.",
    
    // Services
    "services.web": "Web Development",
    "services.security": "Cybersecurity",
    "services.infrastructure": "IT Infrastructure",
    "services.cloud": "Cloud Solutions",
    
    // Contact
    "contact.location": "Benin, West Africa",
  },
};

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>(() => {
    const saved = localStorage.getItem("language");
    return (saved === "en" || saved === "fr") ? saved : "fr";
  });

  useEffect(() => {
    localStorage.setItem("language", language);
    document.documentElement.lang = language;
  }, [language]);

  const t = (key: string): string => {
    return translations[language][key] || key;
  };

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}
