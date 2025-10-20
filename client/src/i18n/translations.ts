export type Language = "fr" | "en";

export const translations: Record<Language, Record<string, string>> = {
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
    
    // Services names
    "services.web": "Développement Web",
    "services.security": "Cybersécurité",
    "services.infrastructure": "Infrastructure IT",
    "services.cloud": "Solutions Cloud",
    
    // Contact
    "contact.location": "Bénin, Afrique de l'Ouest",
    
    // Home Page
    "home.hero.title": "Transformez Votre Entreprise avec des Solutions IT Innovantes",
    "home.hero.subtitle": "Nous propulsons la croissance de votre entreprise grâce à des solutions technologiques de pointe, adaptées au contexte africain.",
    "home.hero.cta": "Demander un Devis",
    "home.hero.learn": "En Savoir Plus",
    
    "home.stats.projects": "Projets Réalisés",
    "home.stats.clients": "Clients Satisfaits",
    "home.stats.years": "Années d'Expérience",
    "home.stats.rate": "Taux de Satisfaction",
    
    "home.services.title": "Nos Services",
    "home.services.subtitle": "Des solutions complètes pour tous vos besoins informatiques",
    "home.services.discover": "Découvrir",
    
    "home.why.title": "Pourquoi Nous Choisir ?",
    "home.why.subtitle": "Nous combinons expertise technique et compréhension du marché africain",
    "home.why.expertise.title": "Expertise Locale",
    "home.why.expertise.desc": "Une connaissance approfondie des défis technologiques en Afrique",
    "home.why.quality.title": "Qualité Garantie",
    "home.why.quality.desc": "Des solutions testées et conformes aux standards internationaux",
    "home.why.support.title": "Support 24/7",
    "home.why.support.desc": "Une équipe dédiée disponible pour vous accompagner",
    "home.why.innovation.title": "Innovation Continue",
    "home.why.innovation.desc": "Nous adoptons les dernières technologies pour votre succès",
    
    "home.cta.title": "Prêt à Transformer Votre Entreprise ?",
    "home.cta.subtitle": "Contactez-nous dès aujourd'hui pour discuter de vos besoins",
    "home.cta.button": "Nous Contacter",
    
    // Services Page
    "services.hero.title": "Nos Services",
    "services.hero.subtitle": "Des solutions IT complètes pour faire évoluer votre entreprise",
    
    // About Page
    "about.hero.title": "À Propos de Nous",
    "about.hero.subtitle": "Votre partenaire de confiance en solutions IT en Afrique",
    
    "about.mission.title": "Notre Mission",
    "about.mission.content": "Chez Africa Infotech Innovation, notre mission est de démocratiser l'accès aux technologies de pointe pour les entreprises africaines. Nous croyons que chaque organisation, quelle que soit sa taille, mérite des solutions IT professionnelles qui stimulent sa croissance et sa compétitivité.",
    
    "about.vision.title": "Notre Vision",
    "about.vision.content": "Devenir le leader des solutions informatiques en Afrique de l'Ouest, reconnu pour notre excellence, notre innovation et notre engagement envers le succès de nos clients.",
    
    "about.values.title": "Nos Valeurs",
    "about.values.excellence": "Excellence",
    "about.values.excellence.desc": "Nous visons la perfection dans chaque projet",
    "about.values.integrity": "Intégrité",
    "about.values.integrity.desc": "Transparence et honnêteté dans toutes nos interactions",
    "about.values.innovation": "Innovation",
    "about.values.innovation.desc": "Adoption des dernières technologies pour vous servir",
    "about.values.commitment": "Engagement",
    "about.values.commitment.desc": "Dédication totale à votre réussite",
    
    // Team Page
    "team.hero.title": "Notre Équipe",
    "team.hero.subtitle": "Rencontrez les experts qui transforment vos idées en réalité technologique",
    "team.empty": "Notre équipe sera bientôt présentée ici.",
    
    // Contact Page
    "contact.hero.title": "Contactez-Nous",
    "contact.hero.subtitle": "Nous sommes là pour répondre à vos questions et discuter de vos projets",
    
    "contact.form.title": "Envoyez-nous un Message",
    "contact.form.name": "Votre nom",
    "contact.form.email": "Votre email",
    "contact.form.phone": "Votre téléphone",
    "contact.form.message": "Votre message",
    "contact.form.submit": "Envoyer",
    "contact.form.success": "Message envoyé !",
    "contact.form.success.desc": "Nous vous répondrons dans les plus brefs délais.",
    "contact.form.error": "Erreur",
    "contact.form.error.desc": "Impossible d'envoyer le message. Veuillez réessayer.",
    
    "contact.info.title": "Informations de Contact",
    "contact.info.address": "Adresse",
    "contact.info.phone": "Téléphone",
    "contact.info.email": "Email",
    "contact.info.hours": "Horaires",
    "contact.info.hours.value": "Lun - Ven: 8h - 18h",
    
    // Quote Page
    "quote.hero.title": "Demander un Devis",
    "quote.hero.subtitle": "Recevez une estimation personnalisée pour votre projet",
    
    "quote.form.title": "Détails du Projet",
    "quote.form.company": "Nom de l'entreprise",
    "quote.form.name": "Votre nom",
    "quote.form.email": "Email professionnel",
    "quote.form.phone": "Téléphone",
    "quote.form.service": "Service demandé",
    "quote.form.service.select": "Sélectionnez un service",
    "quote.form.budget": "Budget estimé (FCFA)",
    "quote.form.description": "Description du projet",
    "quote.form.submit": "Demander un Devis",
    "quote.form.success": "Demande envoyée !",
    "quote.form.success.desc": "Nous analyserons votre demande et vous répondrons sous 24h.",
    "quote.form.error": "Erreur",
    "quote.form.error.desc": "Impossible d'envoyer la demande. Veuillez réessayer.",
    
    "quote.info.title": "Processus de Devis",
    "quote.info.step1": "Soumettez votre demande",
    "quote.info.step1.desc": "Remplissez le formulaire avec les détails de votre projet",
    "quote.info.step2": "Analyse et étude",
    "quote.info.step2.desc": "Notre équipe étudie vos besoins en détail",
    "quote.info.step3": "Devis personnalisé",
    "quote.info.step3.desc": "Recevez un devis détaillé sous 24-48h",
    
    // Common
    "common.loading": "Chargement...",
    "common.error": "Une erreur s'est produite",
    "common.retry": "Réessayer",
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
    
    // Services names
    "services.web": "Web Development",
    "services.security": "Cybersecurity",
    "services.infrastructure": "IT Infrastructure",
    "services.cloud": "Cloud Solutions",
    
    // Contact
    "contact.location": "Benin, West Africa",
    
    // Home Page
    "home.hero.title": "Transform Your Business with Innovative IT Solutions",
    "home.hero.subtitle": "We drive your business growth through cutting-edge technology solutions, adapted to the African context.",
    "home.hero.cta": "Request a Quote",
    "home.hero.learn": "Learn More",
    
    "home.stats.projects": "Completed Projects",
    "home.stats.clients": "Satisfied Clients",
    "home.stats.years": "Years of Experience",
    "home.stats.rate": "Satisfaction Rate",
    
    "home.services.title": "Our Services",
    "home.services.subtitle": "Comprehensive solutions for all your IT needs",
    "home.services.discover": "Discover",
    
    "home.why.title": "Why Choose Us?",
    "home.why.subtitle": "We combine technical expertise with understanding of the African market",
    "home.why.expertise.title": "Local Expertise",
    "home.why.expertise.desc": "Deep understanding of technological challenges in Africa",
    "home.why.quality.title": "Guaranteed Quality",
    "home.why.quality.desc": "Tested solutions compliant with international standards",
    "home.why.support.title": "24/7 Support",
    "home.why.support.desc": "Dedicated team available to assist you",
    "home.why.innovation.title": "Continuous Innovation",
    "home.why.innovation.desc": "We adopt the latest technologies for your success",
    
    "home.cta.title": "Ready to Transform Your Business?",
    "home.cta.subtitle": "Contact us today to discuss your needs",
    "home.cta.button": "Contact Us",
    
    // Services Page
    "services.hero.title": "Our Services",
    "services.hero.subtitle": "Complete IT solutions to grow your business",
    
    // About Page
    "about.hero.title": "About Us",
    "about.hero.subtitle": "Your trusted IT solutions partner in Africa",
    
    "about.mission.title": "Our Mission",
    "about.mission.content": "At Africa Infotech Innovation, our mission is to democratize access to cutting-edge technologies for African businesses. We believe that every organization, regardless of size, deserves professional IT solutions that drive growth and competitiveness.",
    
    "about.vision.title": "Our Vision",
    "about.vision.content": "To become the leading IT solutions provider in West Africa, recognized for our excellence, innovation, and commitment to our clients' success.",
    
    "about.values.title": "Our Values",
    "about.values.excellence": "Excellence",
    "about.values.excellence.desc": "We aim for perfection in every project",
    "about.values.integrity": "Integrity",
    "about.values.integrity.desc": "Transparency and honesty in all our interactions",
    "about.values.innovation": "Innovation",
    "about.values.innovation.desc": "Adopting the latest technologies to serve you",
    "about.values.commitment": "Commitment",
    "about.values.commitment.desc": "Total dedication to your success",
    
    // Team Page
    "team.hero.title": "Our Team",
    "team.hero.subtitle": "Meet the experts who turn your ideas into technological reality",
    "team.empty": "Our team will be presented here soon.",
    
    // Contact Page
    "contact.hero.title": "Contact Us",
    "contact.hero.subtitle": "We're here to answer your questions and discuss your projects",
    
    "contact.form.title": "Send Us a Message",
    "contact.form.name": "Your name",
    "contact.form.email": "Your email",
    "contact.form.phone": "Your phone",
    "contact.form.message": "Your message",
    "contact.form.submit": "Send",
    "contact.form.success": "Message sent!",
    "contact.form.success.desc": "We'll get back to you as soon as possible.",
    "contact.form.error": "Error",
    "contact.form.error.desc": "Unable to send message. Please try again.",
    
    "contact.info.title": "Contact Information",
    "contact.info.address": "Address",
    "contact.info.phone": "Phone",
    "contact.info.email": "Email",
    "contact.info.hours": "Hours",
    "contact.info.hours.value": "Mon - Fri: 8am - 6pm",
    
    // Quote Page
    "quote.hero.title": "Request a Quote",
    "quote.hero.subtitle": "Receive a personalized estimate for your project",
    
    "quote.form.title": "Project Details",
    "quote.form.company": "Company name",
    "quote.form.name": "Your name",
    "quote.form.email": "Professional email",
    "quote.form.phone": "Phone",
    "quote.form.service": "Requested service",
    "quote.form.service.select": "Select a service",
    "quote.form.budget": "Estimated budget (FCFA)",
    "quote.form.description": "Project description",
    "quote.form.submit": "Request Quote",
    "quote.form.success": "Request sent!",
    "quote.form.success.desc": "We'll analyze your request and respond within 24h.",
    "quote.form.error": "Error",
    "quote.form.error.desc": "Unable to send request. Please try again.",
    
    "quote.info.title": "Quote Process",
    "quote.info.step1": "Submit your request",
    "quote.info.step1.desc": "Fill out the form with your project details",
    "quote.info.step2": "Analysis and study",
    "quote.info.step2.desc": "Our team studies your needs in detail",
    "quote.info.step3": "Personalized quote",
    "quote.info.step3.desc": "Receive a detailed quote within 24-48h",
    
    // Common
    "common.loading": "Loading...",
    "common.error": "An error occurred",
    "common.retry": "Retry",
  },
};
